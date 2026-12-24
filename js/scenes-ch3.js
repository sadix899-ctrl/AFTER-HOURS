// ============================================================
// CHAPTER 3 – TENSION
// episode: 'ch3'
// Main flag progressed: main = 3
// Focus: after-hours pressure, rising stress/suspicion,
//        Rival competition, HR support, first soft gallery register
// ============================================================

export const SCENES_CH3 = {
  ch3_exit: {
    who: null,
    steps: [{ t: 'end' }]
  },

  // ---------- DAY 3 START ----------
  ch3_day3_start: {
    who: null,
    episode: 'ch3',
    location: 'lobby',
    trigger: { type: 'dayStart', day: 3 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sleep was thin. The outline still sits open on your laptop from last night.' },
      { t: 'n', x: 'Nusrat wants something usable by evening.' },
      { t: 'fx', fx: { energy: 70, stress: 15, flags: { day3: true } } },
      { t: 'c', o: [
        { l: 'Head to the office early', j: 'ch3_lobby' },
        { l: 'Go straight to the Ninth Floor Map', j: 'ch3_exit' }
      ]}
    ]
  },

  ch3_lobby: {
    who: null,
    episode: 'ch3',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The lobby is almost empty. Only the security guard and the soft hum of lights.' },
      { t: 'c', o: [
        { l: 'Take the elevator', j: 'ch3_elevator' },
        { l: 'Check your phone one more time', req: (s) => !s.flags?.boss_deadline, j: 'ch3_phone_check' },
        { l: 'Return to Floor Map', j: 'ch3_exit' }
      ]}
    ]
  },

  ch3_phone_check: {
    who: null,
    episode: 'ch3',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'A short message from Nusrat: “Outline on my desk before 6.”' },
      { t: 'fx', fx: { stress: 5, flags: { boss_deadline: true } } },
      { t: 'jump', j: 'ch3_lobby' }
    ]
  },

  ch3_elevator: {
    who: null,
    episode: 'ch3',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The usual jazz feels slower this morning.' },
      { t: 'c', o: [
        { l: 'Open office', j: 'ch3_office' },
        { l: 'Nusrat’s office', j: 'ch3_boss_door' },
        { l: 'HR', j: 'ch3_hr_door' },
        { l: 'Pantry', j: 'ch3_breakroom' },
        { l: 'Return to Floor Map', j: 'ch3_exit' }
      ]}
    ]
  },

  // ---------- OFFICE – PRESSURE ----------
  ch3_office: {
    who: null,
    episode: 'ch3',
    location: 'open',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Riya is already at a desk, two monitors lit, posture sharp.' },
      { t: 'fx', fx: { flags: { visited_office_d3: true } } },
      { t: 'c', o: [
        { l: 'Go to your desk', j: 'ch3_desk' },
        { l: 'Talk to Riya', j: 'ch3_rival_talk' },
        { l: 'Stay after hours on the floor', req: (s) => Boolean(s.flags?.outline_ready) && !s.flags?.after_hours, j: 'ch3_evening_office' },
        { l: 'Pantry', j: 'ch3_breakroom' },
        { l: 'Elevator', j: 'ch3_elevator' }
      ]}
    ]
  },

  ch3_desk: {
    who: null,
    episode: 'ch3',
    location: 'desk',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Your outline document is open. Comments from last night look weaker in daylight.' },
      { t: 'c', o: [
        { l: 'Work on the outline', j: 'ch3_work_outline' },
        { l: 'Review Riya’s data again', req: (s) => !s.flags?.reviewed_data, j: 'ch3_review_data' },
        { l: 'Stand and stretch', j: 'ch3_office' },
        { l: 'Return to Floor Map', j: 'ch3_exit' }
      ]}
    ]
  },

  ch3_work_outline: {
    who: null,
    episode: 'ch3',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'You cut three weak slides and rewrite the opening argument.' },
      { t: 'fx', fx: { energy: -14, stress: 7, flags: { outline_better: true } } },
      { t: 'n', x: 'It is cleaner. Still not finished.' },
      { t: 'c', o: [
        { l: 'Keep going', j: 'ch3_work_harder' },
        { l: 'Take a break', j: 'ch3_breakroom' },
        { l: 'Ask Riya for a quick look', j: 'ch3_rival_talk' }
      ]}
    ]
  },

  ch3_work_harder: {
    who: null,
    episode: 'ch3',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Another block of focus. The storyline finally holds.' },
      { t: 'fx', fx: { energy: -18, stress: 10, flags: { outline_ready: true }, main: 3, log: 'Day 3: outline tightened for Nusrat.' } },
      { t: 'n', x: 'You have something you can show Nusrat.' },
      { t: 'c', o: [
        { l: 'Work after hours to finalize it', j: 'ch3_evening_office' },
        { l: 'Back to your desk', j: 'ch3_desk' }
      ]}
    ]
  },

  ch3_review_data: {
    who: null,
    episode: 'ch3',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya’s numbers are tight. A few assumptions feel aggressive.' },
      { t: 'fx', fx: { flags: { reviewed_data: true }, stress: 3 } },
      { t: 'jump', j: 'ch3_desk' }
    ]
  },

  // ---------- RIVAL – COMPETITION RISES ----------
  ch3_rival_talk: {
    who: 'rival',
    episode: 'ch3',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“You look like you slept at your desk.”' },
      { t: 'c', o: [
        { l: '“Close enough.”', j: 'ch3_rival_close' },
        { l: '“Outline is almost ready.”', j: 'ch3_rival_outline' },
        { l: '“Any landmines I should know?”', req: (s) => !s.flags?.rival_warning, j: 'ch3_rival_landmine' },
        { l: 'Keep walking', j: 'ch3_office' }
      ]}
    ]
  },

  ch3_rival_close: {
    who: 'rival',
    episode: 'ch3',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“Welcome to the club.”' },
      { t: 'fx', fx: { aff: { rival: 2 } } },
      { t: 'l', w: 'rival', x: '“Don’t let Nusrat see the bags under your eyes.”' },
      { t: 'jump', j: 'ch3_office' }
    ]
  },

  ch3_rival_outline: {
    who: 'rival',
    episode: 'ch3',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'rival', x: '“Almost doesn’t count. Show it when it’s sharp.”' },
      { t: 'fx', fx: { aff: { rival: 3 }, stress: 2 } },
      { t: 'l', w: 'rival', x: '“If you want a second pair of eyes, ask cleanly.”' },
      { t: 'c', o: [
        { l: '“Could you look at the opening?”', req: (s) => !s.flags?.rival_helped_outline, j: 'ch3_rival_review' },
        { l: '“I’ll handle it.”', j: 'ch3_office' }
      ]}
    ]
  },

  ch3_rival_review: {
    who: 'rival',
    episode: 'ch3',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya takes two minutes, scrolling in silence.' },
      { t: 'l', w: 'rival', x: '“Cut the third paragraph. The claim on slide 2 is soft. Fix that and it’s usable.”' },
      { t: 'fx', fx: { aff: { rival: 6 }, flags: { rival_helped_outline: true }, stress: -4 } },
      { t: 'l', w: 'rival', x: '“Don’t thank me. Just don’t make me look bad by association.”' },
      { t: 'jump', j: 'ch3_office' }
    ]
  },

  ch3_rival_landmine: {
    who: 'rival',
    episode: 'ch3',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Nusrat notices hesitation. Also notices when people over-explain.”' },
      { t: 'fx', fx: { aff: { rival: 4 }, flags: { rival_warning: true } } },
      { t: 'l', w: 'rival', x: '“And if you take credit for my numbers, we will have a problem.”' },
      { t: 'jump', j: 'ch3_office' }
    ]
  },

  // ---------- BOSS – TIGHTER ----------
  ch3_boss_door: {
    who: null,
    episode: 'ch3',
    location: 'boss',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The door is open a few centimeters. Voices inside are low and clipped.' },
      { t: 'c', o: [
        { l: 'Wait until the call ends', j: 'ch3_boss_wait' },
        { l: 'Come back later', j: 'ch3_elevator' }
      ]}
    ]
  },

  ch3_boss_wait: {
    who: 'boss',
    episode: 'ch3',
    location: 'boss',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The call ends. A chair shifts.' },
      { t: 'l', w: 'boss', x: '“If you’re here about the outline, come in.”' },
      { t: 'jump', j: 'ch3_boss_talk' }
    ]
  },

  ch3_boss_talk: {
    who: 'boss',
    episode: 'ch3',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Status.”' },
      { t: 'c', o: [
        { l: 'Show the current outline', req: (s) => Boolean(s.flags?.outline_ready) && !s.flags?.boss_saw_outline, j: 'ch3_boss_show' },
        { l: '“Still tightening it.”', j: 'ch3_boss_tightening' },
        { l: '“I need one more hour.”', j: 'ch3_boss_hour' }
      ]}
    ]
  },

  ch3_boss_show: {
    who: 'boss',
    episode: 'ch3',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Nusrat reads in silence. The tablet screen reflects in her glasses.' },
      { t: 'l', w: 'boss', x: '“Better. Still soft in the middle. Fix the transition on slide 5.”' },
      { t: 'fx', fx: { aff: { boss: 6 }, flags: { boss_saw_outline: true }, stress: -3 } },
      { t: 'l', w: 'boss', x: '“Have the revised version on my desk before you leave.”' },
      { t: 'jump', j: 'ch3_elevator' }
    ]
  },

  ch3_boss_tightening: {
    who: 'boss',
    episode: 'ch3',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“Then tighten faster. The client does not wait for perfect.”' },
      { t: 'fx', fx: { aff: { boss: 1 }, stress: 4 } },
      { t: 'jump', j: 'ch3_elevator' }
    ]
  },

  ch3_boss_hour: {
    who: 'boss',
    episode: 'ch3',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'boss', x: '“One hour. Not two.”' },
      { t: 'fx', fx: { aff: { boss: 2 }, stress: 3 } },
      { t: 'jump', j: 'ch3_elevator' }
    ]
  },

  // ---------- HR – SUPPORT ----------
  ch3_hr_door: {
    who: 'hr',
    episode: 'ch3',
    location: 'hr',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'Sadia looks up immediately. Her smile is smaller than usual.' },
      { t: 'c', o: [
        { l: 'Step inside', j: 'ch3_hr_talk' },
        { l: 'Not now', j: 'ch3_elevator' }
      ]}
    ]
  },

  ch3_hr_talk: {
    who: 'hr',
    episode: 'ch3',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“You look like the deadline is sitting on your shoulders.”' },
      { t: 'c', o: [
        { l: '“It is.”', j: 'ch3_hr_admit' },
        { l: '“I’m managing.”', j: 'ch3_hr_manage' },
        { l: '“Just needed a quiet minute.”', j: 'ch3_hr_quiet' }
      ]}
    ]
  },

  ch3_hr_admit: {
    who: 'hr',
    episode: 'ch3',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Then put it down for sixty seconds. You’re allowed.”' },
      { t: 'fx', fx: { aff: { hr: 5 }, stress: -8, trust: { hr: 4 } } },
      { t: 'l', w: 'hr', x: '“Water. Then back to it. I’m right here if it spikes again.”' },
      { t: 'jump', j: 'ch3_hr_door' }
    ]
  },

  ch3_hr_manage: {
    who: 'hr',
    episode: 'ch3',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Managing is good. Collapsing later is not.”' },
      { t: 'fx', fx: { aff: { hr: 3 }, trust: { hr: 2 } } },
      { t: 'l', w: 'hr', x: '“Check in with me before you leave tonight.”' },
      { t: 'jump', j: 'ch3_hr_door' }
    ]
  },

  ch3_hr_quiet: {
    who: 'hr',
    episode: 'ch3',
    location: 'hr',
    trigger: { type: 'talk' },
    requires: {},
    once: false,
    steps: [
      { t: 'l', w: 'hr', x: '“Take it. The door can stay closed.”' },
      { t: 'fx', fx: { aff: { hr: 4 }, stress: -10, trust: { hr: 3 } } },
      { t: 'n', x: 'Sadia turns back to her screen and gives you the silence you asked for.' },
      { t: 'jump', j: 'ch3_hr_door' }
    ]
  },

  // ---------- PANTRY + ITEMS ----------
  ch3_breakroom: {
    who: null,
    episode: 'ch3',
    location: 'pantry',
    trigger: { type: 'enter' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The machine is quiet. A single clean mug waits by the sink.' },
      { t: 'c', o: [
        { l: 'Make coffee', j: 'ch3_make_coffee' },
        { l: 'Grab water', j: 'ch3_grab_water' },
        { l: 'Sit in silence', j: 'ch3_break_sit' },
        { l: 'Leave', j: 'ch3_office' }
      ]}
    ]
  },

  ch3_make_coffee: {
    who: null,
    episode: 'ch3',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'The smell is stronger when the office is this empty.' },
      { t: 'fx', fx: { item: 'coffee', energy: 14, stress: -5 } },
      { t: 'jump', j: 'ch3_breakroom' }
    ]
  },

  ch3_grab_water: {
    who: null,
    episode: 'ch3',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'fx', fx: { item: 'water', energy: 5 } },
      { t: 'jump', j: 'ch3_breakroom' }
    ]
  },

  ch3_break_sit: {
    who: null,
    episode: 'ch3',
    location: 'pantry',
    trigger: { type: 'action' },
    requires: {},
    once: false,
    steps: [
      { t: 'n', x: 'You sit. Shoulders drop a fraction.' },
      { t: 'fx', fx: { stress: -9, energy: 4 } },
      { t: 'jump', j: 'ch3_breakroom' }
    ]
  },

  // ---------- AFTER-HOURS / NIGHT BEAT ----------
  ch3_evening_office: {
    who: null,
    episode: 'ch3',
    location: 'open',
    trigger: { type: 'action', slot: 3 },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The main lights have switched to night mode. Only desk lamps remain.' },
      { t: 'n', x: 'Riya is still here. So is the outline on your screen.' },
      { t: 'fx', fx: { flags: { after_hours: true }, stress: 6 } },
      { t: 'c', o: [
        { l: 'Finish the last fixes alone', j: 'ch3_night_work' },
        { l: 'Ask Riya if she is staying late too', j: 'ch3_night_rival' },
        { l: 'Take the outline to Nusrat now', j: 'ch3_boss_final' }
      ]}
    ]
  },

  ch3_night_work: {
    who: null,
    episode: 'ch3',
    location: 'desk',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You work in the quiet. The last weak transition disappears.' },
      { t: 'fx', fx: { energy: -20, stress: 8, flags: { outline_final: true }, main: 3 } },
      { t: 'jump', j: 'ch3_boss_final' }
    ]
  },

  ch3_night_rival: {
    who: 'rival',
    episode: 'ch3',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“You’re still here. Bold.”' },
      { t: 'c', o: [
        { l: '“Deadline.”', j: 'ch3_night_rival_deadline' },
        { l: '“You are too.”', j: 'ch3_night_rival_too' }
      ]}
    ]
  },

  ch3_night_rival_deadline: {
    who: 'rival',
    episode: 'ch3',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Then stop talking and finish.”' },
      { t: 'fx', fx: { aff: { rival: 3 } } },
      { t: 'l', w: 'rival', x: '“I’ll be here another hour. Don’t make noise.”' },
      { t: 'jump', j: 'ch3_night_work' }
    ]
  },

  ch3_night_rival_too: {
    who: 'rival',
    episode: 'ch3',
    location: 'open',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“I live here. You’re just visiting.”' },
      { t: 'fx', fx: { aff: { rival: 4 }, flags: { rival_night: true } } },
      { t: 'l', w: 'rival', x: '“Get your outline done. Then leave before you start making mistakes.”' },
      { t: 'jump', j: 'ch3_night_work' }
    ]
  },

  ch3_boss_final: {
    who: 'boss',
    episode: 'ch3',
    location: 'boss',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Nusrat is still at her desk. The city is dark behind the glass.' },
      { t: 'l', w: 'boss', x: '“Leave it there.”' },
      { t: 'n', x: 'She does not look up immediately.' },
      { t: 'l', w: 'boss', x: '“Go home. I will read it tonight.”' },
      { t: 'fx', fx: { aff: { boss: 5 }, flags: { delivered_outline: true }, main: 3 } },
      { t: 'l', w: 'boss', x: '“And sleep. You are no use to me exhausted.”' },
      { t: 'jump', j: 'ch3_night_end' }
    ]
  },

  ch3_soft_register: {
    who: null,
    episode: 'ch3',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'At home the quiet feels heavier than the office.' },
      { t: 'n', x: 'Your mind keeps drifting to the late-night desks, the short conversations, the way people looked under the low lights.' },
      { t: 'fx', fx: { flags: { gallery_slot_registered: true }, log: 'Soft gallery slot registered (no content unlocked yet).' } },
      { t: 'jump', j: 'ch3_day3_end' }
    ]
  },

  ch3_night_end: {
    who: null,
    episode: 'ch3',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The building is almost silent. Your footsteps echo.' },
      { t: 'fx', fx: { flags: { ch3_complete: true }, log: 'Day 3: outline delivered after hours. Tension rising.' } },
      { t: 'c', o: [
        { l: 'Go home', j: 'ch3_soft_register' }
      ]}
    ]
  },

  ch3_day3_end: {
    who: null,
    episode: 'ch3',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You drop onto the bed without changing.' },
      { t: 'n', x: 'Tomorrow the real feedback arrives.' },
      { t: 'fx', fx: { energy: 90, stress: -15, flags: { ch3_complete: true } } },
      { t: 'end' }
    ]
  }
};
