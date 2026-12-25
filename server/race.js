import { cleanName, isPoint, sampleHistory, unpackState } from '../src/Helpers/NetHelpers.js';
import { pickTrack } from '../src/tracks.js';
import { KICK_FORCE } from '../src/skills.js';
import { BIKES, DELAYS, DUEL_DAMAGE, KICK_GAP, KICK_RANGE, NAME_LENGTH, PLAYERS, READY_WAIT, START_TIME, STATES, ZONE_DAMAGE } from '../src/net/rules.js';

const LEAD_IN = 5200, HISTORY = 1.2, WAIT_FOR_PROOF = 220;
// Seconds after which a rider no longer holds up the next race: without any sign of life, or after someone else finished.
const SILENT = 6, LAST_CALL = 60;

/** One race for two to four people: who is in, when it starts, and whether kicks really landed. */
export class Race {
  constructor(log = () => {}) { this.players = new Map(); this.nextId = 1; this.delay = 'none'; this.startAt = 0; this.log = log; this.recent = []; this.deadline = 0; this.stats = { claims: 0, hits: 0, refused: {} }; }

  get worldTime() { return START_TIME + (performance.now() - this.startAt) / 1000; }

  join(connection) {
    const player = { id: this.nextId++, connection, look: null, ready: false, racing: false, voice: false, seen: 0, history: [], hits: [], hitId: 0, lastKick: -9, kick: null, counter: -9, finished: 0 };
    connection.delay = DELAYS[this.delay];
    return player;
  }

  leave(player) {
    if (!this.players.delete(player.id)) return;
    this.log(`Player ${player.id} left`);
    this.#all({ type: 'left', id: player.id });
    this.#plan();
  }

