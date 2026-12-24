export const RANDOM_EVENTS = [
  { id: 'E1', rooms: ['pantry', 'hr'] },
  { id: 'E2', rooms: ['open'] },
  { id: 'E3', rooms: ['boss'] },
  { id: 'E4', rooms: ['desk'] },
  { id: 'E5', rooms: ['roof', 'hr'] },
  { id: 'E6', rooms: ['open'] },
  { id: 'E7', rooms: ['lobby'] },
  { id: 'E8', rooms: ['open'] }
];

export function maybeEvent(state, room, rng = Math.random) {
  if (rng() >= 0.4) return null;
  const pool = RANDOM_EVENTS.filter(ev => ev.rooms.includes(room) && state.seen?.[ev.id] !== state.day);
  if (pool.length === 0) return null;
  const picked = pool[Math.floor(rng() * pool.length) % pool.length];
  if (!state.seen) state.seen = {};
  state.seen[picked.id] = state.day;
  return picked.id;
}
