import { t } from './i18n.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Boost paid for each move, before the combo multiplier. */
const MOVES = {
  kick: [5, 'Kick'], perfect: [8, 'Perfect kick'], counter: [10, 'Counter'], ko: [32, 'Knock-off'], payback: [22, 'Payback'], dodge: [15, 'Dodge'], pass: [9, 'Close pass'], buoy: [7, 'Buoy shave'],
  cell: [16, 'Boost cell'], skyCell: [26, 'Sky cell'], air: [0, 'Big air'], flip: [20, 'Sideflip'], draft: [5, 'Slipstream'], drift: [7, 'Drift'], perfectDrift: [14, 'Perfect drift'],
};
const COMBO_TIME = 5, CELL_RESPAWN = 12;
// Metres past a ramp's middle and above the water. The first suits normal jumps, the second fast ones, which fly over the first.
const SKY_CELLS = [[19, 4], [33, 9.5]];
// How far away a cell is caught, along the water and in height. Sky cells forgive more, as nobody can steer in the air.
const REACH = { water: [2.1, 2], sky: [2.4, 2.4] };
const _d = new THREE.Vector3();

/** Watches the player ride and turns bold moves into boost. */
export class BoostMeter {
  constructor(game) { this.game = game; this.reset(); }

  reset() {
    this.chain = []; this.comboLeft = 0; this.draftTime = 0; this.grudge = null;
    this.rivals = new Map(); this.buoyWait = 0; this.touched = 0;
  }

  /** Different moves in quick succession multiply the reward, up to double. */
  earn(move, amount = MOVES[move][0]) {
    const p = this.game.player;
    if (this.game.state !== 'race') return;
    if (!this.chain.includes(move)) { this.chain.push(move); this.comboLeft = COMBO_TIME; }
    const combo = Math.min(1 + (this.chain.length - 1) * 0.25, 2), gain = Math.round(amount * combo);
    p.boost = Math.min(p.boost + gain, 100);
    this.game.hud.earned(t(MOVES[move][1]), gain, combo);
  }

  onEvent(e) {
    const p = this.game.player;
    if (e.type === 'hit') {
      if (e.racer === p) this.earn(e.grade === 'perfect' ? 'perfect' : 'kick');
      if (e.target === p) this.grudge = e.racer;
    } else if (e.type === 'counter') {
      if (e.racer === p) this.earn('counter'); else if (e.target === p) this.grudge = e.racer;
    } else if (e.type === 'flip') { if (e.racer === p) this.earn('flip', MOVES.flip[0] * e.turns); }
    else if (e.type === 'drift') this.earn(e.full ? 'perfectDrift' : 'drift');
    else if (e.type === 'ko' && e.racer === p) {
      this.earn('ko');
      if (this.grudge === e.target) { this.earn('payback'); this.grudge = null; }
    } else if (e.type === 'ko' && e.target === p && e.racer) this.grudge = e.racer;
    else if (e.type === 'miss' && e.racer !== p && p.riding) {
      _d.subVectors(p.pos, e.racer.pos);
      const lat = _d.dot(e.racer.X) * e.side;
      if (lat > 0 && lat < 4.2 && Math.abs(_d.dot(e.racer.Z)) < 3.2) this.earn('dodge');
    } else if ((e.type === 'bump' || e.type === 'buoy') && (e.racer === p || e.target === p)) this.touched = 0.7;
  }

  update(dt) {
    const { player: p, racers, world } = this.game;
    this.comboLeft -= dt; this.buoyWait -= dt; this.touched -= dt;
    if (this.comboLeft <= 0) this.chain.length = 0;
    if (this.game.state !== 'race' || !p.riding) { this.draftTime = 0; return; }

    let drafting = false;
    for (const r of racers) {
      if (r === p) continue;
      _d.subVectors(r.pos, p.pos);
      const ahead = _d.dot(p.Z), side = Math.abs(_d.dot(p.X)), seen = this.rivals.get(r) || { ahead, wait: 0 };
      if (ahead > 2.5 && ahead < 13 && side < 1.9 && p.speed > 14 && r.speed > 12) drafting = true;
      seen.wait -= dt;
      if (seen.ahead > 0 && ahead <= 0 && side < 2.6 && p.speed - r.speed > 1.5 && r.riding && seen.wait <= 0 && this.touched <= 0) { this.earn('pass'); seen.wait = 5; }
      seen.ahead = ahead;
      this.rivals.set(r, seen);
    }
    this.draftTime = drafting ? this.draftTime + dt : 0;
    if (this.draftTime > 0.7) { this.draftTime -= 0.7; this.earn('draft'); }

    if (this.buoyWait <= 0 && this.touched <= 0 && p.speed > 15) {
      for (const b of world.buoys) {
        const dx = b.x + b.ox - p.pos.x, dz = b.z + b.oz - p.pos.z;
        if (dx * dx + dz * dz > 7.5 || dx * p.Z.x + dz * p.Z.z > 0) continue;
        this.earn('buoy'); this.buoyWait = 2;
        break;
      }
    }
  }
}

/** Glowing cells: rows across the racing line, plus two along the flight off each ramp. */
export class BoostCells {
  constructor(scene, course, ocean, ramps, rows) {
    this.ocean = ocean;
    this.cells = [];
    const add = (s, lane, lift) => { const p = course.at(s, lane); this.cells.push({ x: p.x, z: p.z, lift, y: 0, wait: 0, size: 1 }); };
    for (const [f, lane, drift] of rows) {
      for (let i = 0; i < 4; i++) add(f * course.length + i * 13, lane + i * drift, 0);
    }
    // Straight ahead of the ramp, not along the course, which may already be turning.
    for (const r of ramps) for (const [d, lift] of SKY_CELLS) this.cells.push({ x: r.x + r.tx * d, z: r.z + r.tz * d, lift, y: 0, wait: 0, size: 1 });
    const geometry = mergeGeometries([new THREE.OctahedronGeometry(0.42).scale(0.75, 1.35, 0.75).toNonIndexed(), new THREE.TorusGeometry(0.82, 0.085, 6, 24).toNonIndexed()]);
    this.mesh = new THREE.InstancedMesh(geometry, new THREE.MeshStandardMaterial({ color: '#ffe23d', emissive: '#ffb300', emissiveIntensity: 1.5, roughness: 0.25 }), this.cells.length);
    this.mesh.frustumCulled = false;
    this.object = new THREE.Object3D();
    scene.add(this.mesh);
  }

  /** Calls onTake(cell) for each cell the player rides through. */
  update(t, dt, player, onTake) {
    this.cells.forEach((c, i) => {
      c.wait = Math.max(c.wait - dt, 0);
      c.y = this.ocean.height(c.x, c.z, t) + 1.15 + c.lift + Math.sin(t * 2 + i) * 0.12;
      const dy = player.pos.y + 0.7 - c.y, [flat, tall] = c.lift ? REACH.sky : REACH.water;
      if (c.wait === 0 && player.riding && (player.pos.x - c.x) ** 2 + (player.pos.z - c.z) ** 2 < flat * flat && Math.abs(dy) < tall) { c.wait = CELL_RESPAWN; onTake(c); }
      c.size += ((c.wait > 0 ? 0 : 1) - c.size) * Math.min(dt * 9, 1);
      const o = this.object;
      o.position.set(c.x, c.y, c.z); o.rotation.y = t * 1.8 + i; o.scale.setScalar(Math.max(c.size, 0.001) * (c.lift ? 1.3 : 1));
      o.updateMatrix(); this.mesh.setMatrixAt(i, o.matrix);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  reset() { for (const c of this.cells) c.wait = 0; }
}
