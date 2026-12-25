import { Color, Vector3 } from 'three';

/**
 * Colour and light for the whole picture. Colours are linear, not sRGB.
 * Each value keeps one object for good, so every shader that shares it follows a change of look.
 */
const BRIGHT = {
  sunDir: [0.62, 0.55, 0.42], horizon: [0.46, 0.77, 1], fog: 0.00085,
  sunLight: [0xffedcc, 3.9], fill: [0xffe2c4, 0.75], environment: 0.62,
  // Sky
  uZenith: [0.03, 0.24, 0.88], uGlow: [1, 0.78, 0.45], uGlowAmount: [0.16, 0.4, 0], uCover: 0,
  uCloudLit: [1.25, 1.2, 1.12], uCloudShade: [0.62, 0.74, 0.92], uCloudEdge: [1, 0.85, 0.6], uPuffLit: [1.12, 1.08, 1.03], uPuffShade: [0.72, 0.84, 0.97],
  // Water
  uDeep: [0, 0.085, 0.24], uMid: [0, 0.27, 0.42], uShallow: [0.03, 0.66, 0.66], uThrough: [0, 0.42, 0.36], uFoamCol: [0.86, 0.95, 1], uAerated: [0.12, 0.72, 0.74], uSparkle: [1, 0.86, 0.62],
  // How much water shows on skin and hulls.
  uWetness: 0,
  // Spray
  uSprayLow: [0.72, 0.88, 1], uSprayHigh: [1.02, 1.02, 1],
  // Lens. film: 0 keeps the punchy curve, 1 uses a film curve with the grade below.
  uRetro: 0, uFilm: 0, uExposure: 1, uSaturation: 1, uShadowTint: [1, 1, 1], uLightTint: [1, 1, 1], uOlive: 0, uGrain: 0, uFringe: 0, bloom: [0.16, 0.6, 1.5],
};

const FILM_DAY = {
  sunDir: [0.70, 0.46, 0.52], horizon: [0.62, 0.79, 0.93], fog: 0.0012,
  sunLight: [0xffe0b8, 4.6], fill: [0xcfdcf0, 0.28], environment: 0.8,
  uZenith: [0.035, 0.17, 0.56], uGlow: [1, 0.80, 0.56], uGlowAmount: [0.30, 0.5, 0.35], uCover: -0.045,
  uCloudLit: [1.45, 1.36, 1.24], uCloudShade: [0.58, 0.65, 0.76], uCloudEdge: [1, 0.82, 0.58], uPuffLit: [1.2, 1.14, 1.05], uPuffShade: [0.62, 0.72, 0.84],
  uDeep: [0.004, 0.034, 0.062], uMid: [0.006, 0.13, 0.185], uShallow: [0.05, 0.42, 0.41], uThrough: [0.01, 0.22, 0.185], uFoamCol: [0.88, 0.90, 0.90], uAerated: [0.13, 0.36, 0.37], uSparkle: [1, 0.84, 0.62], uWetness: 1,
  uSprayLow: [0.66, 0.72, 0.78], uSprayHigh: [1, 0.98, 0.94],
  uFilm: 1, uExposure: 1.42, uSaturation: 1.12, uShadowTint: [0.93, 1.0, 1.06], uLightTint: [1.03, 1.0, 0.955], uOlive: 0.38, uGrain: 0.03, uFringe: 0.0006, bloom: [0.16, 0.7, 1.7],
};

const FILM_SUNSET = {
  sunDir: [0.72, 0.21, 0.60], horizon: [0.98, 0.50, 0.34], fog: 0.0013,
  sunLight: [0xffa45c, 5.6], fill: [0xa9b4dc, 0.34], environment: 0.95,
  uZenith: [0.075, 0.13, 0.40], uGlow: [1, 0.42, 0.13], uGlowAmount: [0.34, 0.9, 0.42], uCover: -0.03,
  uCloudLit: [1.9, 0.80, 0.46], uCloudShade: [0.38, 0.27, 0.42], uCloudEdge: [1.5, 0.75, 0.35], uPuffLit: [1.35, 0.66, 0.44], uPuffShade: [0.56, 0.36, 0.44],
  uDeep: [0.004, 0.026, 0.060], uMid: [0.008, 0.078, 0.120], uShallow: [0.07, 0.23, 0.22], uThrough: [0.05, 0.17, 0.115], uFoamCol: [1, 0.84, 0.74], uAerated: [0.15, 0.25, 0.24], uSparkle: [1, 0.62, 0.32], uWetness: 1,
  uSprayLow: [0.60, 0.50, 0.50], uSprayHigh: [1.12, 0.84, 0.64],
  uFilm: 1, uExposure: 1.42, uSaturation: 1.18, uShadowTint: [0.92, 0.99, 1.09], uLightTint: [1.05, 0.995, 0.92], uOlive: 0.5, uGrain: 0.034, uFringe: 0.0007, bloom: [0.17, 0.7, 1.9],
};

