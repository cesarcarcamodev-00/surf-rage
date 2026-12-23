import { clamp } from './Helpers/MathHelpers.js';
import { enterLandscape, isTouchDevice, rollFromOrientation, screenAngle } from './Helpers/DeviceHelpers.js';

const $ = (id) => document.getElementById(id);
const DEAD_ZONE = 1.5;

/** Phone controls: hold to go, tilt or press to turn, tap to kick, hold to boost. */
export class TouchControls {
  constructor(settings, onKick, onNotice) {
    Object.assign(this, { settings, onKick, onNotice });
    this.active = false; this.go = false; this.boost = false; this.pad = 0; this.roll = null;
    this.#hold($('touchGo'), (on) => { this.go = on; });
    this.#hold($('touchBoost'), (on) => { this.boost = on; });
    this.#hold($('touchKick'), (on) => { if (on) this.onKick(); });
    this.#steerPad($('touchSteer'));
    $('touch').addEventListener('contextmenu', (e) => e.preventDefault());
    if (isTouchDevice()) this.#activate();
    else addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.#activate(); });
  }

  #activate() { this.active = true; document.body.classList.add('touch'); this.sync(); }

  #hold(el, change) {
    const end = () => { el.classList.remove('down'); change(false); };
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('down'); change(true); });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(type, end);
  }

  /** One pad with two halves, so a thumb can slide from left to right without lifting. */
  #steerPad(el) {
    const set = (side) => { this.pad = side; el.dataset.side = side > 0 ? 'left' : side < 0 ? 'right' : ''; };
    const move = (e) => { const r = el.getBoundingClientRect(); set(e.clientX < r.left + r.width / 2 ? 1 : -1); };
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.setPointerCapture(e.pointerId); move(e); });
    el.addEventListener('pointermove', (e) => { if (this.pad) move(e); });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(type, () => set(0));
  }

  get tilting() { return this.settings.values.steering === 'tilt' && !this.noSensor; }

  /** Shows the steering buttons whenever tilt is off or unavailable. */
  sync() { document.body.classList.toggle('tilt', this.tilting); }

  release() { this.go = this.boost = false; this.pad = 0; }

  /** Must run inside a tap: phones only grant full screen and motion access then. */
  async start() {
    if (!this.active) return;
    this.release();
    const wantsTilt = this.settings.values.steering === 'tilt';
    // Ask for the sensor first; iPhones reject the request once the tap has been used up.
    const permission = wantsTilt && !this.listening ? this.#listen() : null;
    enterLandscape();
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
    return { throttle: this.go || this.boost ? 1 : 0, boost: this.boost, steer };
  }
}
