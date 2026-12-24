import { freshState } from './state.js';

export const SAVE_KEY = 'afterhours_v2';

function getDefaultStorage() {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

export function saveGame(state, storage = getDefaultStorage()) {
  if (!storage || !state) return false;
  try {
    const payload = { ...state, version: 2 };
    storage.setItem(SAVE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function loadGame(storage = getDefaultStorage()) {
  if (!storage) return null;
  try {
    const raw = storage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 2) return null;
    if (typeof parsed.day !== 'number' || typeof parsed.slot !== 'number' || !parsed.chars) return null;
    const base = freshState();
    return {
      ...base,
      ...parsed,
      chars: {
        boss: { ...base.chars.boss, ...(parsed.chars.boss || {}) },
        rival: { ...base.chars.rival, ...(parsed.chars.rival || {}) },
        hr: { ...base.chars.hr, ...(parsed.chars.hr || {}) }
      },
      side: { ...base.side, ...(parsed.side || {}) },
      flags: { ...(parsed.flags || {}) },
      inv: { ...(parsed.inv || {}) },
      seen: { ...(parsed.seen || {}) },
      log: Array.isArray(parsed.log) ? parsed.log : [],
      settings: { ...base.settings, ...(parsed.settings || {}) }
    };
  } catch {
    return null;
  }
}

export function hasSave(storage = getDefaultStorage()) {
  return loadGame(storage) !== null;
}

export function clearSave(storage = getDefaultStorage()) {
  if (!storage) return;
  try {
    storage.removeItem(SAVE_KEY);
  } catch {
    // ignore storage errors
  }
}
