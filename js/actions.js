import { applyActionCost } from './stats.js';
import { canEndDay } from './time.js';
import { presentAt } from './schedule.js';

export function storyMarkerRoom(state) {
  if (!state) return null;
  if (state.main === 0) return 'desk';
  if (state.main === 1) return 'conf';
  if (state.main === 2) return 'server';
  if (state.main === 3 && !state.flags?.confided) return 'boss';
  if (state.main === 4) return 'roof';
  return null;
}

function needEnergy(state) {
  return state.energy > 0
    ? { ok: true }
    : { ok: false, reason: 'Out of energy — grab coffee, breathe, or end the day.' };
}

export function actionsFor(room, state) {
  const s = state;
  const bossTrustHigh = (s.chars?.boss?.trust ?? 0) >= 60;
  const list = [];

  if (room === 'desk') {
    if (s.main === 0) {
      list.push({
        id: 'read-email',
        ic: '📩',
        label: 'Read Project Halcyon Email',
        desc: 'Row 44 is highlighted. Open the flagged attachment.',
        cost: 1,
        story: true,
        sceneId: 'M1',
        req: () => ({ ok: true })
      });
    }
    list.push({
      id: 'deep-work',
      ic: '⌨️',
      label: 'Deep Work',
      desc: '+4 Rep, +$26, -16 Energy, +5 Stress',
      cost: 1,
      story: false,
      eventChance: true,
      fx: () => applyActionCost(s, { reputation: 4, money: 26, energy: -16, stress: 5 }),
      req: () => needEnergy(s)
    });
    list.push({
      id: 'breathe',
      ic: '🌬️',
      label: 'Step Back & Breathe',
      desc: '-8 Stress, +6 Energy',
      cost: 1,
      story: false,
      eventChance: true,
      fx: () => ({ stress: -8, energy: 6 }),
      req: () => ({ ok: true })
    });
  }

  if (room === 'open') {
    list.push({
      id: 'grind',
      ic: '📊',
      label: 'Grind Deliverables',
      desc: '+3 Rep, +$30, -18 Energy, +6 Stress',
      cost: 1,
      story: false,
      eventChance: true,
      fx: () => applyActionCost(s, { reputation: 3, money: 30, energy: -18, stress: 6 }),
      req: () => needEnergy(s)
    });
    list.push({
      id: 'network',
      ic: '💬',
      label: 'Work the Floor',
      desc: '+5 Rep, +4 Stress (chance of floor encounter)',
      cost: 1,
      story: false,
      eventChance: true,
      fx: () => ({ reputation: 5, stress: 4 }),
      req: () => ({ ok: true })
    });
  }

  if (room === 'pantry') {
    list.push({
      id: 'free-coffee',
      ic: '☕',
      label: 'Pour Dark Roast',
      desc: '+14 Energy (free)',
      cost: 1,
      story: false,
      fx: () => ({ energy: 14 }),
      req: () => ({ ok: true })
    });
    list.push({
      id: 'gossip',
      ic: '🫖',
      label: 'Listen at the Counter',
      desc: '+3 Sadia Affection, +2 Rep (chance of encounter)',
      cost: 1,
      story: false,
      eventChance: true,
      fx: () => ({ aff: { hr: 3 }, reputation: 2 }),
      req: () => ({ ok: true })
    });
  }

  if (room === 'boss') {
    if (s.main === 3 && !s.flags?.confided) {
      list.push({
        id: 'confide',
        ic: '📁',
        label: 'Bring the Audit Proof to Nusrat',
        desc: 'Show her what you pulled from the server.',
        cost: 1,
        story: true,
        sceneId: 'M4',
        req: () => presentAt('boss', s.slot).includes('boss')
          ? { ok: true }
          : { ok: false, reason: 'Nusrat is not in her office right now.' }
      });
    }
    list.push({
      id: '1:1',
      ic: '🗂️',
      label: 'Executive 1:1 Check-in',
      desc: `+4 Boss Trust, +4 Stress${bossTrustHigh ? ' (trusted: no suspicion)' : ''}`,
      cost: 1,
      story: false,
      fx: () => ({ trust: { boss: 4 }, stress: 4 }),
      req: () => presentAt('boss', s.slot).includes('boss')
        ? { ok: true }
        : { ok: false, reason: 'Nusrat is away from her office.' }
    });
  }

  if (room === 'conf') {
    if (s.main === 1) {
      list.push({
        id: 'meeting',
        ic: '🏛️',
        label: 'Attend Merger Briefing',
        desc: 'Sit across from Nusrat and Riya. (Afternoon or later)',
        cost: 1,
        story: true,
        sceneId: 'M2',
        req: () => s.slot >= 1
          ? { ok: true }
          : { ok: false, reason: 'Scheduled for Afternoon (13:00) or later.' }
      });
    }
    list.push({
      id: 'prep-deck',
      ic: '📑',
      label: 'Prep Merger Deck',
      desc: '+5 Rep, +$10, -12 Energy, +4 Stress',
      cost: 1,
      story: false,
      fx: () => applyActionCost(s, { reputation: 5, money: 10, energy: -12, stress: 4 }),
      req: () => needEnergy(s)
    });
  }

  if (room === 'hr') {
    if (s.main === 3 && !s.flags?.confided) {
      list.push({
        id: 'confide',
        ic: '📁',
        label: 'Confide in Sadia',
        desc: 'Tell HR what you found in Row 44.',
        cost: 1,
        story: true,
        sceneId: 'M4',
        req: () => presentAt('hr', s.slot).includes('hr')
          ? { ok: true }
          : { ok: false, reason: 'Sadia is elsewhere right now.' }
      });
    }
    list.push({
      id: 'check-in',
      ic: '🫶',
      label: 'Off-Record HR Check-in',
      desc: '+3 Sadia Affection, -6 Stress',
      cost: 1,
      story: false,
      fx: () => ({ aff: { hr: 3 }, stress: -6 }),
      req: () => presentAt('hr', s.slot).includes('hr')
        ? { ok: true }
        : { ok: false, reason: 'Sadia is not in HR right now.' }
    });
  }

  if (room === 'server') {
    if (s.main === 2) {
      list.push({
        id: 'pull-logs',
        ic: '🖥️',
        label: 'Pull Audit Server Logs',
        desc: 'Night access (23:00) or Spare Badge required.',
        cost: 1,
        story: true,
        sceneId: 'M3',
        req: () => (s.slot === 3 || s.flags?.spareBadge)
          ? { ok: true }
          : { ok: false, reason: 'Requires Night (23:00) or a Spare Badge.' }
      });
    }
    list.push({
      id: 'peek',
      ic: '🔎',
      label: 'Skim Backup Tables',
      desc: bossTrustHigh ? '+2 Rep, +3 Suspicion (boss trust shields)' : '+2 Rep, +6 Suspicion',
      cost: 1,
      story: false,
      fx: () => applyActionCost(s, { reputation: 2, suspicion: bossTrustHigh ? 3 : 6 }),
      req: () => ({ ok: true })
    });
  }

  if (room === 'roof') {
    if (s.main === 4) {
      list.push({
        id: 'decide',
        ic: '🌆',
        label: 'Make Your Final Call',
        desc: 'Evening or Night. Decide who pays for Row 44.',
        cost: 1,
        story: true,
        sceneId: 'M5',
        req: () => s.slot >= 2
          ? { ok: true }
          : { ok: false, reason: 'Come back in the Evening (18:00) or Night.' }
      });
    }
    list.push({
      id: 'breathe',
      ic: '🌃',
      label: 'Catch the Skyline Air',
      desc: '-14 Stress, +4 Energy (chance of encounter)',
      cost: 1,
      story: false,
      eventChance: true,
      fx: () => ({ stress: -14, energy: 4 }),
      req: () => ({ ok: true })
    });
  }

  if (room === 'lobby') {
    list.push({
      id: 'go-home',
      ic: '🚪',
      label: 'Badge Out & Go Home',
      desc: 'End the day (free; available from Evening onward).',
      cost: 0,
      endDay: true,
      story: false,
      req: () => canEndDay(s)
        ? { ok: true }
        : { ok: false, reason: 'Allowed from Evening (18:00) onward.' }
    });
    list.push({
      id: 'charm-security',
      ic: '🪪',
      label: 'Chat Up Security Desk',
      desc: '-6 Suspicion',
      cost: 1,
      story: false,
      fx: () => ({ suspicion: -6 }),
      req: () => ({ ok: true })
    });
  }

  // Optional M4 confide with Riya if high affection in open/server
  if ((room === 'open' || room === 'server') && s.main === 3 && !s.flags?.confided && (s.chars?.rival?.aff ?? 0) >= 35) {
    list.unshift({
      id: 'confide-rival',
      ic: '📁',
      label: 'Bring the Proof to Riya',
      desc: 'High affection unlocked: trust Riya with the logs.',
      cost: 1,
      story: true,
      sceneId: 'M4',
      req: () => presentAt(room, s.slot).includes('rival')
        ? { ok: true }
        : { ok: false, reason: 'Riya is not here right now.' }
    });
  }

  return list;
}
