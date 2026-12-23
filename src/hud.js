import { DRIFT, driftCharge, gradeKick } from './skills.js';
import { formatTime } from './Helpers/MathHelpers.js';
import { ordinalEnding, t } from './i18n.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.map = $('map'); this.g = this.map.getContext('2d');
    this.bases = new Map();
    this.cache = {};
  }

  /** Writes every text again, in the current language. */
  refresh() { this.cache = {}; }

  /** Shows the map of another track. */
  setTrack(course, terrain) {
    this.course = course;
    if (!this.bases.has(course)) this.bases.set(course, this.#drawBase(terrain));
    this.base = this.bases.get(course);
  }

  #xy(x, z) { const s = this.map.width / 840; return [this.map.width / 2 - (x + 10) * s, this.map.height / 2 - (z - 30) * s]; }

  #drawBase(terrain) {
    const c = document.createElement('canvas'), n = (c.width = c.height = this.map.width), g = c.getContext('2d'), img = g.createImageData(n, n), s = 840 / n;
    for (let j = 0, o = 0; j < n; j++) for (let i = 0; i < n; i++, o += 4) {
      const h = terrain.heightAt((n / 2 - i) * s - 10, (n / 2 - j) * s + 30);
      const col = terrain.track.city && h > 0 ? [158, 172, 186, 235] : h > 4 ? [92, 200, 84, 235] : h > 0 ? [255, 224, 150, 235] : [0, 60, 90, 0];
      img.data.set(col, o);
    }
    g.putImageData(img, 0, 0);
    g.lineJoin = 'round';
    for (const [w, col] of [[11, 'rgba(6,24,38,.55)'], [6, '#fff']]) {
      g.beginPath(); g.lineWidth = w; g.strokeStyle = col;
      this.course.points.forEach((p, i) => { if (i % 6 === 0) g[i ? 'lineTo' : 'moveTo'](...this.#xy(p.x, p.z)); });
      g.closePath(); g.stroke();
    }
    return c;
  }

  #set(id, value) { if (this.cache[id] !== value) { this.cache[id] = value; $(id).textContent = value; } }

  #bar(id, value) {
    const v = Math.round(Math.max(value, 0) * 2) / 200;
    if (this.cache[id] !== v) { this.cache[id] = v; $(id).style.transform = `scaleX(${v})`; }
  }

  update(game) {
    const p = game.player, order = game.order;
    this.#set('pos', String(order.indexOf(p) + 1));
    this.#set('posOf', `${ordinalEnding(order.indexOf(p) + 1)} / ${order.length}`);
    this.#set('lap', `${Math.min(p.lap, game.laps)}/${game.laps}`);
    this.#set('time', formatTime(game.raceTime).slice(0, -1));
    this.#set('speed', String(Math.round(Math.abs(p.speed) * 3.6)));
    this.#bar('boost', p.boost); this.#bar('balance', p.balance);
    $('balanceRow').classList.toggle('danger', p.balance < 40);
    this.#set('kos', String(p.kos));
    const warn = game.state !== 'race' ? '' : p.state === 'fallen' ? 'Climbing back on' : p.wrongWay ? 'Wrong way' : p.offTime > 0.3 ? 'Off course' : '';
    this.#set('warn', t(warn));
    const left = game.state === 'race' && p.riding && p.findTarget(game.racers, 1), right = game.state === 'race' && p.riding && p.findTarget(game.racers, -1);
    // Gold: level with the rival, so a kick now is perfect. Red: a rival is about to kick, so kick back.
    const level = (rival) => !!rival && gradeKick(rival.pos.clone().sub(p.pos).dot(p.Z)) === 'perfect';
    const threat = game.state === 'race' && p.riding ? p.attacker() : null, from = threat ? p.sideOf(threat) : 0, can = p.kickCooldown <= 0;
    const label = (red) => t(red ? 'Counter' : 'Kick');
    for (const [id, rival, side] of [['kickL', left, 1], ['kickR', right, -1]]) {
      const { classList } = $(id);
      classList.toggle('on', !!rival || from === side); classList.toggle('level', can && !from && level(rival)); classList.toggle('threat', from === side);
    }
    const touch = $('touchKick').classList;
    touch.toggle('ready', !!(left || right || from)); touch.toggle('level', can && !from && level(p.findTarget(game.racers, 0))); touch.toggle('threat', !!from);
    this.#set('touchKick', label(from)); this.#set('kickTextL', label(from === 1)); this.#set('kickTextR', label(from === -1));
    const held = p.drift.held, charge = driftCharge(held), gauge = $('drift');
    gauge.classList.toggle('on', charge > 0); gauge.classList.toggle('full', charge === 1); gauge.classList.toggle('late', held > DRIFT.lost - 0.3);
    this.#bar('driftBar', charge * 100);
    $('touchBoost').classList.toggle('ready', p.boost > 8);

    this.tick = (this.tick || 0) + 1;
    if (this.tick % 4 === 0) this.#drawMap(game);
    const standings = order.map((r) => r.index + r.color).join();
    if (this.tick % 12 === 0 && this.cache.board !== standings) {
      this.cache.board = standings;
      $('board').replaceChildren(...order.map((r, i) => {
        const li = document.createElement('li'), dot = document.createElement('i');
        dot.style.background = r.color;
        li.className = r.isPlayer ? 'me' : '';
        li.append(`${i + 1}`, dot, r.isPlayer ? t('YOU') : r.name);
        return li;
      }));
    }
  }

  #drawMap(game) {
    const g = this.g, n = this.map.width;
    g.clearRect(0, 0, n, n); g.drawImage(this.base, 0, 0);
    for (const r of [...game.order].reverse()) {
      if (r.isPlayer) continue;
      const [x, y] = this.#xy(r.pos.x, r.pos.z);
      g.beginPath(); g.arc(x, y, 7, 0, 7); g.fillStyle = r.color; g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#06202f'; g.stroke();
    }
    const p = game.player, [x, y] = this.#xy(p.pos.x, p.pos.z);
    g.save(); g.translate(x, y); g.rotate(-Math.atan2(p.Z.x, p.Z.z));
    g.beginPath(); g.moveTo(0, -15); g.lineTo(11, 11); g.lineTo(0, 5); g.lineTo(-11, 11); g.closePath();
    g.fillStyle = p.color; g.fill(); g.lineWidth = 3.5; g.strokeStyle = '#06202f'; g.stroke(); g.restore();
  }

  /** Small receipt next to the boost bar. */
  earned(label, gain, combo) {
    const el = document.createElement('div'), b = document.createElement('b');
    b.textContent = `+${gain}`;
    el.append(b, ` ${label}${combo > 1 ? ` ×${combo}` : ''}`);
    $('feed').append(el);
    while ($('feed').children.length > 3) $('feed').firstChild.remove();
    setTimeout(() => el.remove(), 1700);
    const bar = $('boostRow'); bar.classList.remove('gain'); void bar.offsetWidth; bar.classList.add('gain');
  }

  say(text, kind = '') {
    const el = document.createElement('div');
    el.className = `call ${kind}`; el.textContent = text;
    $('calls').prepend(el);
    while ($('calls').children.length > 3) $('calls').lastChild.remove();
    setTimeout(() => el.remove(), 1900);
  }

  count(text) { const el = $('count'); el.textContent = text; el.classList.remove('pop'); void el.offsetWidth; if (text) el.classList.add('pop'); clearTimeout(this.countTimer); this.countTimer = setTimeout(() => { el.textContent = ''; el.classList.remove('pop'); }, 960); }

  /** Frame statistics, refreshed twice a second. */
  fps(ms, renderer) {
    const f = (this.frames ||= { n: 0, sum: 0, worst: 0 });
    f.n++; f.sum += ms; f.worst = Math.max(f.worst, ms);
    if (f.sum < 500) return;
    const { width, height } = renderer.domElement;
    $('fpsNow').textContent = Math.round((f.n * 1000) / f.sum);
    $('fpsMore').textContent = `${t('{0} ms, slowest {1} ms', (f.sum / f.n).toFixed(1), f.worst.toFixed(0))} · ${width} × ${height}`;
    this.frames = null;
  }

  /** The finish: 0 crossing the line, 1 the place slams in, 2 the buttons appear. */
  finale(step) { $('finale').dataset.step = step; }

  screen(name) { document.body.dataset.screen = name; }

  results(game) {
    const place = game.order.indexOf(game.player) + 1;
    const title = place === 1 ? t('You won') : t('You finished {0}', place + ordinalEnding(place)), sub = `${t('{0} knocked off', game.player.kos)} · ${formatTime(game.player.finished)}`;
    $('resultTitle').textContent = title; $('resultSub').textContent = sub;
    $('finale').dataset.place = place;
    this.#set('finalePlace', String(place)); this.#set('finaleTh', ordinalEnding(place)); this.#set('finaleSub', sub);
    this.#set('finaleTitle', place === 1 ? t('You won') : place <= 3 && game.order.length > 3 ? t('On the podium') : t('of {0} riders', game.order.length));
    $('resultList').replaceChildren(...game.order.map((r, i) => {
      const li = document.createElement('li'), dot = document.createElement('i'), name = document.createElement('b'), time = document.createElement('span');
      dot.style.background = r.color; name.textContent = r.isPlayer ? t('YOU') : r.name; time.textContent = r.finished ? formatTime(r.finished) : t('Still racing');
      li.className = r.isPlayer ? 'me' : '';
      li.append(String(i + 1), dot, name, time);
      return li;
    }));
  }
}
