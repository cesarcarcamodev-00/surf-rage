import { createHash } from 'node:crypto';

/** Bytes. The introduction of two voices is by far the longest message. */
const MAX_MESSAGE = 16384;

/** Answer to a browser's request to open a WebSocket (RFC 6455). */
export const acceptKey = (key) => createHash('sha1').update(`${key}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`).digest('base64');

/** One unmasked frame. Opcode 1 is text, 8 close, 10 pong. */
export function encodeFrame(data, opcode = 1) {
  const body = Buffer.from(data), long = body.length > 125;
  const head = Buffer.alloc(long ? 4 : 2);
  head[0] = 0x80 | opcode;
  if (long) { head[1] = 126; head.writeUInt16BE(body.length, 2); } else head[1] = body.length;
  return Buffer.concat([head, body]);
}

/** Splits received bytes into whole frames and the unfinished rest. Throws on anything a game client never sends. */
export function decodeFrames(buffer) {
  const frames = [];
  let at = 0;
  while (buffer.length - at >= 2) {
    const first = buffer[at], second = buffer[at + 1];
    if (!(first & 0x80) || !(second & 0x80)) throw new Error('Unsupported frame');
    let size = second & 0x7f, start = at + 2;
    if (size === 127) throw new Error('Message too long');
    if (size === 126) { if (buffer.length < start + 2) break; size = buffer.readUInt16BE(start); start += 2; }
    if (size > MAX_MESSAGE) throw new Error('Message too long');
    if (buffer.length < start + 4 + size) break;
    const mask = buffer.subarray(start, start + 4), body = Buffer.from(buffer.subarray(start + 4, start + 4 + size));
    for (let i = 0; i < size; i++) body[i] ^= mask[i & 3];
    frames.push({ opcode: first & 0x0f, body });
    at = start + 4 + size;
  }
  return { frames, rest: buffer.subarray(at) };
}
