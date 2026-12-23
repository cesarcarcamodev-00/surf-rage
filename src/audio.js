import { clamp } from './Helpers/MathHelpers.js';
import { Songs } from './songs.js';

/** Loudness of songs next to the engine and splashes; finished recordings are loud. */
const SONG_LEVEL = 0.68;

/** The built-in tune. */
const TUNE_LEVEL = 0.3;
/** Loudness of the engine next to the music: idling, and added at full throttle. */
const ENGINE = [0.03, 0.036];

/** Effects stay above this many hertz; below it is room for the kick drum and bass of the music. */
const BASS_ROOM = 220;
/** How far effects step back on a kick drum: strength, and the most they can lose. */
const DUCK = [2.2, 0.5];

/** Every effect is synthesised. Music is the songs in the music folder, or a synthesised loop when there are none. */
export class Sound {
  constructor() { this.muted = false; this.musicOn = true; this.volume = 0.7; this.musicVolume = 1; this.songs = new Songs(); }

  setLevels(volume, music) {
    this.volume = volume; this.musicVolume = music;
    if (this.musicGain) this.musicGain.gain.value = TUNE_LEVEL * music;
    this.setMuted(this.muted);
  }

  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const c = (this.ctx = new Ctx());
    this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : this.volume;
    const comp = c.createDynamicsCompressor();
    this.master.connect(comp).connect(c.destination);
    this.effects = c.createGain(); this.duck = c.createGain();
    const room = [0.54, 1.31].map((q) => { const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = BASS_ROOM; f.Q.value = 20 * Math.log10(q); return f; });
    this.effects.connect(room[0]).connect(room[1]).connect(this.duck).connect(this.master);
    const beat = this.#beatFollower();
    const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf;

