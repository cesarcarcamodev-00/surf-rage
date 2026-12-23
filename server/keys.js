/** Tells the start script to run the server again. */
export const RESTART = 75;
// A key held down must not restart the new server as well.
const SETTLE = 1000;

/** R restarts and Q or Ctrl+C stops. Returns false when there is no keyboard to listen to. */
export function listenForKeys() {
  const { stdin } = process;
  if (!stdin.isTTY) return false;
  const since = Date.now();
  stdin.setRawMode(true);
  stdin.setEncoding('utf8');
  stdin.on('data', (key) => {
    // Ctrl+C arrives as a plain character here, so Windows does not ask to "terminate batch job".
    if (key === '\x03' || key.toLowerCase() === 'q') { console.log('\nStopped.'); process.exit(0); }
    if (key.toLowerCase() === 'r' && Date.now() - since > SETTLE) { console.log('\nRestarting...\n'); process.exit(RESTART); }
  });
  return true;
}
