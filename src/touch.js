import { clamp } from './Helpers/MathHelpers.js';
import { enterFullscreen, isTouchDevice, rollFromOrientation, screenAngle } from './Helpers/DeviceHelpers.js';

const $ = (id) => document.getElementById(id);
const DEAD_ZONE = 1.5;
/** Joystick, in pixels: how far the thumb slides for a full turn, and how far before it turns at all. */
const STICK = { full: 42, dead: 4 };
/** Milliseconds: the gas stays on this long after letting go, and pressing Go again this soon boosts. */
const COAST = 500, DOUBLE_TAP = 280;

/** What each button under a thumb does. */
const BUTTONS = { touchGo: 'go', touchBoost: 'boost', touchBrake: 'brake', touchKick: 'kick' };

/** Phone controls: hold to go or ride by itself, tilt, press or slide a joystick to turn, tap to kick, press Go twice and hold to boost. */
export class TouchControls {
  constructor(settings, onKick, onNotice) {
    Object.assign(this, { settings, onKick, onNotice });
    this.active = false; this.thumbs = new Map(); this.pad = 0; this.roll = null; this.coastUntil = 0; this.goUp = -DOUBLE_TAP;
    for (const id of Object.keys(BUTTONS)) this.#button($(id));
    this.#steerPad($('touchSteer')); this.#stick($('touchStick'));
    $('touch').addEventListener('contextmenu', (e) => e.preventDefault());
    if (isTouchDevice()) this.#activate();
    else addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.#activate(); });
  }

  #activate() { this.active = true; document.body.classList.add('touch'); this.sync(); }

