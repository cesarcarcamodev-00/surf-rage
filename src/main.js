import * as THREE from 'three';
import { Driver } from './ai.js';
import { Sound } from './audio.js';
import { BoostCells, BoostMeter } from './boost.js';
import { pickTrack, TRACKS } from './tracks.js';
import { uprightFov, uprightness } from './Helpers/CameraHelpers.js';
import { measureRefresh } from './Helpers/DeviceHelpers.js';
import { frameTime, shortestFrame } from './Helpers/FrameHelpers.js';
import { clamp, damp, lerp } from './Helpers/MathHelpers.js';
import { loadJson, saveJson } from './Helpers/StorageHelpers.js';
import { Hud } from './hud.js';
import { Lobby } from './net/lobby.js';
import { Controls } from './input.js';
import { createPost } from './post.js';
import { Racer, resolveCollisions } from './racer.js';
import { setLook, SWAMP_MOOD, wetTime } from './looks.js';
import { GRAPHICS, Settings } from './settings.js';
import { Sky } from './sky.js';
import { Spray } from './spray.js';
import { setLanguage, t } from './i18n.js';
import { TouchControls } from './touch.js';
import { Water } from './water.js';
import { Ocean, waveUniforms } from './waves.js';
import { Course, Terrain, World } from './world.js';

const PRESETS = [
  { name: 'Riptide', a: '#ff1f6b', b: '#ffd21f', sex: 'woman', skin: '#d9a07c', hair: '#17110f', eyes: '#3f7f8f' }, { name: 'Marlin', a: '#0a7bff', b: '#e8f6ff', sex: 'man', skin: '#b57a52', hair: '#1c1410' }, { name: 'Mango', a: '#ff7a0f', b: '#12c9c0', sex: 'woman', skin: '#e6b594', hair: '#b98546', eyes: '#4f86b8' }, { name: 'Kelp', a: '#1fc743', b: '#f4ff3a', sex: 'man', skin: '#6f4329', hair: '#0f0b09' },
  { name: 'Sunny', a: '#ffc800', b: '#e3202f', sex: 'woman', skin: '#8f5a3c', hair: '#120c0a', eyes: '#7a4a20' }, { name: 'Urchin', a: '#7a35ff', b: '#3df0d0', sex: 'man', skin: '#d9a37c', hair: '#6b4526' }, { name: 'Lagoon', a: '#00c2c7', b: '#ff4fa0', sex: 'woman', skin: '#dba882', hair: '#5a2415', eyes: '#4c8a4a' }, { name: 'Coral', a: '#f0202c', b: '#ffffff', sex: 'man', skin: '#a56a45', hair: '#2b1c14' },
  { name: 'Catracho', a: '#00b4e4', b: '#ffffff', flag: true, sex: 'man', skin: '#b07a50', hair: '#17110f' },
];
/** Riders in a solo race. With more bikes than riders, the last ones after the player's own stay ashore. */
const FIELD = 8;
/**
 * wait: share of their power rivals give up when far ahead. chase: most extra power when behind, reached `reach` metres back.
 * aim: metres ahead of the player they try to ride. windup: seconds of warning before they kick the player.
 * dodge, counter: chance that they answer a kick that is not perfect. forgive: least force of a badly timed kick.
 */
const DIFFICULTY = {
  easy: { speed: 0.9, damage: 0.65, aggression: 0.55, wait: 0.2, chase: 0.22, reach: 260, aim: 0, windup: 0.6, dodge: 0, counter: 0, forgive: 1 },
  normal: { speed: 1, damage: 1.15, aggression: 1.1, wait: 0.07, chase: 0.5, reach: 110, aim: 0, windup: 0.5, dodge: 0.3, counter: 0, forgive: 0 },
  hard: { speed: 1.06, damage: 1.45, aggression: 1.6, wait: 0, chase: 0.7, reach: 100, aim: 12, windup: 0.38, dodge: 0.25, counter: 0.35, forgive: 0 },
};
const STEP = 1 / 120;
const RIDER_KEY = 'surf-rage-rider';
// Bikes nearer than this get shadows and mirror images.
const DETAIL_RANGE = { off: 12, low: 12, medium: 28, high: 75, ultra: 120 };
// Distance up to which each model level is used: [middle, standard, close-up].
const MODEL_RANGE = { lowest: [6, 0, 0], low: [8, 0, 0], medium: [16, 7, 0], high: [70, 14, 0], ultra: [400, 400, 40] };
// Beyond this a rider is only an outline.
const OUTLINE_RANGE = { lowest: 18, low: 40, medium: 70, high: 150, ultra: Infinity };
/** The finish in slow motion: speed of the world, and seconds after the place slams in until the buttons come and the world speeds up again. */
const FINALE = { slow: 0.13, buttons: 1.1, release: 2.2 };
const pause = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const MAX_PIXELS = 34e6;
const V = THREE.Vector3;

