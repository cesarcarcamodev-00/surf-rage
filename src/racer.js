import * as THREE from 'three';
import { clamp, damp, lerp, smoothstep, wrapAngle } from './Helpers/MathHelpers.js';
import { createBike } from './bike.js';
import { applyImpulse, collide } from './Helpers/PhysicsHelpers.js';
import { KICK_WAIT, ZONE_DAMAGE } from './net/rules.js';
import { Rider } from './rider.js';
import { CONES } from './tracks.js';
import { COUNTER_COST, DRIFT, driftBurst, driftCharge, gradeKick, KICK_FORCE } from './skills.js';

const V = THREE.Vector3;
const MASS = 380, INERTIA = new V(340, 360, 95), GRAVITY = 9.81;
const THRUST = 5600, DRAG = THRUST / (31 * 31);
/** Extra drag among floating leaves, as a share of the normal drag. */
const LILY_DRAG = 2;
const HULL_POINTS = [];
for (const [z, w, y] of [[-1.4, 0.44, -0.24], [-0.5, 0.48, -0.3], [0.45, 0.46, -0.3], [1.35, 0.24, -0.08]]) {
  for (const s of [-1, 0, 1]) HULL_POINTS.push(new V(s * w, y + Math.abs(s) * 0.08, z));
}
const BUOYANCY = (MASS * GRAVITY) / HULL_POINTS.length / 0.24;
// Seconds into a kick: last moment to pick a target, end of the leg's reach, back on the footrest.
const KICK_HIT = 0.225, KICK_REACH = 0.4, KICK_END = 0.66;
/** Seconds into a kick from which the other leg may follow. */
const KICK_SWAP = 0.5;
/** Balance point of bike and rider together, above the bike's origin. In the air everything turns about it. */
const BALANCE_Y = 0.4;
/** How deep a hull point may sink into a ramp's deck before it counts as having hit the side. */
const DECK = 0.5;
/** Sideflips: least slant across the ramp (sine), seconds after leaving it to begin, shortest flight, and turning speed in rad/s. */
const FLIP = { slant: 0.16, begin: 0.45, flight: 0.95, spin: 4.6, most: 7.5 };

const _c = new V(), _r = new V(), _p = new V(), _v = new V(), _f = new V(), _t = new V(), _n = new V(), _q = new THREE.Quaternion(), _w = {}, _m = new THREE.Matrix4(), _aim = new V();

/**
 * Leaving the track. Past the cones by `margin` metres is off course; back between them is on it again.
 * The first `free` seconds show nothing, then `limit` seconds run down before the bike is put back. On the track that time returns.
 * Coming back `skip` metres further along the lap than the bike rode out there is a shortcut, which puts it back at once.
 * The clock stands still for `shoved` seconds after being kicked or thrown off.
 */
export const OFF_COURSE = { margin: 5, free: 1, limit: 3, skip: 30, shoved: 2 };

export class Racer {
  constructor(index, scene, world) {
    this.index = index; this.world = world;
    this.model = createBike();
    this.rider = new Rider(scene);
    scene.add(this.model.group);
    this.pos = new V(); this.vel = new V(); this.quat = new THREE.Quaternion(); this.omega = new V(); // omega is in bike space
    this.prevPos = new V(); this.prevQuat = new THREE.Quaternion();
    this.X = new V(1, 0, 0); this.Y = new V(0, 1, 0); this.Z = new V(0, 0, 1);
    this.mass = MASS; this.inertia = INERTIA; this.stun = 0;
    this.lastVel = new V(); this.accel = new V();
    this.input = { throttle: 0, brake: 0, steer: 0, boost: false };
    this.wake = { x: 0, z: 0, px: 0, pz: 0, hx: 0, hz: 0, fx: 0, fz: 1, push: 0, foam: 0, lift: 1 };
    this.matrix = new THREE.Matrix4();
    /** Smoothed position for everything that is drawn, as opposed to `pos` used by the physics. */
    this.view = this.model.group.position;
    /** Set while another device rides this bike; see net/puppet.js. */
    this.puppet = null; this.slot = index; this.damp = 0.4;
  }

  setPreset(preset, isPlayer) {
    Object.assign(this, { name: isPlayer ? 'YOU' : preset.name, color: preset.a, isPlayer });
    this.model.setColors(preset.a, preset.b, preset.flag);
    this.rider.setBody(preset.sex);
    this.rider.setColors(preset.a, preset.b, preset.skin, preset.hair, preset.eyes || '#5a3a22');
  }

  place(s, lane) {
    const { course, ocean } = this.world, t = course.tangentAt(s);
    course.at(s, lane, this.pos);
    this.pos.y = ocean.height(this.pos.x, this.pos.z, this.world.time) + 0.15;
    this.quat.setFromAxisAngle(_n.set(0, 1, 0), Math.atan2(t.x, t.z));
    this.vel.set(0, 0, 0); this.omega.set(0, 0, 0); this.lastVel.set(0, 0, 0);
    this.prevPos.copy(this.pos); this.prevQuat.copy(this.quat);
    this.courseIndex = course.nearest(this.pos.x, this.pos.z).index;
    this.syncAxes();
  }

  reset(s, lane) {
    this.place(s, lane);
    Object.assign(this, { dist: s, lap: 1, balance: 100, boost: this.isPlayer ? 25 : 45, state: 'ride', timer: 0, kick: null, kickCooldown: 0, airTime: 0, offRamp: 9, launch: 0, flip: { dir: 0, turned: 0, goal: 0, done: 0 }, wet: 1, finished: 0, offTime: 0, stuck: 0, protect: 0, kos: 0, upside: 0, slam: 0, sore: 0, boosting: false, lateral: 0, power: 1, invuln: 0, stun: 0, attack: null, drift: { held: 0, side: 0 }, burst: 0, out: null, away: 0, shoved: 0 });
    this.rider.recover();
    this.input.throttle = this.input.brake = this.input.steer = 0;
  }

  syncAxes() {
    this.X.set(1, 0, 0).applyQuaternion(this.quat);
    this.Y.set(0, 1, 0).applyQuaternion(this.quat);
    this.Z.set(0, 0, 1).applyQuaternion(this.quat);
  }

