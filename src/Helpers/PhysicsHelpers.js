import { Quaternion, Vector3 } from 'three';
import { clamp } from './MathHelpers.js';

const _q = new Quaternion(), _a = new Vector3(), _b = new Vector3(), _ra = new Vector3(), _rb = new Vector3(), _rel = new Vector3(), _j = new Vector3(), _tan = new Vector3();

/** Pushes a rigid body { pos, vel, quat, omega (body space), mass, inertia } at a world point. */
export function applyImpulse(body, impulse, point, turn = 1) {
  body.vel.addScaledVector(impulse, 1 / body.mass);
  _a.subVectors(point, body.pos).cross(impulse).applyQuaternion(_q.copy(body.quat).conjugate());
  body.omega.x += (_a.x / body.inertia.x) * turn; body.omega.y += (_a.y / body.inertia.y) * turn; body.omega.z += (_a.z / body.inertia.z) * turn;
}

/** Velocity of a point fixed to a rigid body. */
export function pointVelocity(body, point, out) {
  _a.copy(body.omega).applyQuaternion(body.quat);
  return out.crossVectors(_a, _b.subVectors(point, body.pos)).add(body.vel);
}

/** How easily a body gives way at an offset r along n. */
function yieldAt(body, r, n) {
  _a.crossVectors(r, n).applyQuaternion(_q.copy(body.quat).conjugate());
  return 1 / body.mass + (_a.x * _a.x) / body.inertia.x + (_a.y * _a.y) / body.inertia.y + (_a.z * _a.z) / body.inertia.z;
}

/**
 * Resolves a contact with restitution and friction, conserving momentum.
 * n points from a to b; b may be null for something immovable. Returns the
 * closing speed, or 0 when the bodies are already separating.
 */
export function collide(a, b, point, n, bounce, friction) {
  pointVelocity(a, point, _ra).negate();
  if (b) _ra.add(pointVelocity(b, point, _rb));
  _rel.copy(_ra);
  const closing = -_rel.dot(n);
  if (closing <= 0) return 0;
  const give = (dir) => yieldAt(a, _ra.subVectors(point, a.pos), dir) + (b ? yieldAt(b, _rb.subVectors(point, b.pos), dir) : 0);
  const push = ((1 + bounce) * closing) / give(n);
  _tan.copy(_rel).addScaledVector(n, closing);
  const slip = _tan.length();
  _j.copy(n).multiplyScalar(push);
  if (slip > 1e-3) { _tan.divideScalar(slip); _j.addScaledVector(_tan, -clamp(slip / give(_tan), 0, friction * push)); }
  if (b) applyImpulse(b, _j, point);
  applyImpulse(a, _j.negate(), point);
  return closing;
}
