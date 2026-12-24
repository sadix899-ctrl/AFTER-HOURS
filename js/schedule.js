export const ROOMS = {
  desk: {
    id: 'desk',
    name: 'Your Desk',
    flavor: 'Dual monitors, a lukewarm mug, and Row 44 blinking in your inbox.',
    x: 30, y: 210, w: 155, h: 95
  },
  open: {
    id: 'open',
    name: 'Open Floor',
    flavor: 'Standing desks, mechanical keyboards, and quiet territory wars.',
    x: 205, y: 210, w: 195, h: 95
  },
  pantry: {
    id: 'pantry',
    name: 'Pantry',
    flavor: 'Espresso machine hum, labeled jars, and off-record whispers.',
    x: 420, y: 210, w: 145, h: 95
  },
  boss: {
    id: 'boss',
    name: 'CEO Office',
    flavor: 'Glass wall, one emerald orchid, and a merger contract left unsigned.',
    x: 30, y: 40, w: 175, h: 120
  },
  conf: {
    id: 'conf',
    name: 'Conference Room',
    flavor: 'Long oak table, whiteboard ghosts, and slide decks that hide teeth.',
    x: 225, y: 40, w: 205, h: 120
  },
  hr: {
    id: 'hr',
    name: 'HR Office',
    flavor: 'Soft lamp, tidy binders, and the only door that feels safe to close.',
    x: 450, y: 40, w: 145, h: 120
  },
  server: {
    id: 'server',
    name: 'Server Room',
    flavor: 'Cold air, blue status LEDs, and audit logs nobody meant to keep.',
    x: 585, y: 210, w: 145, h: 95
  },
  roof: {
    id: 'roof',
    name: 'Rooftop',
    flavor: 'City wind nine floors up. The skyline never asks for your badge.',
    x: 615, y: 40, w: 115, h: 120
  },
  lobby: {
    id: 'lobby',
    name: 'Ninth Floor Lobby',
    flavor: 'Keycard turnstile, security desk, and the elevator back to your life.',
    x: 205, y: 330, w: 360, h: 80
  }
};

// Schedule matrix per slot: [Morning(0), Afternoon(1), Evening(2), Night(3)]
const SCHEDULE = {
  desk:   [[], [], [], []],
  open:   [['rival'], ['rival', 'hr'], ['rival'], []],
  pantry: [['hr'], ['rival'], ['hr'], ['hr']],
  boss:   [['boss'], ['boss'], ['boss'], []],
  conf:   [[], ['boss', 'rival'], [], []],
  hr:     [['hr'], ['hr'], [], []],
  server: [[], [], [], ['rival']],
  roof:   [[], [], ['boss', 'rival', 'hr'], ['hr']],
  lobby:  [['hr'], [], ['rival'], []]
};

export function presentAt(room, slot) {
  const row = SCHEDULE[room];
  if (!row) return [];
  return [...(row[slot] || [])];
}
