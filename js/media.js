import { LOCAL_CONTENT } from './media-manifest.js';

export const MEDIA = [
  { id: 'P_boss', kind: 'portrait', char: 'boss', title: 'Nusrat Rahman' },
  { id: 'P_rival', kind: 'portrait', char: 'rival', title: 'Riya Kapoor' },
  { id: 'P_hr', kind: 'portrait', char: 'hr', title: 'Sadia Islam' },
  {
    id: 'G_boss',
    kind: 'gallery',
    char: 'boss',
    contentType: 'sex',
    unlockFlag: 'bossBond',
    title: 'After Midnight — Corner Office',
    caption: 'The merger contract stays unsigned. For once, nobody is looking at the title.'
  },
  {
    id: 'G_boss2',
    kind: 'gallery',
    char: 'boss',
    contentType: 'sex',
    unlockFlag: 'bossRound2',
    title: 'Quiet Hours — Ninth Floor',
    caption: 'Two black coffees gone cold on the sill while the city hums below.'
  },
  {
    id: 'G_rival',
    kind: 'gallery',
    char: 'rival',
    contentType: 'sex',
    unlockFlag: 'rivalBond',
    title: 'Server Glow — 23:00',
    caption: 'No scorekeeping left between the racks. Just two builders breathing in the cold air.'
  },
  {
    id: 'G_hr',
    kind: 'gallery',
    char: 'hr',
    contentType: 'sex',
    unlockFlag: 'hrBond',
    title: 'Off the Clock — Pantry',
    caption: 'Two cocoas, lanyard off the neck, and a morning where nobody else asks for anything.'
  },
  {
    id: 'G_boss_end',
    kind: 'gallery',
    char: 'boss',
    contentType: 'sex',
    unlockFlag: 'boss_intimate_final',
    title: 'Monday Morning — Unhurried',
    caption: 'No titles, no boardroom. Long rectangles of morning light across the apartment floor.'
  },
  {
    id: 'G_rival_end',
    kind: 'gallery',
    char: 'rival',
    contentType: 'sex',
    unlockFlag: 'rival_intimate_final',
    title: 'After the Rooftop — Stillness',
    caption: 'No scorekeeping left. Just breath shared while the city hums below.'
  },
  {
    id: 'G_hr_end',
    kind: 'gallery',
    char: 'hr',
    contentType: 'sex',
    unlockFlag: 'hr_intimate_final',
    title: 'Safe Harbor — Sunday Quiet',
    caption: 'A foundation instead of a hesitation. Unhurried warmth on your own terms.'
  }
];

export function getUnlockedGallery(state) {
  return MEDIA.filter(m =>
    m.kind === 'gallery' &&
    (!m.unlockFlag || Boolean(state?.flags?.[m.unlockFlag]) || Boolean(state?.flags?.[m.id]))
  );
}

export function getLocalContentFor(charId, kind = 'chat') {
  const charBucket = LOCAL_CONTENT?.[charId];
  if (!charBucket) return [];
  const list = charBucket[kind];
  return Array.isArray(list) ? list : [];
}

export function pickCharacterMedia(charId, kind = 'chat', seed = 0, preferImage = false) {
  const list = getLocalContentFor(charId, kind);
  if (list.length === 0) return null;
  const pool = preferImage ? list.filter(item => item.type === 'image') : list;
  const source = pool.length > 0 ? pool : list;
  const idx = Math.abs(Number(seed) || 0) % source.length;
  return source[idx];
}

export function createMediaElement(entry, { className = '', alt = '', controls = false, autoplay = true } = {}) {
  if (typeof document === 'undefined' || !entry) return null;
  if (entry.type === 'video') {
    const video = document.createElement('video');
    video.className = className;
    video.src = entry.file;
    video.playsInline = true;
    video.loop = true;
    if (controls) {
      video.controls = true;
      video.preload = 'metadata';
    } else if (autoplay) {
      video.autoplay = true;
      video.muted = true;
    }
    return video;
  }
  const img = document.createElement('img');
  img.className = className;
  img.src = entry.file;
  img.alt = alt || entry.name || '';
  img.loading = 'lazy';
  return img;
}

// Legacy helper kept for compatibility if needed
export function characterPortraitSVG(charId) {
  const entry = pickCharacterMedia(charId, 'chat', 0, true);
  return entry ? entry.file : '';
}
