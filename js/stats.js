export const DIFFICULTY = {
  easy: { drain: 0.7, gain: 1.3, susp: 0.7 },
  normal: { drain: 1, gain: 1, susp: 1 },
  hard: { drain: 1.35, gain: 0.8, susp: 1.4 }
};

export function applyActionCost(state, delta) {
  const mult = DIFFICULTY[state?.settings?.diff] || DIFFICULTY.normal;
  const out = { ...delta };
  if (typeof out.energy === 'number' && out.energy < 0) {
    out.energy = -Math.round(Math.abs(out.energy) * mult.drain);
  }
  if (typeof out.money === 'number' && out.money > 0) {
    out.money = Math.round(out.money * mult.gain);
  }
  if (typeof out.suspicion === 'number' && out.suspicion > 0) {
    out.suspicion = Math.round(out.suspicion * mult.susp);
  }
  return out;
}

export function moodTier(affection) {
  if (affection >= 70) return 'devoted';
  if (affection >= 40) return 'warm';
  if (affection >= 15) return 'curious';
  return 'guarded';
}

export function evaluateEnding(state) {
  if (state.flags?.loss_burnout || state.stress >= 100 || (state.energy <= 0 && state.stress >= 85)) {
    return 'burnout';
  }
  if (state.flags?.loss_exposed || state.suspicion >= 100) {
    return 'scapegoat';
  }
  const fc = state.flags?.finalChoice;
  if (fc === 'whistleblower' || fc === 'executive' || fc === 'escape' || fc === 'survivor') {
    return fc;
  }
  const readyForDayEnd =
    state.day >= 10
      ? (Boolean(state.flags?.ch10_complete) || !state.flags?.ch9_complete)
      : state.day === 9
        ? (Boolean(state.flags?.ch9_complete) && !state.flags?.ch10_begun && false)
        : (state.day >= 8 && !state.flags?.day7 && !state.flags?.ch8_complete);
  if (readyForDayEnd) {
    if (state.reputation >= 60 && (state.chars?.boss?.trust ?? 0) >= 60) {
      return 'executive';
    }
    const maxAff = Math.max(
      state.chars?.boss?.aff ?? 0,
      state.chars?.rival?.aff ?? 0,
      state.chars?.hr?.aff ?? 0
    );
    if (maxAff >= 70 && state.flags?.roofBond) {
      return 'escape';
    }
    return 'survivor';
  }
  return null;
}
