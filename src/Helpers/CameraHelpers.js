import { clamp } from './MathHelpers.js';

/** How upright the screen is: 0 for square or wide screens, 1 for a phone held upright. */
export const uprightness = (aspect) => clamp((1 - aspect) / 0.45, 0, 1);

/** Opens the view on an upright screen, which would otherwise show only a narrow strip of sea. Degrees, top to bottom. */
export function uprightFov(fov, upright) {
  const half = Math.tan((fov * Math.PI) / 360) * (1 + 0.38 * upright);
  return Math.min((Math.atan(half) * 360) / Math.PI, Math.max(fov, 100));
}
