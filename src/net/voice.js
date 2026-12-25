import { voiceLevel, voiceSide } from '../Helpers/VoiceHelpers.js';

/** Tells each device its own internet address, so that two of them can find each other. No sound goes there. */
const ICE = [{ urls: 'stun:stun.l.google.com:19302' }];
/** Attempts to repair a connection, voices next to the music, and seconds between two looks at the distances. */
const RETRIES = 3, LOUDNESS = 1.5, PLACE_EVERY = 0.1;

/** Voices of the friends in the lobby and the race. Sound goes straight from device to device; the server only introduces them. */
export class Voice {
  /** sound: the game's Sound. send: message to the server. onChange: something to show has changed. */
  constructor(sound, send, onChange) {
    Object.assign(this, { sound, send, onChange });
    this.peers = new Map(); this.on = false; this.muted = false; this.asking = false; this.players = []; this.clock = 0;
  }

  /** Browsers only offer the microphone on https pages. */
  static get possible() { return !!(navigator.mediaDevices?.getUserMedia && window.RTCPeerConnection); }

  /** Asks for the microphone. Returns whether voice is on afterwards. */
  async start() {
    if (this.on || this.asking) return this.on;
    this.asking = true; this.onChange();
    const visit = (this.visit = {});
    try {
      const mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      // They may have left while the browser was asking.
      if (visit !== this.visit) { for (const track of mic.getTracks()) track.stop(); return false; }
      this.mic = mic; this.on = true; this.muted = false;
      for (const track of mic.getTracks()) track.onended = () => this.stop();
      this.sound.start();
      this.send({ type: 'voice', value: true });
    } catch { /* No microphone, or not allowed: voice stays off. */ }
    if (visit === this.visit) { this.asking = false; this.onChange(); }
    return this.on;
  }

  /** Lets go of the microphone and of everyone. */
  stop() {
    this.visit = null; this.asking = false;
    if (!this.on) return;
    this.on = false;
    for (const track of this.mic.getTracks()) { track.onended = null; track.stop(); }
    this.mic = null;
    for (const id of [...this.peers.keys()]) this.#drop(id);
    this.send({ type: 'voice', value: false });
    this.onChange();
  }

  /** Muted, the others are still heard. */
  mute(muted) { this.muted = muted; for (const track of this.mic?.getTracks() || []) track.enabled = !muted; this.onChange(); }

  /** 'on', 'connecting' or 'failed'. */
  state(id) { const s = this.peers.get(id)?.pc.connectionState; return s === 'connected' ? 'on' : s === 'failed' ? 'failed' : 'connecting'; }

  /** The server's list of who is here and who has voice on. */
  sync(players, you) {
    this.you = you;
    const others = players.filter((p) => p.voice && p.id !== you).map((p) => p.id), ready = this.on && players.some((p) => p.id === you && p.voice);
    for (const id of [...this.peers.keys()]) if (!ready || !others.includes(id)) this.#drop(id);
    // One of the two has to call first: whoever has been here longer.
    if (ready) for (const id of others) if (!this.peers.has(id) && you < id) this.#call(this.#meet(id));
  }

  #meet(id) {
    const pc = new RTCPeerConnection({ iceServers: ICE }), peer = { id, pc, early: [], tries: 0 };
    this.peers.set(id, peer);
    for (const track of this.mic.getTracks()) pc.addTrack(track, this.mic);
    pc.onicecandidate = ({ candidate }) => { if (candidate) this.send({ type: 'signal', to: id, data: { candidate: candidate.toJSON() } }); };
    pc.ontrack = ({ track }) => this.#hear(peer, new MediaStream([track]));
    pc.onconnectionstatechange = () => {
      if (this.peers.get(id) !== peer) return;
      if (pc.connectionState === 'connected') peer.tries = 0;
      if (pc.connectionState === 'failed' && this.you < id && peer.tries++ < RETRIES) this.#call(peer, true);
      this.onChange();
    };
    return peer;
  }

  async #call(peer, iceRestart = false) {
    const { pc, id } = peer;
    try { await pc.setLocalDescription(await pc.createOffer({ iceRestart })); this.send({ type: 'signal', to: id, data: { sdp: pc.localDescription.toJSON() } }); } catch { /* Left in the meantime. */ }
  }

  /** What another device says, passed on by the server. */
  async signal(id, data) {
    if (!this.on || !data) return;
    const offer = data.sdp?.type === 'offer', peer = this.peers.get(id) || (offer && this.#meet(id));
    if (!peer) return;
    const { pc } = peer;
    try {
      if (data.sdp) {
        await pc.setRemoteDescription(data.sdp);
        for (const c of peer.early.splice(0)) await pc.addIceCandidate(c);
        if (offer) { await pc.setLocalDescription(await pc.createAnswer()); this.send({ type: 'signal', to: id, data: { sdp: pc.localDescription.toJSON() } }); }
      } else if (data.candidate) { if (pc.remoteDescription) await pc.addIceCandidate(data.candidate); else peer.early.push(data.candidate); }
    } catch { /* Left in the meantime, or a message that makes no sense. */ }
  }

  #hear(peer, stream) {
    const { ctx, master } = this.sound;
    if (!ctx) return;
    // Chrome only passes on a distant voice that is also given to a player.
    peer.player = new Audio(); peer.player.muted = true; peer.player.srcObject = stream; peer.player.play().catch(() => {});
    peer.source = ctx.createMediaStreamSource(stream); peer.level = ctx.createGain(); peer.side = ctx.createStereoPanner();
    peer.level.gain.value = LOUDNESS;
    peer.source.connect(peer.level).connect(peer.side).connect(master);
  }

  #drop(id) {
    const peer = this.peers.get(id);
    this.peers.delete(id); peer.pc.close();
    for (const node of [peer.source, peer.level, peer.side]) node?.disconnect();
    if (peer.player) peer.player.srcObject = null;
  }

  /** Puts each voice where its rider is. where(id): that rider's position, or null to hear them as in the lobby. */
  place(dt, me, camera, where) {
    this.clock += dt;
    if (!this.peers.size || this.clock < PLACE_EVERY) return;
    this.clock = 0;
    const right = camera.matrixWorld.elements, now = this.sound.ctx?.currentTime;
    for (const peer of this.peers.values()) {
      if (!peer.level) continue;
      const at = where(peer.id), dx = at ? at.x - me.x : 0, dz = at ? at.z - me.z : 0;
      peer.level.gain.setTargetAtTime(at ? LOUDNESS * voiceLevel(Math.hypot(dx, dz)) : LOUDNESS, now, 0.1);
      peer.side.pan.setTargetAtTime(at ? voiceSide(dx, dz, right[0], right[2]) : 0, now, 0.1);
    }
  }
}
