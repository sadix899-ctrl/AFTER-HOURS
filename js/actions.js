import { applyActionCost } from './stats.js';
import { canEndDay } from './time.js';

export function storyMarkerRoom(state) {
  switch (state.main) {
    case 0: return 'desk';
    case 1: return 'conf';
    case 2: return 'server';
    case 3: return state.flags?.confided ? null : 'boss';
    case 4: return 'roof';
    default: return null;
  }
}

export function actionsFor(room, state) {
  const ok = () => ({ ok: true });
  const needEnergy = (s) => (s.energy > 0 ? ok() : { ok: false, reason: 'Out of energy — rest or drink coffee' });

  const list = [];

  if (room === 'desk') {
    if (state.main === 0) {
      list.push({
        id: 'read-email', ic: '✉', label: 'Read Halcyon Email',
        desc: 'Row 44 is flagged in your inbox.',
        cost: 1, story: true, sceneId: 'M1',
        req: ok
      });
    }
    list.push({
      id: 'deep-work', ic: '⌨', label: 'Deep Work',
      desc: '+4 Rep, +$26, -16 Energy, +5 Stress',
      cost: 1, story: false, eventChance: false,
      fx: (s) => applyActionCost(s, { reputation: 4, money: 26, energy: -16, stress: 5, log: 'Put in a focused block at your desk.' }),
      req: needEnergy
    });
    list.push({
      id: 'breathe', ic: '◯', label: 'Step Back & Breathe',
      desc: '-8 Stress, +6 Energy',
      cost: 1, story: false, eventChance: true,
      fx: () => ({ stress: -8, energy: 6, log: 'Took a quiet breath at your desk.' }),
      req: ok
    });
  }

  if (room === 'open') {
    list.push({
      id: 'grind', ic: '▦', label: 'Grind Spreadsheets',
      desc: '+3 Rep, +$30, -18 Energy, +6 Stress',
      cost: 1, story: false, eventChance: true,
      fx: (s) => applyActionCost(s, { reputation: 3, money: 30, energy: -18, stress: 6, log: 'Pushed through quarterly sheets on the open floor.' }),
      req: needEnergy
    });
    list.push({
      id: 'network', ic: '◈', label: 'Work the Floor',
      desc: '+5 Rep, +4 Stress (event chance)',
      cost: 1, story: false, eventChance: true,
      fx: () => ({ reputation: 5, stress: 4, log: 'Traded notes across the open floor.' }),
      req: ok
    });
  }

  if (room === 'pantry') {
    list.push({
      id: 'free-coffee', ic: '☕', label: 'Pour Black Coffee',
      desc: '+14 Energy',
      cost: 1, story: false,
      fx: () => ({ energy: 14, log: 'Poured a fresh cup in the pantry.' }),
      req: ok
    });
    list.push({
      id: 'gossip', ic: '💬', label: 'Catch Pantry Talk',
      desc: '+3 Sadia Affection, +2 Rep (event chance)',
      cost: 1, story: false, eventChance: true,
      fx: () => ({ aff: { hr: 3 }, reputation: 2, log: 'Caught up on floor whispers in the pantry.' }),
      req: ok
    });
  }

  if (room === 'boss') {
    if (state.main === 3 && !state.flags?.confided) {
      list.push({
        id: 'confide', ic: '★', label: 'Confide in Nusrat',
        desc: 'Bring the audit truth to the CEO.',
        cost: 1, story: true, sceneId: 'M4',
        req: ok
      });
    }
    list.push({
      id: '1:1', ic: '▣', label: 'Executive 1:1',
      desc: '+4 Nusrat Trust, +4 Stress',
      cost: 1, story: false,
      fx: (s) => {
        const susp = (s.chars?.boss?.trust ?? 0) >= 60 ? 0 : 1;
        return applyActionCost(s, { trust: { boss: 4 }, stress: 4, suspicion: susp, log: 'Had a sharp 1:1 with Nusrat.' });
      },
      req: ok
    });
  }

  if (room === 'conf') {
    if (state.main === 1) {
      list.push({
        id: 'meeting', ic: '★', label: 'Halcyon Briefing',
        desc: 'Afternoon merger review with Nusrat & Riya.',
        cost: 1, story: true, sceneId: 'M2',
        req: (s) => (s.slot >= 1 ? ok() : { ok: false, reason: 'Available from Afternoon onward' })
      });
    }
    list.push({
      id: 'prep-deck', ic: '▤', label: 'Prep Merger Deck',
      desc: '+5 Rep, +$10, -12 Energy, +4 Stress',
      cost: 1, story: false,
      fx: (s) => applyActionCost(s, { reputation: 5, money: 10, energy: -12, stress: 4, log: 'Polished slides in the conference room.' }),
      req: needEnergy
    });
  }

  if (room === 'hr') {
    if (state.main === 3 && !state.flags?.confided) {
      list.push({
        id: 'confide', ic: '★', label: 'Confide in Sadia',
        desc: 'Show Sadia what you found in the audit.',
        cost: 1, story: true, sceneId: 'M4',
        req: ok
      });
    }
    list.push({
      id: 'check-in', ic: '♡', label: 'Quiet Check-In',
      desc: '+3 Sadia Affection, -6 Stress',
      cost: 1, story: false,
      fx: () => ({ aff: { hr: 3 }, stress: -6, log: 'Checked in with Sadia behind closed doors.' }),
      req: ok
    });
  }

  if (room === 'server') {
    if (state.main === 2) {
      list.push({
        id: 'pull-logs', ic: '★', label: 'Pull Audit Logs',
        desc: 'Night access (or Spare Badge) to extract Row 44 logs.',
        cost: 1, story: true, sceneId: 'M3',
        req: (s) => ((s.slot === 3 || s.flags?.spareBadge) ? ok() : { ok: false, reason: 'Locked until Night (23:00) or Spare Badge' })
      });
    }
    list.push({
      id: 'peek', ic: '⌘', label: 'Inspect Terminal',
      desc: '+2 Rep, +6 Suspicion',
      cost: 1, story: false,
      fx: (s) => applyActionCost(s, { reputation: 2, suspicion: 6, log: 'Checked server rack access logs.' }),
      req: ok
    });
  }

  if (room === 'roof') {
    if (state.main === 4) {
      list.push({
        id: 'decide', ic: '★', label: 'Make Your Call',
        desc: 'Evening+ on the roof. Decide what happens to Halcyon.',
        cost: 1, story: true, sceneId: 'M5',
        req: (s) => (s.slot >= 2 ? ok() : { ok: false, reason: 'Available Evening (18:00) or Night' })
      });
    }
    list.push({
      id: 'breathe', ic: '✦', label: 'Take the Night Air',
      desc: '-14 Stress, +4 Energy (event chance)',
      cost: 1, story: false, eventChance: true,
      fx: () => ({ stress: -14, energy: 4, log: 'Cleared your head on the rooftop.' }),
      req: ok
    });
  }

  if (room === 'lobby') {
    if (state.day >= 2 && !state.flags?.ch2_complete) {
      list.push({
        id: 'ch2-start', ic: '★', label: 'Chapter 2: Settling In',
        desc: 'Play Day 2 client deck story chapter.',
        cost: 0, story: true, sceneId: 'ch2_day2_start',
        req: ok
      });
    }
    if (state.day >= 3 && !state.flags?.ch3_complete) {
      list.push({
        id: 'ch3-start', ic: '★', label: 'Chapter 3: Tension',
        desc: 'Play Day 3 after-hours pressure chapter.',
        cost: 0, story: true, sceneId: 'ch3_day3_start',
        req: ok
      });
    }
    if (state.day >= 4 && !state.flags?.ch4_complete) {
      list.push({
        id: 'ch4-start', ic: '★', label: 'Chapter 4: Choice Point',
        desc: 'Play Day 4 route decision & consent-gated evening.',
        cost: 0, story: true, sceneId: 'ch4_day4_start',
        req: ok
      });
    }
    if (state.day >= 5 && !state.flags?.ch5_complete) {
      list.push({
        id: 'ch5-start', ic: '★', label: 'Chapter 5: Escalation',
        desc: 'Play Day 5 escalation & round-2 evening.',
        cost: 0, story: true, sceneId: 'ch5_day5_start',
        req: ok
      });
    }
    if (state.day >= 6 && !state.flags?.ch6_complete) {
      list.push({
        id: 'ch6-start', ic: '★', label: 'Chapter 6: Complications',
        desc: 'Play Day 6 full narrative & side-route complications.',
        cost: 0, story: true, sceneId: 'ch6_day6_start',
        req: ok
      });
    }
    if (state.day >= 7 && !state.flags?.ch7_complete) {
      list.push({
        id: 'ch7-start', ic: '★', label: 'Chapter 7: Deepening',
        desc: 'Play Day 7 final polish & deepening connections.',
        cost: 0, story: true, sceneId: 'ch7_day7_start',
        req: ok
      });
    }
    if (state.day >= 8 && !state.flags?.ch8_complete) {
      list.push({
        id: 'ch8-start', ic: '★', label: 'Chapter 8: Crisis',
        desc: 'Play Day 8 all-hands climax & crisis paths.',
        cost: 0, story: true, sceneId: 'ch8_day8_start',
        req: ok
      });
    }
    if (state.day >= 9 && !state.flags?.ch9_complete) {
      list.push({
        id: 'ch9-start', ic: '★', label: 'Chapter 9: Resolution Paths',
        desc: 'Play Day 9 final side resolutions & endings.',
        cost: 0, story: true, sceneId: 'ch9_day9_start',
        req: ok
      });
    }
    if (state.day >= 10 && !state.flags?.ch10_complete) {
      list.push({
        id: 'ch10-start', ic: '★', label: 'Chapter 10: Endings',
        desc: 'Play the Day 10 morning-after & final epilogue.',
        cost: 0, story: true, sceneId: 'ch10_start',
        req: ok
      });
    }
    list.push({
      id: 'go-home', ic: '⌂', label: 'Clock Out & Go Home',
      desc: 'End the day (free, Evening onward).',
      cost: 0, story: false, endDay: true,
      req: (s) => (canEndDay(s) ? ok() : { ok: false, reason: 'Available from Evening (18:00) onward' })
    });
    list.push({
      id: 'charm-security', ic: '◈', label: 'Chat Security Desk',
      desc: '-6 Suspicion',
      cost: 1, story: false,
      fx: () => ({ suspicion: -6, log: 'Kept things friendly with lobby security.' }),
      req: ok
    });
  }

  return list;
}
