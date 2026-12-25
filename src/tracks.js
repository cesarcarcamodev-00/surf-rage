import { roundCorners } from './Helpers/TrackHelpers.js';

/**
 * The places to race. Corners are [x, z, radius] in metres and the lap starts at the first one.
 * Corners of about 60 to 95 degrees with a radius near 32 m are long enough to charge a drift.
 * Ramps are [share of the lap, lane]; a boosted jump goes 120 m, so leave about that much before the next corner.
 * Cells are rows of boost cells: [share of the lap, lane, sideways step].
 */
export const TRACKS = [
  {
    name: 'Island Bay',
    points: roundCorners([
      [0, -262, 0], [225, -262, 38], [248, -132, 32], [140, -74, 32], [192, 44, 34], [-45, 150, 34], [-72, 38, 32],
      [-245, 5, 36], [-218, -160, 60], [-140, -262, 60],
    ]),
    ramps: [[0.055, 5], [0.43, -5], [0.64, 5], [0.945, -4]],
    cells: [[0.17, -7, 3], [0.325, 6, -3], [0.49, -2, 4], [0.565, 7, -4], [0.76, -8, 3], [0.845, 5, -3]],
    // x, z, radius, peak height
    islands: [
      [30, -110, 130, 34], [205, 115, 100, 32], [-20, 330, 130, 44], [-160, -60, 120, 52], [430, -270, 150, 70],
      [-30, -430, 150, 42], [-420, 200, 170, 85], [340, 330, 170, 62], [-210, 400, 140, 48], [420, 20, 110, 38],
      [-470, -200, 150, 66], [170, -430, 100, 30],
    ],
    balloons: [[60, 62, -60], [-160, 85, 20], [260, 95, 190], [-330, 75, -210], [90, 110, 260], [380, 80, -140], [-60, 120, -330]],
  },
  {
    name: 'Canal City', city: true,
    points: roundCorners([
      [0, -250, 0], [225, -250, 38], [225, -112, 32], [118, -112, 32], [118, 28, 32], [-20, 62, 32], [-20, 188, 34],
      [-242, 188, 40], [-230, -70, 60], [-140, -250, 34],
    ]),
    ramps: [[0.045, -5], [0.69, -4], [0.815, 5], [0.955, -4]],
    cells: [[0.165, 7, -4], [0.24, -7, 3], [0.39, 5, -3], [0.485, -6, 4], [0.545, 6, -3], [0.64, -4, 3]],
    islands: [],
    // Share of the lap where a bridge crosses. None near a flight.
    bridges: [0.18, 0.325, 0.48, 0.58],
    // Open water: x, z, radius
    bay: [40, -520, 235],
    wheel: [345, -262],
    balloons: [[120, 150, -90], [-330, 170, 60], [330, 160, 160], [-60, 190, 330]],
  },
  {
    name: 'Cypress Swamp', swamp: true, swell: 0.3,
    points: roundCorners([
      [0, -221, 0], [170, -221, 36], [189, -120, 32], [97, -87, 30], [115, 0, 30], [198, 32, 32], [175, 138, 36], [55, 152, 32], [32, 60, 32], [-64, 46, 32], [-83, 147, 34], [-198, 120, 36], [-161, -14, 40], [-216, -120, 40], [-138, -221, 45],
    ]),
    ramps: [[0.045, 5], [0.945, -4]],
    cells: [[0.137, -9, 3], [0.297, 6, -3], [0.43, -7, 3], [0.55, 6, -3], [0.685, -4, 4], [0.815, 6, -3]],
    islands: [], balloons: [],
    // Trees standing in the course: share of the lap, lane, size. The groups split a corner in a short, narrow way inside and a wide one outside.
    trees: [
      [0.135, 5, 2.2], [0.157, -8.5, 2.3], [0.163, -7.5, 2.7], [0.169, -8.5, 2.2], [0.192, 7, 2.3], [0.198, -9, 2.5], [0.245, 0, 2.7],
      [0.266, 8.5, 2.3], [0.273, 8, 2.6], [0.293, -5, 2.4], [0.35, 6, 2.6], [0.357, -8, 2.2], [0.379, -8.5, 2.3], [0.385, -7.5, 2.7], [0.391, -8.5, 2.2],
      [0.42, 2, 2.6], [0.481, -6, 2.3], [0.488, 8, 2.5], [0.506, 8.5, 2.3], [0.513, 8, 2.6], [0.536, -1, 2.6], [0.59, -5, 2.3], [0.597, 8, 2.5],
      [0.614, -8.5, 2.3], [0.621, -7.5, 2.7], [0.628, -8.5, 2.3], [0.652, 4, 2.4], [0.729, -6, 2.5], [0.738, 7, 2.3], [0.79, 4, 2.6], [0.8, -9, 2.3], [0.876, 0, 2.7],
    ],
    // Floating leaves: share of the lap, lane, radius
    lilies: [[0.218, -10, 7], [0.322, 9, 8], [0.455, 8, 8], [0.565, -9, 7], [0.66, -10, 8], [0.7, 9, 7], [0.765, -8, 7], [0.852, 8, 8]],
    cabins: [[0.02, 33], [0.075, -34], [0.13, 34], [0.235, 33], [0.345, -34], [0.41, 34], [0.53, -34], [0.65, 34], [0.735, 34], [0.8, -34], [0.89, 34], [0.965, 33], [0.985, -34]],
  },
];

/** Metres from the middle of the track to the cones on each side. */
export const CONES = 19;

/** A random track, but never the same one three times running. */
export function pickTrack(recent, count = TRACKS.length) {
  const [a, b] = recent.slice(-2), pick = Math.floor(Math.random() * count);
  return pick === a && pick === b ? (pick + 1) % count : pick;
}
