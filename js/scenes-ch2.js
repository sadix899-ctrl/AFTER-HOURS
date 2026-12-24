// ============================================================
// CHAPTER 2 – SETTLING IN
// episode: 'ch2'
// Main flag progressed: main = 2
// Focus: first real task, affinity gains, simple gifts, more events
// ============================================================

export const SCENES_CH2 = {
  ch2_exit: {
    who: null,
    steps: [{ t: 'end' }]
  },

  // ---------- DAY 2 START ----------
  ch2_day2_start: {
    who: null,
    episode: 'ch2',
    location: 'lobby',
    trigger: { type: 'dayStart', day: 2 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Morning light cuts across the floor. Your badge is already by the door.' },
      { t: 'n', x: 'The client deck is due Friday. Today is the real start.' },
      { t: 'fx', fx: { energy: 85, stress: 8, flags: { day2: true } } },
      { t: 'c', o: [
        { l: 'Leave for the office', j: 'ch2_lobby' },
        { l: 'Go straight to the Ninth Floor Map', j: 'ch2_exit' }
      ]}
    ]
  },

  ch2_lobby: {
    who: null,
    episode: 'ch2',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The lobby is already busy. Someone waves from the security desk.' },
      { t: 'c', o: [
        { l: 'Take the elevator up', j: 'ch2_elevator' },
        { l: 'Check the notice board', j: 'ch2_notice' },
        { l: 'Return to Floor Map', j: 'ch2_exit' }
      ]}
    ]
  },

  ch2_notice: {
    who: null,
    episode: 'ch2',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'A printed note: “Team lunch Friday – optional. Sign up by Thursday.”' },
      { t: 'fx', fx: { flags: { saw_lunch_note: true } } },
      { t: 'jump', j: 'ch2_lobby' }
    ]
  },

  ch2_elevator: {
    who: null,
    episode: 'ch2',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Soft jazz again. The same playlist as yesterday.' },
      { t: 'c', o: [
        { l: 'Open office floor', j: 'ch2_office' },
        { l: 'Nusrat’s office', j: 'ch2_boss_door' },
        { l: 'HR office', j: 'ch2_hr_door' },
        { l: 'Pantry', j: 'ch2_breakroom' },
        { l: 'Return to Floor Map', j: 'ch2_exit' }
      ]}
    ]
  },

  // ---------- OFFICE & TASK ----------
  ch2_office: {
    who: null,
    episode: 'ch2',
    location: 'open',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Keyboards are already clicking. Riya is at a standing desk, headphones on.' },
      { t: 'fx', fx: { flags: { visited_office_d2: true } } },
      { t: 'c', o: [
        { l: 'Go to your desk', j: 'ch2_desk' },
        { l: 'Talk to Riya', j: 'ch2_rival_talk' },
        { l: 'Look for Sadia', j: 'ch2_hr_door' },
        { l: 'Pantry', j: 'ch2_breakroom' },
        { l: 'Elevator', j: 'ch2_elevator' }
      ]}
    ]
  },

  ch2_desk: {
    who: null,
    episode: 'ch2',
    location: 'desk',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Your monitor is already on. A shared folder link sits in your inbox: “ClientDeck_Raw”.' },
      { t: 'c', o: [
        { l: 'Open the folder and start working', j: 'ch2_work_start' },
        { l: 'Message Riya about the data', j: 'ch2_msg_rival' },
        { l: 'Give Riya an extra coffee', req: (s) => (s.inv?.coffee || 0) > 0 && !s.flags?.gifted_rival_coffee, j: 'ch2_rival_gift_coffee' },
        { l: 'Stand up and walk around', j: 'ch2_office' },
        { l: 'Return to Floor Map', j: 'ch2_exit' }
      ]}
    ]
  },

  ch2_work_start: {
    who: null,
    episode: 'ch2',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Rows of numbers. Charts that need rewriting. The narrative is thin.' },
      { t: 'fx', fx: { energy: -12, stress: 6, flags: { started_deck: true } } },
      { t: 'n', x: 'You clean three slides before your focus dips.' },
      { t: 'c', o: [
        { l: 'Keep pushing', j: 'ch2_work_push' },
        { l: 'Take a short break', j: 'ch2_breakroom' },
        { l: 'Ask someone for input', j: 'ch2_office' }
      ]}
    ]
  },

  ch2_work_push: {
    who: null,
    episode: 'ch2',
    location: 'desk',
    trigger: { type: 'action' },
    requires: { flags: { started_deck: true } },
    once: false,
    steps: [
      { t: 'n', x: 'You force another hour. The storyline starts to tighten.' },
      { t: 'fx', fx: { energy: -15, stress: 8, flags: { deck_progress: true }, main: 2, log: 'Day 2: pushed through the client deck narrative.' } },
      { t: 'n', x: 'A small sense of progress settles in.' },
      { t: 'c', o: [
        { l: 'Wrap up Day 2 in the lobby', j: 'ch2_day2_end' },
        { l: 'Back to your desk', j: 'ch2_desk' }
      ]}
    ]
  },

  ch2_msg_rival: {
    who: 'rival',
    episode: 'ch2',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You send a short message: “Got the raw data. Anything I should prioritize?”' },
      { t: 'n', x: 'Three minutes later a reply appears.' },
      { t: 'l', w: 'rival', x: '“Slides 4–7 are messy. Fix the narrative first. Don’t touch the formulas.”' },
      { t: 'fx', fx: { aff: { rival: 3 }, flags: { got_rival_tip: true } } },
      { t: 'jump', j: 'ch2_desk' }
    ]
  },

  // ---------- RIVAL INTERACTIONS ----------
  ch2_rival_talk: {
    who: 'rival',
    episode: 'ch2',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“You look less lost today.”' },
      { t: 'c', o: [
        { l: '“Trying.”', j: 'ch2_rival_try' },
        { l: '“The data is rough.”', j: 'ch2_rival_data' },
        { l: '“Any advice on Nusrat?”', j: 'ch2_rival_boss_advice' },
        { l: '“Just passing through.”', j: 'ch2_office' }
      ]}
    ]
  },

  ch2_rival_try: {
    who: 'rival',
    episode: 'ch2',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“Good. Trying is the minimum.”' },
      { t: 'fx', fx: { aff: { rival: 2 } } },
      { t: 'l', w: 'rival', x: '“Don’t wait for praise. It comes late here.”' },
      { t: 'jump', j: 'ch2_office' }
    ]
  },

  ch2_rival_data: {
    who: 'rival',
    episode: 'ch2',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“It’s always rough. That’s why they hired you.”' },
      { t: 'fx', fx: { aff: { rival: 3 } } },
      { t: 'l', w: 'rival', x: '“If you get stuck on the storyline, ask. Once.”' },
      { t: 'jump', j: 'ch2_office' }
    ]
  },

  ch2_rival_boss_advice: {
    who: 'rival',
    episode: 'ch2',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Nusrat hates long emails. Short updates. Numbers first.”' },
      { t: 'fx', fx: { aff: { rival: 4 }, flags: { rival_boss_tip: true } } },
      { t: 'l', w: 'rival', x: '“And never surprise her in a meeting.”' },
      { t: 'jump', j: 'ch2_office' }
    ]
  },

  ch2_rival_gift_coffee: {
    who: 'rival',
    episode: 'ch2',
    location: 'open',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You hold out the extra coffee you made.' },
      { t: 'l', w: 'rival', x: '“...You’re giving me coffee?”' },
      { t: 'c', o: [
        { l: '“Looked like you needed it.”', j: 'ch2_rival_gift_accept' },
        { l: '“Never mind.”', j: 'ch2_office' }
      ]}
    ]
  },

  ch2_rival_gift_accept: {
    who: 'rival',
    episode: 'ch2',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Dark roast. Correct choice.”' },
      { t: 'fx', fx: { removeItem: 'coffee', aff: { rival: 8 }, flags: { gifted_rival_coffee: true } } },
      { t: 'l', w: 'rival', x: '“Don’t make it a habit. I might start expecting it.”' },
      { t: 'jump', j: 'ch2_office' }
    ]
  },

  // ---------- BOSS INTERACTIONS ----------
  ch2_boss_door: {
    who: null,
    episode: 'ch2',
    location: 'boss',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The door is closed this time. A thin strip of light shows underneath.' },
      { t: 'c', o: [
        { l: 'Knock', j: 'ch2_boss_knock' },
        { l: 'Leave it', j: 'ch2_elevator' }
      ]}
    ]
  },

  ch2_boss_knock: {
    who: 'boss',
    episode: 'ch2',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Enter.”' },
      { t: 'n', x: 'Nusrat looks up from a tablet. Expression unreadable.' },
      { t: 'c', o: [
        { l: 'Give a short progress update', j: 'ch2_boss_update' },
        { l: 'Ask about expectations', j: 'ch2_boss_expect' },
        { l: 'Just checking in', j: 'ch2_boss_check' },
        { l: '“Sorry, wrong time.”', j: 'ch2_elevator' }
      ]}
    ]
  },

  ch2_boss_update: {
    who: 'boss',
    episode: 'ch2',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“How many slides cleaned?”' },
      { t: 'c', o: [
        { l: '“Three solid ones so far.”', fx: { aff: { boss: 4 } }, j: 'ch2_boss_update_ok' },
        { l: '“Still mapping the story.”', fx: { aff: { boss: 2 } }, j: 'ch2_boss_update_ok' }
      ]}
    ]
  },

  ch2_boss_update_ok: {
    who: 'boss',
    episode: 'ch2',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Keep the pace. I want a draft outline by tomorrow evening.”' },
      { t: 'fx', fx: { flags: { boss_wants_outline: true }, main: 2 } },
      { t: 'l', w: 'boss', x: '“Anything else?”' },
      { t: 'c', o: [
        { l: '“That’s all.”', j: 'ch2_elevator' },
        { l: '“Any preferred tone for the deck?”', j: 'ch2_boss_tone' }
      ]}
    ]
  },

  ch2_boss_tone: {
    who: 'boss',
    episode: 'ch2',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Clear. Confident. No fluff. The client is tired of fluff.”' },
      { t: 'fx', fx: { aff: { boss: 3 }, flags: { know_tone: true } } },
      { t: 'jump', j: 'ch2_elevator' }
    ]
  },

  ch2_boss_expect: {
    who: 'boss',
    episode: 'ch2',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“I expect the work done before I have to ask twice.”' },
      { t: 'fx', fx: { aff: { boss: 2 } } },
      { t: 'l', w: 'boss', x: '“That is the entire expectation.”' },
      { t: 'jump', j: 'ch2_elevator' }
    ]
  },

  ch2_boss_check: {
    who: 'boss',
    episode: 'ch2',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Noted. Back to it.”' },
      { t: 'fx', fx: { aff: { boss: 1 } } },
      { t: 'jump', j: 'ch2_elevator' }
    ]
  },

  // ---------- HR INTERACTIONS ----------
  ch2_hr_door: {
    who: null,
    episode: 'ch2',
    location: 'hr',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Sadia’s door is open. Soft music plays at low volume.' },
      { t: 'c', o: [
        { l: 'Step in', j: 'ch2_hr_talk' },
        { l: 'Take a mint from the bowl', req: (s) => !s.flags?.got_hr_mints, j: 'ch2_hr_gift_mint' },
        { l: 'Leave', j: 'ch2_elevator' }
      ]}
    ]
  },

  ch2_hr_talk: {
    who: 'hr',
    episode: 'ch2',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Hey. Second day. How’s the head?”' },
      { t: 'c', o: [
        { l: '“Still spinning a little.”', j: 'ch2_hr_spin' },
        { l: '“Better than yesterday.”', j: 'ch2_hr_better' },
        { l: '“The deck is intense.”', j: 'ch2_hr_deck' },
        { l: '“Just saying hi.”', j: 'ch2_hr_hi' }
      ]}
    ]
  },

  ch2_hr_spin: {
    who: 'hr',
    episode: 'ch2',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“That means you’re actually absorbing things. It settles.”' },
      { t: 'fx', fx: { aff: { hr: 4 }, stress: -4, trust: { hr: 3 } } },
      { t: 'l', w: 'hr', x: '“Drink water. Seriously.”' },
      { t: 'jump', j: 'ch2_hr_door' }
    ]
  },

  ch2_hr_better: {
    who: 'hr',
    episode: 'ch2',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Good. That’s the direction we want.”' },
      { t: 'fx', fx: { aff: { hr: 3 }, trust: { hr: 2 } } },
      { t: 'l', w: 'hr', x: '“If it dips again, you know where I am.”' },
      { t: 'jump', j: 'ch2_hr_door' }
    ]
  },

  ch2_hr_deck: {
    who: 'hr',
    episode: 'ch2',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Nusrat’s decks are always intense. You’re not imagining it.”' },
      { t: 'fx', fx: { aff: { hr: 5 }, stress: -3 } },
      { t: 'l', w: 'hr', x: '“Pace yourself. No one wins points for burning out on day two.”' },
      { t: 'jump', j: 'ch2_hr_door' }
    ]
  },

  ch2_hr_hi: {
    who: 'hr',
    episode: 'ch2',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Hi is always welcome.”' },
      { t: 'fx', fx: { aff: { hr: 2 } } },
      { t: 'jump', j: 'ch2_hr_door' }
    ]
  },

  ch2_hr_gift_mint: {
    who: 'hr',
    episode: 'ch2',
    location: 'hr',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia holds out the mint bowl.' },
      { t: 'l', w: 'hr', x: '“Take two. They’re better than they look.”' },
      { t: 'fx', fx: { item: 'mints', aff: { hr: 3 }, stress: -2, flags: { got_hr_mints: true } } },
      { t: 'l', w: 'hr', x: '“Small things help on long days.”' },
      { t: 'jump', j: 'ch2_hr_door' }
    ]
  },

  // ---------- PANTRY + MORE EVENTS ----------
  ch2_breakroom: {
    who: null,
    episode: 'ch2',
    location: 'pantry',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The coffee machine is already warm. Someone left a clean mug out.' },
      { t: 'c', o: [
        { l: 'Make coffee', j: 'ch2_make_coffee' },
        { l: 'Grab water', j: 'ch2_grab_water' },
        { l: 'Sit for a minute', j: 'ch2_break_sit' },
        { l: 'Check the snack cabinet', req: (s) => !s.flags?.found_snacks, j: 'ch2_snack' },
        { l: 'Leave', j: 'ch2_office' }
      ]}
    ]
  },

  ch2_make_coffee: {
    who: null,
    episode: 'ch2',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Dark roast again. The smell fills the small room.' },
      { t: 'fx', fx: { item: 'coffee', energy: 12, stress: -4 } },
      { t: 'jump', j: 'ch2_breakroom' }
    ]
  },

  ch2_grab_water: {
    who: null,
    episode: 'ch2',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Cold bottle. Condensation runs down your hand.' },
      { t: 'fx', fx: { item: 'water', energy: 4 } },
      { t: 'jump', j: 'ch2_breakroom' }
    ]
  },

  ch2_break_sit: {
    who: null,
    episode: 'ch2',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'You sit. The quiet is brief but useful.' },
      { t: 'fx', fx: { stress: -7, energy: 3 } },
      { t: 'jump', j: 'ch2_breakroom' }
    ]
  },

  ch2_snack: {
    who: null,
    episode: 'ch2',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Top cabinet. A half-open box of decent cookies.' },
      { t: 'fx', fx: { item: 'cookies', energy: 6, stress: -2, flags: { found_snacks: true } } },
      { t: 'n', x: 'Sadia wasn’t lying.' },
      { t: 'jump', j: 'ch2_breakroom' }
    ]
  },

  ch2_event_lunch: {
    who: 'hr',
    episode: 'ch2',
    location: 'pantry',
    trigger: { type: 'enter', chance: 0.3 },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'A labeled container sits in the fridge: “Help yourself – Sadia”.' },
      { t: 'c', o: [
        { l: 'Take a small portion', fx: { energy: 10, aff: { hr: 2 } }, j: 'ch2_breakroom' },
        { l: 'Leave it', j: 'ch2_breakroom' }
      ]}
    ]
  },

  ch2_event_rival_stretch: {
    who: 'rival',
    episode: 'ch2',
    location: 'open',
    trigger: { type: 'enter', chance: 0.25 },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Riya is rolling her shoulders, eyes closed for a second.' },
      { t: 'l', w: 'rival', x: '“If you’re going to stare, at least bring coffee next time.”' },
      { t: 'fx', fx: { aff: { rival: 2 } } },
      { t: 'c', o: [
        { l: '“Rough morning?”', j: 'ch2_rival_rough' },
        { l: 'Keep walking', j: 'ch2_office' }
      ]}
    ]
  },

  ch2_rival_rough: {
    who: 'rival',
    episode: 'ch2',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Every morning is rough. That’s the job.”' },
      { t: 'fx', fx: { aff: { rival: 3 } } },
      { t: 'l', w: 'rival', x: '“You’re still standing. That’s something.”' },
      { t: 'jump', j: 'ch2_office' }
    ]
  },

  // ---------- AFTERNOON / SLOT PRESSURE ----------
  ch2_afternoon_check: {
    who: null,
    episode: 'ch2',
    location: 'desk',
    trigger: { type: 'action', slot: 2 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The light outside has shifted. Afternoon already.' },
      { t: 'n', x: 'You still need more slides before the outline is real.' },
      { t: 'fx', fx: { stress: 5, flags: { afternoon_d2: true } } },
      { t: 'c', o: [
        { l: 'Push through the next block', j: 'ch2_work_push' },
        { l: 'Go ask Riya one focused question', j: 'ch2_rival_talk' },
        { l: 'Step out for air', j: 'ch2_breakroom' }
      ]}
    ]
  },

  // ---------- END OF DAY 2 ----------
  ch2_day2_end: {
    who: null,
    episode: 'ch2',
    location: 'lobby',
    trigger: { type: 'action', slot: 3 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Most monitors are dark. The building feels larger when it’s empty.' },
      { t: 'n', x: 'You have a rough outline. It isn’t good yet, but it exists.' },
      { t: 'fx', fx: { flags: { ch2_complete: true }, main: 2, log: 'Day 2: first real progress on the client deck.' } },
      { t: 'c', o: [
        { l: 'Go home', j: 'ch2_home' }
      ]}
    ]
  },

  ch2_home: {
    who: null,
    episode: 'ch2',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You drop your bag by the door. Shoulders ache in a useful way.' },
      { t: 'n', x: 'Tomorrow the outline has to become something Nusrat will accept.' },
      { t: 'fx', fx: { energy: 100, stress: -12, flags: { ch2_complete: true } } },
      { t: 'end' }
    ]
  }
};