class Game {
  /** refresh: milliseconds between screen refreshes. */
  constructor(refresh) {
    // 60 fps is the goal, or the screen's own rate when that is lower.
    this.refresh = refresh; this.evened = 0;
    /** Sharpness that suited each mix of graphics settings tried so far. */
    this.fits = {};
    this.view = new THREE.Frustum(); this.viewMatrix = new THREE.Matrix4(); this.around = new THREE.Sphere(new V(), 12);
    const canvas = document.getElementById('view');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.autoClear = true;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(68, 1, 0.15, 9000);
    this.camera.layers.enable(1); this.camera.layers.enable(2);
    this.time = this.viewTime = 20; this.dynamic = 1; this.raceTime = 0; this.events = []; this.laps = 3; this.difficulty = DIFFICULTY.normal; this.racing = false;
    this.slow = 1; this.shake = 0; this.wet = 0; this.flash = 0; this.accum = 0; this.camMode = 0; this.selected = 0;

    this.sex = loadJson(RIDER_KEY).sex === 'man' ? 'man' : 'woman';
    this.ocean = new Ocean(null);
    /** Tracks built so far; the others are built when first needed. `recent` holds the last ones raced. */
    this.stages = []; this.recent = [];
    this.#setStage(pickTrack(this.recent));
    this.sky = new Sky(this.renderer, this.scene);
    this.water = new Water(this.scene, this.terrain, this.sky);
    this.spray = new Spray(this.scene);
    this.boosts = new BoostMeter(this);
    this.everyone = PRESETS.slice(0, FIELD).map((_, i) => new Racer(i, this.scene, this));
    this.racers = this.everyone;
    this.drivers = this.everyone.map((r, i) => new Driver(r, i));
    this.player = this.racers[0];
    this.order = [...this.racers];
    this.post = createPost(this.renderer, this.scene, this.camera);
    this.sound = new Sound(); this.controls = new Controls(); this.hud = new Hud(); this.hud.setTrack(this.course, this.terrain);
    this.camPos = new V(); this.camLook = new V(); this.camYaw = 0; this.focus = new V();
    // Integrated graphics start a few steps down instead of stuttering first.
    const gl = this.renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info');
    const integrated = /Intel|UHD|Iris|Mali|Adreno|SwiftShader/i.test(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '');
    this.settings = new Settings(integrated, () => this.#applySettings());
    // If a setting is too much for the card, come back on Auto rather than crash again.
    canvas.addEventListener('webglcontextlost', () => { if (this.settings.values.preset !== 'auto') { this.settings.setPreset('auto'); location.reload(); } });
    addEventListener('resize', () => this.resize());
    this.touch = this.controls.touch = new TouchControls(this.settings, () => this.controls.pressed.add('Space'), (text) => this.hud.say(t(text), 'info'));
    this.#applySettings();
    this.lobby = new Lobby(this, PRESETS);
    this.#bindMenu();
    this.menu();
    this.simulate(0);
    this.#warmUp();
    this.last = performance.now();
    this.renderer.setAnimationLoop((now) => {
      if (now - this.last < this.wait) return;
      const ms = now - this.last, real = clamp(ms / 1000, 0, 0.1);
      this.last = now;
      // Before drawing: changing the resolution wipes the canvas, which would show as a blink.
      this.#holdFrameRate(ms);
      this.frame(Math.min(real, this.net ? 0.1 : 0.05));
      if (ms > 0) { this.hud.fps(ms, this.renderer); if (this.inSettings) this.hud.drawing(ms, this.settings.graphics.lines ? 0 : this.dynamic, !!this.fitting); }
    });
  }

  #dressStage() { const v = this.settings.graphics; this.world.setTreeRange(v.scenery); this.world.setScenery(v.scenery, v.shadows === 'ultra'); }

  /** Makes a track the current one, building it the first time. */
  #setStage(i) {
    const track = TRACKS[i], scene = new THREE.Group();
    if (!this.stages[i]) {
      const course = new Course(track), terrain = new Terrain(course, track), world = new World(scene, course, terrain, this.ocean, track);
      this.stages[i] = { scene, course, terrain, world, cells: new BoostCells(scene, course, this.ocean, world.ramps, track.cells) };
      this.scene.add(scene);
    }
    const stage = this.stages[i];
    for (const s of this.stages) if (s) s.scene.visible = s === stage;
    this.track = i; this.ocean.terrain = stage.terrain; waveUniforms.uSwell.value = TRACKS[i].swell ?? 1;
    Object.assign(this, { course: stage.course, terrain: stage.terrain, world: stage.world, cells: stage.cells });
  }

  /** Moves everything to a track. The first visit also prepares its materials, which takes a moment. */
  #travel(i) {
    if (this.track === i) return;
    const first = !this.stages[i];
    this.#setStage(i);
    this.water.setTerrain(this.terrain); this.hud.setTrack(this.course, this.terrain); this.#light(); this.#dressStage();
    if (first) { this.#grid(); this.simulate(0); this.#warmUp(); this.#dressStage(); }
  }

