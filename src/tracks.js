/**
 * The places to race. Points are x, z in metres and the lap starts at the first one.
 * Ramps are [share of the lap, lane]; each has a straight behind it, so nobody lands off course.
 * Cells are rows of boost cells: [share of the lap, lane, sideways step].
 */
export const TRACKS = [
  {
    name: 'Island Bay',
    points: [
      [0, -262], [90, -262], [175, -260], [245, -224], [270, -155], [265, -85], [238, -25], [170, 10], [95, 40], [60, 100], [25, 160],
      [-40, 185], [-105, 165], [-165, 115], [-225, 65], [-275, 15], [-290, -60], [-268, -135], [-215, -205], [-145, -248], [-75, -261],
    ],
    ramps: [[0.055, 5], [0.318, -5], [0.612, 5], [0.945, -4]],
    cells: [[0.12, -7, 3], [0.235, 6, -3], [0.42, -2, 4], [0.52, 7, -4], [0.72, -8, 3], [0.86, 5, -3]],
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
    points: [
      [0, -250], [70, -250], [140, -250], [205, -235], [240, -180], [242, -110], [242, -40], [225, 20], [170, 50], [105, 55], [60, 95], [50, 160],
      [10, 205], [-60, 212], [-130, 212], [-200, 200], [-240, 150], [-245, 80], [-245, 10], [-235, -55], [-190, -95], [-165, -145], [-140, -215], [-80, -250],
    ],
    ramps: [[0.045, -5], [0.207, 5], [0.527, -4], [0.699, 5]],
    cells: [[0.11, 7, -4], [0.29, -7, 3], [0.38, 5, -3], [0.45, -6, 4], [0.62, 6, -3], [0.86, -4, 3]],
    islands: [],
    // Share of the lap where a bridge crosses. None near a flight.
    bridges: [0.145, 0.405, 0.6, 0.83],
    // Open water: x, z, radius
    bay: [40, -520, 235],
    wheel: [345, -262],
    balloons: [[120, 150, -90], [-330, 170, 60], [330, 160, 160], [-60, 190, 330]],
  },
];

/** Metres from the middle of the track to the cones on each side. */
export const CONES = 19;

/** A random track, but never the same one three times running. */
export function pickTrack(recent, count = TRACKS.length) {
  const [a, b] = recent.slice(-2), pick = Math.floor(Math.random() * count);
  return pick === a && pick === b ? (pick + 1) % count : pick;
}
