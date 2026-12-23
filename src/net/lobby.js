import { NetLink } from './link.js';

const $ = (id) => document.getElementById(id);

/** The "Race a friend" screen: joining, waiting, and what to do when someone leaves. */
export class Lobby {
  constructor(game) {
    this.game = game; this.link = null;
    $('lobbyLeave').onclick = () => game.menu();
    for (const b of $('delays').children) b.onclick = () => this.link?.send({ type: 'delay', value: b.dataset.delay });
    setInterval(() => { if (this.link) $('ping').textContent = `Ping ${Math.round(this.link.ping)} ms`; }, 500);
  }

  async open(look) {
    if (this.link) return;
    if (!location.protocol.startsWith('http')) { this.#noServer(); return; }
    // The race starts seconds after the second player joins, too soon to build a track then.
    $('lobbyLinks').replaceChildren(); this.#show('Getting the tracks ready…');
    await this.game.prepareTracks();
    if (this.link || document.body.dataset.screen !== 'lobby') return;
    this.#show('Connecting…');
    const link = (this.link = new NetLink(this.game, look, {
      lobby: (m) => { if (this.link === link) this.#update(m); },
      start: (riders, you, track) => { if (this.link === link) this.game.startOnline(riders, you, track); },
      left: (racer) => this.game.hud.say(`${racer.name} left. The computer takes over`, 'info'),
      refused: (reason) => { if (reason !== 'countered') this.game.hud.say('Dodged', 'bad'); },
      lost: (joined) => { if (this.link === link) this.#lost(joined); },
    }));
    document.body.classList.add('online');
    this.#addresses();
  }

  /** Asks for another race with whoever is still here. */
  again() { this.link.send({ type: 'ready' }); this.#show('Waiting for the other player…'); }

  leave() { const { link } = this; this.#drop(); link?.leave(); }

  #drop() { this.link?.endRace(); this.link = null; document.body.classList.remove('online'); }

  #show(text) { $('lobbyText').textContent = text; $('lobbyDelay').hidden = !this.link; this.game.hud.screen('lobby'); }

  #noServer() {
    $('lobbyLinks').replaceChildren();
    this.#show('This needs the race server. Run "npm run friends" in the game folder, then open the address it prints on both devices.');
  }

  #lost(joined) {
    this.#drop();
    if (!joined) this.#noServer();
    else if (document.body.dataset.screen === 'lobby') { $('lobbyLinks').replaceChildren(); this.#show('The race server stopped answering.'); } else this.game.hud.say('Connection lost. The computer takes over', 'bad');
  }

  #update({ full, players, ready, delay }) {
    if (full) { this.#drop(); $('lobbyLinks').replaceChildren(); this.#show('Two players are already racing. Try again when they are done.'); return; }
    for (const b of $('delays').children) b.ariaPressed = String(b.dataset.delay === delay);
    this.waiting = players < 2 && document.body.dataset.screen === 'lobby';
    if (document.body.dataset.screen === 'lobby') this.#show(players < 2 ? this.#invite() : ready < 2 ? 'Waiting for the other player…' : 'Both here. Get ready!');
  }

  #invite() { return this.online ? 'Waiting for your friend. Send them this link:' : 'Waiting for your friend. On the other device, join the same Wi-Fi and open:'; }

  async #addresses() {
    try {
      const { addresses, online } = await (await fetch('race-info')).json();
      this.online = online;
      if (this.waiting) this.#show(this.#invite());
      $('lobbyLinks').replaceChildren(...addresses.map((a) => { const li = document.createElement('li'); li.textContent = a; return li; }));
    } catch { $('lobbyLinks').replaceChildren(); }
  }
}
