export const ROOMS = {
  boss: {
    id: 'boss',
    name: "CEO's Office",
    flavor: 'Glass wall, single orchid, and an unsigned merger folder.',
    x: 24, y: 24, w: 220, h: 118
  },
  conf: {
    id: 'conf',
    name: 'Conference Room',
    flavor: 'Long table, cold water carafes, and polite knives.',
    x: 268, y: 24, w: 224, h: 118
  },
  roof: {
    id: 'roof',
    name: 'Rooftop Terrace',
    flavor: 'Wind over the skyline. The only place without badges.',
    x: 516, y: 24, w: 220, h: 118
  },
  open: {
    id: 'open',
    name: 'Open Floor',
    flavor: 'Rows of standing desks, keystrokes, and whispered rumors.',
    x: 24, y: 162, w: 220, h: 120
  },
  desk: {
    id: 'desk',
    name: 'Your Desk',
    flavor: 'Monitor glow, sticky notes, and Row 44 waiting in your inbox.',
    x: 268, y: 162, w: 224, h: 120
  },
  hr: {
    id: 'hr',
    name: 'HR Office',
    flavor: 'Warm lamp, bowl of mints, and locked personnel binders.',
    x: 516, y: 162, w: 220, h: 120
  },
  pantry: {
    id: 'pantry',
    name: 'Pantry',
    flavor: 'Hissing espresso machine, labeled mugs, and late-night honesty.',
    x: 24, y: 302, w: 220, h: 114
  },
  lobby: {
    id: 'lobby',
    name: 'Lobby',
    flavor: 'Badge turnstiles, security desk, and the street beyond.',
    x: 268, y: 302, w: 224, h: 114
  },
  server: {
    id: 'server',
    name: 'Server Room',
    flavor: 'Cold air, humming racks, and audit trails nobody deletes cleanly.',
    x: 516, y: 302, w: 220, h: 114
  }
};

// SYSTEMS §4 exact schedule per slot (0:Morning, 1:Afternoon, 2:Evening, 3:Night)
const SCHEDULE = {
  desk: [[], [], [], []],
  open: [['rival'], ['rival', 'hr'], ['rival'], []],
  pantry: [['hr'], ['rival'], ['hr'], ['hr']],
  boss: [['boss'], ['boss'], ['boss'], []],
  conf: [[], ['boss', 'rival'], [], []],
  hr: [['hr'], ['hr'], [], []],
  server: [[], [], [], ['rival']],
  roof: [[], [], ['boss', 'rival', 'hr'], ['hr']],
  lobby: [['hr'], [], ['rival'], []]
};

export function presentAt(room, slot) {
  const row = SCHEDULE[room];
  if (!row) return [];
  return [...(row[slot] || [])];
}
