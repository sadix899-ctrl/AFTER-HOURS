// ============================================================
// CHAPTER 5 – ESCALATION
// episode: 'ch5'
// Main flag progressed: main = 5
// Focus: rising pressure, possible round-2, protection re-check,
//        pause/stop handling, consequence scare (if enabled),
//        gallery confirmation, soft loss pressure
// ============================================================

export const SCENES_CH5 = {
  ch5_exit: {
    who: null,
    steps: [{ t: 'end' }]
  },

  // ---------- DAY 5 START ----------
  ch5_day5_start: {
    who: null,
    episode: 'ch5',
    location: 'lobby',
    trigger: { type: 'dayStart', day: 5 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Morning arrives with a heavier quiet. Whatever happened last night still sits under the skin.' },
      { t: 'n', x: 'The client deck is no longer the only thing that needs careful handling.' },
      { t: 'fx', fx: { energy: 75, stress: 14, flags: { day5: true } } },
      { t: 'c', o: [
        { l: 'Go to the office', j: 'ch5_lobby' },
        { l: 'Go straight to the Ninth Floor Map', j: 'ch5_exit' }
      ]}
    ]
  },

  ch5_lobby: {
    who: null,
    episode: 'ch5',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The lobby feels the same. You do not.' },
      { t: 'c', o: [
        { l: 'Elevator', j: 'ch5_elevator' },
        { l: 'Return to Floor Map', j: 'ch5_exit' }
      ]}
    ]
  },

  ch5_elevator: {
    who: null,
    episode: 'ch5',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'c', o: [
        { l: 'Open office', j: 'ch5_office' },
        { l: 'Nusrat’s office', j: 'ch5_boss_door' },
        { l: 'HR', j: 'ch5_hr_door' },
        { l: 'Pantry', j: 'ch5_breakroom' },
        { l: 'After-Hours Escalation (Evening)', j: 'ch5_evening_choice' },
        { l: 'Return to Floor Map', j: 'ch5_exit' }
      ]}
    ]
  },

  // ---------- OFFICE – DAYTIME PRESSURE ----------
  ch5_office: {
    who: null,
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Riya is already working. The air between desks feels thinner than usual.' },
      { t: 'fx', fx: { flags: { visited_office_d5: true } } },
      { t: 'c', o: [
        { l: 'Your desk', j: 'ch5_desk' },
        { l: 'Talk to Riya', j: 'ch5_rival_day' },
        { l: 'Pantry', j: 'ch5_breakroom' },
        { l: 'After-Hours Escalation', j: 'ch5_evening_choice' },
        { l: 'Elevator', j: 'ch5_elevator' }
      ]}
    ]
  },

  ch5_desk: {
    who: null,
    episode: 'ch5',
    location: 'desk',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'A short message from Nusrat: “Revised middle section by end of day. No exceptions.”' },
      { t: 'fx', fx: { stress: 4, flags: { boss_pressure: true } } },
      { t: 'c', o: [
        { l: 'Start the revision', j: 'ch5_work' },
        { l: 'Walk the floor first', j: 'ch5_office' }
      ]}
    ]
  },

  ch5_work: {
    who: null,
    episode: 'ch5',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'You cut, rewrite, tighten. The work is clean but the focus keeps slipping.' },
      { t: 'fx', fx: { energy: -12, stress: 6, flags: { revised_middle: true } } },
      { t: 'c', o: [
        { l: 'Keep working', j: 'ch5_work_hard' },
        { l: 'Take a break', j: 'ch5_breakroom' }
      ]}
    ]
  },

  ch5_work_hard: {
    who: null,
    episode: 'ch5',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Another solid block. The section finally holds.' },
      { t: 'fx', fx: { energy: -15, stress: 7, flags: { middle_done: true }, main: 5 } },
      { t: 'jump', j: 'ch5_desk' }
    ]
  },

  // ---------- DAYTIME CHARACTER CHECK-INS ----------
  ch5_rival_day: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“You look like you’re carrying something.”' },
      { t: 'c', o: [
        { l: '“Just the deadline.”', j: 'ch5_rival_deadline' },
        { l: '“Last night is still in my head.”', req: s => Boolean(s.flags?.rival_intimate_1) && !s.flags?.rival_round2_invite, j: 'ch5_rival_lastnight' },
        { l: 'Keep it light', j: 'ch5_office' }
      ]}
    ]
  },

  ch5_rival_deadline: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“Then carry it quieter. Nusrat notices everything.”' },
      { t: 'fx', fx: { aff: { rival: 2 } } },
      { t: 'jump', j: 'ch5_office' }
    ]
  },

  ch5_rival_lastnight: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“...Yeah.”' },
      { t: 'n', x: 'Riya’s voice drops. No audience nearby.' },
      { t: 'l', w: 'rival', x: '“If you want to talk about it later, or not talk, I’m still here after six.”' },
      { t: 'fx', fx: { aff: { rival: 5 }, trust: { rival: 4 }, flags: { rival_round2_invite: true } } },
      { t: 'jump', j: 'ch5_office' }
    ]
  },

  ch5_boss_door: {
    who: null,
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The door is closed. A thin line of light shows underneath.' },
      { t: 'c', o: [
        { l: 'Knock', j: 'ch5_boss_day' },
        { l: 'Leave it', j: 'ch5_elevator' }
      ]}
    ]
  },

  ch5_boss_day: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Enter.”' },
      { t: 'c', o: [
        { l: 'Give the revised section', req: s => Boolean(s.flags?.middle_done) && !s.flags?.delivered_middle, j: 'ch5_boss_deliver' },
        { l: '“Still working on it.”', j: 'ch5_boss_working' },
        { l: '“About last night...”', req: s => Boolean(s.flags?.boss_intimate_1) && !s.flags?.boss_round2_invite, j: 'ch5_boss_lastnight' }
      ]}
    ]
  },

  ch5_boss_deliver: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Nusrat reads the pages in silence.' },
      { t: 'l', w: 'boss', x: '“Acceptable. Leave it.”' },
      { t: 'fx', fx: { aff: { boss: 4 }, flags: { delivered_middle: true } } },
      { t: 'l', w: 'boss', x: '“If you are free later, stay.”' },
      { t: 'fx', fx: { flags: { boss_round2_invite: true } } },
      { t: 'jump', j: 'ch5_elevator' }
    ]
  },

  ch5_boss_working: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Then finish. I expect it before you leave.”' },
      { t: 'fx', fx: { stress: 3 } },
      { t: 'jump', j: 'ch5_elevator' }
    ]
  },

  ch5_boss_lastnight: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Not here.”' },
      { t: 'n', x: 'Nusrat’s gaze is steady, not cold.' },
      { t: 'l', w: 'boss', x: '“After the floor clears. If you still want to.”' },
      { t: 'fx', fx: { flags: { boss_round2_invite: true }, trust: { boss: 3 } } },
      { t: 'jump', j: 'ch5_elevator' }
    ]
  },

  ch5_hr_door: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Sadia looks up the moment you appear.' },
      { t: 'c', o: [
        { l: 'Go in', j: 'ch5_hr_day' },
        { l: 'Not now', j: 'ch5_elevator' }
      ]}
    ]
  },

  ch5_hr_day: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“How are you holding?”' },
      { t: 'c', o: [
        { l: '“Managing.”', j: 'ch5_hr_manage' },
        { l: '“Last night is still with me.”', req: s => Boolean(s.flags?.hr_intimate_1) && !s.flags?.hr_round2_invite, j: 'ch5_hr_lastnight' },
        { l: '“Just needed a quiet face.”', j: 'ch5_hr_quiet' }
      ]}
    ]
  },

  ch5_hr_manage: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Good. Keep checking in with yourself.”' },
      { t: 'fx', fx: { aff: { hr: 3 }, stress: -4 } },
      { t: 'jump', j: 'ch5_hr_door' }
    ]
  },

  ch5_hr_lastnight: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“I’m glad you said it.”' },
      { t: 'n', x: 'Sadia’s voice stays soft.' },
      { t: 'l', w: 'hr', x: '“If you want more time later—just us—I’m here. No pressure either way.”' },
      { t: 'fx', fx: { aff: { hr: 5 }, trust: { hr: 5 }, flags: { hr_round2_invite: true } } },
      { t: 'jump', j: 'ch5_hr_door' }
    ]
  },

  ch5_hr_quiet: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Then take it.”' },
      { t: 'fx', fx: { stress: -8, aff: { hr: 2 } } },
      { t: 'jump', j: 'ch5_hr_door' }
    ]
  },

  // ---------- PANTRY ----------
  ch5_breakroom: {
    who: null,
    episode: 'ch5',
    location: 'pantry',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The pantry is empty. The coffee machine ticks softly.' },
      { t: 'c', o: [
        { l: 'Coffee', j: 'ch5_coffee' },
        { l: 'Water', j: 'ch5_water' },
        { l: 'Sit', j: 'ch5_sit' },
        { l: 'Leave', j: 'ch5_office' }
      ]}
    ]
  },

  ch5_coffee: {
    who: null,
    episode: 'ch5',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'coffee', energy: 11, stress: -3 } },
      { t: 'jump', j: 'ch5_breakroom' }
    ]
  },

  ch5_water: {
    who: null,
    episode: 'ch5',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'water', energy: 4 } },
      { t: 'jump', j: 'ch5_breakroom' }
    ]
  },

  ch5_sit: {
    who: null,
    episode: 'ch5',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { stress: -6 } },
      { t: 'jump', j: 'ch5_breakroom' }
    ]
  },

  // ---------- EVENING BRANCH – ROUND 2 OPPORTUNITY ----------
  ch5_evening_choice: {
    who: null,
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'action', slot: 3 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The floor empties. Only desk lamps remain.' },
      { t: 'n', x: 'Invitations from the day still stand.' },
      { t: 'fx', fx: { flags: { evening_ch5: true }, main: 5 } },
      { t: 'c', o: [
        { l: 'Go to Nusrat', req: s => Boolean(s.flags?.boss_round2_invite), j: 'ch5_boss_round2_start' },
        { l: 'Go to Riya', req: s => Boolean(s.flags?.rival_round2_invite), j: 'ch5_rival_round2_start' },
        { l: 'Go to Sadia', req: s => Boolean(s.flags?.hr_round2_invite), j: 'ch5_hr_round2_start' },
        { l: 'Go home alone', j: 'ch5_home_alone' }
      ]}
    ]
  },

  // ============================================================
  // BOSS ROUND 2
  // ============================================================
  ch5_boss_round2_start: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The door closes. City light fills the room.' },
      { t: 'l', w: 'boss', x: '“You came back.”' },
      { t: 'l', w: 'boss', x: '“Last night does not obligate you. If you want to stop, we stop.”' },
      { t: 'c', o: [
        { l: 'Stay', j: 'ch5_boss_round2_consent' },
        { l: '“I think I should go.”', j: 'ch5_boss_round2_decline' }
      ]}
    ]
  },

  ch5_boss_round2_decline: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Understood.”' },
      { t: 'n', x: 'Clear space is given immediately.' },
      { t: 'fx', fx: { flags: { boss_round2_declined: true }, aff: { boss: 2 } } },
      { t: 'jump', j: 'ch5_home_alone' }
    ]
  },

  ch5_boss_round2_consent: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we are clear again.”' },
      { t: 'fx', fx: { flags: { boss_round2_consent: true } } },
      { t: 'jump', j: 'ch5_boss_round2_protection' }
    ]
  },

  ch5_boss_round2_protection: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Same rule. Carefully or not at all.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch5_boss_round2' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch5_boss_round2_risk' },
        { l: 'Stop', j: 'ch5_boss_round2_stop' }
      ]}
    ]
  },

  ch5_boss_round2_stop: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we stop.”' },
      { t: 'fx', fx: { flags: { boss_round2_stopped: true }, stress: -4 } },
      { t: 'jump', j: 'ch5_home_alone' }
    ]
  },

  ch5_boss_round2_risk: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'A brief, practical pause.' },
      { t: 'l', w: 'boss', x: '“You understand the risk.”' },
      { t: 'c', o: [
        { l: 'Continue anyway', j: 'ch5_boss_round2' },
        { l: 'Stop after all', j: 'ch5_boss_round2_stop' }
      ]}
    ]
  },

  ch5_boss_round2: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The second time is slower. More deliberate. Nusrat still checks your face at every shift of weight.' },
      { t: 'n', x: 'Breath shared. Hands careful. The city remains a distant glow.' },
      { t: 'fx', fx: { aff: { boss: 10 }, trust: { boss: 6 }, stress: -12, flags: { boss_intimate_2: true, bossRound2: true, bossBond: true }, gallery: 'G_boss2' } },
      { t: 'media', asset: 'G_boss2' },
      { t: 'jump', j: 'ch5_boss_round2_after' }
    ]
  },

  ch5_boss_round2_after: {
    who: 'boss',
    episode: 'ch5',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Nusrat brings water without being asked.' },
      { t: 'l', w: 'boss', x: '“Sit. Recover.”' },
      { t: 'fx', fx: { energy: 5, stress: -8, flags: { boss_aftercare_2: true } } },
      { t: 'l', w: 'boss', x: '“Nothing about the work changes. You still set the boundary tomorrow.”' },
      { t: 'jump', j: 'ch5_day5_end' }
    ]
  },

  // ============================================================
  // RIVAL ROUND 2
  // ============================================================
  ch5_rival_round2_start: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya’s lamp is the only light left in the row.' },
      { t: 'l', w: 'rival', x: '“Still here.”' },
      { t: 'l', w: 'rival', x: '“Last night doesn’t mean you owe me anything. Say the word and we just work.”' },
      { t: 'c', o: [
        { l: '“I want more than work.”', j: 'ch5_rival_round2_consent' },
        { l: '“Just work tonight.”', j: 'ch5_rival_round2_work' },
        { l: '“I should go.”', j: 'ch5_rival_round2_decline' }
      ]}
    ]
  },

  ch5_rival_round2_decline: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Fine. Go.”' },
      { t: 'fx', fx: { flags: { rival_round2_declined: true }, aff: { rival: 1 } } },
      { t: 'jump', j: 'ch5_home_alone' }
    ]
  },

  ch5_rival_round2_work: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Then sit. We finish the section.”' },
      { t: 'fx', fx: { flags: { rival_round2_workonly: true }, stress: -3 } },
      { t: 'jump', j: 'ch5_home_alone' }
    ]
  },

  ch5_rival_round2_consent: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Clear.”' },
      { t: 'fx', fx: { flags: { rival_round2_consent: true } } },
      { t: 'jump', j: 'ch5_rival_round2_protection' }
    ]
  },

  ch5_rival_round2_protection: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Same as before. Smart or stop.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch5_rival_round2' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch5_rival_round2_risk' },
        { l: 'Stop', j: 'ch5_rival_round2_stop' }
      ]}
    ]
  },

  ch5_rival_round2_stop: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Stopped. Easy.”' },
      { t: 'fx', fx: { flags: { rival_round2_stopped: true } } },
      { t: 'jump', j: 'ch5_home_alone' }
    ]
  },

  ch5_rival_round2_risk: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“You sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch5_rival_round2' },
        { l: 'No—stop', j: 'ch5_rival_round2_stop' }
      ]}
    ]
  },

  ch5_rival_round2: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya is less sharp this time, more present. Heat builds without performance.' },
      { t: 'n', x: 'Breath against skin. A steady hand. The rest of the floor stays dark and empty.' },
      { t: 'fx', fx: { aff: { rival: 11 }, trust: { rival: 6 }, stress: -11, flags: { rival_intimate_2: true, rivalBond: true }, gallery: 'G_rival' } },
      { t: 'media', asset: 'G_rival' },
      { t: 'jump', j: 'ch5_rival_round2_after' }
    ]
  },

  ch5_rival_round2_after: {
    who: 'rival',
    episode: 'ch5',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“You okay?”' },
      { t: 'fx', fx: { energy: 4, stress: -7, flags: { rival_aftercare_2: true } } },
      { t: 'l', w: 'rival', x: '“Don’t make it strange tomorrow. And hydrate.”' },
      { t: 'jump', j: 'ch5_day5_end' }
    ]
  },

  // ============================================================
  // HR ROUND 2
  // ============================================================
  ch5_hr_round2_start: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia’s office is dim and quiet.' },
      { t: 'l', w: 'hr', x: '“You came back.”' },
      { t: 'l', w: 'hr', x: '“We can stop at any point. Including right now.”' },
      { t: 'c', o: [
        { l: '“I want to stay.”', j: 'ch5_hr_round2_consent' },
        { l: '“Just sit with me tonight.”', j: 'ch5_hr_round2_talk' },
        { l: '“I should go home.”', j: 'ch5_hr_round2_decline' }
      ]}
    ]
  },

  ch5_hr_round2_decline: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Okay. Truly.”' },
      { t: 'fx', fx: { flags: { hr_round2_declined: true }, aff: { hr: 3 } } },
      { t: 'jump', j: 'ch5_home_alone' }
    ]
  },

  ch5_hr_round2_talk: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we sit. No more than that.”' },
      { t: 'fx', fx: { stress: -10, trust: { hr: 4 }, flags: { hr_round2_talkonly: true } } },
      { t: 'jump', j: 'ch5_home_alone' }
    ]
  },

  ch5_hr_round2_consent: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Come here.”' },
      { t: 'fx', fx: { flags: { hr_round2_consent: true } } },
      { t: 'jump', j: 'ch5_hr_round2_protection' }
    ]
  },

  ch5_hr_round2_protection: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“We keep it safe. Always.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch5_hr_round2' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch5_hr_round2_risk' },
        { l: 'Stop', j: 'ch5_hr_round2_stop' }
      ]}
    ]
  },

  ch5_hr_round2_stop: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we stop. I’m still glad you’re here.”' },
      { t: 'fx', fx: { flags: { hr_round2_stopped: true }, aff: { hr: 4 } } },
      { t: 'jump', j: 'ch5_home_alone' }
    ]
  },

  ch5_hr_round2_risk: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“You’re sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch5_hr_round2' },
        { l: 'No—stop', j: 'ch5_hr_round2_stop' }
      ]}
    ]
  },

  ch5_hr_round2: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia remains gentle and attentive. Every movement still asks.' },
      { t: 'n', x: 'Soft sounds. Shared breath. The office feels far away.' },
      { t: 'fx', fx: { aff: { hr: 12 }, trust: { hr: 8 }, stress: -13, flags: { hr_intimate_2: true, hrBond: true }, gallery: 'G_hr' } },
      { t: 'media', asset: 'G_hr' },
      { t: 'jump', j: 'ch5_hr_round2_after' }
    ]
  },

  ch5_hr_round2_after: {
    who: 'hr',
    episode: 'ch5',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Stay a little longer. Just breathe.”' },
      { t: 'n', x: 'A slow hand on your back.' },
      { t: 'fx', fx: { energy: 6, stress: -10, flags: { hr_aftercare_2: true } } },
      { t: 'l', w: 'hr', x: '“You still set every pace. Tomorrow included.”' },
      { t: 'jump', j: 'ch5_day5_end' }
    ]
  },

  // ---------- HOME ALONE / DEFAULT ----------
  ch5_home_alone: {
    who: null,
    episode: 'ch5',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You leave the building. The night is ordinary and quiet.' },
      { t: 'fx', fx: { flags: { ch5_no_round2: true } } },
      { t: 'jump', j: 'ch5_day5_end' }
    ]
  },

  // ---------- CONSEQUENCE SCARE (only if risk + consequenceOn) ----------
  ch5_consequence_scare: {
    who: null,
    episode: 'ch5',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Later, alone, a brief spike of worry surfaces. You push it down. Nothing has happened. Yet the possibility sits there.' },
      { t: 'fx', fx: { stress: 8, flags: { scare_felt: true } } },
      { t: 'jump', j: 'ch5_day5_end' }
    ]
  },

  // ---------- END OF DAY 5 ----------
  ch5_day5_end: {
    who: null,
    episode: 'ch5',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Whatever the night held, the work and the people remain.' },
      { t: 'fx', fx: { flags: { ch5_complete: true }, main: 5, energy: 90, stress: -8, log: 'Day 5: escalation and possible second round resolved.' } },
      { t: 'end' }
    ]
  }
};
