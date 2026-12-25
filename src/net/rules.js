/** Numbers shared by the game and the race server. */
export const PORT = 5180;
/** Most people in one race. Two are enough to start. */
export const PLAYERS = 4;
/** Bikes to choose from: the length of PRESETS in main.js. */
export const BIKES = 9;
/** Most characters in a nickname. */
export const NAME_LENGTH = 14;
/** Seconds the others get once two riders are ready. */
export const READY_WAIT = 20;
export const LAPS = 3;
/** World clock at the moment the race starts, in seconds. Waves are a function of this clock. */
export const START_TIME = 40;
/** Position updates per second from each player. */
export const SEND_RATE = 30;
/** Seconds from the start of a kick until the player may kick again, and the least time between two landing. */
export const KICK_WAIT = 0.34, KICK_GAP = 0.2;
export const ZONE_DAMAGE = { head: 1.45, body: 1.1, limb: 0.75 };
/** Balance a kick between two players costs, before the zone and the closing speed. */
export const DUEL_DAMAGE = 36;
/** Furthest apart, in metres, two bikes may really have been when a kick is claimed. */
export const KICK_RANGE = 2.8;
export const STATES = ['ride', 'fallen', 'mount'];
/** Extra delay for testing: added round trip, random part, and occasional stalls, all in milliseconds. */
export const DELAYS = {
  none: { ping: 0, jitter: 0, stall: 0 }, d50: { ping: 50, jitter: 8, stall: 0 }, d100: { ping: 100, jitter: 15, stall: 0 },
  d150: { ping: 150, jitter: 25, stall: 0 }, rough: { ping: 130, jitter: 70, stall: 280 },
};
