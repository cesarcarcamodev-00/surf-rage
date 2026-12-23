/** localStorage can be blocked or full; the game must still run without it. */
export function loadJson(key) {
  try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
}

export function saveJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Settings simply last for this visit. */ }
}