    // Four-stroke engine: two detuned saws and a sub, through a throttle-driven filter.
    this.engineGain = c.createGain(); this.engineGain.gain.value = 0;
    this.engineFilter = c.createBiquadFilter(); this.engineFilter.type = 'lowpass'; this.engineFilter.Q.value = 3;
    const shaper = c.createWaveShaper(), curve = new Float32Array(257);
    for (let i = 0; i < 257; i++) curve[i] = Math.tanh((i / 128 - 1) * 2.4);
    shaper.curve = curve;
    this.osc = [['sawtooth', 1, 0.3], ['sawtooth', 1.505, 0.16], ['square', 0.5, 0.26]].map(([type, ratio, g]) => {
      const o = c.createOscillator(), a = c.createGain();
      o.type = type; a.gain.value = g; o.connect(a).connect(shaper); o.start();
      return { o, ratio };
    });
    shaper.connect(this.engineFilter).connect(this.engineGain).connect(this.effects);
    const loop = (type, freq, q) => {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = buf; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0;
      s.connect(f).connect(g).connect(this.effects); s.start();
      return { f, g };
    };
    this.wash = loop('bandpass', 900, 0.5);
    this.sea = loop('lowpass', 420, 0.3);
    this.sea.g.gain.value = 0.09;
    this.musicGain = c.createGain(); this.musicGain.gain.value = TUNE_LEVEL * this.musicVolume; this.musicGain.connect(this.master); this.musicGain.connect(beat);
    this.stepIndex = 0; this.nextStep = c.currentTime + 0.1;
    this.songs.start(c, beat);
  }

  /** Turns effects down for as long as the bass of whatever is connected to it sounds. */
  #beatFollower() {
    const c = this.ctx, shape = (fn) => { const s = c.createWaveShaper(); s.curve = Float32Array.from({ length: 1025 }, (_, i) => fn(Math.abs(i / 512 - 1))); return s; };
    const [low, smooth] = [150, 14].map((hz) => { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = hz; return f; });
    low.connect(shape((v) => v)).connect(smooth).connect(shape((v) => -Math.min(v * DUCK[0], DUCK[1]))).connect(this.duck.gain);
    return low;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : this.volume;
    this.songs.setLevel(m ? 0 : this.volume * this.musicVolume * SONG_LEVEL);
  }

  engine(speed, throttle, wet, boosting) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, load = throttle * (wet > 0.1 ? 1 : 1.35);
    const f = 42 + clamp(Math.abs(speed) / 32, 0, 1.4) * 74 + load * 34 + (boosting ? 22 : 0);
    this.osc.forEach(({ o, ratio }) => o.frequency.setTargetAtTime(f * ratio, t, 0.07));
    this.engineFilter.frequency.setTargetAtTime(260 + load * 1300 + Math.abs(speed) * 22, t, 0.08);
    this.engineGain.gain.setTargetAtTime(ENGINE[0] + throttle * ENGINE[1], t, 0.08);
    this.wash.g.gain.setTargetAtTime(clamp(Math.abs(speed) / 34, 0, 1) * 0.13 * wet, t, 0.05);
    this.wash.f.frequency.setTargetAtTime(600 + Math.abs(speed) * 38, t, 0.1);
  }

  #burst(freq, dur, vol, type = 'lowpass', sweep = 0.3) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = type; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(freq * sweep, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(this.effects); s.start(t, Math.random()); s.stop(t + dur);
  }

  #tone(freq, dur, vol, type = 'sine', to = freq, at = 0, out = this.effects) {
    if (!this.ctx) return;
    const c = this.ctx, t = at || c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(out); o.start(t); o.stop(t + dur);
  }

  splash(p) { this.#burst(1500 + p * 900, 0.35 + p * 0.5, 0.35 * p, 'lowpass', 0.2); }
  // Knocks and cracks rather than thumps: a falling low tone sounds like an extra, badly timed kick drum.
  hit(v = 1) { this.#tone(560, 0.13, 0.42 * v, 'triangle', 240); this.#burst(2600, 0.09, 0.55 * v, 'bandpass', 0.4); }
  bump(v = 1) { this.#tone(380, 0.09, 0.3 * v, 'triangle', 230); this.#burst(1300, 0.1, 0.35 * v); }
  pickup() { [880, 1320, 1760].forEach((f, i) => setTimeout(() => this.#tone(f, 0.14, 0.16, 'triangle'), i * 45)); }
  whoosh() { this.#burst(500, 0.2, 0.25, 'bandpass', 3.5); }
  ko() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => this.#tone(f, 0.22, 0.2, 'square'), i * 65)); }
  /** Crossing the line: everything seems to slow down. */
  finish() { this.#tone(900, 1.1, 0.22, 'triangle', 240); this.#burst(3800, 1.1, 0.4, 'lowpass', 0.05); }
  /** Under the big place number. The song brings the bass, on the same beat. */
  slam() { this.#tone(620, 0.45, 0.4, 'triangle', 230); this.#burst(5200, 1.5, 0.35, 'highpass', 0.7); this.#burst(900, 0.25, 0.6); }
  /** A rival winds up for a kick. Noise has no pitch, so these fit any song. */
  warn() { this.#burst(5200, 0.07, 0.4, 'bandpass', 0.9); setTimeout(() => this.#burst(6400, 0.07, 0.4, 'bandpass', 0.9), 90); }
  /** Out of a drift. */
  release(full) { this.#burst(700, full ? 0.55 : 0.3, full ? 0.5 : 0.3, 'bandpass', 5); }
  beep(go) { this.#tone(go ? 1046 : 523, go ? 0.7 : 0.2, 0.3, 'square'); }

  /** Sixteen-step surf rock loop: tom-heavy drums, walking bass and a tremolo-picked lead. */
  music(playing) {
    if (!this.ctx) return;
    const c = this.ctx, step = 60 / 164 / 2;
    if (this.nextStep < c.currentTime - 0.3) this.nextStep = c.currentTime + 0.05;
    while (this.nextStep < c.currentTime + 0.12) {
      const i = this.stepIndex++, t = this.nextStep, s = i % 8, bar = Math.floor(i / 8) % 16;
      this.nextStep += step;
      if (!playing || !this.musicOn || this.songs.ready) continue;
      const root = [40, 40, 45, 40, 43, 45, 40, 47, 40, 40, 45, 40, 48, 47, 43, 40][bar], hz = (n) => 440 * Math.pow(2, (n - 69) / 12), out = this.musicGain;
      if (s === 0 || s === 3 || s === 4) this.#tone(130, 0.16, 1, 'sine', 45, t, out);
      if (s === 2 || s === 6 || s === 5) this.#hat(t, 0.13, 0.55, 1700);
      this.#hat(t, 0.035, s % 2 ? 0.16 : 0.28, 7500);
      this.#tone(hz(root + [0, 0, 7, 0, 10, 7, 12, 7][s] - 12), step * 0.95, 0.75, 'triangle', hz(root + [0, 0, 7, 0, 10, 7, 12, 7][s] - 12), t, out);
      const lead = [12, 12, 15, 17, 19, 17, 15, 12, 10, 12, 15, 12, 19, 22, 19, 15][(i + bar * 3) % 16];
      if (bar % 8 > 1) for (const k of [0, 0.5]) this.#tone(hz(root + lead + 12), step * 0.45, 0.17, 'sawtooth', hz(root + lead + 12), t + k * step, out);
    }
  }

  #hat(t, dur, vol, freq) {
    const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = 'highpass'; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(this.musicGain); s.start(t, Math.random()); s.stop(t + dur);
  }
}
