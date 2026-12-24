// ============================================================
// CHAPTER 4 – CHOICE POINT
// episode: 'ch4'
// Main flag progressed: main = 4
// Focus: first real route decision, first consent-gated intimate
//        opportunity (literary/sensual only), protection gate,
//        decline paths, aftercare, gallery slot unlock
// ============================================================

export const SCENES_CH4 = {
  ch4_exit: {
    who: null,
    steps: [{ t: 'end' }]
  },

  // ---------- DAY 4 START ----------
  ch4_day4_start: {
    who: null,
    episode: 'ch4',
    location: 'lobby',
    trigger: { type: 'dayStart', day: 4 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Morning feels heavier. The outline is out of your hands now.' },
      { t: 'n', x: 'Feedback will come. So will the quiet moments between people.' },
      { t: 'fx', fx: { energy: 80, stress: 12, flags: { day4: true } } },
      { t: 'c', o: [
        { l: 'Go to the office', j: 'ch4_lobby' },
        { l: 'Go straight to the Ninth Floor Map', j: 'ch4_exit' }
      ]}
    ]
  },

  ch4_lobby: {
    who: null,
    episode: 'ch4',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The building is fully awake. Conversations overlap in the lobby.' },
      { t: 'c', o: [
        { l: 'Elevator', j: 'ch4_elevator' },
        { l: 'Return to Floor Map', j: 'ch4_exit' }
      ]}
    ]
  },

  ch4_elevator: {
    who: null,
    episode: 'ch4',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'c', o: [
        { l: 'Open office', j: 'ch4_office' },
        { l: 'Nusrat’s office', j: 'ch4_boss_door' },
        { l: 'HR', j: 'ch4_hr_door' },
        { l: 'Pantry', j: 'ch4_breakroom' },
        { l: 'After-Hours Choice Point (Evening)', j: 'ch4_evening_choice' },
        { l: 'Return to Floor Map', j: 'ch4_exit' }
      ]}
    ]
  },

  // ---------- OFFICE ----------
  ch4_office: {
    who: null,
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Riya is at her desk. The energy in the room is tighter than yesterday.' },
      { t: 'c', o: [
        { l: 'Your desk', j: 'ch4_desk' },
        { l: 'Talk to Riya', j: 'ch4_rival_talk' },
        { l: 'Pantry', j: 'ch4_breakroom' },
        { l: 'After-Hours Choice Point', j: 'ch4_evening_choice' },
        { l: 'Elevator', j: 'ch4_elevator' }
      ]}
    ]
  },

  ch4_desk: {
    who: null,
    episode: 'ch4',
    location: 'desk',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'A short message from Nusrat waits on your screen: “See me when you have a moment.”' },
      { t: 'fx', fx: { flags: { boss_wants_see: true } } },
      { t: 'c', o: [
        { l: 'Go now', j: 'ch4_boss_door' },
        { l: 'Finish one small task first', j: 'ch4_small_task' },
        { l: 'Walk the floor', j: 'ch4_office' }
      ]}
    ]
  },

  ch4_small_task: {
    who: null,
    episode: 'ch4',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'You clean a few remaining notes. It buys you ten quiet minutes.' },
      { t: 'fx', fx: { energy: -6, stress: 2 } },
      { t: 'jump', j: 'ch4_desk' }
    ]
  },

  // ---------- RIVAL – SIDE OPEN (R1) ----------
  ch4_rival_talk: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“You delivered late. Nusrat actually read it.”' },
      { t: 'c', o: [
        { l: '“Is that good or bad?”', j: 'ch4_rival_goodbad' },
        { l: '“You stayed late too.”', j: 'ch4_rival_stayed' },
        { l: '“Thanks for the notes yesterday.”', req: (s) => !s.flags?.rival_invite, j: 'ch4_rival_thanks' },
        { l: 'Not now', j: 'ch4_office' }
      ]}
    ]
  },

  ch4_rival_goodbad: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“It means you’re on the board. Don’t get comfortable.”' },
      { t: 'fx', fx: { aff: { rival: 3 } } },
      { t: 'jump', j: 'ch4_office' }
    ]
  },

  ch4_rival_stayed: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“I always stay. You’re the variable.”' },
      { t: 'fx', fx: { aff: { rival: 4 }, flags: { rival_notice: true } } },
      { t: 'l', w: 'rival', x: '“...You held up better than I expected.”' },
      { t: 'jump', j: 'ch4_office' }
    ]
  },

  ch4_rival_thanks: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Don’t mention it. Especially not to Nusrat.”' },
      { t: 'fx', fx: { aff: { rival: 5 }, trust: { rival: 3 } } },
      { t: 'l', w: 'rival', x: '“If you’re free after hours... we could go over the next section. Or not.”' },
      { t: 'fx', fx: { flags: { rival_invite: true } } },
      { t: 'c', o: [
        { l: '“I’d like that.”', j: 'ch4_rival_accept_invite' },
        { l: '“Maybe another time.”', j: 'ch4_office' }
      ]}
    ]
  },

  ch4_rival_accept_invite: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“After six. My desk. Don’t be late.”' },
      { t: 'fx', fx: { flags: { rival_after: true }, aff: { rival: 4 } } },
      { t: 'jump', j: 'ch4_office' }
    ]
  },

  // ---------- BOSS – FEEDBACK + SIDE OPEN (B1) ----------
  ch4_boss_door: {
    who: null,
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The door is open. Nusrat is standing by the window.' },
      { t: 'c', o: [
        { l: 'Knock and enter', j: 'ch4_boss_talk' },
        { l: 'Come back later', j: 'ch4_elevator' }
      ]}
    ]
  },

  ch4_boss_talk: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“The outline is acceptable. The middle still drifts.”' },
      { t: 'fx', fx: { aff: { boss: 4 }, flags: { boss_feedback: true } } },
      { t: 'l', w: 'boss', x: '“You stayed late. That was noticed.”' },
      { t: 'c', o: [
        { l: '“I wanted it done right.”', req: (s) => !s.flags?.boss_invite, j: 'ch4_boss_right' },
        { l: '“Just doing the job.”', j: 'ch4_boss_job' },
        { l: 'Stay quiet', j: 'ch4_boss_quiet' }
      ]}
    ]
  },

  ch4_boss_right: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Good. Keep that standard.”' },
      { t: 'fx', fx: { aff: { boss: 5 }, trust: { boss: 3 } } },
      { t: 'l', w: 'boss', x: '“If you are free later, stay after the others leave. There are notes better given in person.”' },
      { t: 'fx', fx: { flags: { boss_invite: true } } },
      { t: 'c', o: [
        { l: '“I’ll stay.”', j: 'ch4_boss_accept' },
        { l: '“I may need to leave on time.”', j: 'ch4_boss_decline_soft' }
      ]}
    ]
  },

  ch4_boss_job: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then keep doing it.”' },
      { t: 'fx', fx: { aff: { boss: 2 } } },
      { t: 'jump', j: 'ch4_elevator' }
    ]
  },

  ch4_boss_quiet: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Understood.”' },
      { t: 'fx', fx: { aff: { boss: 1 } } },
      { t: 'jump', j: 'ch4_elevator' }
    ]
  },

  ch4_boss_accept: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“After six. Close the door when you come in.”' },
      { t: 'fx', fx: { flags: { boss_after: true }, aff: { boss: 3 } } },
      { t: 'jump', j: 'ch4_elevator' }
    ]
  },

  ch4_boss_decline_soft: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then another time.”' },
      { t: 'fx', fx: { aff: { boss: 1 } } },
      { t: 'jump', j: 'ch4_elevator' }
    ]
  },

  // ---------- HR – SIDE OPEN (H1) ----------
  ch4_hr_door: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Sadia’s office feels quieter than the rest of the floor.' },
      { t: 'c', o: [
        { l: 'Go in', j: 'ch4_hr_talk' },
        { l: 'Not now', j: 'ch4_elevator' }
      ]}
    ]
  },

  ch4_hr_talk: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“You made it through the late night. How are you actually?”' },
      { t: 'c', o: [
        { l: '“Tired, but okay.”', j: 'ch4_hr_tired' },
        { l: '“A bit wound up.”', j: 'ch4_hr_wound' },
        { l: '“Better when I’m here.”', req: (s) => !s.flags?.hr_after, j: 'ch4_hr_here' }
      ]}
    ]
  },

  ch4_hr_tired: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Tired is honest. Don’t push past empty.”' },
      { t: 'fx', fx: { aff: { hr: 4 }, trust: { hr: 3 }, stress: -5 } },
      { t: 'jump', j: 'ch4_hr_door' }
    ]
  },

  ch4_hr_wound: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Then stay a minute. No agenda.”' },
      { t: 'fx', fx: { aff: { hr: 5 }, trust: { hr: 4 }, stress: -8 } },
      { t: 'l', w: 'hr', x: '“If you ever want to talk after hours—just talk—I’m usually around.”' },
      { t: 'fx', fx: { flags: { hr_invite: true } } },
      { t: 'c', o: [
        { l: '“I might take you up on that.”', j: 'ch4_hr_accept' },
        { l: '“Thanks. I’ll remember.”', j: 'ch4_hr_door' }
      ]}
    ]
  },

  ch4_hr_here: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“That’s... nice to hear.”' },
      { t: 'fx', fx: { aff: { hr: 6 }, trust: { hr: 5 }, flags: { hr_notice: true } } },
      { t: 'l', w: 'hr', x: '“The offer stands. After six, if you want quiet company.”' },
      { t: 'fx', fx: { flags: { hr_invite: true } } },
      { t: 'c', o: [
        { l: '“I’d like that.”', j: 'ch4_hr_accept' },
        { l: '“Maybe soon.”', j: 'ch4_hr_door' }
      ]}
    ]
  },

  ch4_hr_accept: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then come by. Door will be open.”' },
      { t: 'fx', fx: { flags: { hr_after: true }, aff: { hr: 3 } } },
      { t: 'jump', j: 'ch4_hr_door' }
    ]
  },

  // ---------- PANTRY ----------
  ch4_breakroom: {
    who: null,
    episode: 'ch4',
    location: 'pantry',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The pantry is empty. A new box of tea sits by the kettle.' },
      { t: 'c', o: [
        { l: 'Coffee', j: 'ch4_coffee' },
        { l: 'Water', j: 'ch4_water' },
        { l: 'Sit quietly', j: 'ch4_sit' },
        { l: 'Leave', j: 'ch4_office' }
      ]}
    ]
  },

  ch4_coffee: {
    who: null,
    episode: 'ch4',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'coffee', energy: 12, stress: -4 } },
      { t: 'jump', j: 'ch4_breakroom' }
    ]
  },

  ch4_water: {
    who: null,
    episode: 'ch4',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'water', energy: 4 } },
      { t: 'jump', j: 'ch4_breakroom' }
    ]
  },

  ch4_sit: {
    who: null,
    episode: 'ch4',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { stress: -7 } },
      { t: 'jump', j: 'ch4_breakroom' }
    ]
  },

  // ---------- AFTER-HOURS BRANCH POINT ----------
  ch4_evening_choice: {
    who: null,
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'action', slot: 3 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Most people have left. The floor is quiet again.' },
      { t: 'n', x: 'You have open invitations.' },
      { t: 'fx', fx: { flags: { evening_ch4: true }, main: 4 } },
      { t: 'c', o: [
        { l: 'Go to Nusrat’s office', req: s => Boolean(s.flags?.boss_after), j: 'ch4_boss_intimate_start' },
        { l: 'Go to Riya’s desk', req: s => Boolean(s.flags?.rival_after), j: 'ch4_rival_intimate_start' },
        { l: 'Go to HR', req: s => Boolean(s.flags?.hr_after), j: 'ch4_hr_intimate_start' },
        { l: 'Just go home', j: 'ch4_home_alone' }
      ]}
    ]
  },

  // ============================================================
  // BOSS INTIMATE PATH (literary / sensual, consent-gated)
  // ============================================================
  ch4_boss_intimate_start: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The door closes behind you. The city lights are the only illumination.' },
      { t: 'l', w: 'boss', x: '“You stayed.”' },
      { t: 'n', x: 'Nusrat’s voice is quieter than usual. Closer.' },
      { t: 'l', w: 'boss', x: '“I don’t do this lightly. If you want to leave, leave now.”' },
      { t: 'c', o: [
        { l: 'Stay', j: 'ch4_boss_consent' },
        { l: '“I think I should go.”', j: 'ch4_boss_decline' }
      ]}
    ]
  },

  ch4_boss_decline: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Understood. No harm done.”' },
      { t: 'n', x: 'She steps back, giving clear space.' },
      { t: 'fx', fx: { aff: { boss: 2 }, flags: { boss_declined: true } } },
      { t: 'l', w: 'boss', x: '“Go home. We’ll talk about the deck tomorrow.”' },
      { t: 'jump', j: 'ch4_home_alone' }
    ]
  },

  ch4_boss_consent: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we are clear.”' },
      { t: 'n', x: 'A hand rests briefly at your waist. Waiting.' },
      { t: 'fx', fx: { flags: { boss_consent: true } } },
      { t: 'jump', j: 'ch4_boss_protection' }
    ]
  },

  ch4_boss_protection: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The moment slows. Practical reality sits between you.' },
      { t: 'l', w: 'boss', x: '“We do this carefully or not at all.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch4_boss_intimate' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch4_boss_intimate' },
        { l: 'Stop here', j: 'ch4_boss_stop' }
      ]}
    ]
  },

  ch4_boss_stop: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we stop.”' },
      { t: 'n', x: 'She releases you immediately. No pressure.' },
      { t: 'fx', fx: { flags: { boss_stopped: true }, stress: -5 } },
      { t: 'l', w: 'boss', x: '“Go home. This changes nothing about the work.”' },
      { t: 'jump', j: 'ch4_home_alone' }
    ]
  },

  ch4_boss_intimate: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The city stays bright beyond the glass. Inside, everything narrows to breath and careful hands.' },
      { t: 'n', x: 'Nusrat is precise even now—checking your face, waiting for every small yes.' },
      { t: 'n', x: 'Heat builds slowly. No rush. Only the quiet sounds of fabric and shared air.' },
      { t: 'fx', fx: { aff: { boss: 12 }, trust: { boss: 8 }, stress: -10, flags: { boss_intimate_1: true, bossBond: true, roofBond: true }, gallery: 'G_boss' } },
      { t: 'media', asset: 'G_boss' },
      { t: 'n', x: 'When it ends, neither of you speaks for a long moment.' },
      { t: 'jump', j: 'ch4_boss_aftercare' }
    ]
  },

  ch4_boss_aftercare: {
    who: 'boss',
    episode: 'ch4',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Nusrat straightens your collar with unexpected gentleness.' },
      { t: 'l', w: 'boss', x: '“Water. Then sit for a minute.”' },
      { t: 'fx', fx: { energy: 5, stress: -8, flags: { boss_aftercare: true } } },
      { t: 'l', w: 'boss', x: '“This stays between us. And you can still walk away tomorrow.”' },
      { t: 'n', x: 'She means it.' },
      { t: 'jump', j: 'ch4_day4_end' }
    ]
  },

  // ============================================================
  // RIVAL INTIMATE PATH
  // ============================================================
  ch4_rival_intimate_start: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya’s desk lamp is the only light left in the row.' },
      { t: 'l', w: 'rival', x: '“You actually came.”' },
      { t: 'n', x: 'There is no smile. Only attention.' },
      { t: 'l', w: 'rival', x: '“If this is just about the deck, say so and we work. If it’s more... say that too.”' },
      { t: 'c', o: [
        { l: '“It’s more.”', j: 'ch4_rival_consent' },
        { l: '“Just the deck.”', j: 'ch4_rival_workonly' },
        { l: '“I should go.”', j: 'ch4_rival_decline' }
      ]}
    ]
  },

  ch4_rival_decline: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Then go. No hard feelings.”' },
      { t: 'fx', fx: { aff: { rival: 2 }, flags: { rival_declined: true } } },
      { t: 'jump', j: 'ch4_home_alone' }
    ]
  },

  ch4_rival_workonly: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Fine. Sit. We tighten the middle section.”' },
      { t: 'fx', fx: { flags: { rival_workonly: true }, stress: -3 } },
      { t: 'jump', j: 'ch4_home_alone' }
    ]
  },

  ch4_rival_consent: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Clear enough.”' },
      { t: 'n', x: 'Riya steps closer. The air changes.' },
      { t: 'fx', fx: { flags: { rival_consent: true } } },
      { t: 'jump', j: 'ch4_rival_protection' }
    ]
  },

  ch4_rival_protection: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“We do this smart or we stop.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch4_rival_intimate' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch4_rival_intimate' },
        { l: 'Stop', j: 'ch4_rival_stop' }
      ]}
    ]
  },

  ch4_rival_stop: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Then we stop. Easy.”' },
      { t: 'fx', fx: { flags: { rival_stopped: true } } },
      { t: 'jump', j: 'ch4_home_alone' }
    ]
  },

  ch4_rival_intimate: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya is all sharp edges that soften only when you lean in.' },
      { t: 'n', x: 'Breath against your neck. A steady hand at your back. No performance—just heat and attention.' },
      { t: 'n', x: 'The desk lamp stays on. Everything else falls away.' },
      { t: 'fx', fx: { aff: { rival: 12 }, trust: { rival: 7 }, stress: -10, flags: { rival_intimate_1: true, rivalBond: true, roofBond: true }, gallery: 'G_rival' } },
      { t: 'media', asset: 'G_rival' },
      { t: 'jump', j: 'ch4_rival_aftercare' }
    ]
  },

  ch4_rival_aftercare: {
    who: 'rival',
    episode: 'ch4',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“...You good?”' },
      { t: 'n', x: 'The question is gruff but real.' },
      { t: 'fx', fx: { energy: 4, stress: -6, flags: { rival_aftercare: true } } },
      { t: 'l', w: 'rival', x: '“Don’t make it weird tomorrow. And drink some water.”' },
      { t: 'jump', j: 'ch4_day4_end' }
    ]
  },

  // ============================================================
  // HR INTIMATE PATH
  // ============================================================
  ch4_hr_intimate_start: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia’s office is dim. The mint bowl is still on the desk.' },
      { t: 'l', w: 'hr', x: '“You came.”' },
      { t: 'n', x: 'The smile is softer now. Careful.' },
      { t: 'l', w: 'hr', x: '“We can just talk. Or we can see if there’s something else. Your call. Always.”' },
      { t: 'c', o: [
        { l: '“I want more than talk.”', j: 'ch4_hr_consent' },
        { l: '“Just talk is good.”', j: 'ch4_hr_talkonly' },
        { l: '“I should head home.”', j: 'ch4_hr_decline' }
      ]}
    ]
  },

  ch4_hr_decline: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Okay. Truly okay.”' },
      { t: 'fx', fx: { aff: { hr: 3 }, flags: { hr_declined: true } } },
      { t: 'l', w: 'hr', x: '“Go get some rest.”' },
      { t: 'jump', j: 'ch4_home_alone' }
    ]
  },

  ch4_hr_talkonly: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we talk. No pressure.”' },
      { t: 'fx', fx: { stress: -10, trust: { hr: 4 }, flags: { hr_talkonly: true } } },
      { t: 'jump', j: 'ch4_home_alone' }
    ]
  },

  ch4_hr_consent: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Come here, then.”' },
      { t: 'n', x: 'Sadia’s hands are warm. The kiss is slow and questioning.' },
      { t: 'fx', fx: { flags: { hr_consent: true } } },
      { t: 'jump', j: 'ch4_hr_protection' }
    ]
  },

  ch4_hr_protection: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“We keep this safe. Yes?”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch4_hr_intimate' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch4_hr_intimate' },
        { l: 'Stop', j: 'ch4_hr_stop' }
      ]}
    ]
  },

  ch4_hr_stop: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we stop. I’m still glad you came.”' },
      { t: 'fx', fx: { flags: { hr_stopped: true }, aff: { hr: 4 } } },
      { t: 'jump', j: 'ch4_home_alone' }
    ]
  },

  ch4_hr_intimate: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia is gentle in a way that still feels intense. Every movement asks permission.' },
      { t: 'n', x: 'Soft sounds. Shared breath. The world outside the office ceases to matter.' },
      { t: 'n', x: 'When it crests, Sadia holds you through it.' },
      { t: 'fx', fx: { aff: { hr: 14 }, trust: { hr: 10 }, stress: -12, flags: { hr_intimate_1: true, hrBond: true, roofBond: true }, gallery: 'G_hr' } },
      { t: 'media', asset: 'G_hr' },
      { t: 'jump', j: 'ch4_hr_aftercare' }
    ]
  },

  ch4_hr_aftercare: {
    who: 'hr',
    episode: 'ch4',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Stay a little. Just breathe.”' },
      { t: 'n', x: 'A hand strokes your back in slow circles.' },
      { t: 'fx', fx: { energy: 6, stress: -10, flags: { hr_aftercare: true } } },
      { t: 'l', w: 'hr', x: '“You set the pace for whatever happens next. Always.”' },
      { t: 'jump', j: 'ch4_day4_end' }
    ]
  },

  // ---------- HOME ALONE / DEFAULT ----------
  ch4_home_alone: {
    who: null,
    episode: 'ch4',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You go home. The night is quiet and ordinary.' },
      { t: 'fx', fx: { flags: { ch4_no_intimate: true } } },
      { t: 'jump', j: 'ch4_day4_end' }
    ]
  },

  // ---------- END OF DAY 4 ----------
  ch4_day4_end: {
    who: null,
    episode: 'ch4',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Whatever happened tonight, the work still waits tomorrow.' },
      { t: 'fx', fx: { flags: { ch4_complete: true }, main: 4, energy: 95, stress: -10, log: 'Day 4: first major personal choice made.' } },
      { t: 'end' }
    ]
  }
};
