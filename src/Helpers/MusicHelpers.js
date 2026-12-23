/** Address of a song in the music folder. Works from disk, from a sub-folder on GitHub Pages and from the race server. */
export const songUrl = (name) => `music/${encodeURIComponent(name)}`;

const LOOP_BEATS = [8, 16, 32, 64, 128, 256], SLOWEST = 60, FASTEST = 200;

/** The number of beats and exact length of a loop of 2, 4, 8... bars at a whole tempo, when one is close to the measured length. Otherwise null. */
export function findTempo(seconds, most = 0.015) {
  let best = null, off = most;
  for (const beats of LOOP_BEATS) {
    const bpm = Math.round((beats * 60) / seconds), exact = (beats * 60) / bpm;
    if (bpm >= SLOWEST && bpm <= FASTEST && Math.abs(exact - seconds) < off) { best = { beats, seconds: exact }; off = Math.abs(exact - seconds); }
  }
  return best;
}

/** Seconds until the first bar that starts at least `least` from now. Null when the loop has no clear beat. */
export function nextBar(position, length, least) {
  const tempo = findTempo(length);
  if (!tempo) return null;
  const bar = (length * 4) / tempo.beats;
  return Math.ceil((position + least) / bar) * bar - position;
}

/** Start and end in seconds of a loop: without the short silence that MP3 adds at both ends, and exactly on the beat. */
export function findLoop(buffer, quiet = 0.01, most = 0.1) {
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i));
  const silent = (i) => channels.every((c) => Math.abs(c[i]) < quiet), limit = Math.min(Math.round(most * buffer.sampleRate), buffer.length >> 2);
  let from = 0, to = buffer.length;
  while (from < limit && silent(from)) from++;
  while (buffer.length - to < limit && silent(to - 1)) to--;
  const start = from / buffer.sampleRate, whole = buffer.length / buffer.sampleRate, measured = to / buffer.sampleRate - start, length = Math.min(findTempo(measured)?.seconds ?? measured, whole);
  // A file without silence at the end has no room for a later end, so begin earlier instead.
  const begin = Math.min(start, whole - length);
  return { from: begin, to: begin + length };
}

/** The songs in random order. The one that just played never comes first, unless it is the only one. */
export function shuffleSongs(songs, last) {
  const list = [...songs];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  if (list.length > 1 && list[0] === last) list.push(list.shift());
  return list;
}