  /** Builds every track, with a pause before each so the page can show what is going on. */
  async prepareTracks() {
    const { track } = this;
    for (let i = 0; i < TRACKS.length; i++) if (!this.stages[i]) { await pause(80); this.#travel(i); }
    if (this.track !== track) { this.#travel(track); this.#grid(); }
  }

  resize() {
    const w = innerWidth || 1280, h = innerHeight || 720, v = this.settings.graphics, gl = this.renderer.getContext();
    const samples = Math.min(v.antialiasing, this.renderer.capabilities.maxSamples), limit = gl.getParameter(gl.MAX_RENDERBUFFER_SIZE);
    let scale = (devicePixelRatio * v.resolution * this.dynamic) / 100;
    if (v.preset === 'auto') scale = Math.min(scale, 1.5);
    // Whole screen pixels per big pixel, so all of them come out the same size.
    if (v.lines) scale = devicePixelRatio / Math.max(1, Math.round((Math.min(w, h) * devicePixelRatio) / v.lines));
    this.drawn = this.dynamic;
    this.scale = Math.min(scale, limit / w, limit / h, Math.sqrt(MAX_PIXELS / (w * h)));
    this.renderer.setPixelRatio(this.scale);
    this.renderer.setSize(w, h, false);
    for (const t of [this.post.composer.renderTarget1, this.post.composer.renderTarget2]) if (t.samples !== samples) { t.samples = samples; t.dispose(); }
    this.post.composer.setPixelRatio(this.scale);
    this.post.composer.setSize(w, h);
    this.post.uniforms.uAspect.value = w / h;
    this.water.setSize(this.renderer, w * this.scale, h * this.scale);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  /** Colours and light of the chosen look on this track. */
  #light() {
    const name = this.settings.graphics.look, mood = TRACKS[this.track].swamp ? SWAMP_MOOD : null;
    if (this.look === name && this.mood === mood) return;
    this.look = name; this.mood = mood;
    const look = setLook(name, mood);
    this.sky.applyLook(look); this.post.applyLook(look); this.water.uniforms.uFog.value = look.fog;
    document.body.classList.toggle('retro', !!look.uRetro);
  }

  #applySettings() {
    const v = this.settings.graphics;
    this.#light();
    this.water.setQuality(v.reflections, v.water, !!v.lines);
    this.sky.setShadows(v.shadows, this.renderer.capabilities.maxTextureSize);
    this.#dressStage();
    this.spray.setAmount(v.spray);
    this.touch.sync();
    this.sky.setStill(v.scenery === 'lowest' || v.scenery === 'low');
    this.wait = shortestFrame(v.limit);
    // Never aim for more than 60, even without a limit on a faster screen.
    this.budget = Math.max(frameTime(v.limit, this.refresh), clamp(this.refresh, 1000 / 60, 1000 / 48)) * 1.06;
    this.detailRange = Math.max(DETAIL_RANGE[v.shadows], DETAIL_RANGE[v.reflections]);
    this.post.composer.passes[1].enabled = v.bloom;
    this.sound.setLevels(v.volume / 100, v.music / 100);
    if (v.language !== this.language) { this.language = v.language; setLanguage(v.language); this.hud.refresh(); }
    document.body.classList.toggle('show-fps', v.fps);
    if (this.settings.remeasure) { this.settings.remeasure = false; this.fits = {}; this.sizeKey = null; }
    // Resizing reallocates every buffer, so leave it alone while a slider is dragged.
    const size = [v.preset === 'auto', v.look, v.bloom, v.steady, v.limit, ...Object.keys(GRAPHICS).map((k) => v[k])].join();
    if (size !== this.sizeKey) {
      this.sizeKey = size; this.dynamic = this.fits[size] ?? 1; this.resize();
      this.fitting = size in this.fits ? null : { time: 0, frames: [], tries: 0, stalls: 0 };
    }
    this.settle = this.slowWindows = 0; this.samples = []; this.trim = null; this.rest = 0; this.patience = 6;
  }

  openSettings(open) {
    if (open) this.settingsFrom = document.body.dataset.screen;
    this.inSettings = open;
    this.hud.screen(open ? 'settings' : this.settingsFrom);
  }

  /**
   * Right after a change of graphics: finds a sharpness that fits in a second or two, also behind the settings.
   * Uses the typical frame, because preparing the new graphics makes a few very long ones. True while busy.
   */
  #fit(ms) {
    const f = this.fitting, v = this.settings.graphics, auto = v.preset === 'auto', { budget } = this;
    if (!f) return false;
    // A few stalls are the new graphics being prepared; more than that is how slow it really is.
    if (document.hidden || ms <= 0 || (ms > 250 && ++f.stalls < 6)) return true;
    f.time += ms;
    if (f.time < 200) return true;
    f.frames.push(ms);
    if (f.time < 550 || f.frames.length < 8) return true;
    const typical = f.frames.sort((a, b) => a - b)[f.frames.length >> 1];
    f.first ??= typical;
    if (typical > budget && f.tries < 4 && this.dynamic > 0.5 && (v.steady || auto) && !v.lines) {
      const next = Math.max(this.dynamic * clamp(Math.sqrt((budget * 0.9) / typical), 0.8, 0.95), 0.5);
      // A lower level starts a new measurement of its own.
      if (auto && (next < 0.8 || !v.steady) && this.settings.stepDown()) return true;
      if (v.steady) { this.dynamic = next; f.tries++; f.time = 0; f.frames = []; this.resize(); return true; }
    }
    // No sharpness helped, so something else is the limit: keep the picture sharp.
    if (f.tries && typical > f.first * 0.95) { this.dynamic = 1; this.resize(); }
    this.fits[this.sizeKey] = this.dynamic; this.fitting = null; this.settle = 0; this.samples.length = 0;
    return false;
  }

