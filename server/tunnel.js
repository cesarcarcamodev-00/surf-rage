import { spawn } from 'node:child_process';
import { cloudflaredPath, tunnelLink } from '../src/Helpers/ServerHelpers.js';

const PATIENCE = 45000;

/** Opens a temporary public https address for the local port. Closes together with this program. */
export function openTunnel(port, { onLink, onFail }) {
  // cloudflared prefers QUIC, which runs over UDP and is blocked on many networks. HTTP/2 runs over TCP.
  const child = spawn(cloudflaredPath(), ['tunnel', '--no-autoupdate', '--protocol', 'http2', '--url', `http://127.0.0.1:${port}`], { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
  let output = '', link = null, over = false;
  const fail = (reason) => { if (over) return; over = true; clearTimeout(timer); child.kill(); onFail(reason, output.trim().split('\n').slice(-6).join('\n')); };
  const timer = setTimeout(() => fail('slow'), PATIENCE);
  const read = (chunk) => {
    output = (output + chunk).slice(-8000);
    // The address is printed a little before it works.
    if (link || !/Registered tunnel connection/.test(output)) return;
    link = tunnelLink(output);
    if (link) { clearTimeout(timer); onLink(link); }
  };
  child.stdout.on('data', read); child.stderr.on('data', read);
  child.on('error', (e) => fail(e.code === 'ENOENT' ? 'missing' : e.message));
  child.on('exit', () => fail('closed'));
  process.on('exit', () => child.kill());
}
