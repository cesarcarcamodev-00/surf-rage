import { shuffleSongs, songUrl, findLoop, nextBar } from './Helpers/MusicHelpers.js';

/** The finish: how muffled the song gets, and the shortest and usual wait before it bursts back. */
const MUFFLED = 380, LEAST = 1, USUAL = 1.4;

/** Repeats one recording from memory without a gap. Offers the few parts of an audio element that Songs uses. */
export class LoopPlayer {
  #source = null;
  #position = 0;
  #startedAt = 0;

  constructor(ctx, out, buffer) { Object.assign(this, { ctx, out, buffer }, findLoop(buffer)); }

  get paused() { return !this.#source; }

  async play() {
    if (this.#source) return;
    const source = (this.#source = this.ctx.createBufferSource());
    Object.assign(source, { buffer: this.buffer, loop: true, loopStart: this.from, loopEnd: this.to });
    source.connect(this.out);
    this.#startedAt = this.ctx.currentTime;
    source.start(0, this.from + this.#position);
  }

  /** Seconds into the loop. */
  get position() { return (this.#position + (this.#source ? this.ctx.currentTime - this.#startedAt : 0)) % (this.to - this.from); }

  /** Seconds until a bar starts, at least `least` from now, or null without a clear beat. */
  nextBar(least) { return this.#source ? nextBar(this.position, this.to - this.from, least) : null; }

  pause() {
    if (!this.#source) return;
    this.#position = this.position;
    this.#source.stop(); this.#source.disconnect(); this.#source = null;
  }
}

/** Gives each race one song of the music folder, repeated until the race is left. The list comes from music/songs.js, made by the build. */
export class Songs {
  #songs = Array.isArray(window.SURF_SONGS) ? [...window.SURF_SONGS] : [];
  #queue = [];
  #ctx = null;
  #gain = null;
  #filter = null;
  #swell = null;
  #player = null;
  #element = null;
  #recording = null;
  #before = null;
  #level = 0;
  #blocked = false;

  /** False when the folder is empty or none of its songs can be played. */
  get ready() { return this.#songs.length > 0; }

  /** Call from a tap or key press: browsers allow music only after one. `listener` also gets the sound, where the mixer is used. */
  start(ctx, listener) {
    if (this.#ctx) return;
    this.#ctx = ctx;
    for (const type of ['pointerup', 'keydown']) addEventListener(type, () => { this.#blocked = false; });
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.#player?.pause(); });
    // From disk, browsers silence songs routed through the mixer and refuse to load them into memory.
    // Elsewhere the mixer is needed: iPhones ignore the player's own volume.
    if (location.protocol !== 'file:') {
      this.#gain = ctx.createGain(); this.#filter = ctx.createBiquadFilter(); this.#swell = ctx.createGain();
      this.#filter.type = 'lowpass'; this.#filter.frequency.value = ctx.sampleRate / 2;
      this.#gain.connect(this.#filter).connect(this.#swell).connect(ctx.destination);
      this.#swell.connect(listener);
    }
    this.setLevel(this.#level);
  }

  /** Picks the song for a new race. Every song gets its turn before any comes back. */
  newRace() {
    this.#player?.pause(); this.#player = null; this.#settle();
    if (!this.#ctx || !this.ready) return;
    if (!this.#queue.length) this.#queue = shuffleSongs(this.#songs, this.current);
    this.#before = this.current; this.current = this.#queue.shift();
    if (this.#gain) this.#loop(this.current); else this.#stream(this.current);
  }

  /** Back to the plain sound of the recording. */
  #settle() {
    if (!this.#filter) return;
    for (const p of [this.#filter.frequency, this.#swell.gain]) p.cancelScheduledValues(0);
    this.#filter.frequency.value = this.#ctx.sampleRate / 2; this.#swell.gain.value = 1;
  }

  /** The finish line: the song sinks under water and bursts back on a downbeat. Returns the seconds until then. */
  finish() {
    const wait = this.#player?.nextBar?.(LEAST) ?? USUAL;
    if (!this.#filter) return wait;
    const t = this.#ctx.currentTime, open = this.#ctx.sampleRate / 2, { frequency } = this.#filter, { gain } = this.#swell;
    this.#settle();
    frequency.setValueAtTime(open, t); frequency.exponentialRampToValueAtTime(MUFFLED, t + 0.3);
    // A last breath in just before the beat.
    frequency.setValueAtTime(MUFFLED, t + wait - 0.6); frequency.exponentialRampToValueAtTime(1500, t + wait - 0.02); frequency.setValueAtTime(open, t + wait);
    gain.setValueAtTime(1, t); gain.linearRampToValueAtTime(0.8, t + 0.3);
    gain.setValueAtTime(0.8, t + wait - 0.12); gain.linearRampToValueAtTime(0.3, t + wait - 0.02);
    gain.setValueAtTime(1.35, t + wait); gain.linearRampToValueAtTime(1.15, t + wait + 3);
    return wait + (this.#ctx.outputLatency || 0);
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
