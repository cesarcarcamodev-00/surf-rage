import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { listSongs, writeSongList } from '../src/Helpers/ServerHelpers.js';
import { RESTART } from './keys.js';

const root = fileURLToPath(new URL('../', import.meta.url)), out = `${root}release/surf-rage-server/`;

const START = `@echo off
title Surf Rage server
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed on this computer. Install it with:
  echo.
  echo   winget install --id OpenJS.NodeJS.LTS
  echo.
  echo Then close this window and start again.
  pause
  exit /b
)
:start
node server\\server.js %MODE% --keys
if %errorlevel%==${RESTART} goto start
echo.
choice /c RQ /n /m "Press R to start again, or Q to close this window."
if %errorlevel%==1 goto start
`;
const NOTES = `Surf Rage server

Install once on this computer (Windows, in a terminal):
  winget install --id OpenJS.NodeJS.LTS
  winget install --id Cloudflare.cloudflared

Race over the internet: double-click "Start online.cmd" and share the link it shows.
Race on the same Wi-Fi: double-click "Start on Wi-Fi.cmd". Cloudflare is not needed.

Mac or Linux: install Node.js 18 or newer and cloudflared, then run
  node server/server.js --online

If no link appears, the network may be blocking Cloudflare (TCP port 7844).
Try another network, such as a phone hotspot.

Music: put songs (MP3 is safest) in the music folder, then reload the page.

Leave the window open while you play. In that window, press R to restart the server
or Q to stop it. The link changes every time it starts.
`;
const script = (mode) => START.replace('%MODE%', mode).replaceAll('\n', '\r\n');

for (const dir of ['dist', 'server', 'music']) await mkdir(out + dir, { recursive: true });
await build({ entryPoints: [`${root}src/main.js`], bundle: true, minify: true, format: 'iife', outfile: `${out}dist/game.js`, logLevel: 'warning' });
await build({ entryPoints: [`${root}server/server.js`], bundle: true, platform: 'node', target: 'node18', format: 'esm', outfile: `${out}server/server.js`, logLevel: 'warning' });
for (const file of ['index.html', 'styles.css']) await copyFile(root + file, out + file);
for (const song of await listSongs(`${root}music/`)) await copyFile(`${root}music/${song}`, `${out}music/${song}`);
await writeSongList(`${out}music/`);
await writeFile(`${out}package.json`, '{ "name": "surf-rage-server", "private": true, "type": "module" }\n');
await writeFile(`${out}Start online.cmd`, script('--online'));
await writeFile(`${out}Start on Wi-Fi.cmd`, script(''));
await writeFile(`${out}READ ME.txt`, NOTES.replaceAll('\n', '\r\n'));
console.log(`Ready to copy: ${out}`);
