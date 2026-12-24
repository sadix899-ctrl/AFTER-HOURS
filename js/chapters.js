export const CHAPTERS = [
  { id: 'ep1', title: 'I. Row 44', entryScene: 'M1', scenes: ['intro', 'M1', 'M1b', 'M1c', 'M1d'], unlock: null },
  { id: 'ep2', title: 'II. Project Halcyon', entryScene: 'M2', scenes: ['M2'], unlock: { main: 1 } },
  { id: 'ep3', title: 'III. Cold Air & Logs', entryScene: 'M3', scenes: ['M3'], unlock: { main: 2 } },
  { id: 'ep4', title: 'IV. Who You Trust', entryScene: 'M4', scenes: ['M4'], unlock: { main: 3 } },
  { id: 'ep5', title: 'V. Nine Floors Up', entryScene: 'M5', scenes: ['M5'], unlock: { main: 4 } },
  { id: 'ep6', title: 'VI. Morning After', entryScene: 'M6', scenes: ['M6'], unlock: { main: 5 } }
];

export function unlockedChapters(state) {
  return CHAPTERS.filter(ch => {
    if (!ch.unlock) return true;
    if (typeof ch.unlock.main === 'number') return (state?.main ?? 0) >= ch.unlock.main;
    return true;
  });
}
