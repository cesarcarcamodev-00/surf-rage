import { SPANISH } from './es.js';

/** Texts are written in English where they are used; the English text is also the key of its translation. */
export const LANGUAGES = { en: 'English', es: 'Español' };
const WORDS = { en: {}, es: SPANISH };
const originals = new WeakMap();
let words = WORDS.en;

/** A text in the chosen language, with {0}, {1}... filled in. */
export function t(text, ...values) {
  return (words[text] ?? text).replace(/\{(\d)\}/g, (_, i) => values[i]);
}

/** 1st, 2nd... or 1º, 2º. */
export const ordinalEnding = (n) => (words === WORDS.en ? ['th', 'st', 'nd', 'rd'][n] || 'th' : 'º');

export function setLanguage(name) {
  words = WORDS[name] || WORDS.en;
  document.documentElement.lang = name;
  translatePage();
}

/** Texts already on the page. Each keeps its English original, so the language can change at any time. */
function translatePage() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.data.trim() || node.parentNode.nodeName === 'SCRIPT') continue;
    if (!originals.has(node)) originals.set(node, node.data);
    const english = originals.get(node), key = english.trim(), text = english.replace(key, () => t(key));
    if (node.data !== text) node.data = text;
  }
  for (const el of document.querySelectorAll('[aria-label]')) {
    if (!originals.has(el)) originals.set(el, el.ariaLabel);
    el.ariaLabel = t(originals.get(el));
  }
}
