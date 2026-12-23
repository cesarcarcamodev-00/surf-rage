export const isTouchDevice = () => navigator.maxTouchPoints > 0 && matchMedia('(hover: none) and (pointer: coarse)').matches;

/** How far the phone is rolled like a steering wheel, in degrees. Positive is to the left. */
export function rollFromOrientation(beta, gamma, screenAngle) {
  const r = Math.PI / 180, b = beta * r, g = gamma * r, a = screenAngle * r;
  // World "up" in the phone's own axes, then measured along the screen's horizontal edge.
  const upX = -Math.cos(b) * Math.sin(g), upY = Math.sin(b);
  return Math.asin(Math.min(Math.max(upX * Math.cos(a) - upY * Math.sin(a), -1), 1)) / r;
}

export const screenAngle = () => screen.orientation?.angle ?? window.orientation ?? 0;

/** Full screen where the browser allows it (iPhones do not). `hold` keeps the picture from flipping while the phone is tilted. */
export async function enterFullscreen(hold) {
  try {
    await document.documentElement.requestFullscreen?.({ navigationUI: 'hide' });
    if (hold) await screen.orientation?.lock?.(innerHeight > innerWidth ? 'portrait' : 'landscape'); else screen.orientation?.unlock?.();
  } catch { /* The game also works in a normal page. */ }
}

/** Milliseconds between screen refreshes, timed while the page is idle. Falls back to 60 Hz when it cannot be measured. */
export const measureRefresh = (frames = 14) => new Promise((resolve) => {
  const gaps = [];
  let last = 0;
  const finish = () => resolve(gaps.length > 4 ? gaps.sort((a, b) => a - b)[gaps.length >> 1] : 1000 / 60);
  const timer = setTimeout(finish, 600);
  const tick = (now) => {
    if (last) gaps.push(now - last);
    last = now;
    if (gaps.length < frames) requestAnimationFrame(tick); else { clearTimeout(timer); finish(); }
  };
  requestAnimationFrame(tick);
});