  get speed() { return this.vel.dot(this.Z); }
  get riding() { return this.state === 'ride'; }
  toWorld(point) { return point.applyMatrix4(this.matrix); }
  toLocal(point) { return point.applyMatrix4(_m.copy(this.matrix).invert()); }

  /** Rigid body step: buoyancy, planing lift, hull drag and jet thrust at real hull points. */
  step(dt) {
    const { ocean, terrain, world, time } = this.world, input = this.input, manned = this.state === 'ride';
    if (this.puppet) { this.puppet.step(dt, time); return; }
    this.prevPos.copy(this.pos); this.prevQuat.copy(this.quat);
    this.syncAxes();
    const force = _f.set(0, -MASS * GRAVITY, 0), torque = _t.set(0, 0, 0);
    let submerged = 0, onRamp = false, worst = 0;
    const speed = this.speed, plane = clamp(Math.abs(speed) / 26, 0, 1.2);
    const wAng = this.omega.clone().applyQuaternion(this.quat);
    let nozzleWet = false;
    // Above the deck a ramp only pushes up. From beside or below its walls stop the bike, see hitRamp.
    const deck = world.rampAt(this.pos.x, this.pos.z), above = deck && this.pos.y > deck.y - 0.1;
    for (let i = 0; i < HULL_POINTS.length; i++) {
      _r.copy(HULL_POINTS[i]).applyQuaternion(this.quat);
      _p.copy(this.pos).add(_r);
      _v.crossVectors(wAng, _r).add(this.vel);
      ocean.sample(_p.x, _p.z, time, _w);
      const depth = _w.h - _p.y;
      let fx = 0, fy = 0, fz = 0;
      if (depth > 0) {
        submerged++;
        if (i < 3) nozzleWet = true;
        const rel = _v.y - _w.vy, soak = Math.min(depth / 0.12, 1);
        // Entering water resists far more than leaving it.
        const damping = rel < 0 ? 250 + 55 * Math.min(-rel, 12) : 170;
        const lift = BUOYANCY * Math.min(depth, 0.95) * (1 + plane * 0.35);
        fy = Math.max(lift - damping * rel * soak, -200);
        fx = -_w.sx * lift * 0.65; fz = -_w.sz * lift * 0.65;
        if (rel < worst) worst = rel;
      }
      const ground = terrain.heightAt(_p.x, _p.z) - _p.y;
      if (ground > 0) {
        fy += Math.max(16000 * Math.min(ground, 0.6) - 1300 * _v.y, 0);
        fx -= _v.x * 95; fz -= _v.z * 95;
        this.grounded = 0.2;
      }
      const ramp = world.rampAt(_p.x, _p.z);
      if (ramp) {
        const pen = ramp.y - _p.y;
        if (pen > 0 && (above || pen < DECK)) {
          _n.set(-ramp.slope * ramp.tx, 1, -ramp.slope * ramp.tz).normalize();
          const push = Math.max(15000 * Math.min(pen, 0.8) - 1000 * _v.dot(_n), 0);
          fx += _n.x * push * 0.85; fy += _n.y * push; fz += _n.z * push * 0.85;
          onRamp = true; this.launch = this.X.x * ramp.tx + this.X.z * ramp.tz;
        }
      }
      force.x += fx; force.y += fy; force.z += fz;
      torque.x += _r.y * fz - _r.z * fy; torque.y += _r.z * fx - _r.x * fz; torque.z += _r.x * fy - _r.y * fx;
    }
    const wet = clamp((submerged / HULL_POINTS.length) * 2.2, 0, 1);
    this.wet = wet;
    this.grounded = Math.max((this.grounded || 0) - dt, 0);
    const flying = submerged === 0 && !onRamp;
    if (onRamp) this.offRamp = 0; else this.offRamp += dt;
    if (flying) this.airTime += dt;
    else {
      if (this.airTime > 0.22 && submerged) { this.slam = Math.max(this.slam, clamp(-worst / 8, 0.15, 1.6)); this.landedAir = this.airTime; this.#landFlip(); }
      if (submerged) this.airTime = 0;
    }

    const latV = this.vel.dot(this.X);
    this.lateral = latV;
    const throttle = manned ? input.throttle : 0;
    const spending = manned && input.boost && this.boost > 0 && throttle > 0;
    if (spending) this.boost = Math.max(this.boost - 27 * dt, 0);
    this.burst = manned ? Math.max(this.burst - dt, 0) : 0;
    this.boosting = spending || (this.burst > 0 && throttle > 0);
    const sliding = this.drift.held > DRIFT.slide;
    if (nozzleWet || onRamp) {
      const thrust = THRUST * throttle * this.power * (this.boosting ? (spending && this.burst > 0 ? 1.95 : 1.6) : 1) - (manned ? input.brake : 0) * (speed > 0 ? 3600 : 1700);
      force.addScaledVector(this.Z, thrust);
      torque.addScaledVector(this.X, -thrust * 0.1); // Bow lifts under power.
    }
    if (wet > 0) {
      // Floating leaves hold the hull back; a boost pushes through most of it.
      if (this.world.world.inLilies(this.pos.x, this.pos.z)) force.addScaledVector(this.Z, -DRAG * LILY_DRAG * speed * Math.abs(speed) * wet * (this.boosting ? 0.35 : 1));
      force.addScaledVector(this.Z, -(DRAG * speed * Math.abs(speed) + 25 * speed + (manned ? 0 : 260 * speed)) * wet);
      const grip = !manned ? 1.2 : sliding ? 1.9 : 2.9;
      force.addScaledVector(this.X, -MASS * grip * latV * wet);
      // A drift carries its speed round the bend: most of what the slide scrubs off drives the bike on.
      if (sliding && speed > 5) force.addScaledVector(this.Z, MASS * grip * wet * Math.min((latV * latV) / speed, 7) * 0.85);
    } else force.addScaledVector(this.vel, -0.35 * this.vel.length());

    // Torques below act in bike space.
    _q.copy(this.quat).conjugate();
    torque.applyQuaternion(_q);
    // A stunned rider fights the bars for a moment.
    const wobble = this.stun * Math.sin(time * 13 + this.index * 2);
    const steer = manned ? clamp(input.steer * (1 - this.stun * 0.45) + wobble * 0.5, -1, 1) : 0;
    const authority = smoothstep(0.5, 9, Math.abs(speed)) * (0.35 + 0.65 * Math.max(throttle, 0.45)) * (speed < -0.5 ? -1 : 1);
    const wantYaw = (sliding ? 0.38 : 1) * steer * lerp(1.7, 1.12, smoothstep(8, 32, speed)) * authority + steer * 0.35 * throttle;
    if (flying) this.#airTorque(dt, torque, steer, manned);
    else {
      torque.y += (wantYaw - this.omega.y) * INERTIA.y * (5.5 * wet + 0.35);
      // Rider leans into the turn; the hull banks with them.
      const wantRoll = -steer * 0.5 * smoothstep(3, 20, speed);
      const upLocal = _n.set(0, 1, 0).applyQuaternion(_q), roll = Math.atan2(upLocal.x, upLocal.y);
      // upLocal.x > 0 means the left side is raised.
      torque.z += (wantRoll - roll) * INERTIA.z * (24 * wet + 7) - this.omega.z * INERTIA.z * (5 * wet + 2.4);
      const pitch = Math.atan2(upLocal.z, upLocal.y); // > 0: nose up
      const wantPitch = wet > 0 ? 0.03 : clamp(this.vel.y * 0.035, -0.28, 0.3) + (manned ? (input.brake - 0.0) * 0.35 : 0);
      torque.x += (pitch - wantPitch) * INERTIA.x * (3 * wet + 6 * (1 - wet)) - this.omega.x * INERTIA.x * (2.6 * wet + 2.4);
    }

    this.vel.addScaledVector(force, dt / MASS);
    this.omega.x += (torque.x / INERTIA.x) * dt; this.omega.y += (torque.y / INERTIA.y) * dt; this.omega.z += (torque.z / INERTIA.z) * dt;
    const om = this.omega.length();
    if (om > 9) this.omega.multiplyScalar(9 / om);
    this.pos.addScaledVector(this.vel, dt);
    if (om > 1e-6) {
      if (flying) _c.set(0, BALANCE_Y, 0).applyQuaternion(this.quat);
      _q.setFromAxisAngle(_n.copy(this.omega).divideScalar(this.omega.length()), this.omega.length() * dt); this.quat.multiply(_q).normalize();
      if (flying) this.pos.add(_c).sub(_n.set(0, BALANCE_Y, 0).applyQuaternion(this.quat));
    }

    this.upside = this.Y.y < 0.1 && wet > 0 ? this.upside + dt : 0;
  }

  /** Turning in the air: the spin from the ramp carries on, the rider only helps the bike level, or throws it into a sideflip. */
  #airTorque(dt, torque, steer, manned) {
    const up = _n.set(0, 1, 0).applyQuaternion(_q), o = this.omega, f = this.flip;
    if (!manned) { f.dir = 0; torque.addScaledVector(_c.set(o.x * INERTIA.x, o.y * INERTIA.y, o.z * INERTIA.z), -0.3); return; }
    const flight = (this.vel.y + Math.sqrt(Math.max(this.vel.y * this.vel.y + 2 * GRAVITY * (this.pos.y - 0.2), 0))) / GRAVITY;
    const roll = Math.atan2(up.x, up.y), push = -steer;
    if (!f.dir && this.isPlayer && this.offRamp < FLIP.begin && Math.abs(push) > 0.6 && push * this.launch > 0 && Math.abs(this.launch) > FLIP.slant && flight > FLIP.flight) {
      f.dir = Math.sign(push); f.turned = f.dir * roll; f.goal = Math.PI * 2;
    }
    if (f.dir) {
      f.turned += f.dir * o.z * dt;
      // Holding on adds another turn when there is time for it. Letting go early rolls back.
      if (f.goal - f.turned < 0.9 && push * f.dir > 0.6 && flight > (f.goal - f.turned + Math.PI * 2) / FLIP.spin + 0.2) f.goal += Math.PI * 2;
      if (f.turned < 1.6 && push * f.dir < 0.3) f.dir = 0;
      const left = f.goal - f.turned;
      if (left < 0.12) { f.done += Math.round(f.goal / (Math.PI * 2)); f.dir = 0; }
      const rate = clamp(left / Math.max(flight - 0.25, 0.1), FLIP.spin, FLIP.most);
      if (f.dir) torque.z += (f.dir * Math.min(rate, left * 4 + 0.4) - o.z) * INERTIA.z * 11;
    }
    if (!f.dir) torque.z += ((-steer * 0.3 - roll) * 5 - o.z * 2.6) * INERTIA.z;
    torque.y += ((f.dir ? 0 : steer * 0.3) - o.y) * INERTIA.y * 0.6;
    // The nose follows the flight path. It is raised about the level axis across the bike, which holds in any roll.
    const flat = Math.hypot(up.x, up.y);
    if (flat < 0.2) return;
    const want = clamp(this.vel.y * 0.035, -0.28, 0.3) + this.input.brake * 0.35, lift = (Math.asin(clamp(up.z, -1, 1)) - want) * 6;
    torque.x += (up.y / flat) * lift * INERTIA.x - o.x * INERTIA.x * 2.4;
    torque.y -= (up.x / flat) * lift * INERTIA.y + (f.dir ? o.y * INERTIA.y * 1.8 : 0);
  }

