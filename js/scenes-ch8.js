// ============================================================
// CHAPTER 8 – CRISIS
// episode: 'ch8'
// Main flag progressed: main = 8
// Focus: all-hands climax setup, high suspicion/reputation swings,
//        forced choices, possible confrontation, HR intervention,
//        hard loss states (fired / exposed / burned out) reachable,
//        intimate only if player still chooses under pressure
// ============================================================

export const SCENES_CH8 = {
  ch8_exit: {
    who: null,
    steps: [{ t: 'end' }]
  },

  // ---------- DAY 8 START (ALL-HANDS DAY) ----------
  ch8_day8_start: {
    who: null,
    episode: 'ch8',
    location: 'lobby',
    trigger: { type: 'dayStart', day: 8 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The all-hands is today. Your stomach is already tight before the alarm finishes.' },
      { t: 'n', x: 'Whatever private lines exist will sit under the same fluorescent lights as everyone else.' },
      { t: 'fx', fx: { energy: 60, stress: 25, flags: { day8: true, allhands_day: true } } },
      { t: 'c', o: [
        { l: 'Go to the office', j: 'ch8_lobby' },
        { l: 'Go straight to the Ninth Floor Map', j: 'ch8_exit' }
      ]}
    ]
  },

  ch8_lobby: {
    who: null,
    episode: 'ch8',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The lobby is louder than usual. People are already moving toward the large conference room.' },
      { t: 'c', o: [
        { l: 'Elevator', j: 'ch8_elevator' },
        { l: 'Head straight to the all-hands', j: 'ch8_allhands_enter' },
        { l: 'Return to Floor Map', j: 'ch8_exit' }
      ]}
    ]
  },

  ch8_elevator: {
    who: null,
    episode: 'ch8',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'c', o: [
        { l: 'Open office', j: 'ch8_office' },
        { l: 'Nusrat’s office', j: 'ch8_boss_door' },
        { l: 'HR', j: 'ch8_hr_door' },
        { l: 'Pantry', j: 'ch8_breakroom' },
        { l: 'All-hands room', j: 'ch8_allhands_enter' },
        { l: 'Return to Floor Map', j: 'ch8_exit' }
      ]}
    ]
  },

  // ---------- OFFICE – PRE-MEETING TENSION ----------
  ch8_office: {
    who: null,
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Most desks are empty. Riya is still at hers, headphones on, posture rigid.' },
      { t: 'fx', fx: { flags: { visited_office_d8: true } } },
      { t: 'c', o: [
        { l: 'Your desk', j: 'ch8_desk' },
        { l: 'Talk to Riya', j: 'ch8_rival_pre' },
        { l: 'Pantry', j: 'ch8_breakroom' },
        { l: 'All-hands room', j: 'ch8_allhands_enter' },
        { l: 'Elevator', j: 'ch8_elevator' }
      ]}
    ]
  },

  ch8_desk: {
    who: null,
    episode: 'ch8',
    location: 'desk',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'A final calendar reminder sits on your screen: “All-hands – 10:00 – Conference A.”' },
      { t: 'fx', fx: { stress: 3 } },
      { t: 'c', o: [
        { l: 'Review the deck one last time', req: s => !s.flags?.final_review, j: 'ch8_last_review' },
        { l: 'Leave for the meeting', j: 'ch8_allhands_enter' }
      ]}
    ]
  },

  ch8_last_review: {
    who: null,
    episode: 'ch8',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You flip through the slides. The narrative holds. Your hands are not completely steady.' },
      { t: 'fx', fx: { energy: -5, stress: 4, flags: { final_review: true } } },
      { t: 'jump', j: 'ch8_desk' }
    ]
  },

  // ---------- RIVAL PRE-MEETING ----------
  ch8_rival_pre: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“You look like you’re about to walk into a firing squad.”' },
      { t: 'c', o: [
        { l: '“Feels that way.”', j: 'ch8_rival_feels' },
        { l: '“You ready?”', j: 'ch8_rival_ready' },
        { l: '“We need to talk after.”', req: s => (Boolean(s.flags?.rival_intimate_1) || Boolean(s.flags?.rival_intimate_2) || Boolean(s.flags?.rival_intimate_3) || Boolean(s.flags?.rival_intimate_4)) && !s.flags?.rival_crisis_invite, j: 'ch8_rival_after_talk' },
        { l: 'Not now', j: 'ch8_office' }
      ]}
    ]
  },

  ch8_rival_feels: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“Then keep your face still. Nusrat notices cracks.”' },
      { t: 'fx', fx: { aff: { rival: 2 } } },
      { t: 'jump', j: 'ch8_office' }
    ]
  },

  ch8_rival_ready: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“I’m always ready. You’re the variable.”' },
      { t: 'fx', fx: { aff: { rival: 3 } } },
      { t: 'jump', j: 'ch8_office' }
    ]
  },

  ch8_rival_after_talk: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“After. Not before.”' },
      { t: 'n', x: 'Riya’s voice is low.' },
      { t: 'l', w: 'rival', x: '“If we both still have jobs by then.”' },
      { t: 'fx', fx: { flags: { rival_crisis_invite: true }, trust: { rival: 2 } } },
      { t: 'jump', j: 'ch8_office' }
    ]
  },

  // ---------- BOSS PRE-MEETING ----------
  ch8_boss_door: {
    who: null,
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The door is closed. Voices inside are low and fast.' },
      { t: 'c', o: [
        { l: 'Wait', j: 'ch8_boss_wait' },
        { l: 'Come back later', j: 'ch8_elevator' }
      ]}
    ]
  },

  ch8_boss_wait: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The voices stop. A chair scrapes.' },
      { t: 'l', w: 'boss', x: '“If you’re here about the deck, it’s already in. Go to the room.”' },
      { t: 'jump', j: 'ch8_boss_pre' }
    ]
  },

  ch8_boss_pre: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Anything else?”' },
      { t: 'c', o: [
        { l: '“Just checking in.”', j: 'ch8_boss_check' },
        { l: '“About everything else...”', req: s => (Boolean(s.flags?.boss_intimate_1) || Boolean(s.flags?.boss_intimate_2) || Boolean(s.flags?.boss_intimate_3) || Boolean(s.flags?.boss_intimate_4)) && !s.flags?.boss_crisis_invite, j: 'ch8_boss_personal' },
        { l: '“Nothing.”', j: 'ch8_elevator' }
      ]}
    ]
  },

  ch8_boss_check: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Then go. The room is filling.”' },
      { t: 'fx', fx: { aff: { boss: 1 } } },
      { t: 'jump', j: 'ch8_elevator' }
    ]
  },

  ch8_boss_personal: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Not now.”' },
      { t: 'n', x: 'Nusrat’s gaze is steady, colder than usual under the pressure.' },
      { t: 'l', w: 'boss', x: '“After the all-hands. If there is still an after.”' },
      { t: 'fx', fx: { flags: { boss_crisis_invite: true }, stress: 3 } },
      { t: 'jump', j: 'ch8_elevator' }
    ]
  },

  // ---------- HR PRE-MEETING ----------
  ch8_hr_door: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Sadia’s door is open. The usual soft light feels thinner today.' },
      { t: 'c', o: [
        { l: 'Go in', j: 'ch8_hr_pre' },
        { l: 'Not now', j: 'ch8_elevator' }
      ]}
    ]
  },

  ch8_hr_pre: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“You look like the floor is tilting.”' },
      { t: 'c', o: [
        { l: '“It is.”', j: 'ch8_hr_tilt' },
        { l: '“I’ll manage.”', j: 'ch8_hr_manage' },
        { l: '“If things go wrong today...”', req: s => !s.flags?.hr_crisis_support, j: 'ch8_hr_wrong' }
      ]}
    ]
  },

  ch8_hr_tilt: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Breathe. One meeting at a time.”' },
      { t: 'fx', fx: { aff: { hr: 4 }, stress: -5, trust: { hr: 2 } } },
      { t: 'jump', j: 'ch8_hr_door' }
    ]
  },

  ch8_hr_manage: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“I know you will. Still—my door stays open after.”' },
      { t: 'fx', fx: { aff: { hr: 3 }, trust: { hr: 2 } } },
      { t: 'jump', j: 'ch8_hr_door' }
    ]
  },

  ch8_hr_wrong: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then come find me. Immediately. No pride.”' },
      { t: 'fx', fx: { flags: { hr_crisis_support: true }, aff: { hr: 5 }, trust: { hr: 4 } } },
      { t: 'l', w: 'hr', x: '“I’ll be in this room.”' },
      { t: 'jump', j: 'ch8_hr_door' }
    ]
  },

  // ---------- PANTRY ----------
  ch8_breakroom: {
    who: null,
    episode: 'ch8',
    location: 'pantry',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The room is empty. Even the coffee machine feels quieter.' },
      { t: 'c', o: [
        { l: 'Coffee', j: 'ch8_coffee' },
        { l: 'Water', j: 'ch8_water' },
        { l: 'Sit for thirty seconds', j: 'ch8_sit' },
        { l: 'Leave', j: 'ch8_office' }
      ]}
    ]
  },

  ch8_coffee: {
    who: null,
    episode: 'ch8',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'coffee', energy: 10, stress: -2 } },
      { t: 'jump', j: 'ch8_breakroom' }
    ]
  },

  ch8_water: {
    who: null,
    episode: 'ch8',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'water', energy: 3 } },
      { t: 'jump', j: 'ch8_breakroom' }
    ]
  },

  ch8_sit: {
    who: null,
    episode: 'ch8',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { stress: -4 } },
      { t: 'jump', j: 'ch8_breakroom' }
    ]
  },

  // ---------- ALL-HANDS – CLIMAX SETUP ----------
  ch8_allhands_enter: {
    who: null,
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The large conference room is already half full. Nusrat stands near the front. Riya is already seated.' },
      { t: 'fx', fx: { flags: { in_allhands: true }, stress: 6 } },
      { t: 'c', o: [
        { l: 'Take a seat near the middle', j: 'ch8_allhands_middle' },
        { l: 'Sit near the back', j: 'ch8_allhands_back' },
        { l: 'Sit closer to the front', j: 'ch8_allhands_front' }
      ]}
    ]
  },

  ch8_allhands_middle: {
    who: null,
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You take a middle seat. The room fills. Nusrat begins.' },
      { t: 'fx', fx: { flags: { seat_middle: true } } },
      { t: 'jump', j: 'ch8_allhands_start' }
    ]
  },

  ch8_allhands_back: {
    who: null,
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You sit near the back. Easier to watch. Harder to be watched.' },
      { t: 'fx', fx: { flags: { seat_back: true }, stress: -2 } },
      { t: 'jump', j: 'ch8_allhands_start' }
    ]
  },

  ch8_allhands_front: {
    who: null,
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You sit closer to the front. Nusrat’s eyes pass over you once.' },
      { t: 'fx', fx: { flags: { seat_front: true }, stress: 3 } },
      { t: 'jump', j: 'ch8_allhands_start' }
    ]
  },

  ch8_allhands_start: {
    who: 'boss',
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“The client deck is final. We walk through it once. Questions after.”' },
      { t: 'n', x: 'The lights dim. The first slide appears.' },
      { t: 'fx', fx: { flags: { presentation_live: true } } },
      { t: 'jump', j: 'ch8_allhands_mid' }
    ]
  },

  ch8_allhands_mid: {
    who: null,
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The narrative holds. A few heads nod. Someone near the side of the room glances at you, then away.' },
      { t: 'fx', fx: { stress: 4, suspicion: 2 } },
      { t: 'c', o: [
        { l: 'Keep your face still', j: 'ch8_allhands_hold' },
        { l: 'Look for Riya’s reaction', j: 'ch8_allhands_alex' },
        { l: 'Watch Nusrat', j: 'ch8_allhands_morgan' }
      ]}
    ]
  },

  ch8_allhands_hold: {
    who: null,
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You keep your expression neutral. The slides continue.' },
      { t: 'fx', fx: { stress: 2 } },
      { t: 'jump', j: 'ch8_allhands_end' }
    ]
  },

  ch8_allhands_alex: {
    who: 'rival',
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya’s face is unreadable. One brief glance in your direction, then back to the screen.' },
      { t: 'fx', fx: { flags: { saw_alex_glance: true } } },
      { t: 'jump', j: 'ch8_allhands_end' }
    ]
  },

  ch8_allhands_morgan: {
    who: 'boss',
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Nusrat’s delivery is precise. No wasted words. When the final slide lands, the room is quiet for a beat.' },
      { t: 'fx', fx: { flags: { watched_morgan: true } } },
      { t: 'jump', j: 'ch8_allhands_end' }
    ]
  },

  ch8_allhands_end: {
    who: 'boss',
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Questions.”' },
      { t: 'n', x: 'A few technical questions. None land on you directly. The meeting ends.' },
      { t: 'fx', fx: { flags: { allhands_done: true }, main: 8, stress: -3 } },
      { t: 'l', w: 'boss', x: '“That’s all. Back to work.”' },
      { t: 'jump', j: 'ch8_post_allhands' }
    ]
  },

  // ---------- POST ALL-HANDS – FORCED CHOICES ----------
  ch8_post_allhands: {
    who: null,
    episode: 'ch8',
    location: 'conf',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'People file out. The air is lighter for most of them. Not for you.' },
      { t: 'fx', fx: { flags: { post_allhands: true } } },
      { t: 'c', o: [
        { l: 'Find Riya', j: 'ch8_rival_post' },
        { l: 'Find Nusrat', j: 'ch8_boss_post' },
        { l: 'Find Sadia', j: 'ch8_hr_post' },
        { l: 'Go straight to your desk', j: 'ch8_desk_post' }
      ]}
    ]
  },

  ch8_desk_post: {
    who: null,
    episode: 'ch8',
    location: 'desk',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Your desk is quiet. The adrenaline is still high.' },
      { t: 'fx', fx: { stress: 3 } },
      { t: 'c', o: [
        { l: 'Stay and recover', j: 'ch8_recover' },
        { l: 'Go find someone', j: 'ch8_post_allhands' }
      ]}
    ]
  },

  ch8_recover: {
    who: null,
    episode: 'ch8',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You sit. The shaking in your hands slows.' },
      { t: 'fx', fx: { stress: -6, energy: 3 } },
      { t: 'jump', j: 'ch8_evening_gate' }
    ]
  },

  // ---------- POST CONVERSATIONS ----------
  ch8_rival_post: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“You survived.”' },
      { t: 'c', o: [
        { l: '“Barely.”', j: 'ch8_rival_barely' },
        { l: '“We still need to talk.”', req: s => Boolean(s.flags?.rival_crisis_invite), j: 'ch8_rival_crisis' },
        { l: '“Later.”', j: 'ch8_evening_gate' }
      ]}
    ]
  },

  ch8_rival_barely: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Barely is still standing. Don’t push it.”' },
      { t: 'fx', fx: { aff: { rival: 3 } } },
      { t: 'jump', j: 'ch8_evening_gate' }
    ]
  },

  ch8_rival_crisis: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Not here. After the floor clears. If you still want to.”' },
      { t: 'fx', fx: { flags: { rival_crisis_confirmed: true } } },
      { t: 'jump', j: 'ch8_evening_gate' }
    ]
  },

  ch8_boss_post: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“The deck held. That is what mattered today.”' },
      { t: 'c', o: [
        { l: '“Thank you.”', j: 'ch8_boss_thanks' },
        { l: '“About the other things...”', req: s => Boolean(s.flags?.boss_crisis_invite), j: 'ch8_boss_crisis' },
        { l: '“That’s all.”', j: 'ch8_evening_gate' }
      ]}
    ]
  },

  ch8_boss_thanks: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Don’t thank me. Do the next thing cleanly.”' },
      { t: 'fx', fx: { aff: { boss: 2 } } },
      { t: 'jump', j: 'ch8_evening_gate' }
    ]
  },

  ch8_boss_crisis: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“After the floor clears. Door closed. Or not at all.”' },
      { t: 'fx', fx: { flags: { boss_crisis_confirmed: true } } },
      { t: 'jump', j: 'ch8_evening_gate' }
    ]
  },

  ch8_hr_post: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“You made it through.”' },
      { t: 'c', o: [
        { l: '“It was close.”', j: 'ch8_hr_close' },
        { l: '“I might need the door later.”', req: s => Boolean(s.flags?.hr_crisis_support), j: 'ch8_hr_crisis' },
        { l: '“I’m okay for now.”', j: 'ch8_evening_gate' }
      ]}
    ]
  },

  ch8_hr_close: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Close still counts. Come back if it spikes.”' },
      { t: 'fx', fx: { aff: { hr: 4 }, stress: -4 } },
      { t: 'jump', j: 'ch8_evening_gate' }
    ]
  },

  ch8_hr_crisis: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“I’ll be here. No appointment needed.”' },
      { t: 'fx', fx: { flags: { hr_crisis_confirmed: true }, trust: { hr: 3 } } },
      { t: 'jump', j: 'ch8_evening_gate' }
    ]
  },

  // ---------- EVENING GATE – CRISIS BRANCH ----------
  ch8_evening_gate: {
    who: null,
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'action', slot: 3 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The floor empties faster than usual. The building feels larger and quieter.' },
      { t: 'fx', fx: { flags: { evening_ch8: true }, main: 8 } },
      { t: 'c', o: [
        { l: 'Nusrat’s office', req: s => Boolean(s.flags?.boss_crisis_confirmed), j: 'ch8_boss_crisis_start' },
        { l: 'Riya’s desk', req: s => Boolean(s.flags?.rival_crisis_confirmed), j: 'ch8_rival_crisis_start' },
        { l: 'HR', req: s => Boolean(s.flags?.hr_crisis_confirmed), j: 'ch8_hr_crisis_start' },
        { l: 'Check exhaustion (if Stress ≥ 80)', req: s => s.stress >= 80, j: 'ch8_loss_burnout' },
        { l: 'Check rumors (if Suspicion ≥ 70)', req: s => s.suspicion >= 70, j: 'ch8_loss_exposed' },
        { l: 'Just go home', j: 'ch8_home_alone' }
      ]}
    ]
  },

  // ============================================================
  // BOSS CRISIS PATH (possible confrontation / intimate under pressure)
  // ============================================================
  ch8_boss_crisis_start: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The door closes. City light only. Nusrat looks more tired than usual.' },
      { t: 'l', w: 'boss', x: '“The presentation held. That is the only thing that mattered today.”' },
      { t: 'l', w: 'boss', x: '“Everything else is still your choice. If you want to stop, we stop. If you want to talk, we talk.”' },
      { t: 'c', o: [
        { l: '“I want to stay.”', j: 'ch8_boss_crisis_consent' },
        { l: '“I just needed to see you.”', j: 'ch8_boss_crisis_talk' },
        { l: '“I should go.”', j: 'ch8_boss_crisis_decline' }
      ]}
    ]
  },

  ch8_boss_crisis_decline: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Understood. Go home.”' },
      { t: 'fx', fx: { flags: { boss_crisis_declined: true }, aff: { boss: 1 } } },
      { t: 'jump', j: 'ch8_home_alone' }
    ]
  },

  ch8_boss_crisis_talk: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we talk. Briefly.”' },
      { t: 'fx', fx: { stress: -5, trust: { boss: 2 }, flags: { boss_crisis_talkonly: true } } },
      { t: 'l', w: 'boss', x: '“The lines are still yours to draw. Tomorrow included.”' },
      { t: 'jump', j: 'ch8_home_alone' }
    ]
  },

  ch8_boss_crisis_consent: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we are clear.”' },
      { t: 'fx', fx: { flags: { boss_crisis_consent: true } } },
      { t: 'jump', j: 'ch8_boss_crisis_protection' }
    ]
  },

  ch8_boss_crisis_protection: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Carefully or not at all. Especially tonight.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch8_boss_crisis' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch8_boss_crisis_risk' },
        { l: 'Stop', j: 'ch8_boss_crisis_stop' }
      ]}
    ]
  },

  ch8_boss_crisis_stop: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Stopped. Go home.”' },
      { t: 'fx', fx: { flags: { boss_crisis_stopped: true }, stress: -3 } },
      { t: 'jump', j: 'ch8_home_alone' }
    ]
  },

  ch8_boss_crisis_risk: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“You understand.”' },
      { t: 'c', o: [
        { l: 'Continue', j: 'ch8_boss_crisis' },
        { l: 'Stop', j: 'ch8_boss_crisis_stop' }
      ]}
    ]
  },

  ch8_boss_crisis: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The pressure of the day is still in the room. Nusrat’s hands remain precise, checking, waiting.' },
      { t: 'n', x: 'Breath shared. Heat that does not demand. The city stays distant.' },
      { t: 'fx', fx: { aff: { boss: 7 }, trust: { boss: 4 }, stress: -9, flags: { boss_intimate_5: true, bossRound2: true, bossBond: true }, gallery: 'G_boss2' } },
      { t: 'media', asset: 'G_boss2' },
      { t: 'jump', j: 'ch8_boss_crisis_after' }
    ]
  },

  ch8_boss_crisis_after: {
    who: 'boss',
    episode: 'ch8',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Water is offered. A quiet minute is given without request.' },
      { t: 'l', w: 'boss', x: '“Recover. Then go home. Tomorrow is still a workday.”' },
      { t: 'fx', fx: { energy: 4, stress: -6, flags: { boss_aftercare_5: true } } },
      { t: 'jump', j: 'ch8_day8_end' }
    ]
  },

  // ============================================================
  // RIVAL CRISIS PATH
  // ============================================================
  ch8_rival_crisis_start: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya’s lamp is the only light left.' },
      { t: 'l', w: 'rival', x: '“You’re still here.”' },
      { t: 'l', w: 'rival', x: '“Say what you need. Or leave. I’m not going to force the conversation.”' },
      { t: 'c', o: [
        { l: '“I want more.”', j: 'ch8_rival_crisis_consent' },
        { l: '“Just sit with me.”', j: 'ch8_rival_crisis_sit' },
        { l: '“I should go.”', j: 'ch8_rival_crisis_decline' }
      ]}
    ]
  },

  ch8_rival_crisis_decline: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Then go.”' },
      { t: 'fx', fx: { flags: { rival_crisis_declined: true } } },
      { t: 'jump', j: 'ch8_home_alone' }
    ]
  },

  ch8_rival_crisis_sit: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Fine. We sit.”' },
      { t: 'fx', fx: { stress: -5, trust: { rival: 2 }, flags: { rival_crisis_sitonly: true } } },
      { t: 'jump', j: 'ch8_home_alone' }
    ]
  },

  ch8_rival_crisis_consent: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Clear.”' },
      { t: 'fx', fx: { flags: { rival_crisis_consent: true } } },
      { t: 'jump', j: 'ch8_rival_crisis_protection' }
    ]
  },

  ch8_rival_crisis_protection: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Smart or stop.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch8_rival_crisis' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch8_rival_crisis_risk' },
        { l: 'Stop', j: 'ch8_rival_crisis_stop' }
      ]}
    ]
  },

  ch8_rival_crisis_stop: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Stopped.”' },
      { t: 'fx', fx: { flags: { rival_crisis_stopped: true } } },
      { t: 'jump', j: 'ch8_home_alone' }
    ]
  },

  ch8_rival_crisis_risk: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch8_rival_crisis' },
        { l: 'No', j: 'ch8_rival_crisis_stop' }
      ]}
    ]
  },

  ch8_rival_crisis: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya is quieter under the day’s pressure. Heat without performance. A steady hand.' },
      { t: 'n', x: 'Breath shared. The empty floor stays empty.' },
      { t: 'fx', fx: { aff: { rival: 8 }, trust: { rival: 4 }, stress: -8, flags: { rival_intimate_5: true, rivalBond: true }, gallery: 'G_rival' } },
      { t: 'media', asset: 'G_rival' },
      { t: 'jump', j: 'ch8_rival_crisis_after' }
    ]
  },

  ch8_rival_crisis_after: {
    who: 'rival',
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“You okay?”' },
      { t: 'fx', fx: { energy: 3, stress: -5, flags: { rival_aftercare_5: true } } },
      { t: 'l', w: 'rival', x: '“Don’t make tomorrow stranger than it already is.”' },
      { t: 'jump', j: 'ch8_day8_end' }
    ]
  },

  // ============================================================
  // HR CRISIS PATH
  // ============================================================
  ch8_hr_crisis_start: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia’s office is dim and quiet. The door closes behind you.' },
      { t: 'l', w: 'hr', x: '“You made it.”' },
      { t: 'l', w: 'hr', x: '“We can stop at any second. Including this one.”' },
      { t: 'c', o: [
        { l: '“I want to stay.”', j: 'ch8_hr_crisis_consent' },
        { l: '“Just sit with me.”', j: 'ch8_hr_crisis_sit' },
        { l: '“I should go.”', j: 'ch8_hr_crisis_decline' }
      ]}
    ]
  },

  ch8_hr_crisis_decline: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Okay. Truly okay.”' },
      { t: 'fx', fx: { flags: { hr_crisis_declined: true }, aff: { hr: 2 } } },
      { t: 'jump', j: 'ch8_home_alone' }
    ]
  },

  ch8_hr_crisis_sit: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we sit. Nothing more.”' },
      { t: 'fx', fx: { stress: -8, trust: { hr: 3 }, flags: { hr_crisis_sitonly: true } } },
      { t: 'jump', j: 'ch8_home_alone' }
    ]
  },

  ch8_hr_crisis_consent: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Come here.”' },
      { t: 'fx', fx: { flags: { hr_crisis_consent: true } } },
      { t: 'jump', j: 'ch8_hr_crisis_protection' }
    ]
  },

  ch8_hr_crisis_protection: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Safe. Always.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch8_hr_crisis' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch8_hr_crisis_risk' },
        { l: 'Stop', j: 'ch8_hr_crisis_stop' }
      ]}
    ]
  },

  ch8_hr_crisis_stop: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we stop. I’m still glad you came.”' },
      { t: 'fx', fx: { flags: { hr_crisis_stopped: true }, aff: { hr: 3 } } },
      { t: 'jump', j: 'ch8_home_alone' }
    ]
  },

  ch8_hr_crisis_risk: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“You’re sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch8_hr_crisis' },
        { l: 'No', j: 'ch8_hr_crisis_stop' }
      ]}
    ]
  },

  ch8_hr_crisis: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia remains gentle and fully present even under the day’s weight. Every movement still asks.' },
      { t: 'n', x: 'Soft sounds. Shared breath. The office feels far away.' },
      { t: 'fx', fx: { aff: { hr: 9 }, trust: { hr: 6 }, stress: -10, flags: { hr_intimate_5: true, hrBond: true }, gallery: 'G_hr' } },
      { t: 'media', asset: 'G_hr' },
      { t: 'jump', j: 'ch8_hr_crisis_after' }
    ]
  },

  ch8_hr_crisis_after: {
    who: 'hr',
    episode: 'ch8',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Stay a little. Just breathe.”' },
      { t: 'n', x: 'A slow hand on your back.' },
      { t: 'fx', fx: { energy: 5, stress: -8, flags: { hr_aftercare_5: true } } },
      { t: 'l', w: 'hr', x: '“You still set every boundary. Tomorrow included.”' },
      { t: 'jump', j: 'ch8_day8_end' }
    ]
  },

  // ---------- HOME ALONE / HARD LOSS PRESSURE ----------
  ch8_home_alone: {
    who: null,
    episode: 'ch8',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You leave the building. The night is quiet. The all-hands is over. The private lines are not.' },
      { t: 'fx', fx: { flags: { ch8_no_crisis: true } } },
      { t: 'jump', j: 'ch8_day8_end' }
    ]
  },

  // ---------- HARD LOSS CHECKS (reachable) ----------
  ch8_loss_burnout: {
    who: null,
    episode: 'ch8',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The exhaustion finally wins. You cannot force another day like this.' },
      { t: 'fx', fx: { flags: { loss_burnout: true }, log: 'Hard loss: burned out.' } },
      { t: 'end' }
    ]
  },

  ch8_loss_exposed: {
    who: null,
    episode: 'ch8',
    location: 'open',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The looks have become conversations. The private lines are no longer private.' },
      { t: 'fx', fx: { flags: { loss_exposed: true }, log: 'Hard loss: exposed.' } },
      { t: 'end' }
    ]
  },

  // ---------- END OF DAY 8 ----------
  ch8_day8_end: {
    who: null,
    episode: 'ch8',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The all-hands is behind you. The consequences are not.' },
      { t: 'fx', fx: { flags: { ch8_complete: true }, main: 8, energy: 80, stress: -4, log: 'Day 8: all-hands survived. Crisis paths resolved or declined.' } },
      { t: 'end' }
    ]
  }
};
