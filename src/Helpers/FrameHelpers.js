/** Shortest time between two drawn frames for each limit, in milliseconds. Each sits just under a multiple of the common screen rates, so frames stay evenly spaced. */
const SHORTEST = { 0: 0, 60: 10, 40: 21.5, 30: 29 };

export const shortestFrame = (limit) => SHORTEST[limit] ?? 0;

/** Time one frame really takes under a limit: a whole number of screen refreshes. */
export const frameTime = (limit, refresh) => refresh * Math.max(Math.ceil(shortestFrame(limit) / refresh), 1);
