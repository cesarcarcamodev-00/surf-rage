/** Timing moves: kicks thrown at the right moment, counters and drifts. Shared with the race server. */

/** How far ahead or behind, in metres, a rival may be for each grade of kick; anything else is badly timed. */
const LEVEL = { perfect: 0.55, fair: 1.35 };
/** Force of a kick by grade. */
export const KICK_FORCE = { perfect: 1.4, counter: 1.4, fair: 0.75, poor: 0.4 };
/** Balance a countered rider loses. A counter alone never knocks anyone off. */
export const COUNTER_COST = 24;

export const gradeKick = (ahead) => (Math.abs(ahead) < LEVEL.perfect ? 'perfect' : Math.abs(ahead) < LEVEL.fair ? 'fair' : 'poor');

/** Seconds of hard turning: when the bike starts to slide, when the drift is fully charged, and when it is lost. */
export const DRIFT = { slide: 0.25, full: 0.85, lost: 1.7 };
/** Smallest charge that pays off, and seconds of extra thrust for the smallest and for a full charge. */
const PAYS = 0.4, BURST = [0.35, 1.05];

export const driftCharge = (held) => Math.min(Math.max((held - DRIFT.slide) / (DRIFT.full - DRIFT.slide), 0), 1);
/** What the drift bar shows: charging, full (steer out now), or late (about to be lost). */
export const driftStage = (held) => (held > DRIFT.lost - 0.3 ? 'late' : held >= DRIFT.full ? 'full' : 'charging');
export const driftBurst = (charge) => (charge < PAYS ? 0 : charge < 1 ? BURST[0] + (charge - PAYS) * 0.4 : BURST[1]);
