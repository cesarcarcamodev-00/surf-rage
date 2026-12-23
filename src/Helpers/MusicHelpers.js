/** Address of a song in the music folder. Works from disk, from a sub-folder on GitHub Pages and from the race server. */
export const songUrl = (name) => `music/${encodeURIComponent(name)}`;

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
