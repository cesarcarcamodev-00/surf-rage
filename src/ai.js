import { Vector3 } from 'three';
import { clamp, damp, wrapAngle } from './Helpers/MathHelpers.js';

const _t = new Vector3();

/** Drives one rival: follows the racing line, picks fights and avoids pile-ups. */
export class Driver {
  constructor(racer, seed) {
    this.racer = racer;
    this.lane = (seed - 3.5) * 2.2; this.want = this.lane; this.seed = seed;
    this.think = seed * 0.17; this.aggression = 0.35 + ((seed * 37) % 60) / 100;
    // Some rivals chase harder than others, so the field strings out instead of arriving as one block.
    this.hunger = 1 - ((seed * 3) % 8) * 0.07;
    this.skill = 0.955 + ((seed * 53) % 7) * 0.0075;
  }

  update(dt, racers, player, world) {
    const r = this.racer, input = r.input;
    this.think -= dt;
    if (this.think <= 0) { this.think = 0.35 + Math.random() * 0.4; this.#decide(racers, world); }
    this.lane = damp(this.lane, this.want, 1.4, dt);

    const ahead = 13 + r.speed * 0.62;
    world.course.at(r.dist + ahead, this.lane, _t);
    const err = wrapAngle(Math.atan2(_t.x - r.pos.x, _t.z - r.pos.z) - Math.atan2(r.Z.x, r.Z.z));
    input.steer = damp(input.steer, clamp(err * 2.3 - r.omega.y * 0.18, -1, 1), 9, dt);
    input.throttle = Math.abs(err) > 1.1 ? 0.55 : 1;
    input.brake = 0;
    // Keeps the pack together without making it obvious.
    const { speed, wait, chase, reach, aim } = world.difficulty, gap = r === player ? 0 : player.dist - r.dist;
    r.power = this.skill * speed * (1 + clamp(((gap + (r === player ? 0 : aim)) / reach) * chase * this.hunger, -wait, chase * this.hunger));
    this.#attack(dt, player);
    input.boost = r.boost > 25 && Math.abs(err) < 0.2 && (gap > 25 || this.hunting) && Math.sin(world.time * 0.7 + this.seed * 2) > 0.2;
  }

  /** The player gets to see a kick coming, and can answer it. */
  #attack(dt, player) {
    const r = this.racer, a = r.attack;
    if (!a) return;
    const gap = _t.subVectors(player.pos, r.pos), side = Math.sign(gap.dot(r.X)) || 1;
    a.wait -= dt;
    if (!r.riding || !player.riding || gap.length() > 4.5) { r.attack = null; return; }
    if (a.wait <= 0) { r.attack = null; r.tryKick(side); r.kickCooldown = 1.7 + Math.random() * 2; }
  }

  #decide(racers, world) {
    const r = this.racer;
    let rival = null, bd = 1e9;
    for (const o of racers) {
      if (o === r || !o.riding) continue;
      const gap = o.dist - r.dist;
      if (gap > -4 && gap < 16) { const d = Math.abs(gap) + Math.random() * 6 - (o.isPlayer ? 3 : 0); if (d < bd) { bd = d; rival = o; } }
    }
    this.hunting = !!rival && Math.random() < this.aggression;
    this.want = clamp(this.want + (Math.random() - 0.5) * 5, -11, 11);
    const ramp = world.world.ramps.find((q) => { const g = (q.s - r.dist) % world.course.length; const f = (g + world.course.length) % world.course.length; return f > 20 && f < 90; });
    if (ramp && this.seed % 2 === 0) this.want = ramp.lane;
    if (rival) {
      const i = rival.courseIndex, c = world.course.points[i], t = world.course.tangents[i];
      const lane = (rival.pos.x - c.x) * t.z - (rival.pos.z - c.z) * t.x;
      const side = Math.sign(this.lane - lane) || 1;
      // Pull alongside to fight, otherwise leave room.
      this.want = clamp(lane + side * (this.hunting ? 1.9 : 3.6), -13, 13);
    }
    // A ramp is solid from the side: take it squarely or leave room.
    if (ramp && Math.abs(this.want - ramp.lane) > 2.2 && Math.abs(this.want - ramp.lane) < ramp.W / 2 + 2) this.want = ramp.lane + (Math.sign(this.want - ramp.lane) || 1) * (Math.abs(this.want - ramp.lane) < 3.2 ? 2 : ramp.W / 2 + 2);
    const { length } = world.course, leaves = world.world.lilies.find((l) => (l.s - r.dist % length + length) % length < 75);
    if (leaves && Math.abs(this.want - leaves.lane) < leaves.radius + 2) this.want = leaves.lane - Math.sign(leaves.lane) * (leaves.radius + 2);
    if (world.racing && r.kickCooldown <= 0 && !r.attack && world.raceTime > 5) {
      const target = r.findTarget(racers, 0, 2.7);
      if (target && Math.random() < this.aggression * world.difficulty.aggression) {
        if (target.isPlayer) {
          // One attack on the player at a time, so each can be answered.
          if (!target.attacker()) r.attack = { target, wait: world.difficulty.windup };
          return;
        }
        r.tryKick(Math.sign(_t.subVectors(target.pos, r.pos).dot(r.X)) || 1);
        r.kickCooldown = 1.7 + Math.random() * 2;
      }
    }
  }
}