  receive(player, m) {
    if (m.type === 'ping') { player.connection.send({ type: 'pong', c: m.c, s: performance.now() }); return; }
    if (m.type === 'join') { this.#enter(player, m); return; }
    if (!this.players.has(player.id) || (!player.racing && !['delay', 'ready', 'name', 'voice', 'signal'].includes(m.type))) return;
    switch (m.type) {
      case 'delay': if (Object.hasOwn(DELAYS, m.value)) { this.delay = m.value; for (const p of this.players.values()) p.connection.delay = DELAYS[m.value]; this.#lobby(); } break;
      case 'ready': if (!this.#riding(player)) { player.ready = m.value !== false; this.#plan(); } break;
      case 'name': player.look.name = cleanName(m.value, NAME_LENGTH); this.#lobby(); break;
      case 'voice': player.voice = m.value === true; this.#lobby(); break;
      // Voices go straight between two devices; this only introduces them.
      case 'signal': { const to = this.players.get(m.to); if (player.voice && to?.voice && to !== player && m.data && typeof m.data === 'object') to.connection.send({ type: 'signal', from: player.id, data: m.data }); break; }
      case 's': this.#state(player, m.v); break;
      case 'kick': if (Math.abs(m.side) === 1 && Number.isFinite(m.t)) { if (Math.abs(m.t - this.worldTime) < 1) player.kick = { t: m.t, side: m.side, before: player.kick?.t ?? -9 }; this.#others(player, { type: 'kick', id: player.id, side: m.side, t: m.t }); } break;
      case 'miss': if (Math.abs(m.side) === 1) this.#others(player, { type: 'miss', id: player.id, side: m.side }); break;
      case 'claim': this.#claim(player, m); break;
      case 'fall': if (isPoint(m.push, 3)) this.#others(player, { type: 'fall', id: player.id, push: m.push, by: Number(m.by) || 0 }); break;
      case 'finish': if (!player.finished && Number.isFinite(m.time) && m.time > 0) { player.finished = m.time; this.#others(player, { type: 'finish', id: player.id, time: m.time }); this.firstFinish ||= performance.now(); this.#plan(); } break;
    }
  }

  #enter(player, m) {
    if (this.players.has(player.id)) return;
    if (this.players.size >= PLAYERS) { player.connection.send({ type: 'full' }); return; }
    const taken = [...this.players.values()].map((p) => p.look.bike);
    let bike = Math.min(Math.max(Math.trunc(Number(m.bike)) || 0, 0), BIKES - 1);
    // Riders with the same colours would be impossible to tell apart.
    while (taken.includes(bike)) bike = (bike + 1) % BIKES;
    player.look = { bike, sex: m.sex === 'man' ? 'man' : 'woman', name: cleanName(m.name, NAME_LENGTH) };
    this.players.set(player.id, player);
    player.connection.delay = DELAYS[this.delay];
    this.log(`Player ${player.id} joined (${this.players.size}/${PLAYERS})`);
    this.#plan();
  }

  /** To everyone in the race; people waiting in the lobby have no use for it. */
  #all(message) { for (const p of this.players.values()) if (p.racing) p.connection.send(message); }
  #others(player, message) { for (const p of this.players.values()) if (p !== player && p.racing) p.connection.send(message); }

  #lobby() {
    const players = [...this.players.values()].map((p) => ({ id: p.id, bike: p.look.bike, name: p.look.name, ready: p.ready, racing: this.#riding(p), voice: p.voice }));
    const wait = this.deadline ? Math.max(this.deadline - performance.now(), 1) : 0;
    for (const p of this.players.values()) p.connection.send({ type: 'lobby', players, you: p.id, wait, delay: this.delay });
  }

  /** Still on the way to the finish, as far as anyone can tell. */
  #riding(p) {
    const now = performance.now();
    return p.racing && !p.finished && now - p.seen < SILENT * 1000 && !(this.firstFinish && now - this.firstFinish > LAST_CALL * 1000);
  }

  /** Starts once everyone is ready. With two ready and nobody still riding, the others get a little time and are then left out. */
  #plan() {
    clearTimeout(this.timer);
    const list = [...this.players.values()], ready = list.filter((p) => p.ready), now = performance.now();
    if (ready.length < 2 || list.some((p) => this.#riding(p))) this.deadline = 0;
    else if (ready.length === list.length || (this.deadline && now >= this.deadline)) { this.deadline = 0; this.#lobby(); this.#start(ready, list.filter((p) => !p.ready)); return; } else this.deadline ||= now + READY_WAIT * 1000;
    this.#lobby();
    // Look again: time passes, and riders fall silent, without any message.
    if (ready.length) this.timer = setTimeout(() => this.#plan(), 1000);
  }

  #start(list, rest) {
    for (const p of rest) { if (p.racing) p.connection.send({ type: 'over' }); p.racing = false; }
    this.startAt = performance.now() + LEAD_IN; this.firstFinish = 0;
    const track = pickTrack(this.recent);
    this.recent = [...this.recent, track].slice(-2);
    list.forEach((p, slot) => { Object.assign(p, { slot, ready: false, racing: true, seen: this.startAt, history: [], hits: [], hitId: 0, lastKick: -9, kick: null, counter: -9, finished: 0 }); });
    for (const p of list) p.connection.send({ type: 'start', at: this.startAt, you: p.id, track, riders: list.map((q) => ({ id: q.id, slot: q.slot, ...q.look })) });
    this.log(`Race started with ${list.length} riders`);
  }

  #state(player, list) {
    const s = unpackState(list), last = player.history.at(-1);
    // Leftovers from the previous race carry its clock.
    if (!s || Math.abs(s.t - this.worldTime) > 2 || (last && s.t <= last.t)) return;
    player.history.push(s); player.seen = performance.now();
    while (player.history[0].t < s.t - HISTORY) player.history.shift();
    player.hits = player.hits.filter((h) => h.id > s.hit);
    this.#others(player, { type: 's', id: player.id, v: list });
  }

  /**
   * The kicker says a boot landed. Wait until the victim's own update for that
   * moment has arrived, then compare where both bikes really were.
   */
  #claim(player, m) {
    const target = this.players.get(m.target);
    if (!target?.racing || target === player || !Object.hasOwn(ZONE_DAMAGE, m.zone) || !isPoint(m.at, 3) || !isPoint(m.push, 3) || !Number.isFinite(m.t) || !Number.isFinite(m.power)) return;
    if (Math.abs(m.t - this.worldTime) > 1) return;
    this.stats.claims++;
    const started = performance.now(), judge = () => {
      if (!this.players.has(target.id) || !target.racing) return;
      if ((target.history.at(-1)?.t ?? 0) < m.t && performance.now() - started < WAIT_FOR_PROOF) { setTimeout(judge, 8); return; }
      const refused = this.#refuse(player, target, m);
      if (refused) {
        // Whoever kicks back in time also hits harder.
        if (refused === 'countered') target.counter = m.t;
        this.stats.refused[refused] = (this.stats.refused[refused] || 0) + 1;
        this.#all({ type: 'refused', by: player.id, target: target.id, side: m.side === 1 ? 1 : -1, reason: refused });
        return;
      }
      player.lastKick = m.t; this.stats.hits++;
      const damage = DUEL_DAMAGE * ZONE_DAMAGE[m.zone] * Math.max(Math.min(Math.max(m.power, KICK_FORCE.poor), 1.7 * KICK_FORCE.perfect), m.t - player.counter < 1 ? KICK_FORCE.counter : 0);
      const hit = { id: ++target.hitId, damage };
      const left = target.history.at(-1).balance - target.hits.reduce((sum, h) => sum + h.damage, 0) - damage;
      target.hits.push(hit);
      this.#all({ type: 'hit', by: player.id, target: target.id, hit: hit.id, damage, ko: left <= 0, zone: m.zone, at: m.at, push: m.push });
    };
    judge();
  }

  #refuse(player, target, { t }) {
    const a = sampleHistory(player.history, t), b = sampleHistory(target.history, t);
    if (!a || !b) return 'unknown';
    if (t - player.lastKick < KICK_GAP) return 'too soon';
    if (STATES[a.state] !== 'ride' || STATES[b.state] !== 'ride' || b.safe) return 'not riding';
    if (Math.hypot(a.x - b.x, a.z - b.z) > KICK_RANGE || Math.abs(a.y - b.y) > 2) return 'out of reach';
    // The other rider kicked back between the start of this kick and its landing, towards the right side.
    // Quick kicks: by the time this one is judged, the next may have started.
    const mine = player.kick && (player.kick.t > t ? player.kick.before : player.kick.t), answer = target.kick, side = (a.x - b.x) * (1 - 2 * (b.qy * b.qy + b.qz * b.qz)) + (a.z - b.z) * 2 * (b.qx * b.qz - b.qw * b.qy);
    return mine && answer && answer.t > mine && answer.t <= t && side * answer.side > 0 ? 'countered' : '';
  }
}
