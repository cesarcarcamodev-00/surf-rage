import { isPoint, sampleHistory, unpackState } from '../src/Helpers/NetHelpers.js';
import { pickTrack } from '../src/tracks.js';
import { KICK_FORCE } from '../src/skills.js';
import { DELAYS, DUEL_DAMAGE, KICK_RANGE, KICK_WAIT, PLAYERS, START_TIME, STATES, ZONE_DAMAGE } from '../src/net/rules.js';

const LEAD_IN = 5200, HISTORY = 1.2, WAIT_FOR_PROOF = 220;

/** One two-player race: who is in, when it starts, and whether kicks really landed. */
export class Race {
  constructor(log = () => {}) { this.players = new Map(); this.nextId = 1; this.delay = 'none'; this.startAt = 0; this.log = log; this.recent = []; this.stats = { claims: 0, hits: 0, refused: {} }; }

  get worldTime() { return START_TIME + (performance.now() - this.startAt) / 1000; }

  join(connection) {
    const player = { id: this.nextId++, connection, look: null, ready: false, history: [], hits: [], hitId: 0, lastKick: -9, kick: null, counter: -9, finished: 0 };
    connection.delay = DELAYS[this.delay];
    return player;
  }

  leave(player) {
    if (!this.players.delete(player.id)) return;
    this.log(`Player ${player.id} left`);
    this.#all({ type: 'left', id: player.id });
    this.#lobby();
  }

  receive(player, m) {
    if (m.type === 'ping') { player.connection.send({ type: 'pong', c: m.c, s: performance.now() }); return; }
    if (m.type === 'join') { this.#enter(player, m); return; }
    if (!this.players.has(player.id)) return;
    switch (m.type) {
      case 'delay': if (Object.hasOwn(DELAYS, m.value)) { this.delay = m.value; for (const p of this.players.values()) p.connection.delay = DELAYS[m.value]; this.#lobby(); } break;
      case 'ready': player.ready = true; this.#lobby(); this.#start(); break;
      case 's': this.#state(player, m.v); break;
      case 'kick': if (Math.abs(m.side) === 1 && Number.isFinite(m.t)) { if (Math.abs(m.t - this.worldTime) < 1) player.kick = { t: m.t, side: m.side }; this.#others(player, { type: 'kick', id: player.id, side: m.side, t: m.t }); } break;
      case 'miss': if (Math.abs(m.side) === 1) this.#others(player, { type: 'miss', id: player.id, side: m.side }); break;
      case 'claim': this.#claim(player, m); break;
      case 'fall': if (isPoint(m.push, 3)) this.#others(player, { type: 'fall', id: player.id, push: m.push, by: Number(m.by) || 0 }); break;
      case 'finish': if (!player.finished && Number.isFinite(m.time) && m.time > 0) { player.finished = m.time; this.#others(player, { type: 'finish', id: player.id, time: m.time }); } break;
    }
  }

  #enter(player, m) {
    if (this.players.has(player.id)) return;
    if (this.players.size >= PLAYERS) { player.connection.send({ type: 'full' }); return; }
    player.look = { bike: Math.min(Math.max(Math.trunc(Number(m.bike)) || 0, 0), 7), sex: m.sex === 'man' ? 'man' : 'woman' };
    player.ready = true;
    this.players.set(player.id, player);
    player.connection.delay = DELAYS[this.delay];
    this.log(`Player ${player.id} joined (${this.players.size}/${PLAYERS})`);
    this.#lobby(); this.#start();
  }

  #all(message) { for (const p of this.players.values()) p.connection.send(message); }
  #others(player, message) { for (const p of this.players.values()) if (p !== player) p.connection.send(message); }

  #lobby() { const list = [...this.players.values()]; this.#all({ type: 'lobby', players: list.length, ready: list.filter((p) => p.ready).length, delay: this.delay }); }

  #start() {
    const list = [...this.players.values()];
    if (list.length < PLAYERS || !list.every((p) => p.ready)) return;
    this.startAt = performance.now() + LEAD_IN;
    const track = pickTrack(this.recent);
    this.recent = [...this.recent, track].slice(-2);
    list.forEach((p, slot) => { Object.assign(p, { slot, ready: false, history: [], hits: [], hitId: 0, lastKick: -9, kick: null, counter: -9, finished: 0 }); });
    for (const p of list) p.connection.send({ type: 'start', at: this.startAt, you: p.id, track, riders: list.map((q) => ({ id: q.id, slot: q.slot, ...q.look })) });
    this.log('Race started');
  }

  #state(player, list) {
    const s = unpackState(list), last = player.history.at(-1);
    // Leftovers from the previous race carry its clock.
    if (!s || Math.abs(s.t - this.worldTime) > 2 || (last && s.t <= last.t)) return;
    player.history.push(s);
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
    if (!target || target === player || !Object.hasOwn(ZONE_DAMAGE, m.zone) || !isPoint(m.at, 3) || !isPoint(m.push, 3) || !Number.isFinite(m.t) || !Number.isFinite(m.power)) return;
    if (Math.abs(m.t - this.worldTime) > 1) return;
    this.stats.claims++;
    const started = performance.now(), judge = () => {
      if (!this.players.has(target.id)) return;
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
    if (t - player.lastKick < KICK_WAIT * 0.9) return 'too soon';
    if (STATES[a.state] !== 'ride' || STATES[b.state] !== 'ride' || b.safe) return 'not riding';
    if (Math.hypot(a.x - b.x, a.z - b.z) > KICK_RANGE || Math.abs(a.y - b.y) > 2) return 'out of reach';
    // The other rider kicked back between the start of this kick and its landing, towards the right side.
    const mine = player.kick, answer = target.kick, side = (a.x - b.x) * (1 - 2 * (b.qy * b.qy + b.qz * b.qz)) + (a.z - b.z) * 2 * (b.qx * b.qz - b.qw * b.qy);
    return mine && answer && answer.t > mine.t && answer.t <= t && side * answer.side > 0 ? 'countered' : '';
  }
}