  /**
   * Holds the frame rate. Each second it compares the average frame with the
   * budget. Far too slow: Auto drops a quality level at once. Slightly too
   * slow: shed a little more resolution than needed, so a splash still fits, and
   * take it back if that did not help, to try again later.
   * An average can hide a stutter, so more than one late frame in twenty also sheds resolution.
   * Each change is a hitch of its own and late frames can have other causes, so that is tried twice per visit at most.
   * It never climbs back during a race, because hunting is itself a stutter.
   */
  #holdFrameRate(ms) {
    const v = this.settings.graphics, auto = v.preset === 'auto';
    if (this.#fit(ms) || document.hidden || this.paused || ms <= 0 || ms > 250 || (!v.steady && !auto) || v.lines) return;
    this.settle += ms;
    if (this.settle < 600) return;
    this.samples.push(ms);
    if (this.settle < 1600) return;
    const average = this.samples.reduce((x, y) => x + y, 0) / this.samples.length, { budget, trim } = this, count = this.samples.length, late = this.samples.filter((x) => x > budget * 1.3).length / count;
    this.settle = 600; this.samples.length = 0;
    if (this.rest > 0) this.rest--;
    // Slightly slow must last two seconds, so one background hiccup costs nothing.
    const far = average > budget * 1.3, uneven = v.steady && average <= budget && late > 0.05 && this.evened < 2;
    this.slowWindows = average > budget || uneven ? this.slowWindows + 1 : 0;
    if (this.slowWindows < (far ? 1 : 2)) return;
    this.slowWindows = this.settle = 0;
    // No gain can mean that the processor is the limit, or just that a splash came at that moment, so look twice.
    if (uneven) { this.evened++; this.trim = null; this.dynamic = this.fits[this.sizeKey] = Math.max(this.dynamic * 0.85, 0.5); this.resize(); return; }
    const noGain = trim && average > trim.average * 0.95;
    if (noGain && !trim.again) { trim.again = true; return; }
    const useless = noGain;
    if (useless) { this.dynamic = trim.from; this.rest = this.patience; this.patience = Math.min(this.patience * 2, 60); }
    this.trim = null;
    if (auto && (far || useless || !v.steady || this.dynamic < 0.8) && this.settings.stepDown()) return;
    if (v.steady && !useless && !this.rest && this.dynamic > 0.5) {
      this.trim = { average, from: this.dynamic };
      this.dynamic = Math.max(this.dynamic * clamp(Math.sqrt((budget * 0.9) / average), 0.75, 0.92), 0.5);
    }
    this.fits[this.sizeKey] = this.dynamic;
    if (this.dynamic !== this.drawn) this.resize();
  }

