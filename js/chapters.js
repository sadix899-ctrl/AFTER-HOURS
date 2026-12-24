export const CHAPTERS = [
  {
    id: 'ep1',
    title: 'Chapter 1: Row 44',
    entryScene: 'M1',
    scenes: ['intro', 'M1', 'M1b', 'M1c', 'M1d'],
    unlock: null
  },
  {
    id: 'ep2',
    title: 'Chapter 2: The Merger Table',
    entryScene: 'M2',
    scenes: ['M2'],
    unlock: { main: 1 }
  },
  {
    id: 'ep3',
    title: 'Chapter 3: Cold Aisles',
    entryScene: 'M3',
    scenes: ['M3'],
    unlock: { main: 2 }
  },
  {
    id: 'ep4',
    title: 'Chapter 4: Who Holds the Match',
    entryScene: 'M4',
    scenes: ['M4'],
    unlock: { main: 3 }
  },
  {
    id: 'ep5',
    title: 'Chapter 5: Skyline Glass',
    entryScene: 'M5',
    scenes: ['M5'],
    unlock: { main: 4 }
  },
  {
    id: 'ep6',
    title: 'Chapter 6: After Hours',
    entryScene: 'M6',
    scenes: ['M6'],
    unlock: { main: 5, dayMin: 6 }
  }
];

export function unlockedChapters(state) {
  return CHAPTERS.filter(ch => {
    if (!ch.unlock) return true;
    if (typeof ch.unlock.main === 'number' && (state?.main ?? 0) < ch.unlock.main) return false;
    if (typeof ch.unlock.dayMin === 'number' && (state?.day ?? 1) < ch.unlock.dayMin) return false;
    return true;
  });
}
