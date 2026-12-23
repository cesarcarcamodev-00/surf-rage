import { fileURLToPath } from 'node:url';
import { writeSongList } from '../src/Helpers/ServerHelpers.js';

const songs = await writeSongList(fileURLToPath(new URL('../music/', import.meta.url)));
console.log(`Songs in the music folder: ${songs.length}`);