  /** Back on the water: a full turn that lands the right way up counts. */
  #landFlip() {
    const f = this.flip;
    // Touching down within the last bit of the turn is close enough.
    const turns = f.done + (f.dir ? Math.floor((f.turned + 0.7) / (Math.PI * 2)) : 0);
    if (turns && this.riding && this.Y.y > 0.6) this.world.events.push({ type: 'flip', racer: this, turns });
    f.dir = f.done = 0;
  }

  /** Starts a kick; side is +1 for left and -1 for right. */
  tryKick(side) {
    const last = this.kick;
    if (!this.riding || this.kickCooldown > 0 || (last && !(last.done && (last.side === side || last.t > KICK_SWAP)))) return false;
    this.kick = { t: 0, side, done: false, force: 1, from: this.#legOut(side) };
    this.kickCooldown = KICK_WAIT;
    if (this.isPlayer) { this.world.net?.kicked(side); this.#timeKick(side); }
    return true;
  }

  /** The rival about to kick this rider, from the wind-up until the boot lands. */
  attacker() {
    return this.world.racers.find((o) => o !== this && !o.puppet && o.riding && (o.attack ? o.attack.target === this : o.kick?.target === this && !o.kick.done && !o.kick.blocked)) || null;
  }

  /** +1 when the other bike is on the left, -1 on the right. */
  sideOf(o) { return Math.sign(_v.subVectors(o.pos, this.pos).dot(this.X)) || 1; }

  /** The player's timing decides how much a kick does, and whether the rival can answer it. */
  #timeKick(side) {
    const { kick, world } = this, { difficulty, racers } = world, foe = this.attacker();
    if (foe && this.sideOf(foe) === side) {
      foe.countered(this); foe.attack = null; if (foe.kick) foe.kick.blocked = true;
      kick.grade = 'counter'; kick.force = KICK_FORCE.counter;
      return;
    }
    const target = this.findTarget(racers, side, 3.2);
    kick.grade = target ? gradeKick(_v.subVectors(target.pos, this.pos).dot(this.Z)) : 'fair';
    kick.force = Math.max(KICK_FORCE[kick.grade], target?.puppet ? 0 : difficulty.forgive);
    if (!target || kick.grade === 'perfect') return;
    if (kick.grade === 'poor' && kick.force < 1) this.stun = Math.max(this.stun, 0.4);
    if (target.puppet) return;
    const luck = Math.random();
    if (luck < difficulty.counter && target.kickCooldown <= 0.5) { kick.blocked = true; this.countered(target); } else if (luck < difficulty.counter + difficulty.dodge) {
      kick.blocked = true;
      target.vel.addScaledVector(this.X, side * 4.5);
      world.events.push({ type: 'dodged', racer: target, target: this });
    }
  }

  /** This rider's kick was caught by `by`: no hit, and a moment off balance. */
  countered(by) {
    const side = this.sideOf(by);
    this.balance = Math.max(this.balance - COUNTER_COST, Math.min(this.balance, 5)); this.sore = 5; this.stun = Math.max(this.stun, 0.9);
    if (this.rider.shown !== false) this.rider.jolt(-side * 3, 0.4, -0.6);
    this.vel.addScaledVector(this.X, -side * 2.5);
    this.world.events.push({ type: 'counter', racer: by, target: this, at: this.pos.clone().setY(this.pos.y + 1) });
  }

  /** How far the leg of the last kick is still stretched, so that the next one starts from there. */
  #legOut(side) { const k = this.kick; return k?.side === side && k.t > KICK_HIT ? 1 - smoothstep(0.32, 0.48, k.t) : 0; }

  /** A kick made on another device, joined partway through to make up for the delay. */
  showKick(side, late) { if (this.riding) this.kick = { t: clamp(late, 0, 0.2), side, done: false, from: this.#legOut(side) }; }

  /** Closest rival a kick could reach on one side (or either side when side is 0). */
  findTarget(racers, side, reach = 2.9) {
    let best = null, bd = Infinity;
    for (const o of racers) {
      if (o === this || !o.riding || o.invuln > 0) continue;
      _v.subVectors(o.pos, this.pos);
      const lat = _v.dot(this.X), long = _v.dot(this.Z);
      if (Math.abs(_v.y) > 1.6 || Math.abs(long) > 2.3 || Math.abs(lat) > reach || (side && lat * side < 0.25)) continue;
      const d = Math.abs(lat) + Math.abs(long) * 0.6;
      if (d < bd) { bd = d; best = o; }
    }
    return best;
  }

  /** Game-rate logic and animation. Returns nothing; reports through world events. */
  update(dt, alpha, racers) {
    const { course, ocean, viewTime: time, events } = this.world, R = this.rider;
    this.kickCooldown = Math.max(this.kickCooldown - dt, 0);
    this.invuln = Math.max(this.invuln - dt, 0);
    if (this.riding && !this.puppet) {
      this.sore = Math.max(this.sore - dt, 0); this.stun = Math.max(this.stun - dt * 1.1, 0);
      if (this.sore === 0) this.balance = Math.min(this.balance + 7 * dt, 100);
      // The player has to earn boost; see boost.js.
      if (!this.isPlayer) this.boost = Math.min(this.boost + 2.2 * dt, 100);
    }

    const near = course.nearest(this.pos.x, this.pos.z, this.courseIndex);
    let delta = near.index - this.courseIndex;
    if (delta > course.count / 2) delta -= course.count; else if (delta < -course.count / 2) delta += course.count;
    this.courseIndex = near.index;
    if (!this.puppet) this.dist += delta * course.step;
    this.offset = near.distance;
    const tan = course.tangents[near.index];
    this.wrongWay = this.speed > 5 && this.Z.x * tan.x + this.Z.z * tan.z < -0.3;

    const crawling = this.world.racing && this.riding && this.vel.length() < 2.5;
    this.stuck = crawling ? this.stuck + dt : 0;
    this.offTime = near.distance > 80 ? this.offTime + dt : 0;
    if (!this.puppet && (this.offTime > 2.5 || (this.stuck > (this.isPlayer ? 6 : 3) && (this.grounded > 0 || !this.isPlayer)))) this.recover();
    if (this.isPlayer) this.#updateOffCourse(dt, near);
    if (this.upside > 1.2 && this.riding && !this.puppet) this.knockOff(new V(0, 1.2, 0), null);

    // Smooth state between physics ticks.
    const p = _p.lerpVectors(this.prevPos, this.pos, alpha), q = _q.slerpQuaternions(this.prevQuat, this.quat, alpha);
    this.model.group.position.copy(p); this.model.group.quaternion.copy(q);
    this.model.group.updateMatrixWorld();
    this.matrix.copy(this.model.group.matrixWorld);

    if (dt > 0) {
      const inv = q.clone().conjugate();
      _v.subVectors(this.vel, this.lastVel).divideScalar(dt).clampLength(0, 45).applyQuaternion(inv);
      this.accel.lerp(_v, 1 - Math.exp(-22 * dt));
      this.lastVel.copy(this.vel);
    }

    if (this.isPlayer) this.#updateDrift(dt);
    if (!this.riding) this.attack = null;
    if (this.kick) this.#updateKick(dt, racers);
    if (this.state === 'fallen') {
      const { splash: sp, knock } = R.updateRagdoll(dt, this.world, this);
      this.knockWait = Math.max((this.knockWait || 0) - dt, 0);
      if (knock > 4 && this.knockWait === 0) { this.knockWait = 0.35; events.push({ type: 'thud', racer: this, at: R.center.clone(), power: knock }); }
      this.splashWait = Math.max((this.splashWait || 0) - dt, 0);
      if (sp > 0 && this.splashWait === 0) { this.splashWait = 0.28; events.push({ type: 'bodySplash', racer: this, at: R.center.clone(), power: clamp(sp / 24, 0.2, 0.9) }); }
      if (this.puppet) this.puppet.pullRider(dt); else this.#swimBack(dt);
    } else {
      const kickPoint = this.kick?.target ? this.#victimPoint(this.kick) : null;
      const tx = course.at(this.dist + 18 + this.speed * 0.5, 0, _v);
      const look = wrapAngle(Math.atan2(tx.x - this.pos.x, tx.z - this.pos.z) - Math.atan2(this.Z.x, this.Z.z));
      const glance = this.kick ? this.kick.side * 0.9 : 0;
      R.updateRide(this.matrix, { steer: this.input.steer, speed: this.speed, air: this.airTime > 0.12, rise: this.vel.y, accel: this.accel, look: glance || clamp(look, -0.7, 0.7) * (this.world.racing ? 1 : 0), kick: this.kick, kickPoint }, dt);
      if (this.state === 'mount') {
        this.timer -= dt;
        R.blendFromSaved(1 - clamp(this.timer / 0.75, 0, 1));
        if (this.timer <= 0) { this.state = 'ride'; this.balance = 100; this.invuln = 2.2; R.recover(); }
      }
    }
    this.#updateDamp(dt);
    R.finish(this.state === 'fallen', dt, ocean.height(R.joints.chest.x, R.joints.chest.z, time));
    this.model.handle.quaternion.setFromAxisAngle(HANDLE_AXIS, R.steer * 0.42);
    this.#updateWake(dt);
  }

  /** `out` remembers where the player left the track and how far they rode since, `away` the seconds spent out there. */
  #updateOffCourse(dt, { index, distance }) {
    this.shoved = this.riding ? Math.max(this.shoved - dt, 0) : OFF_COURSE.shoved;
    if (!this.world.racing || this.finished) { this.out = null; this.away = 0; return; }
    if (this.out && distance < CONES) {
      const { dist, path } = this.out;
      if (this.dist - dist - path > OFF_COURSE.skip) { this.#putBack(true); return; }
      this.out = null;
    }
    if (!this.out && distance > CONES + OFF_COURSE.margin) {
      const { points, tangents } = this.world.course, c = points[index], tan = tangents[index];
      this.out = { dist: this.dist, path: 0, side: Math.sign((this.pos.x - c.x) * tan.z - (this.pos.z - c.z) * tan.x) || 1 };
    }
    if (!this.out) { this.away = Math.max(this.away - dt, 0); return; }
    this.out.path += Math.hypot(this.vel.x, this.vel.z) * dt;
    if (this.shoved > 0) return;
    this.away += dt;
    if (this.away > OFF_COURSE.free + OFF_COURSE.limit) this.#putBack(false);
  }

  #putBack(shortcut) {
    this.recover(); this.away = 0;
    this.world.events.push({ type: 'putBack', racer: this, shortcut });
  }

  /** After a fall: level with the crash, inside the cones and facing along the track. A crash on a shortcut gains nothing. */
  #backOnTrack() {
    const { points, tangents } = this.world.course, c = points[this.courseIndex], tan = tangents[this.courseIndex];
    if (this.out) this.dist = Math.min(this.dist, this.out.dist + this.out.path);
    const lane = clamp((this.pos.x - c.x) * tan.z - (this.pos.z - c.z) * tan.x, -10, 10);
    this.out = null; this.recover(lane); this.away = 0; this.balance = 100;
    if (this.isPlayer) this.world.events.push({ type: 'putBack', racer: this });
  }

  /** Share of the time off course that is left, or null while there is nothing to show. */
  get offCourseLeft() { return this.out && this.away > OFF_COURSE.free ? clamp(1 - (this.away - OFF_COURSE.free) / OFF_COURSE.limit, 0, 1) : null; }

  /** Holding a hard turn slides the bike and charges it; steering out in time pays with a burst of speed. */
  #updateDrift(dt) {
    const d = this.drift, { steer, throttle } = this.input, side = Math.sign(steer);
    if (!this.riding || !this.world.racing) { d.held = 0; d.lost = false; return; }
    const turning = Math.abs(steer) > 0.72 && (!d.side || side === d.side);
    if (turning && this.speed > 13 && throttle > 0) {
      if (this.wet > 0.1 && !d.lost) d.held += dt;
      d.side = side;
      if (d.held > DRIFT.lost) { d.held = 0; d.lost = true; this.stun = Math.max(this.stun, 0.45); this.vel.multiplyScalar(0.88); this.world.events.push({ type: 'spill', racer: this }); }
      return;
    }
    const charge = driftCharge(d.held), burst = turning ? 0 : driftBurst(charge);
    if (burst) { this.burst = burst; this.world.events.push({ type: 'drift', racer: this, full: charge === 1 }); }
    d.held = 0; d.side = 0; d.lost = false;
  }

  /** How wet rider and bike look: spray at speed, a big splash or a swim soaks them, wind dries them slowly. */
  #updateDamp(dt) {
    const swim = this.state === 'fallen' || this.slam > 0.5, target = swim ? 1 : 0.4 + 0.45 * clamp(this.speed / 28, 0, 1);
    this.damp = clamp(this.damp + (target - this.damp) * (1 - Math.exp(-(swim ? 9 : target > this.damp ? 0.6 : 0.07) * dt)), 0, 1);
    this.model.setDamp(this.damp); this.rider.colors.uDamp.value = this.damp;
  }

  /** The empty bike idles back towards its rider, who climbs on when the time is up. */
  #swimBack(dt) {
    const R = this.rider;
    this.timer -= dt;
    _v.subVectors(R.center, this.pos).setY(0);
    const d = _v.length();
    if (d > 1.4) this.vel.addScaledVector(_v.normalize(), Math.min(d * 2.2, 16) * dt);
    if (this.timer <= 0) {
      const { course, racing } = this.world, tan = course.tangents[this.courseIndex];
      // Outside the cones, or facing somewhere the bike cannot leave without reversing, the race goes on from the track instead.
      if (racing && !this.finished && (this.offset > CONES || this.Z.x * tan.x + this.Z.z * tan.z < 0.2)) { this.#backOnTrack(); return; }
      this.state = 'mount'; this.timer = 0.75;
      if (d > 5) { this.pos.set(R.center.x, this.pos.y, R.center.z); this.vel.multiplyScalar(0.2); this.prevPos.copy(this.pos); }
      R.savePose();
    }
  }

  /** Distant riders skip the mirror and shadow passes, where nobody would notice them. */
  setDetail(near) {
    if (this.near === near) return;
    this.near = near;
    const set = (o) => { if (!o.isMesh || o.userData.minor) return; o.layers.set(near ? 0 : 2); if (o.userData.casts === undefined) o.userData.casts = o.castShadow; o.castShadow = near && o.userData.casts; };
    this.model.group.traverse(set);
    this.rider.meshes.forEach(set);
  }

  /** Skips the rider while out of view. The bike's own parts are skipped by the renderer. */
  setShown(shown) { if (this.rider.shown !== shown) this.rider.visible = shown; }

  /** Swaps in simpler or finer models as the distance to the camera changes. */
  setLevel(level) {
    if (this.level === level) return;
    this.level = level;
    this.model.setLevel(level); this.rider.setLevel(level);
  }

  /** Where the boot aims, in this bike's space: ribs or hip by default, the head when it is in easy reach. */
  #victimPoint({ target, high }) {
    const j = target.rider.joints;
    return _aim.copy(j.belly).lerp(high ? j.head : j.chest, high ? 1 : 0.55).applyMatrix4(_m.copy(this.matrix).invert());
  }

  /** The boot has to reach the rival. The kicker lunges to close the gap, then contact decides. */
  #updateKick(dt, racers) {
    const k = this.kick, R = this.rider;
    k.t += dt;
    if (this.puppet) {
      // Its own device decides what this kick does; here it only has to look right.
      if (!k.target && k.t < KICK_HIT) k.target = this.findTarget(racers, k.side, 3);
      if (k.t >= KICK_END) this.kick = null;
      return;
    }
    if (k.blocked) k.target = null;
    else if (!k.target && !k.done && k.t < KICK_HIT) { k.target = this.findTarget(racers, k.side, 3); k.high = Math.random() < 0.28; }
    const t = k.target;
    if (t && !k.done) {
      _v.subVectors(t.pos, this.pos);
      const lat = _v.dot(this.X) * k.side, long = _v.dot(this.Z), rel = _p.subVectors(this.vel, t.vel);
      const wantSide = clamp((lat - 1.22) * 9, -1, 6.5), wantLong = clamp(long * 5, -4, 4);
      this.vel.addScaledVector(this.X, k.side * clamp(wantSide - rel.dot(this.X) * k.side, 0, 65 * dt));
      this.vel.addScaledVector(this.Z, clamp(wantLong - rel.dot(this.Z), -26 * dt, 26 * dt));
      if (k.t > 0.15) {
        const s = k.side > 0 ? 'L' : 'R', foot = _t.copy(R.joints[`an${s}`]).lerp(R.joints[`to${s}`], 0.6), hit = t.riding && t.invuln <= 0 && t.rider.nearest(foot);
        if (hit && hit.gap < 0.13) { k.done = true; this.#landKick(t, k.side, hit, foot); }
      }
    }
    if (!k.done && k.t > KICK_REACH) {
      k.done = true; k.target = null;
      // Nothing to stop the leg: the kicker is pulled after it.
      R.jolt(k.side * 2.4, -0.2, 0.3); this.omega.z -= k.side * 0.7; this.balance = Math.max(this.balance - 3, 5);
      this.world.events.push({ type: 'miss', racer: this, side: k.side });
      if (this.isPlayer) this.world.net?.missed(k.side);
    }
    if (k.t >= KICK_END) this.kick = null;
  }

  /** Momentum passes from the boot to the body it hits, then into that bike, and back into the kicker. */
  #landKick(target, side, { zone, at }, foot) {
    const push = this.X.clone().multiplyScalar(side).setY(0).normalize();
    const closing = clamp(_v.subVectors(this.vel, target.vel).dot(push), 0, 8), { force, grade } = this.kick, power = (1 + closing * 0.06 + (this.boosting ? 0.2 : 0)) * force, shove = Math.min(power, 1.7);
    push.y = zone === 'head' ? 0.12 : 0.22;
    applyImpulse(this, _n.copy(push).multiplyScalar(MASS * 4.3 * shove).multiplyScalar(-0.34), foot, 0.12);
    this.rider.jolt(-side * 1.6, 0, -0.3);
    if (target.puppet) {
      // Show the blow at once; whether it counts is up to the server.
      target.takeHit(this, { zone, at, push, power: shove, damage: 0, grade });
      this.world.net.claim(target, side, { zone, at, push, power });
      return;
    }
    const damage = (this.isPlayer ? 46 : target.isPlayer ? 22 * this.world.difficulty.damage : 32) * power * ZONE_DAMAGE[zone];
    if (!this.isPlayer) this.boost = Math.min(this.boost + 12, 100);
    target.takeHit(this, { zone, at, push, power: shove, damage, grade, ko: target.balance - damage <= 0 });
  }

  /**
   * Suffers a kick. `push` is its direction, `at` the world point struck.
   * Online, `confirmed` marks the server's ruling and `seen` a blow this screen has already shown.
   */
  takeHit(by, { zone, at, push, power = 1, damage, ko, confirmed, seen, grade }) {
    if (!this.riding) return;
    if (!this.puppet) { this.balance = ko ? 0 : confirmed ? Math.max(this.balance - damage, 1) : this.balance - damage; this.sore = 5; this.shoved = OFF_COURSE.shoved; }
    const weak = 1 - clamp(this.balance / 100, 0, 1), force = clamp(((damage || 40) / 60) * (0.75 + weak * 0.6), 0.25, 1);
    if (!seen) {
      // The rider's grip and seat pass on the shove; the lever arm rolls and turns the bike.
      const before = _p.copy(this.vel);
      applyImpulse(this, _n.copy(push).multiplyScalar(MASS * 4.3 * power), at, 0.2);
      if (this.puppet) this.puppet.push.add(_v.subVectors(this.vel, before));
      const inv = _q.copy(this.quat).conjugate(), blow = push.clone().multiplyScalar((5.5 + 5 * force) * (zone === 'head' ? 1.15 : 1)).applyQuaternion(inv);
      this.rider.strike(this.toLocal(_t.copy(at)), blow, force);
      this.stun = Math.max(this.stun, force * 0.9);
    }
    this.world.events.push({ type: damage ? 'hit' : 'touch', racer: by, target: this, at, force, zone, seen, grade });
    if (ko) this.knockOff(push.multiplyScalar(3.6 + force * 2).setY(1.5), by, at, confirmed);
  }

  /** push is the change of speed the rider suffers; at is where the blow landed, if anywhere. */
  knockOff(push, by, at, confirmed = false) {
    // A bike ridden elsewhere only falls when its own device or the server says so.
    if (!this.riding || (this.puppet && !confirmed)) return;
    this.state = 'fallen'; this.timer = this.isPlayer ? 2.4 : 3; this.kick = this.attack = null; this.balance = 0; this.stun = 0;
    if (this.isPlayer && !confirmed) this.world.net?.fell(push, by);
    const side = push.dot(this.X), cling = Math.random() < 0.75 ? (side > 0 ? 'R' : 'L') : null;
    // Torn off sideways, the rider drags the bike over a little.
    this.omega.z -= Math.sign(side) * 1.6;
    this.rider.startRagdoll(this.vel, this.omega.clone().applyQuaternion(this.quat), this.pos, push, at, cling);
    if (by) { if (!by.isPlayer) by.boost = Math.min(by.boost + 35, 100); by.kos++; }
    this.world.events.push({ type: 'ko', racer: by, target: this });
  }

  recover(lane = clamp((this.slot - 3.5) * 2, -8, 8)) {
    // Off course, back to where the bike left it.
    const s = this.out ? this.out.dist : this.dist;
    this.place(s, this.out ? this.out.side * 10 : lane);
    this.dist = s;
    this.vel.copy(this.world.course.tangentAt(s)).multiplyScalar(9);
    Object.assign(this, { state: 'ride', offTime: 0, stuck: 0, upside: 0, out: null, kick: null, attack: null, stun: 0, balance: Math.max(this.balance, 60), invuln: 2 });
    this.rider.recover();
  }

  #updateWake() {
    const w = this.wake, sp = this.vel.length(), h = Math.hypot(this.Z.x, this.Z.z) || 1;
    w.x = this.view.x - this.Z.x * 1.35; w.z = this.view.z - this.Z.z * 1.35;
    w.hx = this.view.x; w.hz = this.view.z; w.fx = this.Z.x / h; w.fz = this.Z.z / h;
    w.push = this.wet * (0.012 + clamp(sp / 28, 0, 1) * 0.055);
    w.foam = this.wet * clamp(sp / 16, 0, 1) * 0.26;
    w.lift = 0.8 + Math.max(this.airTime, 0) * 3;
  }
}
const HANDLE_AXIS = new V(0, 0.92, -0.39).normalize();

