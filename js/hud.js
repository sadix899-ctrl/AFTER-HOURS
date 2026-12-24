import { SLOTS, CLOCKS } from './time.js';
import { ROOMS } from './schedule.js';

function objectiveText(state) {
  if (state.main === 0) return 'Read the Project Halcyon email at Your Desk.';
  if (state.main === 1) return 'Attend the Merger Briefing in the Conference Room (Afternoon+).';
  if (state.main === 2) return 'Pull the audit logs in the Server Room (Night or Spare Badge).';
  if (state.main === 3 && !state.flags?.confided) return 'Confide Row 44 proof to Nusrat, Sadia, or Riya.';
  if (state.main === 4) return 'Head to the Rooftop Terrace (Evening+) to make your final call.';
  if (state.main >= 5) return 'Reach Day 6+ morning for the final merger reckoning.';
  return 'Survive the week on the ninth floor.';
}

export function refreshHUD(state) {
  if (typeof document === 'undefined' || !state) return;

  const setTxt = (id, txt) => {
    const node = document.getElementById(id);
    if (node) node.textContent = String(txt);
  };
  const setBar = (valId, barId, val) => {
    setTxt(valId, val);
    const bar = document.getElementById(barId);
    if (bar) bar.style.width = `${Math.max(0, Math.min(100, val))}%`;
  };

  setTxt('hud-day', `DAY ${state.day} / 8`);
  setTxt('hud-clock', CLOCKS[state.slot] || '08:00');
  setTxt('hud-slot', SLOTS[state.slot] || 'Morning');
  setTxt('hud-room', ROOMS[state.location]?.name || state.location);
  setTxt('hud-money', `$${state.money}`);

  setBar('val-energy', 'bar-energy', state.energy);
  setBar('val-rep', 'bar-rep', state.reputation);
  setBar('val-stress', 'bar-stress', state.stress);
  setBar('val-susp', 'bar-susp', state.suspicion);

  setTxt('hud-objective-text', objectiveText(state));

  const muteBtn = document.getElementById('btn-mute');
  if (muteBtn) {
    const on = state.settings?.audio !== false;
    muteBtn.textContent = on ? '🔊' : '🔇';
    muteBtn.setAttribute('aria-label', on ? 'Mute audio' : 'Unmute audio');
  }

  const tint = document.getElementById('phase-tint');
  if (tint) {
    tint.className = `phase-${state.slot ?? 0}`;
  }
}
