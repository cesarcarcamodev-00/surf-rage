import { isTouchDevice } from './Helpers/DeviceHelpers.js';
import { LANGUAGES } from './i18n.js';
import { LOOKS } from './looks.js';
import { loadJson, saveJson } from './Helpers/StorageHelpers.js';

const KEY = 'surf-rage-settings', AUTO_KEY = 'surf-rage-auto', VERSION = 2;
const TIERS = [['off', 'Off'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['ultra', 'Ultra']];
const DETAIL = [['lowest', 'Lowest'], ...TIERS.slice(1)];

/** Graphics choices, weakest first. "medium" tiers are the look the game was designed around. */
export const GRAPHICS = {
  resolution: { label: 'Resolution', values: [[50, '50%'], [65, '65%'], [75, '75%'], [85, '85%'], [100, '100% (native)'], [125, '125%'], [150, '150%'], [200, '200%']] },
  antialiasing: { label: 'Antialiasing', values: [[0, 'Off'], [2, '2x'], [4, '4x'], [8, '8x']] },
  reflections: { label: 'Water reflections', values: TIERS },
  water: { label: 'Wave detail', values: DETAIL },
  riders: { label: 'Bikes and riders', values: DETAIL },
  shadows: { label: 'Shadows', values: TIERS },
  spray: { label: 'Spray', values: DETAIL },
  scenery: { label: 'Plants and rocks', values: DETAIL },
};
const TOGGLES = { bloom: 'Glow', droplets: 'Water on the lens', rush: 'Speed blur', shake: 'Camera shake', steady: 'Hold frame rate', fps: 'FPS counter' };
const DISPLAY = { limit: { label: 'Frame limit', values: [[0, 'No limit'], [60, '60 fps'], [40, '40 fps'], [30, '30 fps']] } };
/** Phone only. */
const TOUCH = {
  steering: { label: 'Steering', values: [['buttons', 'Left and right buttons'], ['stick', 'Joystick'], ['tilt', 'Tilt the phone']] },
  speed: { label: 'Speed', values: [['hold', 'Hold Go to ride'], ['auto', 'Rides by itself']] },
};
const RANGES = { fov: ['Field of view', 55, 95, '°'], volume: ['Volume', 0, 100, '%'], music: ['Music', 0, 100, '%'], tilt: ['Tilt for full turn', 12, 45, '°'] };

const level = (resolution, antialiasing, reflections, water, riders, shadows, spray, scenery, bloom = true) =>
  ({ resolution, antialiasing, reflections, water, riders, shadows, spray, scenery, bloom });
const PRESETS = {
  lowest: level(50, 0, 'off', 'lowest', 'lowest', 'off', 'lowest', 'lowest', false),
  low: level(65, 0, 'low', 'low', 'low', 'low', 'low', 'low'),
  medium: level(85, 2, 'medium', 'medium', 'medium', 'medium', 'medium', 'medium'),
  high: level(100, 4, 'medium', 'medium', 'high', 'medium', 'medium', 'medium'),
  ultra: level(100, 4, 'high', 'high', 'high', 'high', 'high', 'high'),
  extreme: level(150, 8, 'ultra', 'ultra', 'ultra', 'ultra', 'ultra', 'ultra'),
};
/** The N64 look brings its own: `lines` is the picture height it aims for, or the width when upright. */
const RETRO = { ...level(100, 0, 'off', 'lowest', 'low', 'off', 'low', 'low', false), droplets: false, rush: false, lines: 240 };
/** Auto walks down this list until the game runs smoothly. */
const AUTO = [PRESETS.high, PRESETS.medium, level(75, 2, 'low', 'medium', 'low', 'low', 'medium', 'medium'), PRESETS.low, level(50, 0, 'off', 'low', 'low', 'off', 'low', 'low', false), PRESETS.lowest];
const PRESET_NAMES = [['auto', 'Auto'], ['lowest', 'Lowest'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['ultra', 'Ultra'], ['extreme', 'Extreme']];
const DEFAULTS = { preset: 'auto', look: 'sunset', language: 'en', ...PRESETS.medium, droplets: true, rush: true, shake: true, steady: true, limit: 0, fps: false, fov: 66, volume: 70, music: 65, steering: 'buttons', speed: 'hold', tilt: 24 };

export class Settings {
  constructor(integrated, onChange) {
    this.onChange = onChange;
    // Phones begin near the bottom so the first race is not a slideshow.
    this.autoStart = isTouchDevice() ? 2 : integrated ? 1 : 0;
    // Begin where Auto ended up last time, so only the first race has to find out.
    const found = loadJson(AUTO_KEY).level;
    if (Number.isInteger(found) && found > this.autoStart && found < AUTO.length) this.autoFound = found;
    // A phone with a 120 Hz screen would work twice as hard, get hot and slow down.
    this.values = { ...DEFAULTS, limit: isTouchDevice() ? 60 : 0 };
    // Only accept values this version knows about.
    const saved = loadJson(KEY);
    // Tilt used to be the default and was saved without being chosen.
    if (saved.version !== VERSION) delete saved.steering;
    // The limit used to be a switch for 30.
    if (saved.calm) saved.limit ??= 30;
    for (const [k, { values }] of Object.entries({ ...GRAPHICS, ...DISPLAY, ...TOUCH })) if (values.some(([v]) => v === saved[k])) this.values[k] = saved[k];
    for (const k of Object.keys(TOGGLES)) if (typeof saved[k] === 'boolean') this.values[k] = saved[k];
    for (const [k, [, min, max]] of Object.entries(RANGES)) if (saved[k] >= min && saved[k] <= max) this.values[k] = saved[k];
    if (Object.hasOwn(LANGUAGES, saved.language)) this.values.language = saved.language;
    if (Object.hasOwn(LOOKS, saved.look)) this.values.look = saved.look;
    this.values.preset = saved.preset === 'custom' || PRESET_NAMES.some(([v]) => v === saved.preset) ? saved.preset : 'auto';
    this.#fill();
    this.#build();
    this.#show();
  }

  /** What to draw with. The player's own choices stay untouched while a look overrules them. */
  get graphics() { return this.values.look === 'n64' ? { ...this.values, ...RETRO } : this.values; }

  #fill() {
    const { preset } = this.values;
    if (preset === 'auto') { this.autoLevel = this.autoFound ?? this.autoStart; Object.assign(this.values, AUTO[this.autoLevel]); } else if (PRESETS[preset]) Object.assign(this.values, PRESETS[preset]);
  }

  #commit() { saveJson(KEY, { ...this.values, version: VERSION }); this.#show(); this.onChange(this.values); }

  setPreset(name) { this.remeasure = true; this.values.preset = name; this.autoFound = undefined; saveJson(AUTO_KEY, {}); this.#fill(); this.#commit(); }

  set(key, value) {
    this.values[key] = value;
    if (key in GRAPHICS || key === 'bloom') this.values.preset = 'custom';
    this.#commit();
  }

  /** Switches to the next look and returns its name. */
  nextLook() {
    const names = Object.keys(LOOKS), next = names[(names.indexOf(this.values.look) + 1) % names.length];
    this.set('look', next);
    return LOOKS[next][0];
  }

  /** Auto mode only: one step cheaper. Returns false when there is nothing left to give up. */
  stepDown() {
    if (this.values.preset !== 'auto' || this.autoLevel >= AUTO.length - 1) return false;
    Object.assign(this.values, AUTO[++this.autoLevel]);
    this.autoFound = this.autoLevel; saveJson(AUTO_KEY, { level: this.autoLevel });
    this.#show(); this.onChange(this.values);
    return true;
  }

  #build() {
    const el = (tag, props, ...children) => { const n = Object.assign(document.createElement(tag), props); n.append(...children); return n; };
    this.inputs = {};
    const presets = document.getElementById('presets');
    for (const [name, label] of PRESET_NAMES) presets.append(el('button', { type: 'button', textContent: label, name, onclick: () => this.setPreset(name) }));
    this.presetButtons = [...presets.children];
    const looks = document.getElementById('looks');
    for (const [name, [label]] of Object.entries(LOOKS)) looks.append(el('button', { type: 'button', textContent: label, name, onclick: () => this.set('look', name) }));
    this.lookButtons = [...looks.children];
    const languages = document.getElementById('languages');
    for (const [name, label] of Object.entries(LANGUAGES)) languages.append(el('button', { type: 'button', textContent: name.toUpperCase(), ariaLabel: label, lang: name, name, onclick: () => this.set('language', name) }));
    this.languageButtons = [...languages.children];
    for (const [k, { label, values }] of Object.entries({ ...GRAPHICS, ...DISPLAY, ...TOUCH })) {
      const select = el('select', { onchange: () => this.set(k, values[select.selectedIndex][0]) }, ...values.map(([, text]) => el('option', { textContent: text })));
      this.inputs[k] = () => { select.selectedIndex = values.findIndex(([v]) => v === this.values[k]); };
      document.getElementById(k in TOUCH ? 'touchOptions' : k in DISPLAY ? 'display' : 'graphics').append(el('label', {}, label, select));
    }
    const toggles = document.getElementById('toggles');
    for (const [k, label] of Object.entries(TOGGLES)) {
      const box = el('input', { type: 'checkbox', onchange: () => this.set(k, box.checked) });
      this.inputs[k] = () => { box.checked = this.values[k]; };
      toggles.append(el('label', {}, box, label));
    }
    const ranges = document.getElementById('ranges');
    for (const [k, [label, min, max, unit]] of Object.entries(RANGES)) {
      const out = el('output', {}), input = el('input', { type: 'range', min, max, oninput: () => this.set(k, Number(input.value)) });
      this.inputs[k] = () => { input.value = this.values[k]; out.textContent = this.values[k] + unit; };
      (k === 'tilt' ? document.getElementById('touchOptions') : ranges).append(el('label', {}, label, input, out));
    }
  }

  #show() {
    for (const sync of Object.values(this.inputs)) sync();
    for (const b of this.languageButtons) b.ariaPressed = String(b.name === this.values.language);
    for (const b of this.lookButtons) b.ariaPressed = String(b.name === this.values.look);
    for (const b of this.presetButtons) b.ariaPressed = String(b.name === this.values.preset);
  }
}
