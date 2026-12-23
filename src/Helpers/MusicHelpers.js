/** Address of a song in the music folder. Works from disk, from a sub-folder on GitHub Pages and from the race server. */
export const songUrl = (name) => `music/${encodeURIComponent(name)}`;

/** Start and end in seconds of a recording without the short silence that MP3 adds at both ends. */
export function trimSilence(buffer, quiet = 0.01, most = 0.1) {
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i));
  const silent = (i) => channels.every((c) => Math.abs(c[i]) < quiet), limit = Math.min(Math.round(most * buffer.sampleRate), buffer.length >> 2);
  let from = 0, to = buffer.length;
  while (from < limit && silent(from)) from++;
  while (buffer.length - to < limit && silent(to - 1)) to--;
  return { from: from / buffer.sampleRate, to: to / buffer.sampleRate };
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
