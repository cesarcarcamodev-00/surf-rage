import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { pipeline } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { byteRange, isOwnPage, listSongs, localAddresses, songScript, songType } from '../src/Helpers/ServerHelpers.js';
import { acceptKey } from '../src/Helpers/WebSocketHelpers.js';
import { PORT } from '../src/net/rules.js';
import { Connection } from './connection.js';
import { Race } from './race.js';
import { listenForKeys } from './keys.js';
import { openTunnel } from './tunnel.js';

const ROOT = new URL('../', import.meta.url);
const MUSIC = fileURLToPath(new URL('music/', ROOT));
// Only these files and the songs in the music folder leave this computer.
const FILES = { '/': ['index.html', 'text/html'], '/styles.css': ['styles.css', 'text/css'], '/dist/game.js': ['dist/game.js', 'text/javascript'] };
const MAX_CONNECTIONS = 20;
const port = Number(process.env.PORT) || PORT, online = process.argv.includes('--online');
// Render tells the server its public address here. Nothing else sets it.
const hosted = process.env.RENDER_EXTERNAL_URL;
// Only the start scripts ask for keys, because they are what starts the server again.
const keys = process.argv.includes('--keys') && listenForKeys();
const stopHint = keys ? 'Press R to restart, or Q to stop.' : 'Press Ctrl+C to stop.';
const race = new Race((text) => console.log(text));
/** What the lobby tells people to open. Online or hosted, this computer's own addresses stay private. */
let addresses = hosted ? [hosted] : online ? [] : localAddresses(port), connections = 0;

/** Sends a song, or the part asked for: iPhones only play songs that come in parts. */
const sendSong = async (path, request, response) => {
  try {
    const name = decodeURIComponent(path.slice('/music/'.length)), songs = await listSongs(MUSIC);
    // Read from the folder each time, so new songs need no restart.
    if (name === 'songs.js') { response.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' }).end(songScript(songs)); return; }
    if (!songs.includes(name)) { response.writeHead(404).end(); return; }
    const { size } = await stat(MUSIC + name), part = byteRange(request.headers.range, size);
    if (part === false) { response.writeHead(416, { 'Content-Range': `bytes */${size}` }).end(); return; }
    const { start, end } = part ?? { start: 0, end: size - 1 };
    response.writeHead(part ? 206 : 200, { 'Content-Type': songType(name), 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1, 'Cache-Control': 'no-cache', ...(part && { 'Content-Range': `bytes ${start}-${end}/${size}` }) });
    if (!size) { response.end(); return; }
    pipeline(createReadStream(MUSIC + name, { start, end }), response, () => {});
  } catch { if (!response.headersSent) response.writeHead(400); response.end(); }
};

const server = createServer(async (request, response) => {
  const path = request.url.split('?')[0];
  if (path === '/race-info') { response.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify({ addresses, online: online || Boolean(hosted), stats: race.stats })); return; }
  if (path.startsWith('/music/') && request.method === 'GET') { await sendSong(path, request, response); return; }
  const file = Object.hasOwn(FILES, path) && FILES[path];
  if (!file || request.method !== 'GET') { response.writeHead(404).end(); return; }
  try {
    const body = await readFile(fileURLToPath(new URL(file[0], ROOT)));
    response.writeHead(200, { 'Content-Type': `${file[1]}; charset=utf-8`, 'Cache-Control': 'no-cache' }).end(body);
  } catch { response.writeHead(500).end('Run npm run build first'); }
});

server.on('upgrade', (request, socket) => {
  const { origin, host, 'sec-websocket-key': key } = request.headers;
  socket.on('error', () => {});
  // Only pages from this server may join, not other websites.
  if (request.url !== '/race' || !key || !isOwnPage(origin, host)) { socket.end('HTTP/1.1 403 Forbidden\r\n\r\n'); return; }
  if (connections >= MAX_CONNECTIONS) { socket.end('HTTP/1.1 503 Service Unavailable\r\n\r\n'); return; }
  connections++;
  socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${acceptKey(key)}\r\n\r\n`);
  let player = null;
  const connection = new Connection(socket, { onMessage: (m) => race.receive(player, m), onClose: () => { connections--; race.leave(player); } });
  player = race.join(connection);
});

const showLocal = () => {
  if (hosted) { console.log(`Surf Rage race server, online at ${hosted}`); return; }
  console.log('Surf Rage race server. Open one of these on every device, on the same Wi-Fi:');
  for (const a of [`http://localhost:${port}  (this computer)`, ...addresses]) console.log(`  ${a}`);
  console.log(stopHint);
};

const goOnline = () => {
  console.log('Opening a public link through Cloudflare. This can take up to a minute...');
  openTunnel(port, {
    onLink: (link) => {
      addresses = [link];
      console.log(`\nReady. Send this link to your friends (up to 3), and open it yourself:\n\n  ${link}\n\nAnyone with the link can join. It stops working when you ${keys ? 'restart or ' : ''}close this window.\n${stopHint}\n`);
    },
    onFail: (reason, details) => {
      if (reason === 'missing') console.error('\ncloudflared is not installed on this computer. Install it with:\n\n  winget install --id Cloudflare.cloudflared\n\nThen close this window and start again. On Mac: brew install cloudflared');
      else console.error(`\nThe Cloudflare link ${addresses.length ? 'has closed' : 'could not be opened'}. Start again to get a new one.${reason === 'slow' ? '\nThis network may be blocking Cloudflare (TCP port 7844). Another network, such as a phone hotspot, may work.' : ''}\n${details}`);
      process.exit(1);
    },
  });
};

server.on('error', (e) => { console.error(e.code === 'EADDRINUSE' ? `Port ${port} is in use. Is the race server already running?` : e.message); process.exit(1); });
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => process.exit(0));
// Online, only the tunnel on this computer needs to reach the server.
server.listen(port, online ? '127.0.0.1' : undefined, online ? goOnline : showLocal);