/** A 1996 console: few big pixels, 15 bit colour, thick haze, plain water and light. */
const N64 = {
  ...BRIGHT, uRetro: 1, sunDir: [0.58, 0.62, 0.45], horizon: [0.55, 0.74, 0.92], fog: 0.0026,
  sunLight: [0xfff0d0, 2.7], fill: [0xdfe8ff, 1.5], environment: 0.12,
  uZenith: [0.06, 0.24, 0.72], uGlowAmount: [0.1, 0.2, 0],
  uDeep: [0.004, 0.045, 0.19], uMid: [0.01, 0.13, 0.36], uShallow: [0.05, 0.42, 0.52], uFoamCol: [0.92, 0.97, 1],
};

export const LOOKS = { bright: ['Bright', BRIGHT], day: ['Film day', FILM_DAY], sunset: ['Film sunset', FILM_SUNSET], n64: ['N64', N64] };

export const SUN_DIR = new Vector3(...BRIGHT.sunDir).normalize();
export const HORIZON = new Color(...BRIGHT.horizon);

/** Shader inputs, by name. Shaders pick the ones they need. */
export const lookUniforms = Object.fromEntries(Object.entries(BRIGHT).filter(([name]) => name.startsWith('u'))
  .map(([name, v]) => [name, { value: Array.isArray(v) ? new Vector3(...v) : v }]));

/** Shared by everything water runs down. */
export const wetTime = { value: 0 };

/** Low golden sun in warm haze over brown-green water. Laid over any look while racing in the swamp. */
export const SWAMP_MOOD = {
  sunDir: [0.72, 0.3, 0.5], horizon: [0.44, 0.38, 0.19], fog: 0.0046, sunLight: [0xffbe70, 3.7],
  uZenith: [0.1, 0.2, 0.22], uGlow: [1, 0.55, 0.18], uGlowAmount: [0.14, 0.3, 0.1], bloom: [0.08, 0.6, 1.8], uSparkle: [0.6, 0.42, 0.2],
  uCloudLit: [0.95, 0.74, 0.46], uCloudShade: [0.36, 0.36, 0.3], uCloudEdge: [1, 0.68, 0.35], uPuffLit: [0.62, 0.52, 0.3], uPuffShade: [0.4, 0.37, 0.22],
  uDeep: [0.012, 0.028, 0.012], uMid: [0.035, 0.066, 0.022], uShallow: [0.1, 0.115, 0.035], uThrough: [0.06, 0.075, 0.012], uAerated: [0.2, 0.22, 0.12], uFoamCol: [0.86, 0.84, 0.7],
  uSprayLow: [0.66, 0.64, 0.5], uSprayHigh: [1, 0.95, 0.8],
  // Without a mirror, water this brown would pass for a field, and a low sun leaves its plain waves black.
  retro: { sunDir: [0.5, 0.95, 0.35], sunLight: [0xffd8a0, 2.7], uDeep: [0.012, 0.06, 0.04], uMid: [0.025, 0.105, 0.065], uShallow: [0.12, 0.26, 0.15] },
};

/** Moves every shared value to another look, with a track's own mood on top. Lights, fog and glow are set by their owners. */
export function setLook(name, mood) {
  const look = { ...LOOKS[name][1], ...mood, ...(LOOKS[name][1].uRetro && mood?.retro) };
  SUN_DIR.set(...look.sunDir).normalize();
  HORIZON.setRGB(...look.horizon);
  for (const [key, u] of Object.entries(lookUniforms)) if (Array.isArray(look[key])) u.value.set(...look[key]); else u.value = look[key] ?? 0;
  return look;
}
