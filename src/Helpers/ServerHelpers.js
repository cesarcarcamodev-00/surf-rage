import { existsSync } from 'node:fs';
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { extname } from 'node:path';

/** Kinds of song browsers can play. MP3 and M4A work in all of them. */
const SONG_TYPES = { '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.aac': 'audio/aac', '.ogg': 'audio/ogg', '.opus': 'audio/ogg', '.wav': 'audio/wav', '.flac': 'audio/flac' };

export const songType = (name) => SONG_TYPES[extname(name).toLowerCase()];

/** Names of the songs in a folder; empty when there is no such folder. */
export async function listSongs(dir) {
  const files = await readdir(dir, { withFileTypes: true }).catch(() => []);
  return files.filter((f) => f.isFile() && !f.name.startsWith('.') && songType(f.name)).map((f) => f.name).sort();
}

/** The list as a script, because a page opened from disk may not read other files. */
export const songScript = (songs) => `// Made by "npm run songs". Do not edit.\nwindow.SURF_SONGS = ${JSON.stringify(songs, null, 2)};\n`;

export async function writeSongList(dir) {
  await mkdir(dir, { recursive: true });
  const songs = await listSongs(dir);
  await writeFile(`${dir}songs.js`, songScript(songs));
  return songs;
}

/** The part of a file asked for by a Range header: null for all of it, false when it lies outside the file. */
export function byteRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header ?? '');
  if (!m || (!m[1] && !m[2])) return null;
  const start = m[1] ? Number(m[1]) : Math.max(size - Number(m[2]), 0);
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  return start <= end && start < size ? { start, end } : false;
}

/** Addresses other devices on the same network can open. Virtual adapters are left out. */
export const localAddresses = (port) => Object.entries(networkInterfaces()).filter(([name]) => !/vEthernet|WSL|VirtualBox|VMware|Loopback|docker/i.test(name))
  .flatMap(([, list]) => list).filter((a) => a.family === 'IPv4' && !a.internal).map((a) => `http://${a.address}:${port}`);

/** True when a page's origin is the very site it is connecting to, over http or https. */
export const isOwnPage = (origin, host) => Boolean(host) && (origin === `http://${host}` || origin === `https://${host}`);

/** The public address in cloudflared's output, or null. */
export const tunnelLink = (text) => text.match(/https:\/\/(?!api\.)[a-z0-9-]+\.trycloudflare\.com/)?.[0] ?? null;

/** Where cloudflared is: CLOUDFLARED if set, its usual Windows folders, else whatever the system finds. */
export const cloudflaredPath = () => process.env.CLOUDFLARED
  || [process.env['ProgramFiles(x86)'], process.env.ProgramFiles].filter(Boolean).map((dir) => `${dir}\\cloudflared\\cloudflared.exe`).find((file) => existsSync(file))
  || 'cloudflared';
