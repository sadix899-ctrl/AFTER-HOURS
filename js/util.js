// Core DOM, math, logging, toast, and token interpolation helpers

export const SLOT_NAMES = ['Morning', 'Afternoon', 'Evening', 'Night'];

export const CHAR_META = {
  boss: { id: 'boss', name: 'Nusrat Rahman', role: 'CEO', age: 34, color: 'var(--teal)', hex: '#3AB8A8' },
  rival: { id: 'rival', name: 'Riya Kapoor', role: 'Senior Analyst', age: 29, color: 'var(--crimson)', hex: '#D4506A' },
  hr: { id: 'hr', name: 'Sadia Islam', role: 'HR / Office Manager', age: 27, color: 'var(--amber)', hex: '#E5AE4A' }
};

export function $(selector, root = typeof document !== 'undefined' ? document : null) {
  return root ? root.querySelector(selector) : null;
}

export function $$(selector, root = typeof document !== 'undefined' ? document : null) {
  return root ? Array.from(root.querySelectorAll(selector)) : [];
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'dataset') {
      for (const [dk, dv] of Object.entries(v)) node.dataset[dk] = dv;
    } else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else {
      node.setAttribute(k, String(v));
    }
  }
  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child === null || child === undefined) continue;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

export function toast(message, kind = 'info') {
  if (typeof document === 'undefined') return;
  const root = document.getElementById('toast-root');
  if (!root) return;
  const item = el('div', { class: `toast toast-${kind}`, role: 'status', text: message });
  root.appendChild(item);
  setTimeout(() => {
    item.classList.add('toast-out');
    setTimeout(() => item.remove(), 220);
  }, 3000);
}

export function addLog(state, text) {
  if (!state.log) state.log = [];
  state.log.unshift({ day: state.day, slot: state.slot, text });
  if (state.log.length > 40) state.log.length = 40;
}

export function interpolate(text, state, charId = null) {
  if (typeof text !== 'string') return '';
  const ch = charId && CHAR_META[charId] ? CHAR_META[charId] : { name: '', role: '' };
  const partnerId = state?.flags?.confided || 'boss';
  const partner = CHAR_META[partnerId]?.name || 'someone';
  const slotLabel = SLOT_NAMES[state?.slot ?? 0] || 'Morning';
  const map = {
    player: state?.flags?.playerName || 'you',
    partner,
    relation: state?.flags?.relation || 'colleague',
    day: String(state?.day ?? 1),
    slot: slotLabel,
    'char.name': ch.name,
    'char.role': ch.role
  };
  return text.replace(/\{([a-zA-Z0-9_.]+)\}/g, (m, key) => (key in map ? map[key] : m));
}

export function formatFxSummary(effects) {
  if (!effects || typeof effects !== 'object') return '';
  const parts = [];
  const sign = (n) => (n > 0 ? `+${n}` : `${n}`);

  if (typeof effects.energy === 'number' && effects.energy !== 0) parts.push(`${sign(effects.energy)} Energy`);
  if (typeof effects.money === 'number' && effects.money !== 0) {
    parts.push(effects.money > 0 ? `+$${effects.money}` : `-$${Math.abs(effects.money)}`);
  }
  if (typeof effects.reputation === 'number' && effects.reputation !== 0) parts.push(`${sign(effects.reputation)} Rep`);
  if (typeof effects.stress === 'number' && effects.stress !== 0) parts.push(`${sign(effects.stress)} Stress`);
  if (typeof effects.suspicion === 'number' && effects.suspicion !== 0) parts.push(`${sign(effects.suspicion)} Suspicion`);

  const shortName = { boss: 'Nusrat', rival: 'Riya', hr: 'Sadia' };
  if (effects.aff && typeof effects.aff === 'object') {
    for (const [cid, v] of Object.entries(effects.aff)) {
      if (typeof v === 'number' && v !== 0) parts.push(`${sign(v)} ${shortName[cid] || cid} Aff`);
    }
  }
  if (effects.trust && typeof effects.trust === 'object') {
    for (const [cid, v] of Object.entries(effects.trust)) {
      if (typeof v === 'number' && v !== 0) parts.push(`${sign(v)} ${shortName[cid] || cid} Trust`);
    }
  }

  if (effects.item) parts.push(`+Item: ${effects.item}`);
  if (effects.removeItem) parts.push(`-Item: ${effects.removeItem}`);
  if (effects.gallery) parts.push(`Gallery: ${effects.gallery}`);
  if (typeof effects.main === 'number') parts.push(`Story -> Ch ${effects.main}`);

  if (effects.flags && typeof effects.flags === 'object') {
    const flagKeys = Object.keys(effects.flags).filter(k => effects.flags[k] === true);
    if (flagKeys.length > 0 && parts.length === 0) {
      parts.push(`Unlocks: ${flagKeys.slice(0, 2).join(', ')}`);
    } else if (effects.flags.finalChoice) {
      parts.push(`Ending: ${effects.flags.finalChoice}`);
    }
  }

  return parts.join(' · ');
}
