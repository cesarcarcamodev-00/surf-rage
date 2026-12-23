import { decodeFrames, encodeFrame } from '../src/Helpers/WebSocketHelpers.js';
import { parseJson } from '../src/Helpers/NetHelpers.js';

// A game sends several messages a second, so this much silence means it is gone.
const SILENCE = 4000;

/** One player's WebSocket. Can hold messages back to imitate a slow network. */
export class Connection {
  constructor(socket, { onMessage, onClose }) {
    Object.assign(this, { socket, onMessage, onClose });
    this.delay = { ping: 0, jitter: 0, stall: 0 };
    this.lanes = { in: 0, out: 0 }; this.open = true; this.heard = Date.now(); this.nextStall = 0; this.stallUntil = 0;
    let buffer = Buffer.alloc(0);
    socket.setNoDelay(true);
    socket.on('data', (chunk) => {
      try {
        const { frames, rest } = decodeFrames(Buffer.concat([buffer, chunk]));
        buffer = rest;
        for (const f of frames) this.#frame(f);
      } catch { this.close(); }
    });
    for (const e of ['close', 'end', 'error']) socket.on(e, () => this.close());
    this.watch = setInterval(() => { if (Date.now() - this.heard > SILENCE) this.close(); }, 500);
  }

  #frame({ opcode, body }) {
    this.heard = Date.now();
    if (opcode === 8) this.close();
    else if (opcode === 9) this.socket.write(encodeFrame(body, 10));
    else if (opcode === 1) { const m = parseJson(body.toString()); if (m) this.#later('in', () => this.onMessage(m)); }
  }

  /** Half the extra ping each way. Messages never overtake each other, just like the real thing. */
  #later(lane, run) {
    const { ping, jitter, stall } = this.delay, now = performance.now();
    if (!ping) { this.lanes[lane] = 0; run(); return; }
    if (stall && now > this.nextStall) { if (this.nextStall) this.stallUntil = now + stall; this.nextStall = now + 3000 + Math.random() * 4000; }
    const due = Math.max(now + ping / 2 + (Math.random() - 0.3) * jitter, this.lanes[lane], this.stallUntil);
    this.lanes[lane] = due;
    setTimeout(() => { if (this.open) run(); }, due - now);
  }

  send(message) { const frame = encodeFrame(JSON.stringify(message)); this.#later('out', () => this.socket.write(frame)); }

  close() {
    if (!this.open) return;
    this.open = false;
    clearInterval(this.watch);
    this.socket.destroy();
    this.onClose();
  }
}