/** A bike against something that does not move. nx, nz points away from it. */
function hitSolid(r, nx, nz, world) {
  const rel = r.vel.x * nx + r.vel.z * nz;
  if (rel >= 0) return;
  const before = _v.copy(r.vel).clone();
  collide(r, null, _p.set(r.pos.x - nx * 0.9, r.pos.y + 0.1, r.pos.z - nz * 0.9), _n.set(-nx, 0, -nz), 0.25, 0.35);
  if (rel >= -4) return;
  r.balance -= -rel * 3; r.stun = Math.max(r.stun, clamp(-rel / 20, 0, 0.8)); r.rider.jolt(nx * r.X.x * rel * -0.1, 0, 0);
  // The bike stops; the rider does not.
  if (r.balance <= 0 && r.riding) r.knockOff(before.sub(r.vel).multiplyScalar(0.85).setY(2.4), null);
  world.events.push({ type: 'bump', racer: r, target: r, at: r.pos.clone(), power: -rel });
}

/** The upright sides and back of a ramp, down to the water. */
function hitRamp(r, world) {
  const near = world.world.ramps.find((q) => (q.x - r.pos.x) ** 2 + (q.z - r.pos.z) ** 2 < 90);
  if (!near) return;
  const deck = world.world.rampAt(r.pos.x, r.pos.z);
  if (deck && r.pos.y > deck.y - 0.1) return;
  let deep = 0, nx = 0, nz = 0;
  for (const h of HULL_POINTS) {
    _p.copy(h).applyQuaternion(r.quat).add(r.pos);
    const top = world.world.rampAt(_p.x, _p.z);
    if (!top || top.y - _p.y < DECK) continue;
    const dx = _p.x - near.x, dz = _p.z - near.z, across = dx * near.tz - dz * near.tx, side = near.W / 2 - Math.abs(across), back = near.L / 2 - (dx * near.tx + dz * near.tz);
    const out = Math.min(side, back);
    if (out <= deep) continue;
    const s = Math.sign(across) || 1;
    deep = out; nx = side < back ? near.tz * s : near.tx; nz = side < back ? -near.tx * s : near.tz;
  }
  if (!deep) return;
  r.pos.x += nx * deep; r.pos.z += nz * deep;
  hitSolid(r, nx, nz, world);
  // Bikes cannot reverse out, so the wall turns a slow one until it slides off: the way it faces, or on along the track.
  r.grounded = 0.2;
  if (r.vel.length() > 9 || r.Z.x * nx + r.Z.z * nz > 0.1) return;
  let tx = nz, tz = -nx;
  const facing = r.Z.x * tx + r.Z.z * tz, on = tx * near.tx + tz * near.tz;
  if ((Math.abs(facing) > 0.3 ? facing : on || facing) < 0) { tx = -tx; tz = -tz; }
  r.omega.y = Math.sign(r.Z.z * tx - r.Z.x * tz) * 1.9;
  r.vel.x += tx * 0.12; r.vel.z += tz * 0.12;
}

