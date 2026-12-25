/** Metres: voices are at full strength up to `near`, then fade until nothing is left at `far`. */
export const EARSHOT = { near: 25, far: 120 };
/** How far to one side a voice may go. Fully into one ear is unpleasant in headphones. */
const WIDEST = 0.75;

/** Loudness from 0 to 1 of someone this many metres away. */
export function voiceLevel(distance) {
  const left = 1 - Math.min(Math.max((distance - EARSHOT.near) / (EARSHOT.far - EARSHOT.near), 0), 1);
  return left * left;
}

/** Left (-1) to right (1). dx, dz: from the listener to the voice; rx, rz: the listener's right-hand side. */
export function voiceSide(dx, dz, rx, rz) {
  // Close by, a small move would make the voice jump from ear to ear.
  return ((dx * rx + dz * rz) / Math.max(Math.hypot(dx, dz), 8)) * WIDEST;
}
