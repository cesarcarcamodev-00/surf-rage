import { shuffleSongs, songUrl, trimSilence } from './Helpers/MusicHelpers.js';

/** Repeats one recording from memory without a gap. Offers the few parts of an audio element that Songs uses. */
export class LoopPlayer {
  #source = null;
  #position = 0;
  #startedAt = 0;

  constructor(ctx, out, buffer) { Object.assign(this, { ctx, out, buffer }, trimSilence(buffer)); }

  get paused() { return !this.#source; }

  async play() {
    if (this.#source) return;
    const source = (this.#source = this.ctx.createBufferSource());
    Object.assign(source, { buffer: this.buffer, loop: true, loopStart: this.from, loopEnd: this.to });
    source.connect(this.out);
    this.#startedAt = this.ctx.currentTime;
    source.start(0, this.from + this.#position);
  }

  pause() {
    if (!this.#source) return;
    this.#position = (this.#position + this.ctx.currentTime - this.#startedAt) % (this.to - this.from);
    this.#source.stop(); this.#source.disconnect(); this.#source = null;
  }
}

/** Gives each race one song of the music folder, repeated until the race is left. The list comes from music/songs.js, made by the build. */
export class Songs {
  #songs = Array.isArray(window.SURF_SONGS) ? [...window.SURF_SONGS] : [];
  #queue = [];
  #ctx = null;
  #gain = null;
  #player = null;
  #element = null;
  #recording = null;
  #before = null;
  #level = 0;
  #blocked = false;

  /** False when the folder is empty or none of its songs can be played. */
  get ready() { return this.#songs.length > 0; }

  /** Call from a tap or key press: browsers allow music only after one. */
  start(ctx) {
    if (this.#ctx) return;
    this.#ctx = ctx;
    for (const type of ['pointerup', 'keydown']) addEventListener(type, () => { this.#blocked = false; });
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.#player?.pause(); });
    // From disk, browsers silence songs routed through the mixer and refuse to load them into memory.
    // Elsewhere the mixer is needed: iPhones ignore the player's own volume.
    if (location.protocol !== 'file:') { this.#gain = ctx.createGain(); this.#gain.connect(ctx.destination); }
    this.setLevel(this.#level);
  }

  /** Picks the song for a new race. Every song gets its turn before any comes back. */
  newRace() {
    this.#player?.pause(); this.#player = null;
    if (!this.#ctx || !this.ready) return;
    if (!this.#queue.length) this.#queue = shuffleSongs(this.#songs, this.current);
    this.#before = this.current; this.current = this.#queue.shift();
    if (this.#gain) this.#loop(this.current); else this.#stream(this.current);
  }

  /** Held in memory, because reopening the file at each repeat leaves a gap. */
  async #loop(name) {
    const recording = this.#recording?.name === name ? this.#recording : { name };
    this.#recording = recording;
    try {
      if (!recording.buffer) {
        const file = await fetch(songUrl(name));
        if (!file.ok) throw new Error('Song not found');
        recording.buffer = await this.#ctx.decodeAudioData(await file.arrayBuffer());
      }
    } catch { if (this.#recording === recording && !this.#player) this.#stream(name); return; }
    // Another race may have started while this song was loading.
    if (this.#recording === recording && !this.#player) this.#player = new LoopPlayer(this.#ctx, this.#gain, recording.buffer);
  }

  /** Played straight from the file, for pages opened from disk and songs that cannot be held in memory. */
  #stream(name) {
    if (!this.#element) {
      this.#element = Object.assign(new Audio(), { loop: true, onerror: () => this.#skip() });
      if (this.#gain) this.#ctx.createMediaElementSource(this.#element).connect(this.#gain);
    }
    this.#player = this.#element;
    this.#element.src = songUrl(name);
    this.setLevel(this.#level);
  }

  setLevel(level) {
    this.#level = level;
    if (this.#gain) this.#gain.gain.value = level; else if (this.#element) this.#element.volume = level;
  }

  /** Called every frame; does nothing when the player is already in the wanted state. */
  play(on) {
    if (!this.#player || !this.ready || on === !this.#player.paused) return;
    if (!on) this.#player.pause();
    else if (!this.#blocked && !document.hidden) this.#player.play().catch((e) => { if (e.name === 'NotAllowedError') this.#blocked = true; });
  }

  /** Leaves out a song that is missing or in a format this browser cannot play. */
  #skip() {
    if (this.#player !== this.#element) return;
    const bad = this.current;
    console.warn(`Song skipped: ${bad}`);
    this.#songs = this.#songs.filter((s) => s !== bad); this.#queue = this.#queue.filter((s) => s !== bad);
    this.current = this.#before; // The broken song never played, so it does not count as the last one.
    this.newRace();
  }
}