  /** Draws every model, material and level once while loading, so none of it hitches mid-race. */
  #warmUp() {
    const hidden = [], v = this.settings.graphics;
    this.scene.traverse((o) => { if (o.isMesh) { hidden.push([o, o.frustumCulled, o.visible]); o.frustumCulled = false; o.visible = true; } });
    for (const level of [-1, 0, 1, 2]) {
      for (const r of this.racers) { r.setDetail(level === 0); r.setLevel(level); }
      this.world.setTreeDetail(level);
      this.water.setQuality(level ? v.reflections : 'low', level ? v.water : 'low', !!v.lines);
      this.render(1 / 60);
    }
    for (const [o, culled, visible] of hidden) { o.frustumCulled = culled; o.visible = visible; }
    for (const r of this.racers) r.level = null;
  }

  #bindMenu() {
    const $ = (id) => document.getElementById(id), row = $('bikes');
    PRESETS.forEach((p, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.title = p.name; b.ariaLabel = `${p.name} colours`; b.ariaPressed = String(i === 0);
      if (p.flag) b.className = 'flag'; else b.style.background = `linear-gradient(115deg, ${p.a} 0 58%, ${p.b} 58%)`;
      b.onclick = () => { this.selected = i; [...row.children].forEach((c, k) => { c.ariaPressed = String(k === i); }); this.#paint(); };
      row.append(b);
    });
    const riders = [...$('riders').children], show = () => riders.forEach((b) => { b.ariaPressed = String(b.dataset.sex === this.sex); });
    for (const b of riders) b.onclick = () => { this.sex = b.dataset.sex; saveJson(RIDER_KEY, { sex: this.sex }); show(); this.#paint(); };
    show();
    for (const b of $('levels').children) b.onclick = () => { this.difficulty = DIFFICULTY[b.dataset.level]; [...$('levels').children].forEach((c) => { c.ariaPressed = String(c === b); }); };
    $('start').onclick = () => this.startRace();
    $('finaleAgain').onclick = $('again').onclick = () => { if (this.net) this.lobby.again(); else this.startRace(); };
    $('friends').onclick = () => { this.sound.start(); this.touch.start(); this.lobby.open({ bike: this.selected, sex: this.sex }); };
    $('showResults').onclick = () => this.hud.screen('results');
    $('finaleMenu').onclick = $('toMenu').onclick = $('quit').onclick = () => this.menu();
    $('openSettings').onclick = $('pauseSettings').onclick = () => this.openSettings(true);
    $('closeSettings').onclick = () => this.openSettings(false);
    $('resume').onclick = () => { this.touch.start(); this.pause(false); };
    $('touchPause').onclick = () => this.pause(true);
    // Phones: stop when the app is hidden, or turned so that the buttons move away from the thumbs.
    const stop = () => { if (this.state === 'race' && !this.paused && !this.net) this.pause(true); };
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    matchMedia('(orientation: portrait)').addEventListener('change', () => { if (this.touch.active) stop(); });
    addEventListener('blur', stop);
  }

  /** Link to the race server while playing with friends, otherwise null. */
  get net() { return this.lobby?.link || null; }

  #paint() { this.everyone.forEach((r, i) => { const p = PRESETS[(this.selected + i) % PRESETS.length]; r.setPreset(i ? p : { ...p, sex: this.sex }, i === 0); }); }

  /** Puts these racers on the water and hides the rest. */
  #field(racers) {
    this.racers = racers;
    for (const r of this.everyone) r.model.group.visible = r.rider.visible = racers.includes(r);
  }

  #grid() {
    this.#field(this.everyone); this.hud.setTags([]);
    this.everyone.forEach((r) => { r.slot = r.index; });
    this.#paint();
    // The player starts at the back so there is always someone to fight.
    this.racers.forEach((r, i) => { const slot = i === 0 ? 7 : i - 1; r.reset(-9 - Math.floor(slot / 2) * 7, slot % 2 ? 4.2 : -4.2); });
    this.drivers.forEach((d) => { d.lane = d.want = (d.seed - 3.5) * 2.4; });
    this.#ready();
  }

  #ready() {
    this.racing = false; this.away = false; this.raceTime = 0; this.order = [...this.racers]; this.finishers = [];
    this.wet = 0; this.slow = this.slowTo = 1; this.camBack = 5.4; this.camHigh = 2.25; this.camBoost = this.camSide = this.camSpeed = 0;
    this.boosts.reset(); this.cells.reset();
  }

  menu() { this.lobby.leave(); this.#grid(); this.state = 'menu'; this.paused = false; this.hud.screen('menu'); this.menuAngle = 2.5; }

  /** The first race is on the track behind the menu, later ones on a random track. */
  async startRace(track = this.recent.length ? pickTrack(this.recent) : this.track) {
    this.sound.start();
    this.touch.start();
    this.lobby.leave();
    this.recent = [...this.recent, track].slice(-2);
    if (!this.stages[track]) {
      document.getElementById('loading').textContent = t('Next stop: {0}…', t(TRACKS[track].name));
      this.hud.screen('loading');
      await pause(80);
    }
    this.#travel(track);
    this.#grid();
    this.#countDown();
  }

  /** Lines up against other people. The server has already set the moment of the start. */
  startOnline(riders, you, track) {
    this.#travel(TRACKS[track] ? track : 0);
    const { net } = this, mine = riders.find((r) => r.id === you), others = riders.filter((r) => r !== mine);
    net.endRace(); net.racing = true;
    this.time = this.viewTime = net.worldTime; this.accum = 0;
    this.#field(this.everyone.slice(0, riders.length));
    const tags = [];
    [mine, ...others].forEach((r, i) => {
      const racer = this.racers[i];
      const name = r.name || PRESETS[r.bike].name;
      racer.setPreset({ ...PRESETS[r.bike], sex: r.sex, name }, i === 0);
      tags.push({ racer, name });
      racer.slot = 3 + r.slot; racer.puppet = null;
      racer.reset(-9, ((riders.length - 1) / 2 - r.slot) * 5.2);
      if (i) net.addPuppet(racer, r.id);
    });
    this.hud.setTags(tags);
    this.#ready();
    this.#countDown();
  }

  #countDown() {
    this.state = 'countdown'; this.timer = 4.2; this.count = 4; this.paused = false;
    this.sound.songs.newRace();
    this.hud.screen('race'); this.hud.count(''); this.hud.say(t(TRACKS[this.track].name), 'info');
    this.camYaw = Math.atan2(this.player.Z.x, this.player.Z.z);
    document.activeElement?.blur();
  }

  pause(on) {
    if (this.state !== 'race' && this.state !== 'countdown') return;
    // A race against people goes on; only the menu opens.
    this.away = on; this.paused = on && !this.net;
    this.touch.release();
    this.hud.screen(on ? 'pause' : 'race');
    if (this.sound.ctx && !this.net) on ? this.sound.ctx.suspend() : this.sound.ctx.resume();
  }

  frame(real) {
    if (this.inSettings) { if (this.controls.hit('Escape')) this.openSettings(false); } else if (this.controls.hit('Escape', 'KeyP')) this.pause(!this.away);
    if (this.controls.hit('KeyF')) this.settings.set('fps', !this.settings.values.fps);
    if (this.controls.hit('KeyM')) this.sound.setMuted(!this.sound.muted);
    if (this.controls.hit('KeyN')) this.sound.musicOn = !this.sound.musicOn;
    if (this.controls.hit('KeyV')) this.hud.say(t(this.settings.nextLook()), 'info');
    if (this.controls.hit('KeyC')) this.camMode = (this.camMode + 1) % 3;
    if (this.state === 'menu' && document.body.dataset.screen === 'menu' && this.controls.hit('Enter')) this.startRace();
    if (this.paused) this.controls.pressed.clear(); else this.simulate(real);
    this.sound.songs.play(this.state !== 'menu' && !this.paused && this.sound.musicOn);
    this.render(this.paused ? 0 : real * this.slow);
  }

  simulate(real) {
    if (this.state === 'finished') this.#finale(real);
    this.slowTo = Math.min(this.slowTo + real * (this.state === 'finished' ? 0.3 : 0.9), 1);
    this.slow = damp(this.slow, this.slowTo, 14, real);
    const { net } = this;
    let dt = real * this.slow;
    if (net?.racing) {
      this.slow = 1;
      // Follow the shared clock: small drifts are eased out, a long absence is skipped.
      const behind = net.worldTime - this.time - this.accum - real;
      if (Math.abs(behind) > 0.3) this.time += behind;
      dt = Math.max(real + (Math.abs(behind) > 0.3 ? 0 : clamp(behind * 0.1, -0.003, 0.003)), 0);
      if (this.state === 'countdown') this.timer = -net.raceClock; else this.raceTime = net.raceClock - dt;
    }
    this.#flow(dt);
    const p = this.player, c = this.controls.read(real);
    if (this.state === 'race') {
      Object.assign(p.input, this.away ? { throttle: 0, brake: 0, steer: 0, boost: false } : c);
      if (this.controls.hit('KeyQ', 'KeyJ')) this.#playerKick(1);
      if (this.controls.hit('KeyE', 'KeyL')) this.#playerKick(-1);
      if (this.controls.hit('Space', 'KeyK')) { const t = p.attacker() || p.findTarget(this.racers, 0, 3.6); this.#playerKick(t ? p.sideOf(t) : 1); }
      else if (this.nextKick && this.time < this.nextKick.until) { if (p.tryKick(this.nextKick.side)) { this.nextKick = null; this.sound.whoosh(); } }
      if (this.controls.hit('KeyR') && p.riding) p.recover();
    }
    this.controls.pressed.clear();
    if (this.racing) this.drivers.forEach((d) => { if (!this.racers.includes(d.racer) || d.racer.puppet) return; if (d.racer !== p || this.state === 'finished') d.update(dt, this.racers, p, this); });

    this.accum += dt;
    while (this.accum >= STEP) {
      this.accum -= STEP;
      this.time += STEP;
      for (const r of this.racers) r.step(STEP);
      resolveCollisions(this.racers, this);
      if (net) for (const q of net.puppets.values()) q.afterCollisions();
    }
    // Everything on screen is drawn at this moment, between the last two physics steps.
    this.viewTime = this.time - STEP + this.accum;
    waveUniforms.uTime.value = this.viewTime;
    this.world.update(this.viewTime, dt, this.focus);
    // Before anything new is earned in this step.
    if (p.boost <= 0) this.touch.boostEmpty();
    this.cells.update(this.viewTime, dt, p, (c) => { if (this.state !== 'race') return; this.boosts.earn(c.lift ? 'skyCell' : 'cell'); this.sound.pickup(); });
    this.boosts.update(dt);
    for (const r of this.racers) r.update(dt, this.accum / STEP, this.racers);
    this.#raceLogic();
    net?.update(real);
    this.#effects(dt);
    this.hud.update(this);
    const threat = p.attacker();
    if (threat && threat !== this.threat) this.sound.warn();
    this.threat = threat;
    if (this.sound.ctx) { this.sound.engine(p.speed * (this.state === 'finished' ? this.slow : 1), p.riding ? (this.state === 'countdown' ? c.throttle * 0.7 : p.input.throttle) : 0, p.wet, p.boosting); this.sound.music(this.state !== 'menu'); }
    this.#camera(real, dt);
    this.hud.follow(this);
  }

  /** A press just before the leg is ready again is kept for a moment, so quick tapping never loses a kick. */
  #playerKick(side) { if (this.player.tryKick(side)) { this.nextKick = null; this.sound.whoosh(); } else this.nextKick = { side, until: this.time + 0.2 }; }

  #flow(dt) {
    if (this.state === 'countdown') {
      this.timer -= dt;
      const n = Math.ceil(this.timer);
      if (n < this.count) {
        this.count = n;
        if (n > 0) { this.hud.count(String(n)); this.sound.beep(false); } else { this.hud.count(t('GO!')); this.sound.beep(true); this.state = 'race'; this.racing = true; }
      }
      // Hold the grid against the swell.
      for (const r of this.racers) { r.vel.x *= 0.9; r.vel.z *= 0.9; }
    } else if (this.state === 'race') this.raceTime += dt;
    else if (this.state === 'finished') this.raceTime += dt;
    else for (const r of this.racers) { r.vel.x *= 0.92; r.vel.z *= 0.92; }
  }

  #raceLogic() {
    if (!this.racing) { this.order = [...this.racers].sort((a, b) => b.dist - a.dist); return; }
    for (const r of this.racers) {
      const lap = Math.max(Math.floor(r.dist / this.course.length) + 1, 1);
      if (lap > r.lap) {
        r.lap = lap;
        if (lap > this.laps && !r.finished && !r.puppet) {
          r.finished = this.raceTime; this.addFinisher(r);
          if (r.isPlayer) { this.net?.finished(r.finished); this.#finish(); }
        } else if (r.isPlayer && lap <= this.laps) this.hud.say(lap === this.laps ? t('Final lap') : t('Lap {0}', lap), 'info');
      }
    }
    const live = this.racers.filter((r) => !r.finished).sort((a, b) => b.dist - a.dist);
    const before = this.order.indexOf(this.player);
    this.order = [...this.finishers, ...live];
    if (this.state === 'race' && this.raceTime > 6 && before > 0 && this.order[0] === this.player) this.hud.say(t('You take the lead'), 'info');
    if (this.state === 'finished') { this.resultClock = (this.resultClock || 0) + 1; if (this.resultClock % 30 === 0) this.hud.results(this); }
  }

  /** Finishing times decide, not the order in which the news arrives. */
  addFinisher(r) { this.finishers.push(r); this.finishers.sort((a, b) => a.finished - b.finished); }

  #finish() {
    this.order = [...this.finishers, ...this.racers.filter((r) => !r.finished).sort((a, b) => b.dist - a.dist)];
    this.state = 'finished'; this.menuAngle = 0.55;
    this.sound.finish();
    // The place appears when the song comes back in, on the beat.
    this.finale = { clock: 0, step: 0, slam: this.sound.songs.finish() };
    this.camera.fov = 48; this.slow = 0.4;
    navigator.vibrate?.(60);
    this.hud.results(this); this.hud.finale(0); this.hud.screen('finished');
  }

  /** Runs on real time, so slow motion does not stretch it. */
  #finale(real) {
    const f = this.finale;
    f.clock += real;
    if (f.clock < f.slam + FINALE.release) this.slowTo = FINALE.slow;
    if (f.step === 0 && f.clock >= f.slam) { f.step = 1; this.hud.finale(1); this.sound.slam(); this.shake = 0.7; navigator.vibrate?.(120); }
    if (f.step === 1 && f.clock >= f.slam + FINALE.buttons) { f.step = 2; this.hud.finale(2); }
  }

  #effects(dt) {
    const p = this.player, cam = this.camera.position;
    for (const e of this.events) {
      this.boosts.onEvent(e);
      const near = e.at ? clamp(1 - e.at.distanceTo(cam) / 60, 0, 1) : 1;
      if (e.type === 'hit' || e.type === 'touch') {
        if (e.seen) continue;
        this.spray.burst(e.at, 0.2 + e.force * 0.3, e.target.vel);
        if (near > 0) this.sound.hit(near);
        if (e.racer === p) { this.shake = Math.max(this.shake, 0.2 + e.force * 0.3); navigator.vibrate?.(35); if (e.grade === 'perfect') this.hud.say(t('Perfect'), 'hit'); }
        if (e.target === p) { this.shake = Math.max(this.shake, 0.6); this.flash = 0.22; navigator.vibrate?.(90); }
      } else if (e.type === 'ko') {
        if (e.racer === p) { this.slowTo = 0.4; this.hud.say(t('{0} is in the water', e.target.name), 'ko'); this.sound.ko(); } else if (e.target === p) { this.slowTo = 0.45; this.hud.say(e.racer ? t('{0} got you. Get even for extra boost', e.racer.name) : t('Wipeout'), 'bad'); }
      } else if (e.type === 'counter') {
        if (near > 0) this.sound.hit(near);
        if (e.racer === p) { this.slowTo = 0.55; this.shake = Math.max(this.shake, 0.3); this.hud.say(t('Countered!'), 'ko'); navigator.vibrate?.(35); }
        if (e.target === p) { this.shake = Math.max(this.shake, 0.5); this.hud.say(t('{0} countered you', e.racer.name), 'bad'); navigator.vibrate?.(90); }
      } else if (e.type === 'dodged') this.hud.say(t('{0} dodged. Kick when level', e.racer.name), 'bad');
      else if (e.type === 'drift') this.sound.release(e.full);
      else if (e.type === 'putBack') {
        if (e.shortcut) this.hud.say(t('Shortcut. Back to where you left'), 'info');
        this.flash = 0.5; this.camYaw = Math.atan2(p.Z.x, p.Z.z); navigator.vibrate?.(60);
      } else if (e.type === 'spill') this.hud.say(t('Held too long'), 'bad');
      else if (e.type === 'bodySplash') {
        this.spray.burst(e.at, e.power, e.racer.vel); this.water.sim.splash(e.at.x, e.at.z, 1, 0.5);
        if (near > 0) this.sound.splash(e.power * near);
      } else if (e.type === 'thud') {
        if (near > 0) this.sound.hit(near * clamp(e.power / 12, 0.25, 1));
        if (e.racer === p) { this.shake = Math.max(this.shake, clamp(e.power / 20, 0.15, 0.6)); navigator.vibrate?.(50); }
      } else if (e.type === 'bump' || e.type === 'buoy') {
        this.spray.burst(e.at, 0.2, e.racer.vel);
        if (near > 0) this.sound.bump(clamp(e.power / 9, 0.2, 1) * near);
        if (e.racer === p || e.target === p) this.shake = Math.max(this.shake, clamp(e.power / 22, 0, 0.5));
      }
    }
    this.events.length = 0;
    const tier = this.settings.graphics.riders, modest = tier === 'lowest' || tier === 'low';
    this.view.setFromProjectionMatrix(this.viewMatrix.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse));
    for (const r of this.racers) {
      const d = r.view.distanceTo(cam);
      // Wide enough that shadows reaching into the picture stay.
      this.around.center.copy(r.view); r.setShown(r === p || this.view.intersectsSphere(this.around));
      // The player's own model is always at least standard, or one less on weak graphics. The slack stops a model on the edge from flickering.
      let level = r === p ? (modest && this.state !== 'menu' && this.state !== 'finished' ? 1 : 2) : d > OUTLINE_RANGE[tier] + (r.level === -1 ? -1.5 : 0) ? -1 : 0;
      MODEL_RANGE[tier].forEach((limit, i) => { if (limit && d < limit + (r.level > i ? 1.5 : 0)) level = Math.max(level, i + 1); });
      r.setLevel(level);
      r.setDetail(d < this.detailRange + (r.near ? 3 : -3));
      if (r.slam > 0) {
        if (d < 160) { this.spray.burst(r.pos, r.slam, r.vel); this.water.sim.splash(r.pos.x, r.pos.z, 1.9, r.slam * 0.8); }
        if (r === p) {
          this.sound.splash(clamp(r.slam, 0.2, 1.2)); this.shake = Math.max(this.shake, r.slam * 0.3); this.wet = Math.min(this.wet + r.slam * 0.5, 1);
          if (r.landedAir > 0.9 && this.state === 'race') this.boosts.earn('air', Math.round(r.landedAir * 13));
        }
        r.slam = 0;
      }
      if (d < 190) this.spray.trail(r, dt, r === p ? 1 : d < 45 ? 0.75 : 0.35);
      // Riding through someone else's rooster tail wets the lens.
      if (r !== p && r.speed > 12) { const lat = r.pos.clone().sub(p.pos), ahead = lat.dot(p.Z); if (ahead > 2 && ahead < 11 && Math.abs(lat.dot(p.X)) < 2) this.wet = Math.min(this.wet + dt * 1.6, 1); }
    }
    this.wet = Math.max(this.wet - dt * 0.42, 0);
    this.flash = Math.max(this.flash - dt * 1.4, 0);
    this.shake = damp(this.shake, 0, 5, dt);
    this.spray.update(dt);
  }

  #camera(real, dt) {
    const p = this.player, body = p.model.group.position, cam = this.camera, look = new V(), pos = new V(), upright = uprightness(cam.aspect);
    let fov = 66;
    if (this.state === 'menu' || this.state === 'finished') {
      this.menuAngle += real * 0.14;
      // At the finish the camera starts low and close in front, and drifts back.
      const away = this.state === 'finished' ? 1 - Math.exp(-this.finale.clock * 0.35) : 0;
      const a = this.menuAngle + Math.atan2(p.Z.x, p.Z.z), r = (this.state === 'menu' ? 4.3 : 3.7 + away * 2) * (1 + 0.45 * upright);
      pos.set(body.x + Math.sin(a) * r, body.y + (this.state === 'menu' ? 1.5 : 0.75 + away * 0.75), body.z + Math.cos(a) * r);
      look.set(body.x, body.y + 0.75, body.z);
      // Wide screens have the words on the left.
      if (this.state === 'menu' ? innerWidth > 900 : cam.aspect > 1.2) { const side = new V().subVectors(look, pos).setY(0).normalize(); look.x += side.z * 1.15; look.z -= side.x * 1.15; }
      // The menu covers the lower part of an upright screen.
      if (this.state === 'menu') look.y -= 0.7 * upright;
      fov = 48;
      this.camPos.copy(pos); this.camLook.copy(look);
    } else {
      const fallen = p.state === 'fallen', anchor = fallen ? p.rider.center : body, forward = new V().setFromMatrixColumn(p.model.group.matrixWorld, 2);
      // Speed, boost and kicks all ease in; nothing may move the camera in one frame.
      const ease = (key, to, rate) => { this[key] = damp(this[key] || 0, to, rate, dt); return this[key]; };
      const sp = ease('camSpeed', clamp(p.speed / 30, 0, 1.4), 6);
      const drift = Math.atan2(lerp(forward.x, p.vel.x / 30, 0.25 * sp), lerp(forward.z, p.vel.z / 30, 0.25 * sp));
      if (!fallen) this.camYaw += Math.atan2(Math.sin(drift - this.camYaw), Math.cos(drift - this.camYaw)) * (1 - Math.exp(-5.2 * dt));
      const fx = Math.sin(this.camYaw), fz = Math.cos(this.camYaw), mode = [[5.4, 2.25, 1.15], [3.3, 1.75, 1.2], [8.5, 3.6, 1]][this.camMode];
      const back = ease('camBack', mode[0] * (1 + 0.18 * upright), 7) + sp * 0.7 + ease('camBoost', p.boosting ? 0.7 : 0, 3.5), side = ease('camSide', p.kick ? -p.kick.side * 0.4 : 0, 5);
      pos.set(anchor.x - fx * back + fz * side, anchor.y + ease('camHigh', mode[1] * (1 + 0.25 * upright), 7), anchor.z - fz * back - fx * side);
      look.set(anchor.x + fx * 5, anchor.y + mode[2] - 0.25 - 0.3 * upright, anchor.z + fz * 5);
      if (fallen) look.set(anchor.x, anchor.y + 0.4, anchor.z);
      this.camPos.x = pos.x; this.camPos.z = pos.z;
      this.camPos.y = damp(this.camPos.y, pos.y, 6, dt);
      this.camLook.x = fallen ? damp(this.camLook.x, look.x, 8, dt) : look.x; this.camLook.z = fallen ? damp(this.camLook.z, look.z, 8, dt) : look.z;
      this.camLook.y = damp(this.camLook.y, look.y, 7, dt);
      fov = this.settings.values.fov + sp * 9 + (p.boosting ? 10 : 0);
    }
    const floor = Math.max(this.ocean.height(this.camPos.x, this.camPos.z, this.viewTime) + 0.6, this.terrain.heightAt(this.camPos.x, this.camPos.z) + 0.8);
    cam.position.copy(this.camPos); cam.position.y = Math.max(cam.position.y, floor);
    const s = this.settings.values.shake ? this.shake * 0.22 : 0, t = this.viewTime * 38;
    cam.position.x += Math.sin(t) * s; cam.position.y += Math.sin(t * 1.3 + 1) * s; cam.position.z += Math.sin(t * 0.9 + 2) * s;
    cam.up.set(0, 1, 0);
    cam.lookAt(this.camLook);
    if (this.state === 'race') cam.rotateZ(p.input.steer * 0.045 * clamp(p.speed / 20, 0, 1));
    cam.fov = damp(cam.fov, uprightFov(fov, upright), this.state === 'menu' ? 50 : 4, real);
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    this.focus.copy(p.state === 'fallen' ? p.rider.center : body);
  }

  render(dt) {
    this.lobby?.placeVoices(dt);
    wetTime.value = this.viewTime % 1000;
    this.sky.update(this.viewTime, this.focus, this.camera);
    this.renderer.shadowMap.needsUpdate = this.settings.graphics.shadows !== 'off' || !this.sky.sun.shadow.map;
    this.water.update(this.renderer, this.camera, this.focus, this.racers, dt);
    const u = this.post.uniforms, p = this.player;
    u.uWet.value = this.state === 'race' && this.settings.graphics.droplets ? this.wet : 0;
    u.uRush.value = this.state === 'race' && this.settings.graphics.rush ? damp(u.uRush.value, p.boosting ? 1 : clamp((p.speed - 24) / 40, 0, 0.3), 5, dt) : 0;
    u.uFlash.value = this.flash; u.uTime.value = this.viewTime;
    this.post.composer.render(dt);
  }
}

setLanguage(loadJson('surf-rage-settings').language || 'en');
// Let the loading message paint before the heavy setup starts.
measureRefresh().then((refresh) => {
  try { window.game = new Game(refresh); } catch (e) {
    console.error(e);
    document.body.dataset.screen = 'error';
  }
});
