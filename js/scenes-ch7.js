// ============================================================
// CHAPTER 7 – DEEPENING
// episode: 'ch7'
// Main flag progressed: main = 7
// Focus: consequences of M6, deeper trust/aff thresholds,
//        aftercare emphasis, secret-route tension, day-cap
//        pressure, soft ending foreshadowing, gallery slot 2
// ============================================================

export const SCENES_CH7 = {
  ch7_exit: {
    who: null,
    steps: [{ t: 'end' }]
  },

  // ---------- DAY 7 START ----------
  ch7_day7_start: {
    who: null,
    episode: 'ch7',
    location: 'lobby',
    trigger: { type: 'dayStart', day: 7 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The all-hands is tomorrow. The private nights still sit under every ordinary conversation.' },
      { t: 'n', x: 'You wake already calculating how much energy you have left.' },
      { t: 'fx', fx: { energy: 65, stress: 20, flags: { day7: true } } },
      { t: 'c', o: [
        { l: 'Go to the office', j: 'ch7_lobby' },
        { l: 'Go straight to the Ninth Floor Map', j: 'ch7_exit' }
      ]}
    ]
  },

  ch7_lobby: {
    who: null,
    episode: 'ch7',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The lobby feels ordinary. You do not.' },
      { t: 'c', o: [
        { l: 'Elevator', j: 'ch7_elevator' },
        { l: 'Return to Floor Map', j: 'ch7_exit' }
      ]}
    ]
  },

  ch7_elevator: {
    who: null,
    episode: 'ch7',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'c', o: [
        { l: 'Open office', j: 'ch7_office' },
        { l: 'Nusrat’s office', j: 'ch7_boss_door' },
        { l: 'HR', j: 'ch7_hr_door' },
        { l: 'Pantry', j: 'ch7_breakroom' },
        { l: 'After-Hours Deepening (Evening)', j: 'ch7_evening_choice' },
        { l: 'Return to Floor Map', j: 'ch7_exit' }
      ]}
    ]
  },

  // ---------- OFFICE – DAY CAP PRESSURE ----------
  ch7_office: {
    who: null,
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Riya is at her desk. A few others glance up when you pass. The rumor from yesterday has not fully died.' },
      { t: 'fx', fx: { flags: { visited_office_d7: true } } },
      { t: 'c', o: [
        { l: 'Your desk', j: 'ch7_desk' },
        { l: 'Talk to Riya', j: 'ch7_rival_day' },
        { l: 'Check the floor vibe', req: s => !s.flags?.felt_watched, j: 'ch7_event_glance' },
        { l: 'Pantry', j: 'ch7_breakroom' },
        { l: 'After-Hours Deepening', j: 'ch7_evening_choice' },
        { l: 'Elevator', j: 'ch7_elevator' }
      ]}
    ]
  },

  ch7_desk: {
    who: null,
    episode: 'ch7',
    location: 'desk',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'A short message from Nusrat: “Final polish only. No new material. I want it clean by 4.”' },
      { t: 'fx', fx: { stress: 4, flags: { final_polish: true } } },
      { t: 'c', o: [
        { l: 'Start the polish', j: 'ch7_work' },
        { l: 'Walk the floor', j: 'ch7_office' }
      ]}
    ]
  },

  ch7_work: {
    who: null,
    episode: 'ch7',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'You cut remaining soft language and lock the transitions. The deck is almost presentation-ready.' },
      { t: 'fx', fx: { energy: -13, stress: 6, flags: { polish_started: true } } },
      { t: 'c', o: [
        { l: 'Finish it', req: s => !s.flags?.polish_done, j: 'ch7_work_finish' },
        { l: 'Break', j: 'ch7_breakroom' }
      ]}
    ]
  },

  ch7_work_finish: {
    who: null,
    episode: 'ch7',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The last weak sentence is gone. The narrative holds.' },
      { t: 'fx', fx: { energy: -10, stress: 5, flags: { polish_done: true }, main: 7 } },
      { t: 'n', x: 'You can send it.' },
      { t: 'jump', j: 'ch7_desk' }
    ]
  },

  // ---------- RIVAL – DEEPER CHECK ----------
  ch7_rival_day: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“You look like you haven’t slept properly in days.”' },
      { t: 'c', o: [
        { l: '“Close enough.”', j: 'ch7_rival_close' },
        { l: '“The deck is almost done.”', j: 'ch7_rival_deck' },
        { l: '“We need to talk about this.”', req: s => (Boolean(s.flags?.rival_intimate_1) || Boolean(s.flags?.rival_intimate_2) || Boolean(s.flags?.rival_intimate_3)) && !s.flags?.rival_deep_invite, j: 'ch7_rival_talk' },
        { l: 'Not now', j: 'ch7_office' }
      ]}
    ]
  },

  ch7_rival_close: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“Don’t collapse before Friday. That’s the only rule that matters.”' },
      { t: 'fx', fx: { aff: { rival: 2 } } },
      { t: 'jump', j: 'ch7_office' }
    ]
  },

  ch7_rival_deck: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“Good. Keep it that way.”' },
      { t: 'fx', fx: { aff: { rival: 3 } } },
      { t: 'jump', j: 'ch7_office' }
    ]
  },

  ch7_rival_talk: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Not on the floor.”' },
      { t: 'n', x: 'Riya’s voice is low. Eyes check the open space.' },
      { t: 'l', w: 'rival', x: '“After six. If you still want to. I’m not going to push.”' },
      { t: 'fx', fx: { flags: { rival_deep_invite: true }, trust: { rival: 4 } } },
      { t: 'jump', j: 'ch7_office' }
    ]
  },

  // ---------- BOSS – CONSEQUENCE & DEPTH ----------
  ch7_boss_door: {
    who: null,
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The door is closed. A thin strip of light shows underneath.' },
      { t: 'c', o: [
        { l: 'Knock', j: 'ch7_boss_day' },
        { l: 'Leave it', j: 'ch7_elevator' }
      ]}
    ]
  },

  ch7_boss_day: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Enter.”' },
      { t: 'c', o: [
        { l: 'Deliver the polished deck', req: s => Boolean(s.flags?.polish_done) && !s.flags?.deck_final, j: 'ch7_boss_deliver' },
        { l: '“Still finishing.”', j: 'ch7_boss_finish' },
        { l: '“We need to talk about the nights.”', req: s => (Boolean(s.flags?.boss_intimate_1) || Boolean(s.flags?.boss_intimate_2) || Boolean(s.flags?.boss_intimate_3)) && !s.flags?.boss_deep_invite, j: 'ch7_boss_talk' }
      ]}
    ]
  },

  ch7_boss_deliver: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Nusrat reviews the final version in silence.' },
      { t: 'l', w: 'boss', x: '“This will work. Leave it.”' },
      { t: 'fx', fx: { aff: { boss: 6 }, flags: { deck_final: true }, main: 7 } },
      { t: 'l', w: 'boss', x: '“If you have something personal to say, stay after the floor clears.”' },
      { t: 'fx', fx: { flags: { boss_deep_invite: true } } },
      { t: 'jump', j: 'ch7_elevator' }
    ]
  },

  ch7_boss_finish: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Then finish. I expect it before four.”' },
      { t: 'fx', fx: { stress: 3 } },
      { t: 'jump', j: 'ch7_elevator' }
    ]
  },

  ch7_boss_talk: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Not now.”' },
      { t: 'n', x: 'Nusrat’s gaze is steady, not unkind.' },
      { t: 'l', w: 'boss', x: '“After six. Door closed. Your choice whether to walk through it.”' },
      { t: 'fx', fx: { flags: { boss_deep_invite: true }, trust: { boss: 3 } } },
      { t: 'jump', j: 'ch7_elevator' }
    ]
  },

  // ---------- HR – AFTERCARE EMPHASIS ----------
  ch7_hr_door: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Sadia looks up immediately. Her smile is smaller, more careful.' },
      { t: 'c', o: [
        { l: 'Go in', j: 'ch7_hr_day' },
        { l: 'Not now', j: 'ch7_elevator' }
      ]}
    ]
  },

  ch7_hr_day: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“How are you actually holding?”' },
      { t: 'c', o: [
        { l: '“Tired.”', j: 'ch7_hr_tired' },
        { l: '“The week is heavy.”', j: 'ch7_hr_heavy' },
        { l: '“I need to talk about us.”', req: s => (Boolean(s.flags?.hr_intimate_1) || Boolean(s.flags?.hr_intimate_2) || Boolean(s.flags?.hr_intimate_3)) && !s.flags?.hr_deep_invite, j: 'ch7_hr_talk' }
      ]}
    ]
  },

  ch7_hr_tired: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Then rest when you can. You’re still standing. That counts.”' },
      { t: 'fx', fx: { aff: { hr: 4 }, stress: -5, trust: { hr: 2 } } },
      { t: 'jump', j: 'ch7_hr_door' }
    ]
  },

  ch7_hr_heavy: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“It is. You don’t have to carry it alone in this room.”' },
      { t: 'fx', fx: { aff: { hr: 5 }, stress: -6, trust: { hr: 3 } } },
      { t: 'jump', j: 'ch7_hr_door' }
    ]
  },

  ch7_hr_talk: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“I’m here.”' },
      { t: 'n', x: 'Sadia closes her laptop. Full attention, no rush.' },
      { t: 'l', w: 'hr', x: '“If you want quiet time later—real quiet—I’m still available. No pressure either way.”' },
      { t: 'fx', fx: { flags: { hr_deep_invite: true }, aff: { hr: 4 }, trust: { hr: 5 } } },
      { t: 'jump', j: 'ch7_hr_door' }
    ]
  },

  // ---------- PANTRY ----------
  ch7_breakroom: {
    who: null,
    episode: 'ch7',
    location: 'pantry',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The room is empty. The blanket you took earlier is still in your bag.' },
      { t: 'c', o: [
        { l: 'Coffee', j: 'ch7_coffee' },
        { l: 'Water', j: 'ch7_water' },
        { l: 'Sit with the blanket', req: s => Boolean(s.flags?.has_blanket), j: 'ch7_blanket_sit' },
        { l: 'Sit quietly', j: 'ch7_sit' },
        { l: 'Leave', j: 'ch7_office' }
      ]}
    ]
  },

  ch7_coffee: {
    who: null,
    episode: 'ch7',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'coffee', energy: 11, stress: -3 } },
      { t: 'jump', j: 'ch7_breakroom' }
    ]
  },

  ch7_water: {
    who: null,
    episode: 'ch7',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'water', energy: 4 } },
      { t: 'jump', j: 'ch7_breakroom' }
    ]
  },

  ch7_blanket_sit: {
    who: null,
    episode: 'ch7',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'You wrap the blanket around your shoulders. The quiet is useful.' },
      { t: 'fx', fx: { stress: -8, energy: 3 } },
      { t: 'jump', j: 'ch7_breakroom' }
    ]
  },

  ch7_sit: {
    who: null,
    episode: 'ch7',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { stress: -5 } },
      { t: 'jump', j: 'ch7_breakroom' }
    ]
  },

  // ---------- LIGHT EVENT – SUSPICION ----------
  ch7_event_glance: {
    who: null,
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'enter', chance: 0.3 },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Someone across the floor looks at you a second too long, then looks away.' },
      { t: 'fx', fx: { suspicion: 3, stress: 3, flags: { felt_watched: true } } },
      { t: 'jump', j: 'ch7_office' }
    ]
  },

  // ---------- EVENING – DEEPENING BRANCH ----------
  ch7_evening_choice: {
    who: null,
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'action', slot: 3 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The floor empties. Only a few lamps remain.' },
      { t: 'n', x: 'The invitations are still open. So is the door home.' },
      { t: 'fx', fx: { flags: { evening_ch7: true }, main: 7 } },
      { t: 'c', o: [
        { l: 'Nusrat’s office', req: s => Boolean(s.flags?.boss_deep_invite), j: 'ch7_boss_deep_start' },
        { l: 'Riya’s desk', req: s => Boolean(s.flags?.rival_deep_invite), j: 'ch7_rival_deep_start' },
        { l: 'HR', req: s => Boolean(s.flags?.hr_deep_invite), j: 'ch7_hr_deep_start' },
        { l: 'Go home', j: 'ch7_home_alone' }
      ]}
    ]
  },

  // ============================================================
  // BOSS DEEP PATH
  // ============================================================
  ch7_boss_deep_start: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The door closes. City light only.' },
      { t: 'l', w: 'boss', x: '“You came.”' },
      { t: 'l', w: 'boss', x: '“This is still a choice. Every time. If you want to stop, we stop.”' },
      { t: 'c', o: [
        { l: 'Stay', j: 'ch7_boss_deep_consent' },
        { l: '“I think I should go.”', j: 'ch7_boss_deep_decline' }
      ]}
    ]
  },

  ch7_boss_deep_decline: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Understood. No cost to you.”' },
      { t: 'fx', fx: { flags: { boss_deep_declined: true }, aff: { boss: 2 } } },
      { t: 'jump', j: 'ch7_home_alone' }
    ]
  },

  ch7_boss_deep_consent: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we are clear.”' },
      { t: 'fx', fx: { flags: { boss_deep_consent: true } } },
      { t: 'jump', j: 'ch7_boss_deep_protection' }
    ]
  },

  ch7_boss_deep_protection: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Carefully or not at all.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch7_boss_deep' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch7_boss_deep_risk' },
        { l: 'Stop', j: 'ch7_boss_deep_stop' }
      ]}
    ]
  },

  ch7_boss_deep_stop: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Stopped.”' },
      { t: 'fx', fx: { flags: { boss_deep_stopped: true }, stress: -4 } },
      { t: 'jump', j: 'ch7_home_alone' }
    ]
  },

  ch7_boss_deep_risk: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“You understand the risk.”' },
      { t: 'c', o: [
        { l: 'Continue', j: 'ch7_boss_deep' },
        { l: 'Stop', j: 'ch7_boss_deep_stop' }
      ]}
    ]
  },

  ch7_boss_deep: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The space between you narrows without hurry. Nusrat’s hands remain precise, checking, waiting for every small yes.' },
      { t: 'n', x: 'Breath shared. Heat that does not demand. The city stays distant beyond the glass.' },
      { t: 'fx', fx: { aff: { boss: 8 }, trust: { boss: 6 }, stress: -11, flags: { boss_intimate_4: true, bossRound2: true, bossBond: true }, gallery: 'G_boss2' } },
      { t: 'media', asset: 'G_boss2' },
      { t: 'jump', j: 'ch7_boss_deep_after' }
    ]
  },

  ch7_boss_deep_after: {
    who: 'boss',
    episode: 'ch7',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Water is offered without words. A quiet minute is given.' },
      { t: 'l', w: 'boss', x: '“Recover. Then go home.”' },
      { t: 'fx', fx: { energy: 5, stress: -8, flags: { boss_aftercare_4: true } } },
      { t: 'l', w: 'boss', x: '“Tomorrow is the all-hands. Everything else remains your call.”' },
      { t: 'jump', j: 'ch7_day7_end' }
    ]
  },

  // ============================================================
  // RIVAL DEEP PATH
  // ============================================================
  ch7_rival_deep_start: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya’s lamp is the only light left in the row.' },
      { t: 'l', w: 'rival', x: '“You’re still here.”' },
      { t: 'l', w: 'rival', x: '“Say what you need. Or we can just sit. I’m not going to force anything.”' },
      { t: 'c', o: [
        { l: '“I want more.”', j: 'ch7_rival_deep_consent' },
        { l: '“Just sit.”', j: 'ch7_rival_deep_sit' },
        { l: '“I should go.”', j: 'ch7_rival_deep_decline' }
      ]}
    ]
  },

  ch7_rival_deep_decline: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Then go.”' },
      { t: 'fx', fx: { flags: { rival_deep_declined: true } } },
      { t: 'jump', j: 'ch7_home_alone' }
    ]
  },

  ch7_rival_deep_sit: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Fine. We sit.”' },
      { t: 'fx', fx: { stress: -6, trust: { rival: 3 }, flags: { rival_deep_sitonly: true } } },
      { t: 'jump', j: 'ch7_home_alone' }
    ]
  },

  ch7_rival_deep_consent: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Clear.”' },
      { t: 'fx', fx: { flags: { rival_deep_consent: true } } },
      { t: 'jump', j: 'ch7_rival_deep_protection' }
    ]
  },

  ch7_rival_deep_protection: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Smart or stop.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch7_rival_deep' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch7_rival_deep_risk' },
        { l: 'Stop', j: 'ch7_rival_deep_stop' }
      ]}
    ]
  },

  ch7_rival_deep_stop: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Stopped.”' },
      { t: 'fx', fx: { flags: { rival_deep_stopped: true } } },
      { t: 'jump', j: 'ch7_home_alone' }
    ]
  },

  ch7_rival_deep_risk: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch7_rival_deep' },
        { l: 'No', j: 'ch7_rival_deep_stop' }
      ]}
    ]
  },

  ch7_rival_deep: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya is quieter this time. Less edge, more attention. Heat without performance.' },
      { t: 'n', x: 'Breath against skin. A steady hand. The empty floor stays empty.' },
      { t: 'fx', fx: { aff: { rival: 9 }, trust: { rival: 6 }, stress: -10, flags: { rival_intimate_4: true, rivalBond: true }, gallery: 'G_rival' } },
      { t: 'media', asset: 'G_rival' },
      { t: 'jump', j: 'ch7_rival_deep_after' }
    ]
  },

  ch7_rival_deep_after: {
    who: 'rival',
    episode: 'ch7',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“You okay?”' },
      { t: 'fx', fx: { energy: 4, stress: -7, flags: { rival_aftercare_4: true } } },
      { t: 'l', w: 'rival', x: '“Don’t make tomorrow strange. And drink something.”' },
      { t: 'jump', j: 'ch7_day7_end' }
    ]
  },

  // ============================================================
  // HR DEEP PATH
  // ============================================================
  ch7_hr_deep_start: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia’s office is dim and quiet.' },
      { t: 'l', w: 'hr', x: '“You came.”' },
      { t: 'l', w: 'hr', x: '“We can stop at any second. Including right now.”' },
      { t: 'c', o: [
        { l: '“I want to stay.”', j: 'ch7_hr_deep_consent' },
        { l: '“Just sit with me.”', j: 'ch7_hr_deep_sit' },
        { l: '“I should go.”', j: 'ch7_hr_deep_decline' }
      ]}
    ]
  },

  ch7_hr_deep_decline: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Okay. Truly okay.”' },
      { t: 'fx', fx: { flags: { hr_deep_declined: true }, aff: { hr: 3 } } },
      { t: 'jump', j: 'ch7_home_alone' }
    ]
  },

  ch7_hr_deep_sit: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we sit. Nothing more.”' },
      { t: 'fx', fx: { stress: -9, trust: { hr: 4 }, flags: { hr_deep_sitonly: true } } },
      { t: 'jump', j: 'ch7_home_alone' }
    ]
  },

  ch7_hr_deep_consent: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Come here.”' },
      { t: 'fx', fx: { flags: { hr_deep_consent: true } } },
      { t: 'jump', j: 'ch7_hr_deep_protection' }
    ]
  },

  ch7_hr_deep_protection: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Safe. Always.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch7_hr_deep' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch7_hr_deep_risk' },
        { l: 'Stop', j: 'ch7_hr_deep_stop' }
      ]}
    ]
  },

  ch7_hr_deep_stop: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we stop. I’m still glad you came.”' },
      { t: 'fx', fx: { flags: { hr_deep_stopped: true }, aff: { hr: 4 } } },
      { t: 'jump', j: 'ch7_home_alone' }
    ]
  },

  ch7_hr_deep_risk: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“You’re sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch7_hr_deep' },
        { l: 'No', j: 'ch7_hr_deep_stop' }
      ]}
    ]
  },

  ch7_hr_deep: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia remains gentle and fully present. Every movement still asks.' },
      { t: 'n', x: 'Soft sounds. Shared breath. The office feels far away.' },
      { t: 'fx', fx: { aff: { hr: 10 }, trust: { hr: 8 }, stress: -12, flags: { hr_intimate_4: true, hrBond: true }, gallery: 'G_hr' } },
      { t: 'media', asset: 'G_hr' },
      { t: 'jump', j: 'ch7_hr_deep_after' }
    ]
  },

  ch7_hr_deep_after: {
    who: 'hr',
    episode: 'ch7',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Stay a little. Just breathe.”' },
      { t: 'n', x: 'A slow hand on your back.' },
      { t: 'fx', fx: { energy: 6, stress: -10, flags: { hr_aftercare_4: true } } },
      { t: 'l', w: 'hr', x: '“You still set every boundary. Tomorrow included.”' },
      { t: 'jump', j: 'ch7_day7_end' }
    ]
  },

  // ---------- HOME ALONE ----------
  ch7_home_alone: {
    who: null,
    episode: 'ch7',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You leave the building. The night is quiet and heavy with the day still to come.' },
      { t: 'fx', fx: { flags: { ch7_no_deep: true } } },
      { t: 'jump', j: 'ch7_day7_end' }
    ]
  },

  // ---------- END OF DAY 7 ----------
  ch7_day7_end: {
    who: null,
    episode: 'ch7',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Tomorrow is the all-hands. Whatever private lines exist will still be there under the fluorescent lights.' },
      { t: 'fx', fx: { flags: { ch7_complete: true }, main: 7, energy: 85, stress: -5, log: 'Day 7: final polish delivered. Deeper connections tested or declined.' } },
      { t: 'end' }
    ]
  }
};
