import { shuffleSongs, songUrl } from './Helpers/MusicHelpers.js';

/** Plays the songs of the music folder in random order. The list comes from music/songs.js, made by the build. */
export class Songs {
  #songs = Array.isArray(window.SURF_SONGS) ? [...window.SURF_SONGS] : [];
  #queue = [];
  #player = null;
  #gain = null;
  #level = 0;
  #blocked = false;

  /** False when the folder is empty or none of its songs can be played. */
  get ready() { return this.#songs.length > 0; }

  /** Call from a tap or key press: browsers allow music only after one. */
  start(ctx) {
    if (this.#player || !this.ready) return;
    const player = (this.#player = new Audio());
    // From disk, browsers silence songs routed through the mixer. Elsewhere it is needed: iPhones ignore the player's own volume.
    if (location.protocol !== 'file:') {
      this.#gain = ctx.createGain();
      ctx.createMediaElementSource(player).connect(this.#gain).connect(ctx.destination);
    }
    this.setLevel(this.#level);
    player.onended = () => { this.#next(); this.#resume(); };
    player.onerror = () => this.#skip();
    for (const type of ['pointerup', 'keydown']) addEventListener(type, () => { this.#blocked = false; });
    document.addEventListener('visibilitychange', () => { if (document.hidden) player.pause(); });
    this.#next(); this.#resume();
  }

  setLevel(level) {
    this.#level = level;
    if (this.#gain) this.#gain.gain.value = level; else if (this.#player) this.#player.volume = level;
  }

  /** Called every frame; does nothing when the player is already in the wanted state. */
  play(on) {
    if (!this.#player || !this.ready || on === !this.#player.paused) return;
    if (!on) this.#player.pause(); else if (!this.#blocked && !document.hidden) this.#resume();
  }

  #resume() { this.#player.play().catch((e) => { if (e.name === 'NotAllowedError') this.#blocked = true; }); }

  #next() {
    if (!this.#queue.length) this.#queue = shuffleSongs(this.#songs, this.current);
    this.current = this.#queue.shift();
    this.#player.src = songUrl(this.current);
  }

  /** Leaves out a song that is missing or in a format this browser cannot play. */
  #skip() {
    const bad = this.current, playing = !this.#player.paused;
    console.warn(`Song skipped: ${bad}`);
    this.#songs = this.#songs.filter((s) => s !== bad); this.#queue = this.#queue.filter((s) => s !== bad);
    if (!this.ready) { this.#player.pause(); return; }
    this.#next();
    if (playing) this.#resume();
  }
}
