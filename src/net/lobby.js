import { loadJson, saveJson } from '../Helpers/StorageHelpers.js';
import { t } from '../i18n.js';
import { NetLink } from './link.js';
import { NAME_LENGTH, PLAYERS } from './rules.js';

const NAME_KEY = 'surf-rage-name';

const $ = (id) => document.getElementById(id);

/** The "Race friends" screen: who is in, who is ready, and what to do when someone leaves. */
export class Lobby {
  /** presets: names and colours of the bikes. */
  constructor(game, presets) {
    Object.assign(this, { game, presets, link: null, last: null });
    $('lobbyLeave').onclick = () => game.menu();
    $('lobbyReady').onclick = () => this.link?.send({ type: 'ready', value: !this.#me()?.ready });
    const input = $('nickname');
    input.maxLength = NAME_LENGTH; input.value = loadJson(NAME_KEY).name || '';
    input.oninput = () => { saveJson(NAME_KEY, { name: input.value }); this.link?.send({ type: 'name', value: input.value }); };
    // Enter also puts a phone's keyboard away.
    input.onkeydown = (e) => { if (e.key === 'Enter') input.blur(); };
    for (const b of $('delays').children) b.onclick = () => this.link?.send({ type: 'delay', value: b.dataset.delay });
    setInterval(() => {
      if (!this.link) return;
      $('ping').textContent = `Ping ${Math.round(this.link.ping)} ms`;
      if (this.startsAt && this.#open()) this.#text();
    }, 500);
  }

  #open() { return document.body.dataset.screen === 'lobby'; }
  #me() { return this.last?.players.find((p) => p.id === this.last.you); }

  async open(look) {
    if (this.link) return;
    this.last = null; this.startsAt = 0;
    if (!location.protocol.startsWith('http')) { this.#noServer(); return; }
    // A race starts seconds after everyone is ready, too soon to build a track then.
    this.#message('Getting the tracks ready…');
    await this.game.prepareTracks();
    if (this.link || !this.#open()) return;
    this.#message('Connecting…');
    const link = (this.link = new NetLink(this.game, { ...look, name: $('nickname').value }, {
      lobby: (m) => { if (this.link === link) this.#update(m); },
      start: (riders, you, track) => { if (this.link === link) this.game.startOnline(riders, you, track); },
      left: (racer) => this.game.hud.say(t('{0} left. The computer takes over', racer.name), 'info'),
      refused: (reason) => { if (reason !== 'countered') this.game.hud.say(t('Dodged'), 'bad'); },
      lost: (joined) => { if (this.link === link) this.#lost(joined); },
    }));
    document.body.classList.add('online');
    this.#addresses();
  }

  /** Asks for another race with whoever is still here. */
  again() { this.link.send({ type: 'ready', value: true }); this.game.hud.screen('lobby'); this.#text(); }

  leave() { const { link } = this; this.#drop(); link?.leave(); }

  #drop() { this.link?.endRace(); this.link = this.last = null; this.startsAt = 0; document.body.classList.remove('online'); }

  /** The screen with only a message: nobody to list yet, or any more. */
  #message(text) {
    $('lobbyText').textContent = t(text);
    $('lobbyLinks').replaceChildren(); $('lobbyRiders').replaceChildren();
    $('lobbyName').hidden = $('lobbyDelay').hidden = $('lobbyReady').hidden = true; $('lobbyInvite').textContent = '';
    this.game.hud.screen('lobby');
  }

  #noServer() { this.#message('This needs the race server. Run "npm run friends" in the game folder, then open the address it prints on every device.'); }

  #lost(joined) {
    this.#drop();
    if (!joined) this.#noServer();
    else if (this.#open()) this.#message('The race server stopped answering.');
    else this.game.hud.say(t('Connection lost. The computer takes over'), 'bad');
  }

  #update(m) {
    if (m.full) { this.#drop(); this.#message('Four riders are already here. Try again later.'); return; }
    this.last = m; this.startsAt = m.wait ? performance.now() + m.wait : 0;
    for (const b of $('delays').children) b.ariaPressed = String(b.dataset.delay === m.delay);
    $('lobbyName').hidden = $('lobbyDelay').hidden = $('lobbyReady').hidden = false;
    const ready = !!this.#me()?.ready;
    $('lobbyReady').textContent = t(ready ? 'Cancel' : 'Ready'); $('lobbyReady').className = ready ? 'plain' : 'go';
    $('lobbyRiders').replaceChildren(...m.players.map((p) => {
      const li = document.createElement('li'), dot = document.createElement('i'), name = document.createElement('b'), state = document.createElement('span'), { a, name: bike } = this.presets[p.bike], shown = p.name || bike;
      dot.style.background = a; name.textContent = p.id === m.you ? `${shown} (${t('You')})` : shown;
      state.textContent = t(p.racing ? 'Racing' : p.ready ? 'Ready' : 'Not ready');
      li.className = p.ready ? 'ready' : ''; li.append(dot, name, state);
      return li;
    }));
    this.#text(); this.#invite();
  }

  #text() {
    const players = this.last?.players || [], me = this.#me(), all = players.length > 1 && players.every((p) => p.ready);
    $('lobbyText').textContent = `${t('{0} of {1} riders', players.length, PLAYERS)}. ${
      all ? t('Everyone is ready. Here we go!') : this.startsAt ? t('The race starts in {0} s.', Math.max(Math.ceil((this.startsAt - performance.now()) / 1000), 0))
        : me && !me.ready ? t('Press Ready when everyone you are waiting for is here.') : t(players.some((p) => p.racing) ? 'Waiting for the current race to end.' : 'Waiting for the others…')}`;
  }

  /** The addresses help only while there is room. */
  #invite() {
    const room = (this.last?.players.length || 0) < PLAYERS && this.addresses?.length > 0;
    $('lobbyInvite').textContent = room ? t(this.online ? 'Send your friends this link:' : 'On the other devices, join the same Wi-Fi and open:') : '';
    $('lobbyLinks').replaceChildren(...(room ? this.addresses : []).map((a) => { const li = document.createElement('li'); li.textContent = a; return li; }));
  }

  async #addresses() {
    try { Object.assign(this, await (await fetch('race-info')).json()); } catch { this.addresses = []; }
    if (this.link) this.#invite();
  }
}
