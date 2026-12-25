import { Vector3 } from 'three';
import { packState, unpackState } from '../Helpers/NetHelpers.js';
import { SEND_RATE, START_TIME, STATES } from './rules.js';
import { Puppet } from './puppet.js';
import { networkThread } from './thread.js';

const _inv = new Vector3();

/** Connection to the race server: shared clock, own updates out, the other riders in. */
export class NetLink {
  /** on: { lobby, start, left, lost, refused, signal } */
  constructor(game, look, on) {
    Object.assign(this, { game, look, on });
    this.puppets = new Map(); this.offset = null; this.ping = 0; this.sendClock = 0; this.hitId = 0; this.racing = false;
    this.code = URL.createObjectURL(new Blob([`(${networkThread})()`], { type: 'text/javascript' }));
    this.thread = new Worker(this.code);
    this.thread.onmessage = ({ data }) => { this.thread.postMessage('next'); for (const m of data) if (!this.left) this.#receive(m); };
    this.thread.postMessage({ open: `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/race`, hello: JSON.stringify({ type: 'join', ...look }) });
  }

  send(message) { this.thread.postMessage({ send: JSON.stringify(message) }); }
  leave() { if (!this.left) { this.left = true; this.thread.postMessage('close'); } }

  // ---- Clock ---------------------------------------------------------------

  /** Small corrections only while racing, so the clock never visibly jumps. */
  #setClock({ offset, ping }) {
    this.offset = this.offset === null || !this.racing || this.game.state !== 'race' ? offset : this.offset + Math.max(Math.min(offset - this.offset, 4), -4);
    this.ping = ping;
  }

  /** Seconds since the start signal; negative during the countdown. */
  get raceClock() { return (performance.timeOrigin + performance.now() + (this.offset || 0) - this.startAt) / 1000; }
  get worldTime() { return START_TIME + this.raceClock; }

  // ---- Messages ------------------------------------------------------------

  #receive(m) {
    const { game } = this, puppet = this.puppets.get(m.id), me = game.player;
    switch (m.type) {
      case 'open': this.joined = true; URL.revokeObjectURL(this.code); break;
      case 'closed': this.leave(); this.on.lost(this.joined); break;
      case 'clock': this.#setClock(m); break;
      case 'lobby': this.on.lobby(m); break;
      case 'full': this.on.lobby({ full: true }); this.leave(); break;
      case 'start': this.startAt = m.at; this.you = m.you; this.hitId = 0; this.racing = true; this.on.start(m.riders, m.you, m.track); break;
      case 'signal': this.on.signal(m.from, m.data); break;
      case 'over': this.endRace(); break;
      case 's': { const s = puppet && unpackState(m.v); if (s) puppet.receive(s, game.time); break; }
      case 'kick': if (puppet) puppet.racer.showKick(m.side, game.time - m.t); break;
      case 'miss': if (puppet) game.events.push({ type: 'miss', racer: puppet.racer, side: m.side }); break;
      case 'fall': if (puppet) puppet.racer.knockOff(new Vector3(...m.push), m.by === this.you ? me : null, undefined, true); break;
      case 'finish': if (puppet) { puppet.racer.finished = m.time; game.addFinisher(puppet.racer); } break;
      case 'left': if (puppet) { this.puppets.delete(m.id); puppet.racer.puppet = null; this.on.left(puppet.racer); } break;
      case 'hit': this.#hit(m); break;
      case 'refused':
        if (m.by === this.you) { this.on.refused(m.reason); if (m.reason === 'countered') { const by = this.puppets.get(m.target)?.racer; if (by && me.riding) me.countered(by); } }
        else if (m.target === this.you && m.reason === 'countered' && this.puppets.has(m.by)) game.events.push({ type: 'counter', racer: me, target: this.puppets.get(m.by).racer });
        else if (m.target === this.you && this.puppets.has(m.by)) game.events.push({ type: 'miss', racer: this.puppets.get(m.by).racer, side: m.side });
        break;
    }
  }

  /** The server has ruled that a kick landed. */
  #hit(m) {
    const mine = m.target === this.you, target = mine ? this.game.player : this.puppets.get(m.target)?.racer, by = m.by === this.you ? this.game.player : this.puppets.get(m.by)?.racer;
    if (!target || !by) return;
    if (mine) this.hitId = m.hit; else if (m.ko) this.puppets.get(m.target).clear = m.hit;
    target.takeHit(by, { ...m, at: target.toWorld(new Vector3(...m.at)), push: new Vector3(...m.push), confirmed: true, seen: by === this.game.player });
  }

  // ---- Racing --------------------------------------------------------------

  addPuppet(racer, id) { const p = new Puppet(racer, id, this.game.ocean); racer.puppet = p; this.puppets.set(id, p); }

  endRace() { for (const p of this.puppets.values()) p.racer.puppet = null; this.puppets.clear(); this.racing = false; }

  kicked(side) { this.send({ type: 'kick', side, t: this.game.time }); }
  missed(side) { this.send({ type: 'miss', side }); }

  /** Own boot touched a rival on this screen. The point is sent in the victim's bike space, so delay cannot shift it. */
  claim(target, side, { zone, at, push, power }) {
    const local = target.toLocal(_inv.copy(at));
    this.send({ type: 'claim', target: target.puppet.id, t: this.game.time, side, zone, at: local.toArray(), push: push.toArray(), power });
  }

  fell(push, by) { this.send({ type: 'fall', push: push.toArray(), by: by?.puppet?.id || 0 }); }
  finished(time) { this.send({ type: 'finish', time }); }

  /** Sends the own bike at a steady rate. */
  update(dt) {
    if (!this.racing) return;
    this.sendClock += dt;
    if (this.sendClock < 1 / SEND_RATE - 0.002) return;
    this.sendClock = Math.min(this.sendClock - 1 / SEND_RATE, 1 / SEND_RATE);
    const r = this.game.player, { pos, quat: q, vel, omega: o } = r, c = r.rider.center;
    this.send({ type: 's', v: packState({
      t: this.game.time, x: pos.x, y: pos.y, z: pos.z, qx: q.x, qy: q.y, qz: q.z, qw: q.w, vx: vel.x, vy: vel.y, vz: vel.z, ox: o.x, oy: o.y, oz: o.z,
      steer: r.input.steer, throttle: r.input.throttle, boosting: Number(!!r.boosting), balance: r.balance, state: STATES.indexOf(r.state), safe: Number(r.invuln > 0),
      dist: r.dist, air: r.airTime, wet: r.wet, hit: this.hitId, cx: c.x, cy: c.y, cz: c.z,
    }) });
  }
}