/** The stone sides of a canal: turns a bike back before it climbs out. */
function hitQuay(r, world) {
  const { terrain } = world, { x, z } = r.pos, over = terrain.heightAt(x, z) + 2.4;
  if (over <= 0) return;
  const gx = terrain.heightAt(x + 2, z) - terrain.heightAt(x - 2, z), gz = terrain.heightAt(x, z + 2) - terrain.heightAt(x, z - 2), g = Math.hypot(gx, gz);
  if (g < 0.2) return;
  const back = Math.min((over * 4) / g, 0.5);
  r.pos.x -= (gx / g) * back; r.pos.z -= (gz / g) * back;
  hitSolid(r, -gx / g, -gz / g, world);
}

/** Hull against hull, buoys and moored obstacles. */
const _hit = new V();
export function resolveCollisions(racers, world) {
  const spheres = [-0.95, 0, 0.95], radius = 0.56;
  for (let i = 0; i < racers.length; i++) for (let j = i + 1; j < racers.length; j++) {
    const a = racers[i], b = racers[j];
    if (a.pos.distanceToSquared(b.pos) > 13) continue;
    // Deepest overlap of the two hulls, solved as one contact between rigid bodies.
    let deep = 0;
    for (const za of spheres) for (const zb of spheres) {
      _p.copy(a.pos).addScaledVector(a.Z, za); _v.copy(b.pos).addScaledVector(b.Z, zb).sub(_p);
      const d = _v.length(), pen = radius * 2 - d;
      if (pen <= deep || d < 1e-4) continue;
      deep = pen; _n.copy(_v).divideScalar(d); _hit.copy(_p).addScaledVector(_n, radius - pen / 2);
    }
    if (!deep) continue;
    _n.y *= 0.5; _n.normalize();
    a.pos.addScaledVector(_n, -deep * 0.3); b.pos.addScaledVector(_n, deep * 0.3);
    const speed = collide(a, b, _hit, _n, 0.22, 0.25);
    if (speed < 3) continue;
    for (const [r, o, s] of [[a, b, -1], [b, a, 1]]) {
      // The bike is knocked sideways under the rider, who whips the other way.
      r.rider.jolt(-_n.dot(r.X) * s * speed * 0.2, speed * 0.04, -_n.dot(r.Z) * s * speed * 0.2);
      if (speed > 6) { r.balance -= (speed - 6) * 2.4; r.sore = 3; r.stun = Math.max(r.stun, clamp((speed - 6) / 12, 0, 0.7)); if (r.balance <= 0 && r.riding) r.knockOff(_v.copy(_n).multiplyScalar(-s * speed * 0.35).setY(1.2 + speed * 0.1).clone(), o); }
    }
    world.events.push({ type: 'bump', racer: a, target: b, at: _hit.clone(), power: speed });
  }
  for (const r of racers) {
    if (!r.puppet) hitRamp(r, world);
    if (world.terrain.track.city && !r.puppet) hitQuay(r, world);
    for (const buoy of world.world.buoys) {
      const dx = buoy.x + buoy.ox - r.pos.x, dz = buoy.z + buoy.oz - r.pos.z;
      if (dx * dx + dz * dz > 5) continue;
      const along = clamp(dx * r.Z.x + dz * r.Z.z, -1.3, 1.3), ex = dx - r.Z.x * along, ez = dz - r.Z.z * along, d = Math.hypot(ex, ez);
      if (d > 1.15 || r.pos.y > 2.6) continue;
      const nx = ex / (d || 1), nz = ez / (d || 1), rel = (r.vel.x - buoy.vx) * nx + (r.vel.z - buoy.vz) * nz;
      buoy.ox += nx * (1.15 - d); buoy.oz += nz * (1.15 - d);
      if (rel > 0) {
        buoy.vx += nx * rel * 1.3; buoy.vz += nz * rel * 1.3;
        r.vel.x -= nx * rel * 0.1; r.vel.z -= nz * rel * 0.1;
        if (rel > 3) world.events.push({ type: 'buoy', racer: r, at: r.pos.clone(), power: rel });
      }
    }
    for (const o of world.world.obstacles) {
      const dx = r.pos.x - o.x, dz = r.pos.z - o.z, d = Math.hypot(dx, dz), min = o.r + 0.9;
      if (d > min || d < 1e-3) continue;
      const nx = dx / d, nz = dz / d;
      r.pos.x = o.x + nx * min; r.pos.z = o.z + nz * min;
      hitSolid(r, nx, nz, world);
    }
    if (r.balance <= 0 && r.riding) r.knockOff(r.X.clone().multiplyScalar(Math.random() < 0.5 ? 2.4 : -2.4).setY(1.4), null);
  }
}
