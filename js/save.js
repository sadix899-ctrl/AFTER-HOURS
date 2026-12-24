import { freshState } from './state.js';

export const SAVE_KEY = 'afterhours_v2';

function resolveStorage(storage) {
  if (storage) return storage;
  if (typeof localStorage !== 'undefined') return localStorage;
  return null;
}

export function saveGame(state, storage = null) {
  const store = resolveStorage(storage);
  if (!store) return false;
  try {
    const payload = JSON.stringify({ ...state, version: 2 });
    store.setItem(SAVE_KEY, payload);
    return true;
  } catch {
    return false;
  }
}

export function loadGame(storage = null) {
  const store = resolveStorage(storage);
  if (!store) return null;
  try {
    const raw = store.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 2) return null;
    if (typeof parsed.day !== 'number' || typeof parsed.slot !== 'number' || !parsed.chars) {
      return null;
    }
    const base = freshState();
    return {
      ...base,
      ...parsed,
      chars: {
        boss: { ...base.chars.boss, ...parsed.chars.boss },
        rival: { ...base.chars.rival, ...parsed.chars.rival },
        hr: { ...base.chars.hr, ...parsed.chars.hr }
      },
      flags: { ...parsed.flags },
      inv: { ...parsed.inv },
      side: { ...base.side, ...parsed.side },
      seen: { ...parsed.seen },
      settings: { ...base.settings, ...parsed.settings },
      log: Array.isArray(parsed.log) ? parsed.log : []
    };
  } catch {
    return null;
  }
}

export function hasSave(storage = null) {
  return loadGame(storage) !== null;
}

export function clearSave(storage = null) {
  const store = resolveStorage(storage);
  if (!store) return;
  try {
    store.removeItem(SAVE_KEY);
  } catch {
    // ignore
  }
}
