import { Quaternion, Vector3 } from 'three';
import { clamp } from '../Helpers/MathHelpers.js';
import { STATES } from './rules.js';

const UP = new Vector3(0, 1, 0), LONGEST = 0.6;
const _v = new Vector3(), _q = new Quaternion(), _p = new Vector3();

/**
 * A bike ridden on another device. Between updates it carries on along its
 * last known path, riding the same waves, and glides into every correction.
 */
export class Puppet {
  constructor(racer, id, ocean) {
    Object.assign(this, { racer, id, ocean });
    this.last = null; this.clear = 0; this.steer = 0;
    this.error = new Vector3(); this.twist = new Quaternion(); this.push = new Vector3();
    this.setPos = new Vector3(); this.setVel = new Vector3(); this.center = new Vector3();
  }

  /** Where the bike should be at world time t. */
  #predict(t) {
    const s = this.last, age = clamp(t - s.t, 0, LONGEST), turn = s.air > 0.1 ? 0 : clamp(s.oy * age, -0.9, 0.9);
    // Half the turn gives the average heading over the gap.
    _v.set(s.vx, 0, s.vz).applyAxisAngle(UP, turn / 2);
    _p.set(s.x + _v.x * age, 0, s.z + _v.z * age);
    if (s.air > 0.1) _p.y = Math.max(s.y + s.vy * age - 4.905 * age * age, this.ocean.height(_p.x, _p.z, t) - 0.3);
    else _p.y = this.ocean.height(_p.x, _p.z, t) + s.ride;
    _q.setFromAxisAngle(UP, turn);
    this.setVel.set(s.vx, s.vy, s.vz).applyQuaternion(_q);
    _q.multiply(s.quat);
  }

  receive(s, now) {
    const r = this.racer;
    if (this.last && s.t <= this.last.t) return;
    s.ride = s.y - this.ocean.height(s.x, s.z, s.t);
    s.quat = new Quaternion(s.qx, s.qy, s.qz, s.qw).normalize();
    const first = !this.last;
    this.last = s;
    this.#predict(now);
    // Keep drawing the bike where it was and let the difference fade.
    this.error.subVectors(r.pos, _p);
    this.twist.copy(r.quat).multiply(_q.conjugate());
    const moved = this.error.length() > 7;
    if (first || moved) { this.error.set(0, 0, 0); this.twist.identity(); r.pos.copy(_p); r.prevPos.copy(_p); }
    Object.assign(r, { balance: s.balance, dist: s.dist, airTime: s.air, wet: s.wet, boost: s.boosting ? 50 : 30, boosting: !!s.boosting });
    r.input.throttle = s.throttle; this.steer = s.steer;
    if (s.safe) r.invuln = 0.2;
    // Updates sent before the last knock-off reached them still say "riding".
    const state = STATES[s.state];
    if (s.hit < this.clear) return;
    if (state === 'fallen') {
      this.center.set(s.cx, s.cy, s.cz);
      if (r.riding) r.knockOff(_v.copy(r.X).multiplyScalar(2).setY(1.4).clone(), null, undefined, true);
    } else if (r.state === 'fallen' && moved) { r.state = 'ride'; r.rider.recover(); } else if (r.state === 'fallen') { r.state = 'mount'; r.timer = 0.75; r.rider.savePose(); }
  }

  /** Replaces the physics step. */
  step(dt, time) {
    const r = this.racer;
    r.prevPos.copy(r.pos); r.prevQuat.copy(r.quat);
    if (!this.last) return;
    const fade = Math.exp(-9 * dt);
    this.error.addScaledVector(this.push, dt).multiplyScalar(fade);
    this.push.multiplyScalar(Math.exp(-5 * dt));
    this.twist.slerp(_identity, 1 - fade);
    this.#predict(time);
    r.pos.copy(_p).add(this.error); r.quat.copy(this.twist).multiply(_q).normalize();
    r.vel.lerp(this.setVel.add(this.push), 1 - Math.exp(-30 * dt));
    r.omega.set(this.last.ox, this.last.oy, this.last.oz);
    r.input.steer += (this.steer - r.input.steer) * (1 - Math.exp(-12 * dt));
    r.syncAxes();
    this.setPos.copy(r.pos); this.setVel.copy(r.vel);
  }

  /** Collisions here only guess at the other bike's reaction, until its own device reports it. */
  afterCollisions() {
    this.error.add(_v.subVectors(this.racer.pos, this.setPos)).clampLength(0, 3);
    this.push.add(_v.subVectors(this.racer.vel, this.setVel)).clampLength(0, 8);
  }

  /** Draws the swimmer towards where their own device sees them. */
  pullRider(dt) {
    if (STATES[this.last?.state] !== 'fallen' || this.last.hit < this.clear) return;
    const { rider } = this.racer, shift = _v.subVectors(this.center, rider.center).multiplyScalar(1 - Math.exp(-3 * dt));
    for (const n of rider.body.names) { rider.joints[n].add(shift); rider.prev[n].add(shift); }
  }
}
const _identity = new Quaternion();
