import { LOCAL_CONTENT } from './media-manifest.js';

export { LOCAL_CONTENT };

export const MEDIA = [
  {
    id: 'G_boss',
    kind: 'gallery',
    char: 'boss',
    title: 'After the Board Call',
    caption: 'Nusrat’s office, 21:40. No merger deck on the table — only black coffee and an unguarded hour.',
    unlockFlag: 'bossBond',
    type: 'sex'
  },
  {
    id: 'G_boss2',
    kind: 'gallery',
    char: 'boss',
    title: 'Ninth Floor Keys',
    caption: 'Second quiet night behind locked glass. She stopped checking the clock.',
    unlockFlag: 'bossRound2',
    type: 'sex'
  },
  {
    id: 'G_rival',
    kind: 'gallery',
    char: 'rival',
    title: 'Cold Aisle, Warm Hands',
    caption: 'Server room rack hum at 23:30. Riya finally put down the scorecard.',
    unlockFlag: 'rivalBond',
    type: 'sex'
  },
  {
    id: 'G_hr',
    kind: 'gallery',
    char: 'hr',
    title: 'Two Cocoas After Midnight',
    caption: 'Pantry counter, badge off the lanyard. For once, someone showed up for Sadia.',
    unlockFlag: 'hrBond',
    type: 'sex'
  }
];

export function isLocalMediaEnabled(state) {
  return Boolean(state?.settings?.useLocalMedia && state?.settings?.consentConfirmed);
}

export function getUnlockedGallery(state) {
  return MEDIA.filter(entry => Boolean(state?.flags?.[entry.unlockFlag]));
}

export function getLocalMediaList(charId, kind, state) {
  if (!isLocalMediaEnabled(state)) return [];
  if (kind === 'sex') {
    const bonded = state?.flags?.[`${charId}Bond`] || (charId === 'boss' && state?.flags?.bossRound2);
    if (!bonded) return [];
  }
  return LOCAL_CONTENT[charId]?.[kind] || [];
}

export function pickLocalMedia(charId, kind, state, seed = 0) {
  const list = getLocalMediaList(charId, kind, state);
  if (!list.length) return null;
  return list[Math.abs(seed) % list.length];
}

export function characterPortraitSVG(charId) {
  if (charId === 'boss') {
    return `<svg viewBox="0 0 120 120" width="108" height="108" xmlns="http://www.w3.org/2000/svg" aria-label="Nusrat Rahman portrait">
      <rect width="120" height="120" rx="6" fill="#1A1F26"/>
      <rect x="0" y="96" width="120" height="24" fill="#222831"/>
      <path d="M24 120 C24 88 96 88 96 120 Z" fill="#234845"/>
      <path d="M48 88 L60 102 L72 88 Z" fill="#3AB8A8"/>
      <circle cx="60" cy="48" r="24" fill="#1E242D"/>
      <ellipse cx="60" cy="52" rx="16" ry="19" fill="#D9B398"/>
      <path d="M43 46 C44 30 76 30 77 46 C71 38 49 38 43 46 Z" fill="#181C22"/>
      <circle cx="60" cy="24" r="7" fill="#181C22"/>
      <circle cx="53" cy="51" r="1.8" fill="#12151A"/>
      <circle cx="67" cy="51" r="1.8" fill="#12151A"/>
      <path d="M55 61 Q60 63 65 61" stroke="#8C594B" stroke-width="1.6" fill="none"/>
      <circle cx="75" cy="60" r="2" fill="#E5AE4A"/>
    </svg>`;
  }
  if (charId === 'rival') {
    return `<svg viewBox="0 0 120 120" width="108" height="108" xmlns="http://www.w3.org/2000/svg" aria-label="Riya Kapoor portrait">
      <rect width="120" height="120" rx="6" fill="#1A1F26"/>
      <rect x="0" y="96" width="120" height="24" fill="#222831"/>
      <path d="M24 120 C24 88 96 88 96 120 Z" fill="#2E2028"/>
      <path d="M46 88 L60 105 L74 88 Z" fill="#D4506A"/>
      <path d="M38 46 C38 24 82 24 82 48 L84 68 L36 68 Z" fill="#3B1923"/>
      <ellipse cx="60" cy="52" rx="15.5" ry="18.5" fill="#D4A488"/>
      <path d="M44 43 L64 35 L76 47" stroke="#D4506A" stroke-width="2.5" fill="none"/>
      <circle cx="53" cy="51" r="1.8" fill="#12151A"/>
      <circle cx="67" cy="51" r="1.8" fill="#12151A"/>
      <path d="M55 61 Q61 64 66 59" stroke="#9B4D59" stroke-width="1.7" fill="none"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 120 120" width="108" height="108" xmlns="http://www.w3.org/2000/svg" aria-label="Sadia Islam portrait">
    <rect width="120" height="120" rx="6" fill="#1A1F26"/>
    <rect x="0" y="96" width="120" height="24" fill="#222831"/>
    <path d="M24 120 C24 88 96 88 96 120 Z" fill="#5A452A"/>
    <rect x="56" y="88" width="8" height="24" fill="#E5AE4A"/>
    <path d="M39 46 C39 24 81 24 81 48 L82 76 L38 76 Z" fill="#241D1B"/>
    <ellipse cx="60" cy="52" rx="16" ry="18.5" fill="#DEB699"/>
    <circle cx="53" cy="51" r="1.8" fill="#12151A"/>
    <circle cx="67" cy="51" r="1.8" fill="#12151A"/>
    <path d="M54 60 Q60 65 66 60" stroke="#9E6254" stroke-width="1.8" fill="none"/>
    <rect x="52" y="102" width="16" height="10" rx="2" fill="#ECEFF4"/>
  </svg>`;
}

export function galleryCardSVG(entry) {
  const accent = entry.char === 'boss' ? '#3AB8A8' : entry.char === 'rival' ? '#D4506A' : '#E5AE4A';
  return `<svg viewBox="0 0 320 140" width="100%" height="140" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="140" rx="6" fill="#12151A"/>
    <rect x="12" y="12" width="296" height="116" rx="4" fill="#1A1F26" stroke="${accent}" stroke-width="1.5"/>
    <rect x="24" y="24" width="60" height="4" fill="${accent}"/>
    <circle cx="272" cy="48" r="18" fill="#222831" stroke="${accent}" stroke-width="1.5"/>
    <text x="24" y="54" fill="#ECEFF4" font-family="Georgia, serif" font-size="16">${entry.title}</text>
    <text x="24" y="82" fill="#A9B1BD" font-family="sans-serif" font-size="11">Consent-verified bond memory unlocked</text>
    <text x="24" y="108" fill="#71798A" font-family="monospace" font-size="10">FLAG: ${entry.unlockFlag} · FADE-TO-BLACK</text>
  </svg>`;
}
