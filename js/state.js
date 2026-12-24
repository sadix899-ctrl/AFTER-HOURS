import { clamp, addLog } from './util.js';

export function freshState() {
  return {
    version: 2,
    day: 1,
    slot: 0,
    energy: 0,
    money: 0,
    reputation: 0,
    stress: 0,
    suspicion: 0,
    chars: {
      boss: { aff: 0, trust: 0 },
      rival: { aff: 0, trust: 0 },
      hr: { aff: 0, trust: 0 }
    },
    flags: {},
    inv: {},
    location: 'lobby',
    main: 0,
    side: { boss: 0, rival: 0, hr: 0 },
    log: [],
    seen: {},
    ending: null,
    settings: {
      audio: true,
      speed: 22,
      diff: 'normal',
      localMedia: true
    }
  };
}

export function fx(state, effects) {
  if (!effects || typeof effects !== 'object') return state;

  if (typeof effects.energy === 'number') {
    state.energy = clamp(state.energy + effects.energy, 0, 100);
  }
  if (typeof effects.money === 'number') {
    state.money = Math.max(0, state.money + effects.money);
  }
  if (typeof effects.reputation === 'number') {
    state.reputation = clamp(state.reputation + effects.reputation, 0, 100);
  }
  if (typeof effects.stress === 'number') {
    state.stress = clamp(state.stress + effects.stress, 0, 100);
  }
  if (typeof effects.suspicion === 'number') {
    state.suspicion = clamp(state.suspicion + effects.suspicion, 0, 100);
  }

  if (effects.aff && typeof effects.aff === 'object') {
    for (const [cid, delta] of Object.entries(effects.aff)) {
      if (state.chars[cid] && typeof delta === 'number') {
        state.chars[cid].aff = clamp(state.chars[cid].aff + delta, 0, 100);
      }
    }
  }

  if (effects.trust && typeof effects.trust === 'object') {
    for (const [cid, delta] of Object.entries(effects.trust)) {
      if (state.chars[cid] && typeof delta === 'number') {
        state.chars[cid].trust = clamp(state.chars[cid].trust + delta, 0, 100);
      }
    }
  }

  if (effects.flags && typeof effects.flags === 'object') {
    for (const [k, v] of Object.entries(effects.flags)) {
      state.flags[k] = v;
    }
  }

  if (typeof effects.main === 'number') {
    state.main = Math.max(state.main, effects.main);
  }

  if (effects.side && typeof effects.side === 'object') {
    for (const [cid, val] of Object.entries(effects.side)) {
      if (cid in state.side && typeof val === 'number') {
        state.side[cid] = Math.max(state.side[cid], val);
      }
    }
  }

  if (effects.item) {
    state.inv[effects.item] = (state.inv[effects.item] || 0) + 1;
  }

  if (effects.removeItem) {
    const cur = state.inv[effects.removeItem] || 0;
    if (cur <= 1) delete state.inv[effects.removeItem];
    else state.inv[effects.removeItem] = cur - 1;
  }

  if (effects.gallery) {
    state.flags[effects.gallery] = true;
  }

  if (effects.log) {
    addLog(state, effects.log);
  }

  return state;
}
