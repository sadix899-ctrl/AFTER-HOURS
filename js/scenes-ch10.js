// ============================================================
// CHAPTER 10 – ENDINGS
// ============================================================

export const SCENES_CH10 = {
  // ---------- MORNING AFTER / OPENING ----------
  ch10_start: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Morning light filters through the blinds. The week is over. Whatever private lines were tested, whatever was accepted or refused, still sits in the quiet of the apartment.' },
      { t: 'n', x: 'Your phone is silent. The office will open again on Monday. Today is the space between.' },
      { t: 'fx', fx: { energy: 70, stress: -3, flags: { ch10_begun: true, day10: true } } },
      { t: 'c', o: [
        { l: 'Check messages', j: 'ch10_messages' },
        { l: 'Stay offline a little longer', j: 'ch10_quiet_morning' }
      ]}
    ]
  },

  ch10_quiet_morning: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You make coffee. The city is already moving outside, but inside the apartment the air is still yours.' },
      { t: 'fx', fx: { stress: -4, energy: 5 } },
      { t: 'jump', j: 'ch10_messages' }
    ]
  },

  ch10_messages: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Three threads sit at the top of your messages, each one different in tone.' },
      { t: 'n', x: 'One is short and precise. One is restless. One is careful and warm.' },
      { t: 'c', o: [
        { l: 'Open the first thread (Nusrat)', j: 'ch10_boss_contact' },
        { l: 'Open the second thread (Riya)', j: 'ch10_rival_contact' },
        { l: 'Open the third thread (Sadia)', j: 'ch10_hr_contact' },
        { l: 'Leave them all unread for now', j: 'ch10_no_contact' }
      ]}
    ]
  },

  // ---------- BOSS PATH (B-END) ----------
  ch10_boss_contact: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“I’m free this morning. If you want the conversation we didn’t finish.”' },
      { t: 'n', x: 'No pressure in the wording. Just an open door.' },
      { t: 'c', o: [
        { l: 'Yes. Let’s talk.', j: 'ch10_boss_meet' },
        { l: 'Not today.', j: 'ch10_boss_decline' },
        { l: 'I need more time.', j: 'ch10_boss_soft' }
      ]}
    ]
  },

  ch10_boss_decline: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Understood. The door stays open.”' },
      { t: 'fx', fx: { flags: { boss_end_declined: true }, aff: { boss: 2 } } },
      { t: 'jump', j: 'ch10_alone_path' }
    ]
  },

  ch10_boss_soft: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Take it. I’ll still be here when you’re ready.”' },
      { t: 'fx', fx: { flags: { boss_soft_ending: true }, trust: { boss: 3 } } },
      { t: 'jump', j: 'ch10_soft_ending' }
    ]
  },

  ch10_boss_meet: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'A quiet corner table. Two cups already ordered. The city moves past the window without urgency.' },
      { t: 'l', w: 'boss', x: '“No titles today. Just us.”' },
      { t: 'n', x: 'The conversation is unhurried. Work, the week, the things that almost stayed unsaid.' },
      { t: 'fx', fx: { stress: -6, trust: { boss: 4 } } },
      { t: 'c', o: [
        { l: 'Ask where this could go', j: 'ch10_boss_future' },
        { l: 'Keep it lighter', j: 'ch10_boss_light' },
        { l: 'Say you need space', j: 'ch10_boss_space' }
      ]}
    ]
  },

  ch10_boss_space: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then take it. I won’t push.”' },
      { t: 'fx', fx: { flags: { boss_end_space: true }, aff: { boss: 3 } } },
      { t: 'jump', j: 'ch10_alone_path' }
    ]
  },

  ch10_boss_light: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You stay in safer waters. The coffee cools. The conversation ends with a quiet smile and no promises.' },
      { t: 'fx', fx: { flags: { boss_end_light: true }, aff: { boss: 5 } } },
      { t: 'jump', j: 'ch10_soft_ending' }
    ]
  },

  ch10_boss_future: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“I want something real. Not hidden. Not rushed. If that matches what you want.”' },
      { t: 'c', o: [
        { l: 'It does.', j: 'ch10_boss_commit' },
        { l: 'I need to think.', j: 'ch10_boss_soft' },
        { l: 'I’m not ready for that.', j: 'ch10_boss_space' }
      ]}
    ]
  },

  ch10_boss_commit: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we take it one honest step at a time.”' },
      { t: 'n', x: 'A hand rests briefly over yours. No performance. Just presence.' },
      { t: 'fx', fx: { flags: { boss_committed: true }, aff: { boss: 8 }, trust: { boss: 6 } } },
      { t: 'c', o: [
        { l: 'Invite her somewhere more private', j: 'ch10_boss_private' },
        { l: 'End the morning here', j: 'ch10_boss_good_end' }
      ]}
    ]
  },

  ch10_boss_private: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The apartment is quiet. Light falls across the floor in long rectangles.' },
      { t: 'l', w: 'boss', x: '“We can stop at any second. Including right now.”' },
      { t: 'c', o: [
        { l: 'I want to stay.', j: 'ch10_boss_final_consent' },
        { l: 'Just sit with me.', j: 'ch10_boss_sit' },
        { l: 'I should go.', j: 'ch10_boss_good_end' }
      ]}
    ]
  },

  ch10_boss_sit: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You sit. Nothing more is asked. The silence is comfortable.' },
      { t: 'fx', fx: { stress: -8, trust: { boss: 4 }, flags: { boss_sitonly: true } } },
      { t: 'jump', j: 'ch10_boss_good_end' }
    ]
  },

  ch10_boss_final_consent: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Come here.”' },
      { t: 'fx', fx: { flags: { boss_final_consent: true } } },
      { t: 'jump', j: 'ch10_boss_protection' }
    ]
  },

  ch10_boss_protection: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Safe. Always.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch10_boss_intimate' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch10_boss_risk' },
        { l: 'Stop', j: 'ch10_boss_stop' }
      ]}
    ]
  },

  ch10_boss_stop: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Then we stop. I’m still glad you came.”' },
      { t: 'fx', fx: { flags: { boss_final_stopped: true }, aff: { boss: 5 } } },
      { t: 'jump', j: 'ch10_boss_good_end' }
    ]
  },

  ch10_boss_risk: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“You’re sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch10_boss_intimate' },
        { l: 'No', j: 'ch10_boss_stop' }
      ]}
    ]
  },

  ch10_boss_intimate: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The pace is unhurried. Every touch still asks. Heat without performance. A steady presence that never rushes past your breath.' },
      { t: 'n', x: 'Shared quiet. Shared motion. The city stays outside the windows.' },
      { t: 'fx', fx: { aff: { boss: 12 }, trust: { boss: 8 }, stress: -14, flags: { boss_intimate_final: true, bossBond: true, roofBond: true }, gallery: 'G_boss_end' } },
      { t: 'media', asset: 'G_boss_end' },
      { t: 'jump', j: 'ch10_boss_aftercare' }
    ]
  },

  ch10_boss_aftercare: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: '“Stay. Just breathe.”' },
      { t: 'n', x: 'A slow hand along your back. No urgency left in the room.' },
      { t: 'fx', fx: { energy: 8, stress: -10, flags: { boss_aftercare_final: true } } },
      { t: 'l', w: 'boss', x: '“Whatever comes next, you still set the boundary.”' },
      { t: 'jump', j: 'ch10_boss_good_end' }
    ]
  },

  ch10_boss_good_end: {
    who: 'boss',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Later the light has shifted. The week is finished. Something quieter and more deliberate has begun.' },
      { t: 'l', w: 'boss', x: '“See you Monday. Or sooner, if you want.”' },
      { t: 'fx', fx: { flags: { boss_good_ending: true, ending_reached: true }, aff: { boss: 6 }, main: 10 } },
      { t: 'jump', j: 'ch10_epilogue_boss' }
    ]
  },

  // ---------- RIVAL PATH (R-END) ----------
  ch10_rival_contact: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Still thinking about last night. You free?”' },
      { t: 'n', x: 'Direct. A little restless. Familiar.' },
      { t: 'c', o: [
        { l: 'Yes.', j: 'ch10_rival_meet' },
        { l: 'Not today.', j: 'ch10_rival_decline' },
        { l: 'I need space.', j: 'ch10_rival_soft' }
      ]}
    ]
  },

  ch10_rival_decline: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Fair. Door’s open.”' },
      { t: 'fx', fx: { flags: { rival_end_declined: true }, aff: { rival: 2 } } },
      { t: 'jump', j: 'ch10_alone_path' }
    ]
  },

  ch10_rival_soft: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Take it. I’ll still be around.”' },
      { t: 'fx', fx: { flags: { rival_soft_ending: true }, trust: { rival: 3 } } },
      { t: 'jump', j: 'ch10_soft_ending' }
    ]
  },

  ch10_rival_meet: {
    who: 'rival',
    episode: 'ch10',
    location: 'roof',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'A quiet rooftop above the noise. Wind moves between the buildings.' },
      { t: 'l', w: 'rival', x: '“No games today. Just us.”' },
      { t: 'n', x: 'The conversation is sharper than the others, but honest. The week, the competition, the moments that slipped past performance.' },
      { t: 'fx', fx: { stress: -5, trust: { rival: 4 } } },
      { t: 'c', o: [
        { l: 'Ask where this could go', j: 'ch10_rival_future' },
        { l: 'Keep it lighter', j: 'ch10_rival_light' },
        { l: 'Say you need space', j: 'ch10_rival_space' }
      ]}
    ]
  },

  ch10_rival_space: {
    who: 'rival',
    episode: 'ch10',
    location: 'roof',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Then take it. No hard feelings.”' },
      { t: 'fx', fx: { flags: { rival_end_space: true }, aff: { rival: 3 } } },
      { t: 'jump', j: 'ch10_alone_path' }
    ]
  },

  ch10_rival_light: {
    who: 'rival',
    episode: 'ch10',
    location: 'roof',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You stay in safer water. The wind keeps moving. The conversation ends without promises, but without bitterness either.' },
      { t: 'fx', fx: { flags: { rival_end_light: true }, aff: { rival: 5 } } },
      { t: 'jump', j: 'ch10_soft_ending' }
    ]
  },

  ch10_rival_future: {
    who: 'rival',
    episode: 'ch10',
    location: 'roof',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“I don’t do half-measures well. If we’re doing this, I want it real.”' },
      { t: 'c', o: [
        { l: 'I want that too.', j: 'ch10_rival_commit' },
        { l: 'I need to think.', j: 'ch10_rival_soft' },
        { l: 'I’m not ready.', j: 'ch10_rival_space' }
      ]}
    ]
  },

  ch10_rival_commit: {
    who: 'rival',
    episode: 'ch10',
    location: 'roof',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Then we figure it out as we go. No more pretending it’s just competition.”' },
      { t: 'n', x: 'A brief, firm touch at your wrist. Grounded. Present.' },
      { t: 'fx', fx: { flags: { rival_committed: true }, aff: { rival: 8 }, trust: { rival: 6 } } },
      { t: 'c', o: [
        { l: 'Invite her somewhere private', j: 'ch10_rival_private' },
        { l: 'End the morning here', j: 'ch10_rival_good_end' }
      ]}
    ]
  },

  ch10_rival_private: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The apartment is quieter than the rooftop. The city is a distant murmur.' },
      { t: 'l', w: 'rival', x: '“We stop the second you say so.”' },
      { t: 'c', o: [
        { l: 'I want to stay.', j: 'ch10_rival_final_consent' },
        { l: 'Just sit with me.', j: 'ch10_rival_sit' },
        { l: 'I should go.', j: 'ch10_rival_good_end' }
      ]}
    ]
  },

  ch10_rival_sit: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You sit. The restless edge settles. Nothing more is asked.' },
      { t: 'fx', fx: { stress: -7, trust: { rival: 4 }, flags: { rival_sitonly: true } } },
      { t: 'jump', j: 'ch10_rival_good_end' }
    ]
  },

  ch10_rival_final_consent: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Clear.”' },
      { t: 'fx', fx: { flags: { rival_final_consent: true } } },
      { t: 'jump', j: 'ch10_rival_protection' }
    ]
  },

  ch10_rival_protection: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Smart or stop.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch10_rival_intimate' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch10_rival_risk' },
        { l: 'Stop', j: 'ch10_rival_stop' }
      ]}
    ]
  },

  ch10_rival_stop: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Stopped.”' },
      { t: 'fx', fx: { flags: { rival_final_stopped: true }, aff: { rival: 5 } } },
      { t: 'jump', j: 'ch10_rival_good_end' }
    ]
  },

  ch10_rival_risk: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“Sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch10_rival_intimate' },
        { l: 'No', j: 'ch10_rival_stop' }
      ]}
    ]
  },

  ch10_rival_intimate: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Riya is quieter, more present. Heat without performance. A steady hand at your back. The empty floor stays empty.' },
      { t: 'n', x: 'Breath shared. Motion that never outruns consent.' },
      { t: 'fx', fx: { aff: { rival: 12 }, trust: { rival: 8 }, stress: -13, flags: { rival_intimate_final: true, rivalBond: true, roofBond: true }, gallery: 'G_rival_end' } },
      { t: 'media', asset: 'G_rival_end' },
      { t: 'jump', j: 'ch10_rival_aftercare' }
    ]
  },

  ch10_rival_aftercare: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: '“You okay?”' },
      { t: 'n', x: 'A hand stays at your shoulder. The restlessness has gone quiet.' },
      { t: 'fx', fx: { energy: 7, stress: -9, flags: { rival_aftercare_final: true } } },
      { t: 'l', w: 'rival', x: '“Don’t make tomorrow stranger than it needs to be.”' },
      { t: 'jump', j: 'ch10_rival_good_end' }
    ]
  },

  ch10_rival_good_end: {
    who: 'rival',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Later the light has shifted. Something competitive has turned into something steadier.' },
      { t: 'l', w: 'rival', x: '“See you at the office. Or call if you want earlier.”' },
      { t: 'fx', fx: { flags: { rival_good_ending: true, ending_reached: true }, aff: { rival: 6 }, main: 10 } },
      { t: 'jump', j: 'ch10_epilogue_rival' }
    ]
  },

  // ---------- HR PATH (H-END) ----------
  ch10_hr_contact: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“If you want company today, I’m free. No expectations.”' },
      { t: 'n', x: 'Careful. Warm. The same steady tone that never pushed.' },
      { t: 'c', o: [
        { l: 'Yes. I’d like that.', j: 'ch10_hr_meet' },
        { l: 'Not today.', j: 'ch10_hr_decline' },
        { l: 'I need space.', j: 'ch10_hr_soft' }
      ]}
    ]
  },

  ch10_hr_decline: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Okay. Truly okay.”' },
      { t: 'fx', fx: { flags: { hr_end_declined: true }, aff: { hr: 3 } } },
      { t: 'jump', j: 'ch10_alone_path' }
    ]
  },

  ch10_hr_soft: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Take all the time you need. I’m still here.”' },
      { t: 'fx', fx: { flags: { hr_soft_ending: true }, trust: { hr: 4 } } },
      { t: 'jump', j: 'ch10_soft_ending' }
    ]
  },

  ch10_hr_meet: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'A quiet stretch of path under trees. The city feels farther away here.' },
      { t: 'l', w: 'hr', x: '“No agenda. Just walking is enough if that’s all you want.”' },
      { t: 'n', x: 'The conversation is gentle. The week, the pressure, the moments that felt safe enough to breathe.' },
      { t: 'fx', fx: { stress: -8, trust: { hr: 5 } } },
      { t: 'c', o: [
        { l: 'Ask where this could go', j: 'ch10_hr_future' },
        { l: 'Keep it lighter', j: 'ch10_hr_light' },
        { l: 'Say you need space', j: 'ch10_hr_space' }
      ]}
    ]
  },

  ch10_hr_space: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then take it. I’m still glad you came.”' },
      { t: 'fx', fx: { flags: { hr_end_space: true }, aff: { hr: 4 } } },
      { t: 'jump', j: 'ch10_alone_path' }
    ]
  },

  ch10_hr_light: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You stay in safer water. The trees move overhead. The conversation ends with a quiet, unpressured goodbye.' },
      { t: 'fx', fx: { flags: { hr_end_light: true }, aff: { hr: 6 } } },
      { t: 'jump', j: 'ch10_soft_ending' }
    ]
  },

  ch10_hr_future: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“I want something careful and real. No hidden corners. If that matches what you want.”' },
      { t: 'c', o: [
        { l: 'It does.', j: 'ch10_hr_commit' },
        { l: 'I need to think.', j: 'ch10_hr_soft' },
        { l: 'I’m not ready.', j: 'ch10_hr_space' }
      ]}
    ]
  },

  ch10_hr_commit: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we take it one honest step at a time. You still set every boundary.”' },
      { t: 'n', x: 'A brief, warm touch at your hand. Present. Unhurried.' },
      { t: 'fx', fx: { flags: { hr_committed: true }, aff: { hr: 9 }, trust: { hr: 7 } } },
      { t: 'c', o: [
        { l: 'Invite her somewhere more private', j: 'ch10_hr_private' },
        { l: 'End the morning here', j: 'ch10_hr_good_end' }
      ]}
    ]
  },

  ch10_hr_private: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The apartment is dim and quiet. The city feels far away.' },
      { t: 'l', w: 'hr', x: '“We can stop at any second. Including right now.”' },
      { t: 'c', o: [
        { l: 'I want to stay.', j: 'ch10_hr_final_consent' },
        { l: 'Just sit with me.', j: 'ch10_hr_sit' },
        { l: 'I should go.', j: 'ch10_hr_good_end' }
      ]}
    ]
  },

  ch10_hr_sit: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You sit. Nothing more is asked. The silence is gentle.' },
      { t: 'fx', fx: { stress: -9, trust: { hr: 5 }, flags: { hr_sitonly: true } } },
      { t: 'jump', j: 'ch10_hr_good_end' }
    ]
  },

  ch10_hr_final_consent: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Come here.”' },
      { t: 'fx', fx: { flags: { hr_final_consent: true } } },
      { t: 'jump', j: 'ch10_hr_protection' }
    ]
  },

  ch10_hr_protection: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Safe. Always.”' },
      { t: 'c', o: [
        { l: 'Use protection', fx: { removeItem: 'condom', flags: { protected: true } }, j: 'ch10_hr_intimate' },
        { l: 'No protection', fx: { flags: { risk: true } }, j: 'ch10_hr_risk' },
        { l: 'Stop', j: 'ch10_hr_stop' }
      ]}
    ]
  },

  ch10_hr_stop: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Then we stop. I’m still glad you came.”' },
      { t: 'fx', fx: { flags: { hr_final_stopped: true }, aff: { hr: 6 } } },
      { t: 'jump', j: 'ch10_hr_good_end' }
    ]
  },

  ch10_hr_risk: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“You’re sure?”' },
      { t: 'c', o: [
        { l: 'Yes', j: 'ch10_hr_intimate' },
        { l: 'No', j: 'ch10_hr_stop' }
      ]}
    ]
  },

  ch10_hr_intimate: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Sadia remains gentle and fully present. Every movement still asks permission. Soft sounds. Shared breath. The office feels far away.' },
      { t: 'n', x: 'Heat without performance. A steady hand that never rushes past your breath.' },
      { t: 'fx', fx: { aff: { hr: 14 }, trust: { hr: 10 }, stress: -15, flags: { hr_intimate_final: true, hrBond: true, roofBond: true }, gallery: 'G_hr_end' } },
      { t: 'media', asset: 'G_hr_end' },
      { t: 'jump', j: 'ch10_hr_aftercare' }
    ]
  },

  ch10_hr_aftercare: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: '“Stay a little. Just breathe.”' },
      { t: 'n', x: 'A slow hand on your back. The room stays quiet.' },
      { t: 'fx', fx: { energy: 9, stress: -11, flags: { hr_aftercare_final: true } } },
      { t: 'l', w: 'hr', x: '“You still set every boundary. Including the next one.”' },
      { t: 'jump', j: 'ch10_hr_good_end' }
    ]
  },

  ch10_hr_good_end: {
    who: 'hr',
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'talk' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Later the light has shifted. Something careful has become something solid.' },
      { t: 'l', w: 'hr', x: '“See you when you’re ready. Or sooner, if you want.”' },
      { t: 'fx', fx: { flags: { hr_good_ending: true, ending_reached: true }, aff: { hr: 7 }, main: 10 } },
      { t: 'jump', j: 'ch10_epilogue_hr' }
    ]
  },

  // ---------- NO CONTACT / ALONE PATH ----------
  ch10_no_contact: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'action' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'You leave the messages unread. The day belongs only to you.' },
      { t: 'fx', fx: { flags: { ch10_no_contact: true }, stress: -5 } },
      { t: 'jump', j: 'ch10_alone_path' }
    ]
  },

  ch10_alone_path: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The apartment is quiet. No one is waiting on the other side of a message. The week ends the way it began—on your own terms.' },
      { t: 'n', x: 'You make another cup of coffee. The city keeps moving. You do not have to move with it yet.' },
      { t: 'fx', fx: { flags: { alone_ending: true, ending_reached: true }, stress: -6, energy: 5, main: 10 } },
      { t: 'jump', j: 'ch10_epilogue_alone' }
    ]
  },

  // ---------- SOFT ENDING ----------
  ch10_soft_ending: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'Nothing is closed. Nothing is forced. The private lines remain open, but the pressure has lifted.' },
      { t: 'n', x: 'Monday will come. The office will open. Whatever you choose next can wait until you are ready.' },
      { t: 'fx', fx: { flags: { soft_ending: true, ending_reached: true }, stress: -8, main: 10 } },
      { t: 'jump', j: 'ch10_epilogue_soft' }
    ]
  },

  // ---------- EPILOGUES ----------
  ch10_epilogue_boss: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'In the weeks that follow, the titles stay at the office. Outside of it, something quieter and more deliberate takes shape.' },
      { t: 'n', x: 'There are still boundaries. There is still work. But the private line no longer feels like a secret that has to be guarded so tightly.' },
      { t: 'n', x: 'You set the pace. That part never changes.' },
      { t: 'fx', fx: { flags: { epilogue_boss: true }, log: 'Ending: Nusrat – committed path.' } },
      { t: 'jump', j: 'ch10_final' }
    ]
  },

  ch10_epilogue_rival: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'In the weeks that follow, the competitive edge softens into something steadier. The rooftop conversations continue. The restlessness finds a quieter place to land.' },
      { t: 'n', x: 'Work remains sharp. The private line remains honest. You still set the boundary every time.' },
      { t: 'fx', fx: { flags: { epilogue_rival: true }, log: 'Ending: Riya – committed path.' } },
      { t: 'jump', j: 'ch10_final' }
    ]
  },

  ch10_epilogue_hr: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'In the weeks that follow, the careful tone never disappears. It simply becomes a foundation instead of a hesitation.' },
      { t: 'n', x: 'There is still work. There is still the office. But the private line is no longer something that has to be protected from the rest of the day.' },
      { t: 'n', x: 'You still set every boundary. That part never changes.' },
      { t: 'fx', fx: { flags: { epilogue_hr: true }, log: 'Ending: Sadia – committed path.' } },
      { t: 'jump', j: 'ch10_final' }
    ]
  },

  ch10_epilogue_alone: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'In the weeks that follow, the private lines stay quiet. The office opens again. The work continues.' },
      { t: 'n', x: 'You did not choose any of the three paths all the way to the end. That, too, was a choice. The apartment remains yours. The pace remains yours.' },
      { t: 'fx', fx: { flags: { epilogue_alone: true }, log: 'Ending: Alone – no committed path.' } },
      { t: 'jump', j: 'ch10_final' }
    ]
  },

  ch10_epilogue_soft: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'In the weeks that follow, nothing is forced closed. The private lines remain open if you want them. The pressure has lifted.' },
      { t: 'n', x: 'Monday comes. The office opens. Whatever happens next can wait until you decide it is time.' },
      { t: 'fx', fx: { flags: { epilogue_soft: true }, log: 'Ending: Soft – paths left open.' } },
      { t: 'jump', j: 'ch10_final' }
    ]
  },

  // ---------- FINAL NODE ----------
  ch10_final: {
    who: null,
    episode: 'ch10',
    location: 'lobby',
    trigger: { type: 'enter' },
    requires: {},
    once: true,
    steps: [
      { t: 'n', x: 'The week is finished. The private lines have been tested, accepted, refused, or left gently open.' },
      { t: 'n', x: 'Whatever you chose—or did not choose—still belongs to you.' },
      { t: 'fx', fx: { flags: { ch10_complete: true, game_complete: true }, main: 10, energy: 90, stress: -10, log: 'Chapter 10 complete. All endings resolved.' } },
      { t: 'end' }
    ]
  }
};
