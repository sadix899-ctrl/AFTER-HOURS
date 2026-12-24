import { SLOTS, CLOCKS } from './time.js';
import { el } from './util.js';
import { storyMarkerRoom } from './actions.js';
import { ROOMS } from './schedule.js';

function objectiveText(state) {
  switch (state.main) {
    case 0: return 'Check your Desk inbox for the Project Halcyon email.';
    case 1: return 'Attend the Halcyon briefing in the Conference Room (Afternoon+).';
    case 2: return 'Pull the Row 44 audit logs in the Server Room (Night or Spare Badge).';
    case 3: return 'Confide the truth in Nusrat (CEO Office) or Sadia (HR Office).';
    case 4: return 'Head to the Rooftop (Evening+) to make your final call.';
    default: return 'Survive the merger week through Friday.';
  }
}

function makeBar(label, value, fillClass) {
  return el('div', { class: 'bar-item' }, [
    el('div', { class: 'bar-head' }, [
      el('span', { class: 'bar-label', text: label }),
      el('span', { class: 'bar-val', text: `${value}%` })
    ]),
    el('div', { class: 'bar-track' }, [
      el('div', { class: `bar-fill ${fillClass}`, style: `width:${value}%` })
    ])
  ]);
}

export function refreshHUD(state, handlers) {
  const hud = document.getElementById('hud');
  if (!hud) return;

  const tint = document.getElementById('phase-tint');
  if (tint) {
    tint.className = `phase-${state.slot}`;
  }

  hud.replaceChildren();

  const row = el('div', { class: 'hud-row' }, [
    el('div', { class: 'hud-time' }, [
      el('span', { class: 'clock-mono', text: `DAY ${state.day}/8 · ${CLOCKS[state.slot]}` }),
      el('span', { class: 'chip', text: SLOTS[state.slot] }),
      el('span', { class: 'chip chip-teal', text: `$${state.money}` })
    ]),
    el('div', { class: 'hud-bars' }, [
      makeBar('Energy', state.energy, 'fill-green'),
      makeBar('Rep', state.reputation, 'fill-blue'),
      makeBar('Stress', state.stress, 'fill-amber'),
      makeBar('Suspicion', state.suspicion, 'fill-crimson')
    ]),
    el('div', { class: 'hud-actions' }, [
      el('button', { class: 'btn-icon', type: 'button', text: 'Map', onClick: () => handlers.onMap?.() }),
      el('button', { class: 'btn-icon', type: 'button', text: 'Flowchart', onClick: () => handlers.onWalkthrough?.() }),
      el('button', { class: 'btn-icon', type: 'button', text: 'Journal', onClick: () => handlers.onJournal?.() }),
      el('button', { class: 'btn-icon', type: 'button', text: 'Shop', onClick: () => handlers.onShop?.() }),
      el('button', { class: 'btn-icon', type: 'button', text: 'Bag', onClick: () => handlers.onBag?.() }),
      el('button', {
        class: 'btn-icon',
        type: 'button',
        'aria-label': 'Toggle fullscreen',
        text: '⛶',
        onClick: () => handlers.onFullscreen?.()
      }),
      el('button', {
        class: 'btn-icon',
        type: 'button',
        'aria-label': 'Toggle audio',
        text: state.settings.audio ? '🔊' : '🔇',
        onClick: () => handlers.onToggleMute?.()
      }),
      el('button', { class: 'btn-icon', type: 'button', text: '⚙', 'aria-label': 'Settings', onClick: () => handlers.onSettings?.() })
    ])
  ]);

  const targetRoom = storyMarkerRoom(state);
  const targetLabel = targetRoom && ROOMS[targetRoom] ? ROOMS[targetRoom].name : 'Ninth Floor';
  const objBanner = el('div', { class: 'hud-objective' }, [
    el('span', { class: 'chip chip-amber', text: `OBJ · ${targetLabel}` }),
    el('span', { text: objectiveText(state) })
  ]);

  hud.appendChild(row);
  hud.appendChild(objBanner);
}
