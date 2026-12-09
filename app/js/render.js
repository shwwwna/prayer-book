// Turns content blocks into HTML. Markup rules are described in content/shared.js.

import { expand } from './content/index.js';
import { state } from './store.js';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Straight quotes to typographic ones. The texts use apostrophes only as
// apostrophes, so every ' becomes ’.
export const smart = (s) => s
  .replace(/(^|[\s(\[—])"/g, '$1“')
  .replace(/"/g, '”')
  .replace(/'/g, '’');

function names(key, fallback) {
  const v = state.names[key];
  const list = (Array.isArray(v) ? v : [v]).map((x) => (x || '').trim()).filter(Boolean);
  if (list.length) return `<a class="name" href="#/names">${esc(list.join(', '))}</a>`;
  return `<a class="placeholder" href="#/names" title="Add names">(${fallback})</a>`;
}

export function inline(s) {
  return esc(smart(s))
    .replace(/\{(\w+)\|([^}]+)\}/g, (_, key, fallback) => names(key, fallback))
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\^([^^]+)\^/g, '<span class="sc">$1</span>')
    .replace(/\bAmen\b/g, '<span class="sc">Amen</span>');
}

// The opening words set in small caps after a drop cap: up to the first
// punctuation mark within five words, otherwise the first three words.
function autoLead(t) {
  const words = t.split(' ');
  const k = words.slice(0, 5).findIndex((w) => /[,;:!?.]$/.test(w));
  if (k >= 0) {
    const lead = words.slice(0, k + 1).join(' ');
    return [lead.slice(0, -1), lead.slice(-1) + ' ' + words.slice(k + 1).join(' ')];
  }
  return [words.slice(0, 3).join(' '), ' ' + words.slice(3).join(' ')];
}

function para(text, cls) {
  if (!text.startsWith('§')) return `<p class="${cls}">${inline(text)}</p>`;
  const t = text.slice(1);
  const caret = t.indexOf('^');
  const [lead, rest] = caret > 0 ? [t.slice(0, caret), t.slice(caret + 1)] : autoLead(t);
  return `<p class="${cls} dc"><span class="init">${esc(lead[0])}</span><span class="sc">${inline(lead.slice(1))}</span>${inline(rest)}</p>`;
}

const lineHtml = (line) => {
  if (line === '') return '<div class="stanza"></div>';
  if (line.startsWith('  ')) return para(line.trim(), 'ln indent');
  return para(line, 'ln');
};

// mode: 'rule' hides rubrics flagged as Full-text only.
export function renderBlocks(blocks, mode = 'full') {
  return expand(blocks).map((b) => {
    const [type, a, c] = b;
    switch (type) {
      case 'p': return para(a, 'p');
      case 'r': return c === 'full' && mode === 'rule' ? '' : `<p class="rubric">${inline(a)}</p>`;
      case 'go': return `<p class="rubric go"><a href="#/s/${a}">${inline(c)}</a></p>`;
      case 'i': return `<p class="resp">${inline(a)}</p>`;
      case 'v': return `<div class="verses">${a.map((l) => `<p class="vl">${inline(l)}</p>`).join('')}</div>`;
      case 'l': return `<div class="lines">${a.map(lineHtml).join('')}</div>`;
      case 'q': return `<blockquote class="quote">${a.map((l) => `<p>${inline(l)}</p>`).join('')}</blockquote>`;
      case 'attr': return `<p class="attr">${inline(a)}</p>`;
      case 'cr': return a.map((l, i) => (i === 0 ? para(l, 'p') : `<p class="p creed"><span class="red">${esc(l[0])}</span>${inline(l.slice(1))}</p>`)).join('');
      case 'gap': return '<div class="stanza"></div>';
      default: return '';
    }
  }).join('');
}
