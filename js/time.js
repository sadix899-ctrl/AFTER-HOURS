import { clamp, addLog } from './util.js';

export const SLOTS = ['Morning', 'Afternoon', 'Evening', 'Night'];
export const CLOCKS = ['08:00', '13:00', '18:00', '23:00'];

export function newDay(state) {
  state.day += 1;
  state.slot = 0;
  state.energy = clamp(state.energy + 46, 0, 100);
  state.stress = clamp(state.stress - 9, 0, 100);
  state.suspicion = clamp(state.suspicion - 5, 0, 100);
  addLog(state, `Day ${state.day} began. Rested and back on the ninth floor.`);
}

export function spendSlot(state, count = 1) {
  let rolledDay = false;
  for (let i = 0; i < count; i++) {
    if (state.slot >= 3) {
      newDay(state);
      rolledDay = true;
    } else {
      state.slot += 1;
    }
  }
  return { rolledDay };
}

export function canEndDay(state) {
  return (state?.slot ?? 0) >= 2;
}