  /** A thumb may slide between buttons. Sliding onto Kick kicks without letting go of Go or Boost. */
  #button(el) {
    const end = (e) => {
      const thumb = this.thumbs.get(e.pointerId), now = performance.now();
      if (!thumb) return;
      this.thumbs.delete(e.pointerId);
      if (!this.autoGo && thumb.hold !== 'kick') { this.coastUntil = now + COAST; if (thumb.over === 'go') this.goUp = now; }
      this.#showDown();
    };
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      const over = BUTTONS[el.id];
      const twice = over === 'go' && performance.now() - this.goUp < DOUBLE_TAP;
      this.thumbs.set(e.pointerId, { over, hold: twice ? 'boost' : over });
      // Lifting to kick and coming back quickly is not a double tap.
      if (over === 'kick') { this.goUp = -DOUBLE_TAP; this.onKick(); }
      this.#showDown();
    });
    el.addEventListener('pointermove', (e) => {
      const thumb = this.thumbs.get(e.pointerId), over = BUTTONS[document.elementFromPoint(e.clientX, e.clientY)?.id];
      if (!thumb || thumb.over === over) return;
      thumb.over = over;
      if (over === 'kick') this.onKick(); else if (over && !(over === 'go' && thumb.hold === 'boost')) thumb.hold = over;
      this.#showDown();
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(type, end);
  }

  #holds(action) { return [...this.thumbs.values()].some((t) => t.hold === action); }

  /** Boost ran out: a thumb that pressed Go twice only holds the gas now, so new boost waits for another double tap. */
  boostEmpty() {
    if (this.autoGo || !this.#holds('boost')) return;
    for (const thumb of this.thumbs.values()) if (thumb.hold === 'boost') thumb.hold = 'go';
    this.#showDown();
  }

  #showDown() {
    const thumbs = [...this.thumbs.values()];
    for (const [id, action] of Object.entries(BUTTONS)) $(id).classList.toggle('down', thumbs.some((t) => t.over === action || (t.hold === action && action !== 'kick')));
    $('touchGo').classList.toggle('boosting', this.#holds('boost'));
  }

  /** One pad with two halves, so a thumb can slide from left to right without lifting. */
  #steerPad(el) {
    const set = (side) => { this.pad = side; el.dataset.side = side > 0 ? 'left' : side < 0 ? 'right' : ''; };
    const move = (e) => { const r = el.getBoundingClientRect(); set(e.clientX < r.left + r.width / 2 ? 1 : -1); };
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.setPointerCapture(e.pointerId); move(e); });
    el.addEventListener('pointermove', (e) => { if (this.pad) move(e); });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(type, () => set(0));
  }

  /** The joystick moves to wherever the thumb lands, so there is no need to look for it. Only sideways counts. */
  #stick(el) {
    const base = $('stickBase'), knob = $('stickKnob');
    let id = null, from = 0;
    const slide = (x) => {
      // Near the edge of the screen there is less room to the left, so a full turn takes less.
      const by = clamp(x - from, -STICK.full, STICK.full), full = by < 0 ? clamp(from - 6, 16, STICK.full) : STICK.full;
      knob.style.transform = `translateX(${by}px)`;
      this.pad = -Math.sign(by) * clamp((Math.abs(by) - STICK.dead) / (full - STICK.dead), 0, 1);
    };
    this.letGo = () => { id = null; this.pad = 0; base.style.transform = knob.style.transform = ''; el.classList.remove('down'); };
    el.addEventListener('pointerdown', (e) => {
      if (id !== null) return;
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      const r = base.getBoundingClientRect();
      id = e.pointerId; from = e.clientX;
      base.style.transform = `translate(${from - r.left - r.width / 2}px,${Math.min(e.clientY, innerHeight - r.height / 2) - r.top - r.height / 2}px)`;
      el.classList.add('down'); slide(e.clientX);
    });
    el.addEventListener('pointermove', (e) => { if (e.pointerId === id) slide(e.clientX); });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(type, (e) => { if (e.pointerId === id) this.letGo(); });
  }

  get sticking() { return this.settings.values.steering === 'stick'; }

  get tilting() { return this.settings.values.steering === 'tilt' && !this.noSensor; }

  /** With automatic speed the bike rides by itself and Brake takes the place of Go. */
  get autoGo() { return this.settings.values.speed === 'auto'; }

  /** Shows the steering buttons whenever tilt is off or unavailable, and the buttons that fit the speed setting. */
  sync() { document.body.classList.toggle('tilt', this.tilting); document.body.classList.toggle('stick', this.sticking); document.body.classList.toggle('autogo', this.autoGo); }

  release() { this.thumbs.clear(); this.letGo(); this.coastUntil = 0; this.goUp = -DOUBLE_TAP; this.#showDown(); }

  /** Must run inside a tap: phones only grant full screen and motion access then. */
  async start() {
    if (!this.active) return;
    this.release();
    const wantsTilt = this.settings.values.steering === 'tilt';
    // Ask for the sensor first; iPhones reject the request once the tap has been used up.
    const permission = wantsTilt && !this.listening ? this.#listen() : null;
    enterFullscreen(wantsTilt);
    await permission;
    this.sync();
  }

  async #listen() {
    const Sensor = window.DeviceOrientationEvent;
    try {
      if (!Sensor || (Sensor.requestPermission && (await Sensor.requestPermission()) !== 'granted')) throw new Error('No tilt sensor');
    } catch { this.#fallBack(); return; }
    this.listening = true;
    addEventListener('deviceorientation', (e) => {
      if (e.beta === null || e.gamma === null) return;
      this.roll = rollFromOrientation(e.beta, e.gamma, screenAngle());
      if (this.noSensor) { this.noSensor = false; this.sync(); }
    });
    // Insecure pages and some browsers never send a reading.
    setTimeout(() => { if (this.roll === null) this.#fallBack(); }, 1500);
  }

  #fallBack() { this.noSensor = true; this.sync(); this.onNotice('Tilt is blocked, use the arrows'); }

  read() {
    let steer = this.pad;
    if (!steer && this.tilting && this.roll !== null) {
      const past = Math.max(Math.abs(this.roll) - DEAD_ZONE, 0) * Math.sign(this.roll);
      steer = clamp(past / (this.settings.values.tilt - DEAD_ZONE), -1, 1);
    }
    const boost = this.#holds('boost'), brake = this.#holds('brake') && !boost;
    return { throttle: !brake && (this.autoGo || boost || this.#holds('go') || performance.now() < this.coastUntil) ? 1 : 0, brake: brake ? 1 : 0, boost, steer };
  }
}
