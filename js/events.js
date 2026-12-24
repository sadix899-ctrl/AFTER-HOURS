import { presentAt } from './schedule.js';

export const RANDOM_EVENTS = [
  { id: 'E1', rooms: ['pantry', 'hr'], who: 'hr' },
  { id: 'E2', rooms: ['open'], who: 'rival' },
  { id: 'E3', rooms: ['boss', 'conf'], who: 'boss' },
  { id: 'E4', rooms: ['desk', 'open'], who: null },
  { id: 'E5', rooms: ['roof', 'hr'], who: 'hr' },
  { id: 'E6', rooms: ['open', 'server'], who: 'rival' },
  { id: 'E7', rooms: ['lobby'], who: null },
  { id: 'E8', rooms: ['open', 'pantry'], who: 'rival' }
];

export function maybeEvent(state, room, rng = Math.random) {
  if (!state || rng() >= 0.4) return null;
  const people = presentAt(room, state.slot);
  const candidates = RANDOM_EVENTS.filter(ev => {
    if (state.seen?.[ev.id] === state.day) return false;
    if (!ev.rooms.includes(room)) return false;
    if (ev.who && !people.includes(ev.who) && ev.who !== 'hr') return false;
    return true;
  });
  if (!candidates.length) return null;
  const pick = candidates[Math.floor(rng() * candidates.length) % candidates.length];
  if (!state.seen) state.seen = {};
  state.seen[pick.id] = state.day;
  return pick.id;
}
