import { clamp, addLog } from './util.js';

export function freshState() {
  return {
    version: 2,
    day: 1,
    slot: 0,
    energy: 100,
    money: 80,
    reputation: 20,
    stress: 10,
    suspicion: 5,
    chars: {
      boss: { aff: 10, trust: 10 },
      rival: { aff: 10, trust: 10 },
      hr: { aff: 15, trust: 15 }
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
      useLocalMedia: false,
      consentConfirmed: false
    }
  };
}

export function fx(state, effects) {
  if (!state || !effects) return state;

  if (typeof effects.energy === 'number') state.energy = clamp(state.energy + effects.energy, 0, 100);
  if (typeof effects.money === 'number') state.money = Math.max(0, Math.round(state.money + effects.money));
  if (typeof effects.reputation === 'number') state.reputation = clamp(state.reputation + effects.reputation, 0, 100);
  if (typeof effects.stress === 'number') state.stress = clamp(state.stress + effects.stress, 0, 100);
  if (typeof effects.suspicion === 'number') state.suspicion = clamp(state.suspicion + effects.suspicion, 0, 100);

  if (effects.aff) {
    for (const [id, delta] of Object.entries(effects.aff)) {
      if (state.chars[id]) state.chars[id].aff = clamp(state.chars[id].aff + delta, 0, 100);
    }
  }
  if (effects.trust) {
    for (const [id, delta] of Object.entries(effects.trust)) {
      if (state.chars[id]) state.chars[id].trust = clamp(state.chars[id].trust + delta, 0, 100);
    }
  }
  if (effects.flags) {
    for (const [k, v] of Object.entries(effects.flags)) {
      state.flags[k] = v;
    }
  }
  if (typeof effects.main === 'number') {
    state.main = Math.max(state.main, effects.main);
  }
  if (effects.side) {
    for (const [id, val] of Object.entries(effects.side)) {
      if (typeof state.side[id] === 'number') {
        state.side[id] = Math.max(state.side[id], val);
      }
    }
  }
  if (effects.item) {
    state.inv[effects.item] = (state.inv[effects.item] || 0) + 1;
  }
  if (effects.removeItem) {
    const cur = state.inv[effects.removeItem] || 0;
    state.inv[effects.removeItem] = Math.max(0, cur - 1);
  }
  if (effects.log) {
    addLog(state, effects.log);
  }
  return state;
}
