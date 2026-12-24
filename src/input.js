import { clamp, damp } from './Helpers/MathHelpers.js';

/** Keyboard and gamepad, merged into one analogue control state. */
export class Controls {
  constructor() {
    this.keys = new Set(); this.pressed = new Set(); this.padPrev = [];
    this.steer = 0;
    addEventListener('keydown', (e) => {
      // Form controls keep their own keys; Escape still reaches the game.
      if (e.target instanceof Element && e.target.closest('button,select,input') && e.code !== 'Escape') return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      if (!e.repeat) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
  }

  #down(...codes) { return codes.some((c) => this.keys.has(c)); }

  hit(...codes) {
    let any = false;
    for (const c of codes) any = this.pressed.delete(c) || any;
    return any;
  }

  read(dt) {
    let throttle = this.#down('KeyW', 'ArrowUp') ? 1 : 0, brake = this.#down('KeyS', 'ArrowDown') ? 1 : 0;
    let want = (this.#down('KeyA', 'ArrowLeft') ? 1 : 0) - (this.#down('KeyD', 'ArrowRight') ? 1 : 0);
    let boost = this.#down('ShiftLeft', 'ShiftRight');
    const pad = navigator.getGamepads?.().find((p) => p);
    if (pad) {
      const b = (i) => pad.buttons[i]?.value || 0;
      const x = Math.abs(pad.axes[0]) > 0.12 ? -pad.axes[0] : 0;
      want = clamp(want + x, -1, 1);
      throttle = Math.max(throttle, b(7)); brake = Math.max(brake, b(6)); boost ||= b(0) > 0.5;
      [[4, 'KeyQ'], [5, 'KeyE'], [2, 'Space'], [3, 'KeyC'], [9, 'Escape']].forEach(([i, code]) => {
        if (b(i) > 0.5 && !this.padPrev[i]) this.pressed.add(code);
        this.padPrev[i] = b(i) > 0.5;
      });
    }
    let follow = want === 0 ? 10 : 6.5;
    if (this.touch?.active) {
      const t = this.touch.read();
      throttle = Math.max(throttle, t.throttle); brake = Math.max(brake, t.brake); boost ||= t.boost;
      if (t.steer) { want = clamp(want + t.steer, -1, 1); if (this.touch.tilting || this.touch.sticking) follow = 14; }
    }
    this.steer = damp(this.steer, want, follow, dt);
    return { throttle, brake, steer: this.steer, boost };
  }
}
