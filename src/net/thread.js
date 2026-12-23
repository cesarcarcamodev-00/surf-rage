/**
 * Runs in a background thread, so a busy screen cannot hold up the network.
 * It keeps the clock, and hands over what has arrived in one parcel at a time:
 * the next one leaves only once the game has opened the last.
 * It must not use anything from outside itself.
 */
export function networkThread() {
  const now = () => performance.timeOrigin + performance.now(), pings = [];
  let socket, timer, parcel = [], away = false;
  const deliver = () => { if (parcel.length && !away) { away = true; postMessage(parcel); parcel = []; } };
  const add = (m) => {
    // Only the newest position of a bike matters.
    if (m.type === 's' || m.type === 'clock') parcel = parcel.filter((o) => o.type !== m.type || o.id !== m.id);
    parcel.push(m); deliver();
  };
  const ping = () => { if (socket.readyState === 1) socket.send(JSON.stringify({ type: 'ping', c: now() })); };
  const pong = ({ c, s }) => {
    const t = now(), trip = t - c;
    pings.push({ trip, offset: s + trip / 2 - t });
    if (pings.length > 10) pings.shift();
    // The quickest answer was held up least, so it knows the time best.
    const sorted = [...pings].sort((a, b) => a.trip - b.trip);
    add({ type: 'clock', offset: sorted[0].offset, ping: sorted[sorted.length >> 1].trip });
  };
  onmessage = ({ data }) => {
    if (data === 'next') { away = false; deliver(); } else if (data === 'close') { clearInterval(timer); socket.close(); close(); } else if (data.open) {
      socket = new WebSocket(data.open);
      // The clock is asked for first, so it is known before a race can start.
      socket.onopen = () => { ping(); socket.send(data.hello); timer = setInterval(ping, 500); add({ type: 'open' }); };
      socket.onmessage = (e) => { const m = JSON.parse(e.data); if (m.type === 'pong') pong(m); else add(m); };
      socket.onclose = () => { clearInterval(timer); add({ type: 'closed' }); };
    } else if (socket.readyState === 1) socket.send(data.send);
  };
}
