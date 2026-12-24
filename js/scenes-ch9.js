// ============================================================
// CHAPTER 9 – RESOLUTION PATHS
// episode: 'ch9'
// Main flag progressed: main = 9
// Focus: final side content (B3/R3/H3 + after), remaining
//        gallery unlocks, soft endings begin to appear,
//        trust/aff thresholds, clean resolution or quiet exit
// ============================================================

export const SCENES_CH9 = {
  ch9_exit: {
    who: null,
    steps: [{ t: 'end' }]
  },

  // ---------- DAY 9 START ----------
  ch9_day9_start: {
    who: null,
    episode: 'ch9',
    location: 'lobby',
    trigger: { type: 'dayStart', day: 9 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The all-hands is over. The building still stands. So do the private lines you drew or refused.' },
      { t: 'n', x: 'Today feels quieter, but not empty.' },
      { t: 'fx', fx: { energy: 70, stress: 16, flags: { day9: true } } },
      { t: 'c', o: [
        { l: 'Go to the office', j: 'ch9_lobby' },
        { l: 'Go straight to the Ninth Floor Map', j: 'ch9_exit' }
      ]}
    ]
  },

  ch9_lobby: {
    who: null,
    episode: 'ch9',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The lobby is back to its normal volume. People move like the crisis never happened.' },
      { t: 'c', o: [
        { l: 'Elevator', j: 'ch9_elevator' },
        { l: 'Return to Floor Map', j: 'ch9_exit' }
      ]}
    ]
  },

  ch9_elevator: {
    who: null,
    episode: 'ch9',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'c', o: [
        { l: 'Open office', j: 'ch9_office' },
        { l: 'Nusrat’s office', j: 'ch9_boss_door' },
        { l: 'HR', j: 'ch9_hr_door' },
        { l: 'Pantry', j: 'ch9_breakroom' },
        { l: 'Final Resolution (Evening)', j: 'ch9_evening_choice' },
        { l: 'Return to Floor Map', j: 'ch9_exit' }
      ]}
    ]
  },

  // ---------- OFFICE – AFTERMATH ----------
  ch9_office: {
    who: null,
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Riya is at her desk. The air is lighter than yesterday, but not light.' },
      { t: 'fx', fx: { flags: { visited_office_d9: true } } },
      { t: 'c', o: [
        { l: 'Your desk', j: 'ch9_desk' },
        { l: 'Talk to Riya', j: 'ch9_rival_day' },
        { l: 'Pantry', j: 'ch9_breakroom' },
        { l: 'Final Resolution (Evening)', j: 'ch9_evening_choice' },
        { l: 'Elevator', j: 'ch9_elevator' }
      ]}
    ]
  },

  ch9_desk: {
    who: null,
    episode: 'ch9',
    location: 'desk',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'A short message from Nusrat: “Clean follow-ups only. No new fires.”' },
      { t: 'fx', fx: { stress: 2 } },
      { t: 'c', o: [
        { l: 'Handle the follow-ups', j: 'ch9_work' },
        { l: 'Walk the floor', j: 'ch9_office' }
      ]}
    ]
  },

  ch9_work: {
    who: null,
    episode: 'ch9',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'You clear the small remaining tasks. The deck is no longer the center of gravity.' },
      { t: 'fx', fx: { energy: -10, stress: 3, flags: { followups_done: true }, main: 9 } },
      { t: 'jump', j: 'ch9_desk' }
    ]
  },

  // ---------- RIVAL – FINAL SIDE (R3) ----------
  ch9_rival_day: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“You still look like you’re carrying the week.”' },
      { t: 'c', o: [
        { l: '“Some of it.”', j: 'ch9_rival_some' },
        { l: '“We should talk properly.”', req: s => (Boolean(s.flags?.rival_intimate_1) || Boolean(s.flags?.rival_intimate_2) || Boolean(s.flags?.rival_intimate_3) || Boolean(s.flags?.rival_intimate_4) || Boolean(s.flags?.rival_intimate_5)) && !s.flags?.rival_final_invite, j: 'ch9_rival_final' },
        { l: '“Just working.”', j: 'ch9_office' }
      ]}
    ]
  },

  ch9_rival_some: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“Then put some of it down. You’re still standing. That’s enough for now.”' },
      { t: 'fx', fx: { aff: { rival: 3 } } },
      { t: 'jump', j: 'ch9_office' }
    ]
  },

  ch9_rival_final: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Not on the floor.”' },
      { t: 'n', x: 'Riya’s voice is low, almost careful.' },
      { t: 'l', w: 'rival', x: '“After six. If you still want to. I’m not going to ask twice.”' },
      { t: 'fx', fx: { flags: { rival_final_invite: true }, trust: { rival: 3 } } },
      { t: 'jump', j: 'ch9_office' }
    ]
  },

  // ---------- BOSS – FINAL SIDE (B3) ----------
  ch9_boss_door: {
    who: null,
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The door is half open. Nusrat is at her desk, not on a call.' },
      { t: 'c', o: [
        { l: 'Knock and enter', j: 'ch9_boss_day' },
        { l: 'Leave it', j: 'ch9_elevator' }
      ]}
    ]
  },

  ch9_boss_day: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“The follow-ups are clean. Good.”' },
      { t: 'c', o: [
        { l: '“Thank you.”', j: 'ch9_boss_thanks' },
        { l: '“We should talk about the rest.”', req: s => (Boolean(s.flags?.boss_intimate_1) || Boolean(s.flags?.boss_intimate_2) || Boolean(s.flags?.boss_intimate_3) || Boolean(s.flags?.boss_intimate_4) || Boolean(s.flags?.boss_intimate_5)) && !s.flags?.boss_final_invite, j: 'ch9_boss_final' },
        { l: '“That’s all.”', j: 'ch9_elevator' }
      ]}
    ]
  },

  ch9_boss_thanks: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Don’t. Just keep the work clean.”' },
      { t: 'fx', fx: { aff: { boss: 2 } } },
      { t: 'jump', j: 'ch9_elevator' }
    ]
  },

  ch9_boss_final: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“After the floor clears. Door closed. Your choice whether to walk through it.”' },
      { t: 'fx', fx: { flags: { boss_final_invite: true }, trust: { boss: 2 } } },
      { t: 'jump', j: 'ch9_elevator' }
    ]
  },

  // ---------- HR – FINAL SIDE (H3) ----------
  ch9_hr_door: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Sadia looks up the moment you appear. Her smile is quieter than usual.' },
      { t: 'c', o: [
        { l: 'Go in', j: 'ch9_hr_day' },
        { l: 'Not now', j: 'ch9_elevator' }
      ]}
    ]
  },

  ch9_hr_day: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“How are you actually?”' },
      { t: 'c', o: [
        { l: '“Tired, but standing.”', j: 'ch9_hr_standing' },
        { l: '“I need to talk about us.”', req: s => (Boolean(s.flags?.hr_intimate_1) || Boolean(s.flags?.hr_intimate_2) || Boolean(s.flags?.hr_intimate_3) || Boolean(s.flags?.hr_intimate_4) || Boolean(s.flags?.hr_intimate_5)) && !s.flags?.hr_final_invite, j: 'ch9_hr_final' },
        { l: '“Just checking in.”', j: 'ch9_hr_check' }
      ]}
    ]
  },

  ch9_hr_standing: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Standing is enough today. Come back if it tips.”' },
      { t: 'fx', fx: { aff: { hr: 4 }, stress: -4, trust: { hr: 2 } } },
      { t: 'jump', j: 'ch9_hr_door' }
    ]
  },

  ch9_hr_check: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“I’m glad you did.”' },
      { t: 'fx', fx: { aff: { hr: 3 } } },
      { t: 'jump', j: 'ch9_hr_door' }
    ]
  },

  ch9_hr_final: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“I’m here.”' },
      { t: 'n', x: 'Sadia closes her laptop. Full attention.' },
      { t: 'l', w: 'hr', x: '“If you want real time later—quiet, no agenda—I’m still available. No pressure.”' },
      { t: 'fx', fx: { flags: { hr_final_invite: true }, aff: { hr: 4 }, trust: { hr: 4 } } },
      { t: 'jump', j: 'ch9_hr_door' }
    ]
  },

  // ---------- PANTRY ----------
  ch9_breakroom: {
    who: null,
    episode: 'ch9',
    location: 'pantry',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The room is empty. The coffee machine ticks softly.' },
      { t: 'c', o: [
        { l: 'Coffee', j: 'ch9_coffee' },
        { l: 'Water', j: 'ch9_water' },
        { l: 'Sit quietly', j: 'ch9_sit' },
        { l: 'Leave', j: 'ch9_office' }
      ]}
    ]
  },

  ch9_coffee: {
    who: null,
    episode: 'ch9',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'coffee', energy: 10, stress: -3 } },
      { t: 'jump', j: 'ch9_breakroom' }
    ]
  },

  ch9_water: {
    who: null,
    episode: 'ch9',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'water', energy: 3 } },
      { t: 'jump', j: 'ch9_breakroom' }
    ]
  },

  ch9_sit: {
    who: null,
    episode: 'ch9',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { stress: -5 } },
      { t: 'jump', j: 'ch9_breakroom' }
    ]
  },

  // ---------- EVENING – FINAL RESOLUTION BRANCH ----------
  ch9_evening_choice: {
    who: null,
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'action', slot: 3 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The floor empties. The building settles into its night quiet.' },
      { t: 'n', x: 'The last open doors are still open. Or you can walk past them.' },
      { t: 'fx', fx: { flags: { evening_ch9: true }, main: 9 } },
      { t: 'c', o: [
        { l: 'Nusrat’s office', req: s => Boolean(s.flags?.boss_final_invite), j: 'ch9_boss_final_start' },
        { l: 'Riya’s desk', req: s => Boolean(s.flags?.rival_final_invite), j: 'ch9_rival_final_start' },
        { l: 'HR', req: s => Boolean(s.flags?.hr_final_invite), j: 'ch9_hr_final_start' },
        { l: 'Go home', j: 'ch9_home_alone' }
      ]}
    ]
  },

  // ============================================================
  // BOSS FINAL PATH (B3)
  // ============================================================
  ch9_boss_final_start: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The door closes. City light only. Nusrat looks less armored than usual.' },
      { t: 'l', w: 'boss', x: '“You came.”' },
      { t: 'l', w: 'boss', x: '“This is still a choice. Every time. If you want to stop, we stop.”' },
      { t: 'c', o: [
        { l: 'Stay', j: 'ch9_boss_final_consent' },
        { l: '“I just needed to see you.”', j: 'ch9_boss_final_talk' },
        { l: '“I should go.”', j: 'ch9_boss_final_decline' }
      ]}
    ]
  },

  ch9_boss_final_decline: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Understood. No cost.”' },
      { t: 'fx', fx: { flags: { boss_final_declined: true }, aff: { boss: 2 } } },
      { t: 'jump', j: 'ch9_home_alone' }
    ]
  },

  ch9_boss_final_talk: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we talk. Briefly.”' },
      { t: 'fx', fx: { stress: -6, trust: { boss: 3 }, flags: { boss_final_talkonly: true } } },
      { t: 'l', w: 'boss', x: '“The lines remain yours. Tomorrow included.”' },
      { t: 'jump', j: 'ch9_home_alone' }
    ]
  },

  ch9_boss_final_consent: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we are clear.”' },
      { t: 'fx', fx: { flags: { boss_final_consent: true } } },
      { t: 'jump', j: 'ch9_boss_final_protection' }
    ]
  },

  ch9_boss_final_protection: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Carefully or not at all.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch9_boss_final' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch9_boss_final_risk' },
        { l: 'Stop', j: 'ch9_boss_final_stop' }
      ]}
    ]
  },

  ch9_boss_final_stop: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Stopped.”' },
      { t: 'fx', fx: { flags: { boss_final_stopped: true }, stress: -3 } },
      { t: 'jump', j: 'ch9_home_alone' }
    ]
  },

  ch9_boss_final_risk: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“You understand.”' },
      { t: 'c', o: [
        { l: 'Continue', j: 'ch9_boss_final' },
        { l: 'Stop', j: 'ch9_boss_final_stop' }
      ]}
    ]
  },

  ch9_boss_final: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The space between you narrows without hurry. Nusrat’s hands remain precise, checking, waiting for every small yes.' },
      { t: 'n', x: 'Breath shared. Heat that does not demand. The city stays distant beyond the glass.' },
      { t: 'fx', fx: { aff: { boss: 8 }, trust: { boss: 5 }, stress: -10, flags: { boss_intimate_6: true, bossRound2: true, bossBond: true, roofBond: true }, gallery: 'G_boss2' } },
      { t: 'media', asset: 'G_boss2' },
      { t: 'jump', j: 'ch9_boss_final_after' }
    ]
  },

  ch9_boss_final_after: {
    who: 'boss',
    episode: 'ch9',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Water is offered. A quiet minute is given without request.' },
      { t: 'l', w: 'boss', x: '“Recover. Then go home.”' },
      { t: 'fx', fx: { energy: 5, stress: -7, flags: { boss_aftercare_6: true } } },
      { t: 'l', w: 'boss', x: '“Whatever this is, it stays your call. Including the next day.”' },
      { t: 'jump', j: 'ch9_soft_ending_hint' }
    ]
  },

  // ============================================================
  // RIVAL FINAL PATH (R3)
  // ============================================================
  ch9_rival_final_start: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya’s lamp is the only light left in the row.' },
      { t: 'l', w: 'rival', x: '“You’re still here.”' },
      { t: 'l', w: 'rival', x: '“Say what you need. Or leave. I’m not going to force it.”' },
      { t: 'c', o: [
        { l: '“I want more.”', j: 'ch9_rival_final_consent' },
        { l: '“Just sit with me.”', j: 'ch9_rival_final_sit' },
        { l: '“I should go.”', j: 'ch9_rival_final_decline' }
      ]}
    ]
  },

  ch9_rival_final_decline: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Then go.”' },
      { t: 'fx', fx: { flags: { rival_final_declined: true } } },
      { t: 'jump', j: 'ch9_home_alone' }
    ]
  },

  ch9_rival_final_sit: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Fine. We sit.”' },
      { t: 'fx', fx: { stress: -5, trust: { rival: 3 }, flags: { rival_final_sitonly: true } } },
      { t: 'jump', j: 'ch9_home_alone' }
    ]
  },

  ch9_rival_final_consent: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Clear.”' },
      { t: 'fx', fx: { flags: { rival_final_consent: true } } },
      { t: 'jump', j: 'ch9_rival_final_protection' }
    ]
  },

  ch9_rival_final_protection: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Smart or stop.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch9_rival_final' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch9_rival_final_risk' },
        { l: 'Stop', j: 'ch9_rival_final_stop' }
      ]}
    ]
  },

  ch9_rival_final_stop: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Stopped.”' },
      { t: 'fx', fx: { flags: { rival_final_stopped: true } } },
      { t: 'jump', j: 'ch9_home_alone' }
    ]
  },

  ch9_rival_final_risk: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch9_rival_final' },
        { l: 'No', j: 'ch9_rival_final_stop' }
      ]}
    ]
  },

  ch9_rival_final: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya is quieter, more present. Heat without performance. A steady hand at your back.' },
      { t: 'n', x: 'Breath shared. The empty floor stays empty.' },
      { t: 'fx', fx: { aff: { rival: 9 }, trust: { rival: 5 }, stress: -9, flags: { rival_intimate_6: true, rivalBond: true, roofBond: true }, gallery: 'G_rival' } },
      { t: 'media', asset: 'G_rival' },
      { t: 'jump', j: 'ch9_rival_final_after' }
    ]
  },

  ch9_rival_final_after: {
    who: 'rival',
    episode: 'ch9',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“You okay?”' },
      { t: 'fx', fx: { energy: 4, stress: -6, flags: { rival_aftercare_6: true } } },
      { t: 'l', w: 'rival', x: '“Don’t make tomorrow stranger than it needs to be.”' },
      { t: 'jump', j: 'ch9_soft_ending_hint' }
    ]
  },

  // ============================================================
  // HR FINAL PATH (H3)
  // ============================================================
  ch9_hr_final_start: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia’s office is dim and quiet.' },
      { t: 'l', w: 'hr', x: '“You came.”' },
      { t: 'l', w: 'hr', x: '“We can stop at any second. Including right now.”' },
      { t: 'c', o: [
        { l: '“I want to stay.”', j: 'ch9_hr_final_consent' },
        { l: '“Just sit with me.”', j: 'ch9_hr_final_sit' },
        { l: '“I should go.”', j: 'ch9_hr_final_decline' }
      ]}
    ]
  },

  ch9_hr_final_decline: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Okay. Truly okay.”' },
      { t: 'fx', fx: { flags: { hr_final_declined: true }, aff: { hr: 3 } } },
      { t: 'jump', j: 'ch9_home_alone' }
    ]
  },

  ch9_hr_final_sit: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we sit. Nothing more.”' },
      { t: 'fx', fx: { stress: -8, trust: { hr: 4 }, flags: { hr_final_sitonly: true } } },
      { t: 'jump', j: 'ch9_home_alone' }
    ]
  },

  ch9_hr_final_consent: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Come here.”' },
      { t: 'fx', fx: { flags: { hr_final_consent: true } } },
      { t: 'jump', j: 'ch9_hr_final_protection' }
    ]
  },

  ch9_hr_final_protection: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Safe. Always.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch9_hr_final' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch9_hr_final_risk' },
        { l: 'Stop', j: 'ch9_hr_final_stop' }
      ]}
    ]
  },

  ch9_hr_final_stop: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we stop. I’m still glad you came.”' },
      { t: 'fx', fx: { flags: { hr_final_stopped: true }, aff: { hr: 4 } } },
      { t: 'jump', j: 'ch9_home_alone' }
    ]
  },

  ch9_hr_final_risk: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“You’re sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch9_hr_final' },
        { l: 'No', j: 'ch9_hr_final_stop' }
      ]}
    ]
  },

  ch9_hr_final: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia remains gentle and fully present. Every movement still asks permission.' },
      { t: 'n', x: 'Soft sounds. Shared breath. The office feels far away.' },
      { t: 'fx', fx: { aff: { hr: 10 }, trust: { hr: 7 }, stress: -11, flags: { hr_intimate_6: true, hrBond: true, roofBond: true }, gallery: 'G_hr' } },
      { t: 'media', asset: 'G_hr' },
      { t: 'jump', j: 'ch9_hr_final_after' }
    ]
  },

  ch9_hr_final_after: {
    who: 'hr',
    episode: 'ch9',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Stay a little. Just breathe.”' },
      { t: 'n', x: 'A slow hand on your back.' },
      { t: 'fx', fx: { energy: 6, stress: -9, flags: { hr_aftercare_6: true } } },
      { t: 'l', w: 'hr', x: '“You still set every boundary. Including the next one.”' },
      { t: 'jump', j: 'ch9_soft_ending_hint' }
    ]
  },

  // ---------- HOME ALONE ----------
  ch9_home_alone: {
    who: null,
    episode: 'ch9',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You leave the building. The night is quiet. The private lines are either settled or still open.' },
      { t: 'fx', fx: { flags: { ch9_no_final: true } } },
      { t: 'jump', j: 'ch9_soft_ending_hint' }
    ]
  },

  // ---------- SOFT ENDING FORESHADOW ----------
  ch9_soft_ending_hint: {
    who: null,
    episode: 'ch9',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Tomorrow the week ends. Whatever you chose—or refused—will still be there when the lights come back on.' },
      { t: 'fx', fx: { flags: { soft_ending_ready: true } } },
      { t: 'jump', j: 'ch9_day9_end' }
    ]
  },

  // ---------- END OF DAY 9 ----------
  ch9_day9_end: {
    who: null,
    episode: 'ch9',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The week is almost over. The private lines have been tested one last time.' },
      { t: 'fx', fx: { flags: { ch9_complete: true }, main: 9, energy: 85, stress: -5, log: 'Day 9: final side paths resolved or declined. Soft endings now reachable.' } },
      { t: 'end' }
    ]
  }
};
