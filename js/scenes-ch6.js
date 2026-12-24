// ============================================================
// CHAPTER 6 – COMPLICATIONS
// episode: 'ch6'
// Main flag progressed: main = 6
// Focus: major story turn, all three side routes can advance,
//        full item use, cross-route tension, possible second
//        intimate (different character or deeper), branching
//        soft loss pressure
// ============================================================

export const SCENES_CH6 = {
  ch6_exit: {
    who: null,
    steps: [{ t: 'end' }]
  },

  // ---------- DAY 6 START ----------
  ch6_day6_start: {
    who: null,
    episode: 'ch6',
    location: 'lobby',
    trigger: { type: 'dayStart', day: 6 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sleep was uneven. The client presentation is now three days away and the floor feels tighter.' },
      { t: 'n', x: 'Whatever private lines were crossed still exist in the same building.' },
      { t: 'fx', fx: { energy: 70, stress: 18, flags: { day6: true } } },
      { t: 'c', o: [
        { l: 'Go to the office', j: 'ch6_lobby' },
        { l: 'Go straight to the Ninth Floor Map', j: 'ch6_exit' }
      ]}
    ]
  },

  ch6_lobby: {
    who: null,
    episode: 'ch6',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The lobby is busier than usual. Someone from another team glances at your badge.' },
      { t: 'c', o: [
        { l: 'Elevator', j: 'ch6_elevator' },
        { l: 'Check the notice board', req: s => !s.flags?.saw_allhands, j: 'ch6_notice' },
        { l: 'Return to Floor Map', j: 'ch6_exit' }
      ]}
    ]
  },

  ch6_notice: {
    who: null,
    episode: 'ch6',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'A new note: “All hands – Friday 10:00. Client deck final review.”' },
      { t: 'fx', fx: { stress: 4, flags: { saw_allhands: true } } },
      { t: 'jump', j: 'ch6_lobby' }
    ]
  },

  ch6_elevator: {
    who: null,
    episode: 'ch6',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'c', o: [
        { l: 'Open office', j: 'ch6_office' },
        { l: 'Nusrat’s office', j: 'ch6_boss_door' },
        { l: 'HR', j: 'ch6_hr_door' },
        { l: 'Pantry', j: 'ch6_breakroom' },
        { l: 'After-Hours Complications (Evening)', j: 'ch6_evening_choice' },
        { l: 'Return to Floor Map', j: 'ch6_exit' }
      ]}
    ]
  },

  // ---------- OFFICE – RISING PRESSURE ----------
  ch6_office: {
    who: null,
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Riya is already deep in numbers. A few other desks are occupied. The air feels watched.' },
      { t: 'fx', fx: { flags: { visited_office_d6: true } } },
      { t: 'c', o: [
        { l: 'Your desk', j: 'ch6_desk' },
        { l: 'Talk to Riya', j: 'ch6_rival_day' },
        { l: 'Overhear floor chatter', req: s => !s.flags?.overheard_rumor, j: 'ch6_event_overhear' },
        { l: 'Pantry', j: 'ch6_breakroom' },
        { l: 'After-Hours Complications', j: 'ch6_evening_choice' },
        { l: 'Elevator', j: 'ch6_elevator' }
      ]}
    ]
  },

  ch6_desk: {
    who: null,
    episode: 'ch6',
    location: 'desk',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Inbox: one message from Nusrat marked urgent. “Full narrative pass needed by 5. No partials.”' },
      { t: 'fx', fx: { stress: 5, flags: { urgent_narrative: true } } },
      { t: 'c', o: [
        { l: 'Start the full pass', j: 'ch6_work' },
        { l: 'Walk first', j: 'ch6_office' }
      ]}
    ]
  },

  ch6_work: {
    who: null,
    episode: 'ch6',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'You rewrite the opening argument and tighten three transitions. Progress is real but slow.' },
      { t: 'fx', fx: { energy: -14, stress: 7, flags: { narrative_started: true } } },
      { t: 'c', o: [
        { l: 'Keep pushing', j: 'ch6_work_hard' },
        { l: 'Break', j: 'ch6_breakroom' },
        { l: 'Ask for a second pair of eyes', j: 'ch6_rival_day' }
      ]}
    ]
  },

  ch6_work_hard: {
    who: null,
    episode: 'ch6',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Another long block. The storyline finally locks into place.' },
      { t: 'fx', fx: { energy: -16, stress: 8, flags: { narrative_ready: true }, main: 6 } },
      { t: 'n', x: 'You have something that can survive a full review.' },
      { t: 'jump', j: 'ch6_desk' }
    ]
  },

  // ---------- RIVAL – COMPLICATION & ADVANCE ----------
  ch6_rival_day: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“You’re working like the building is on fire.”' },
      { t: 'c', o: [
        { l: '“It feels like it.”', j: 'ch6_rival_fire' },
        { l: '“Need a second look on the narrative?”', req: s => !s.flags?.rival_helped_narrative, j: 'ch6_rival_help' },
        { l: '“About us...”', req: s => (Boolean(s.flags?.rival_intimate_1) || Boolean(s.flags?.rival_intimate_2)) && !s.flags?.rival_b2_invite, j: 'ch6_rival_about' },
        { l: 'Not now', j: 'ch6_office' }
      ]}
    ]
  },

  ch6_rival_fire: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“Then don’t burn out before Friday. That’s amateur.”' },
      { t: 'fx', fx: { aff: { rival: 3 } } },
      { t: 'jump', j: 'ch6_office' }
    ]
  },

  ch6_rival_help: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya takes the file and reads in silence for two minutes.' },
      { t: 'l', w: 'rival', x: '“Cut the second claim on slide 3. The rest is sharp. Don’t touch the numbers.”' },
      { t: 'fx', fx: { aff: { rival: 6 }, flags: { rival_helped_narrative: true }, stress: -5 } },
      { t: 'l', w: 'rival', x: '“You’re getting better at this. Annoying.”' },
      { t: 'jump', j: 'ch6_office' }
    ]
  },

  ch6_rival_about: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Not here.”' },
      { t: 'n', x: 'Riya’s voice drops. Eyes flick toward the open floor.' },
      { t: 'l', w: 'rival', x: '“If you want to talk about what this is, stay after. Or don’t. I’m not chasing.”' },
      { t: 'fx', fx: { flags: { rival_b2_invite: true }, trust: { rival: 3 } } },
      { t: 'jump', j: 'ch6_office' }
    ]
  },

  // ---------- BOSS – PRESSURE & ADVANCE ----------
  ch6_boss_door: {
    who: null,
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The door is half open. Nusrat is on a call, voice low and clipped.' },
      { t: 'c', o: [
        { l: 'Wait', j: 'ch6_boss_wait' },
        { l: 'Come back later', j: 'ch6_elevator' }
      ]}
    ]
  },

  ch6_boss_wait: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The call ends. A chair scrapes.' },
      { t: 'l', w: 'boss', x: '“If you have the narrative, come in.”' },
      { t: 'jump', j: 'ch6_boss_day' }
    ]
  },

  ch6_boss_day: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Status.”' },
      { t: 'c', o: [
        { l: 'Deliver the full narrative', req: s => Boolean(s.flags?.narrative_ready) && !s.flags?.delivered_narrative, j: 'ch6_boss_deliver' },
        { l: '“Still polishing.”', j: 'ch6_boss_polish' },
        { l: '“About the other nights...”', req: s => (Boolean(s.flags?.boss_intimate_1) || Boolean(s.flags?.boss_intimate_2)) && !s.flags?.boss_b2_invite, j: 'ch6_boss_about' }
      ]}
    ]
  },

  ch6_boss_deliver: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Nusrat reads without expression for a long minute.' },
      { t: 'l', w: 'boss', x: '“This will hold. Leave it.”' },
      { t: 'fx', fx: { aff: { boss: 7 }, flags: { delivered_narrative: true }, main: 6 } },
      { t: 'l', w: 'boss', x: '“Stay after the others leave if you have anything else to say.”' },
      { t: 'fx', fx: { flags: { boss_b2_invite: true } } },
      { t: 'jump', j: 'ch6_elevator' }
    ]
  },

  ch6_boss_polish: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Polish faster. Friday does not move.”' },
      { t: 'fx', fx: { stress: 4 } },
      { t: 'jump', j: 'ch6_elevator' }
    ]
  },

  ch6_boss_about: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Not during business hours.”' },
      { t: 'n', x: 'Nusrat’s gaze is steady.' },
      { t: 'l', w: 'boss', x: '“After six. Door closed. Or not at all.”' },
      { t: 'fx', fx: { flags: { boss_b2_invite: true }, trust: { boss: 2 } } },
      { t: 'jump', j: 'ch6_elevator' }
    ]
  },

  // ---------- HR – SUPPORT & ADVANCE ----------
  ch6_hr_door: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Sadia looks tired but her smile is still there.' },
      { t: 'c', o: [
        { l: 'Go in', j: 'ch6_hr_day' },
        { l: 'Not now', j: 'ch6_elevator' }
      ]}
    ]
  },

  ch6_hr_day: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“You look like the week is sitting on your chest.”' },
      { t: 'c', o: [
        { l: '“It is.”', j: 'ch6_hr_admit' },
        { l: '“Managing. Barely.”', j: 'ch6_hr_barely' },
        { l: '“About the nights we’ve had...”', req: s => (Boolean(s.flags?.hr_intimate_1) || Boolean(s.flags?.hr_intimate_2)) && !s.flags?.hr_b2_invite, j: 'ch6_hr_about' }
      ]}
    ]
  },

  ch6_hr_admit: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Then put it down for a minute. You’re allowed.”' },
      { t: 'fx', fx: { aff: { hr: 5 }, stress: -7, trust: { hr: 3 } } },
      { t: 'jump', j: 'ch6_hr_door' }
    ]
  },

  ch6_hr_barely: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Barely is still standing. Come find me if it tips.”' },
      { t: 'fx', fx: { aff: { hr: 4 }, trust: { hr: 2 } } },
      { t: 'jump', j: 'ch6_hr_door' }
    ]
  },

  ch6_hr_about: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“I’m listening.”' },
      { t: 'n', x: 'Sadia closes her laptop. Full attention.' },
      { t: 'l', w: 'hr', x: '“If you want more time later—real time—I’m here. No expectation.”' },
      { t: 'fx', fx: { flags: { hr_b2_invite: true }, aff: { hr: 4 }, trust: { hr: 4 } } },
      { t: 'jump', j: 'ch6_hr_door' }
    ]
  },

  // ---------- PANTRY + ITEMS ----------
  ch6_breakroom: {
    who: null,
    episode: 'ch6',
    location: 'pantry',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Someone left a folded blanket on the small couch. The coffee machine is warm.' },
      { t: 'c', o: [
        { l: 'Coffee', j: 'ch6_coffee' },
        { l: 'Water', j: 'ch6_water' },
        { l: 'Take the blanket', req: s => !s.flags?.has_blanket, j: 'ch6_blanket' },
        { l: 'Sit quietly', j: 'ch6_sit' },
        { l: 'Leave', j: 'ch6_office' }
      ]}
    ]
  },

  ch6_coffee: {
    who: null,
    episode: 'ch6',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'coffee', energy: 12, stress: -4 } },
      { t: 'jump', j: 'ch6_breakroom' }
    ]
  },

  ch6_water: {
    who: null,
    episode: 'ch6',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'water', energy: 4 } },
      { t: 'jump', j: 'ch6_breakroom' }
    ]
  },

  ch6_blanket: {
    who: null,
    episode: 'ch6',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Soft, clean, still folded. You take it.' },
      { t: 'fx', fx: { item: 'blanket', flags: { has_blanket: true } } },
      { t: 'jump', j: 'ch6_breakroom' }
    ]
  },

  ch6_sit: {
    who: null,
    episode: 'ch6',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { stress: -6 } },
      { t: 'jump', j: 'ch6_breakroom' }
    ]
  },

  // ---------- LIGHT EVENTS ----------
  ch6_event_overhear: {
    who: null,
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'enter', chance: 0.28 },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Two voices from the far side of the floor, low and quick: “...new hire and the late nights...”' },
      { t: 'fx', fx: { stress: 5, suspicion: 4, flags: { overheard_rumor: true } } },
      { t: 'c', o: [
        { l: 'Ignore it and keep walking', j: 'ch6_office' },
        { l: 'Move closer (risk)', fx: { suspicion: 3 }, j: 'ch6_office' }
      ]}
    ]
  },

  // ---------- EVENING BRANCH – COMPLICATIONS ----------
  ch6_evening_choice: {
    who: null,
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'action', slot: 3 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Most lights are off. The building has gone quiet again.' },
      { t: 'n', x: 'Three possible doors. Or none.' },
      { t: 'fx', fx: { flags: { evening_ch6: true }, main: 6 } },
      { t: 'c', o: [
        { l: 'Nusrat’s office', req: s => Boolean(s.flags?.boss_b2_invite), j: 'ch6_boss_b2_start' },
        { l: 'Riya’s desk', req: s => Boolean(s.flags?.rival_b2_invite), j: 'ch6_rival_b2_start' },
        { l: 'HR', req: s => Boolean(s.flags?.hr_b2_invite), j: 'ch6_hr_b2_start' },
        { l: 'Go home', j: 'ch6_home_alone' }
      ]}
    ]
  },

  // ============================================================
  // BOSS B2 PATH
  // ============================================================
  ch6_boss_b2_start: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The door closes. City light only.' },
      { t: 'l', w: 'boss', x: '“You stayed.”' },
      { t: 'l', w: 'boss', x: '“This is still your choice. Every time.”' },
      { t: 'c', o: [
        { l: 'Stay', j: 'ch6_boss_b2_consent' },
        { l: '“I should go.”', j: 'ch6_boss_b2_decline' }
      ]}
    ]
  },

  ch6_boss_b2_decline: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Understood. No cost.”' },
      { t: 'fx', fx: { flags: { boss_b2_declined: true }, aff: { boss: 2 } } },
      { t: 'jump', j: 'ch6_home_alone' }
    ]
  },

  ch6_boss_b2_consent: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we are clear.”' },
      { t: 'fx', fx: { flags: { boss_b2_consent: true } } },
      { t: 'jump', j: 'ch6_boss_b2_protection' }
    ]
  },

  ch6_boss_b2_protection: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Carefully or not at all.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch6_boss_b2' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch6_boss_b2_risk' },
        { l: 'Stop', j: 'ch6_boss_b2_stop' }
      ]}
    ]
  },

  ch6_boss_b2_stop: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Stopped.”' },
      { t: 'fx', fx: { flags: { boss_b2_stopped: true }, stress: -3 } },
      { t: 'jump', j: 'ch6_home_alone' }
    ]
  },

  ch6_boss_b2_risk: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“You understand.”' },
      { t: 'c', o: [
        { l: 'Continue', j: 'ch6_boss_b2' },
        { l: 'Stop', j: 'ch6_boss_b2_stop' }
      ]}
    ]
  },

  ch6_boss_b2: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The third time is quieter still. Nusrat’s hands are precise, checking, waiting.' },
      { t: 'n', x: 'Breath. Heat. The city remains distant and bright.' },
      { t: 'fx', fx: { aff: { boss: 9 }, trust: { boss: 5 }, stress: -10, flags: { boss_intimate_3: true, bossRound2: true, bossBond: true }, gallery: 'G_boss2' } },
      { t: 'media', asset: 'G_boss2' },
      { t: 'jump', j: 'ch6_boss_b2_after' }
    ]
  },

  ch6_boss_b2_after: {
    who: 'boss',
    episode: 'ch6',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Water appears. A quiet minute is given without request.' },
      { t: 'l', w: 'boss', x: '“Recover. Then go home.”' },
      { t: 'fx', fx: { energy: 5, stress: -7, flags: { boss_aftercare_3: true } } },
      { t: 'l', w: 'boss', x: '“The work stays the work. Everything else is still your call.”' },
      { t: 'jump', j: 'ch6_day6_end' }
    ]
  },

  // ============================================================
  // RIVAL B2 PATH
  // ============================================================
  ch6_rival_b2_start: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya’s lamp is the only light left.' },
      { t: 'l', w: 'rival', x: '“You’re here.”' },
      { t: 'l', w: 'rival', x: '“Say what this is or we just finish the file. Your move.”' },
      { t: 'c', o: [
        { l: '“I want more.”', j: 'ch6_rival_b2_consent' },
        { l: '“Just the file.”', j: 'ch6_rival_b2_work' },
        { l: '“I should leave.”', j: 'ch6_rival_b2_decline' }
      ]}
    ]
  },

  ch6_rival_b2_decline: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Then leave.”' },
      { t: 'fx', fx: { flags: { rival_b2_declined: true } } },
      { t: 'jump', j: 'ch6_home_alone' }
    ]
  },

  ch6_rival_b2_work: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Sit. We finish it.”' },
      { t: 'fx', fx: { flags: { rival_b2_workonly: true }, stress: -2 } },
      { t: 'jump', j: 'ch6_home_alone' }
    ]
  },

  ch6_rival_b2_consent: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Clear.”' },
      { t: 'fx', fx: { flags: { rival_b2_consent: true } } },
      { t: 'jump', j: 'ch6_rival_b2_protection' }
    ]
  },

  ch6_rival_b2_protection: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Smart or stop.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch6_rival_b2' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch6_rival_b2_risk' },
        { l: 'Stop', j: 'ch6_rival_b2_stop' }
      ]}
    ]
  },

  ch6_rival_b2_stop: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Stopped.”' },
      { t: 'fx', fx: { flags: { rival_b2_stopped: true } } },
      { t: 'jump', j: 'ch6_home_alone' }
    ]
  },

  ch6_rival_b2_risk: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch6_rival_b2' },
        { l: 'No', j: 'ch6_rival_b2_stop' }
      ]}
    ]
  },

  ch6_rival_b2: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya is less guarded this time. Heat without performance. A steady hand at your back.' },
      { t: 'n', x: 'Breath shared. The empty floor stays empty.' },
      { t: 'fx', fx: { aff: { rival: 10 }, trust: { rival: 5 }, stress: -9, flags: { rival_intimate_3: true, rivalBond: true }, gallery: 'G_rival' } },
      { t: 'media', asset: 'G_rival' },
      { t: 'jump', j: 'ch6_rival_b2_after' }
    ]
  },

  ch6_rival_b2_after: {
    who: 'rival',
    episode: 'ch6',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“You good?”' },
      { t: 'fx', fx: { energy: 4, stress: -6, flags: { rival_aftercare_3: true } } },
      { t: 'l', w: 'rival', x: '“Don’t make tomorrow weird. And drink something.”' },
      { t: 'jump', j: 'ch6_day6_end' }
    ]
  },

  // ============================================================
  // HR B2 PATH
  // ============================================================
  ch6_hr_b2_start: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia’s office is soft and quiet.' },
      { t: 'l', w: 'hr', x: '“You came.”' },
      { t: 'l', w: 'hr', x: '“We can stop at any second. Including this one.”' },
      { t: 'c', o: [
        { l: '“I want to stay.”', j: 'ch6_hr_b2_consent' },
        { l: '“Just sit with me.”', j: 'ch6_hr_b2_talk' },
        { l: '“I should go.”', j: 'ch6_hr_b2_decline' }
      ]}
    ]
  },

  ch6_hr_b2_decline: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Okay. Really okay.”' },
      { t: 'fx', fx: { flags: { hr_b2_declined: true }, aff: { hr: 3 } } },
      { t: 'jump', j: 'ch6_home_alone' }
    ]
  },

  ch6_hr_b2_talk: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we sit. Nothing more.”' },
      { t: 'fx', fx: { stress: -9, trust: { hr: 4 }, flags: { hr_b2_talkonly: true } } },
      { t: 'jump', j: 'ch6_home_alone' }
    ]
  },

  ch6_hr_b2_consent: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Come here.”' },
      { t: 'fx', fx: { flags: { hr_b2_consent: true } } },
      { t: 'jump', j: 'ch6_hr_b2_protection' }
    ]
  },

  ch6_hr_b2_protection: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Safe. Always.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch6_hr_b2' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch6_hr_b2_risk' },
        { l: 'Stop', j: 'ch6_hr_b2_stop' }
      ]}
    ]
  },

  ch6_hr_b2_stop: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we stop. I’m still glad you came.”' },
      { t: 'fx', fx: { flags: { hr_b2_stopped: true }, aff: { hr: 4 } } },
      { t: 'jump', j: 'ch6_home_alone' }
    ]
  },

  ch6_hr_b2_risk: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“You’re sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch6_hr_b2' },
        { l: 'No', j: 'ch6_hr_b2_stop' }
      ]}
    ]
  },

  ch6_hr_b2: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia stays gentle and fully present. Every shift still asks permission.' },
      { t: 'n', x: 'Soft sounds. Shared breath. The rest of the building falls away.' },
      { t: 'fx', fx: { aff: { hr: 11 }, trust: { hr: 7 }, stress: -11, flags: { hr_intimate_3: true, hrBond: true }, gallery: 'G_hr' } },
      { t: 'media', asset: 'G_hr' },
      { t: 'jump', j: 'ch6_hr_b2_after' }
    ]
  },

  ch6_hr_b2_after: {
    who: 'hr',
    episode: 'ch6',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Stay a little. Just breathe.”' },
      { t: 'n', x: 'A slow hand on your back.' },
      { t: 'fx', fx: { energy: 6, stress: -9, flags: { hr_aftercare_3: true } } },
      { t: 'l', w: 'hr', x: '“You still set every boundary. Tomorrow too.”' },
      { t: 'jump', j: 'ch6_day6_end' }
    ]
  },

  // ---------- HOME ALONE ----------
  ch6_home_alone: {
    who: null,
    episode: 'ch6',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You leave. The night is ordinary and heavy with unfinished things.' },
      { t: 'fx', fx: { flags: { ch6_no_b2: true } } },
      { t: 'jump', j: 'ch6_day6_end' }
    ]
  },

  // ---------- END OF DAY 6 ----------
  ch6_day6_end: {
    who: null,
    episode: 'ch6',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Whatever happened, the all-hands is still coming and the lines are still blurred.' },
      { t: 'fx', fx: { flags: { ch6_complete: true }, main: 6, energy: 88, stress: -6, log: 'Day 6: major narrative delivered. Side routes advanced or declined.' } },
      { t: 'end' }
    ]
  }
};
