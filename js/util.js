/** Shared DOM, math, log, toast, and token-interpolation utilities. */

export const SLOT_NAMES = ['Morning', 'Afternoon', 'Evening', 'Night'];

export const CHAR_META = {
  boss: {
    id: 'boss',
    name: 'Nusrat Rahman',
    short: 'Nusrat',
    role: 'CEO',
    age: 34,
    color: 'var(--teal)',
    hex: '#3AB8A8',
    prefGift: 'orchid',
    folder: 'Nusrat Rahman'
  },
  rival: {
    id: 'rival',
    name: 'Riya Kapoor',
    short: 'Riya',
    role: 'Senior Analyst',
    age: 29,
    color: 'var(--crimson)',
    hex: '#D4506A',
    prefGift: 'espresso',
    folder: 'Riya Kapoor'
  },
  hr: {
    id: 'hr',
    name: 'Sadia Islam',
    short: 'Sadia',
    role: 'HR / Office Manager',
    age: 27,
    color: 'var(--amber)',
    hex: '#E5AE4A',
    prefGift: 'chocolate',
    folder: 'Sadia Islam'
  }
};

export function $(selector, root = typeof document !== 'undefined' ? document : null) {
  return root ? root.querySelector(selector) : null;
}

export function $$(selector, root = typeof document !== 'undefined' ? document : null) {
  return root ? Array.from(root.querySelectorAll(selector)) : [];
}

export function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

export function toast(message, kind = 'info') {
  if (typeof document === 'undefined') return;
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast toast--${kind}`;
  el.setAttribute('role', 'status');
  el.textContent = String(message);
  root.appendChild(el);
  setTimeout(() => {
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 220);
  }, 2800);
}

export function addLog(state, text) {
  if (!state || !text) return;
  if (!Array.isArray(state.log)) state.log = [];
  state.log.push({ day: state.day, slot: state.slot, text: String(text) });
  if (state.log.length > 60) state.log.splice(0, state.log.length - 60);
}

export function interpolate(text, state, charId = null) {
  if (!text) return '';
  const ch = charId && CHAR_META[charId] ? CHAR_META[charId] : { name: 'Someone', role: 'Colleague' };
  const partnerId = state?.flags?.partner || 'boss';
  const partner = CHAR_META[partnerId]?.name || 'her';
  const slotName = SLOT_NAMES[state?.slot ?? 0] || 'Morning';
  const tokens = {
    '{player}': state?.flags?.playerName || 'You',
    '{partner}': partner,
    '{relation}': state?.flags?.relation || 'colleague',
    '{day}': String(state?.day ?? 1),
    '{slot}': slotName,
    '{char.name}': ch.name,
    '{char.role}': ch.role
  };
  let out = String(text);
  for (const [k, v] of Object.entries(tokens)) {
    out = out.split(k).join(v);
  }
  return out;
}

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'dataset') Object.assign(node.dataset, v);
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, String(v));
  }
  for (const child of children) {
    if (child === null || child === undefined) continue;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}
