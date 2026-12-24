import { SCENES_CH2 } from './scenes-ch2.js';
import { SCENES_CH3 } from './scenes-ch3.js';
import { SCENES_CH4 } from './scenes-ch4.js';
import { SCENES_CH5 } from './scenes-ch5.js';
import { SCENES_CH6 } from './scenes-ch6.js';
import { SCENES_CH7 } from './scenes-ch7.js';
import { SCENES_CH8 } from './scenes-ch8.js';
import { SCENES_CH9 } from './scenes-ch9.js';
import { SCENES_CH10 } from './scenes-ch10.js';

export function sideSceneFor(charId, state) {
  const stage = state?.side?.[charId] ?? 0;
  const aff = state?.chars?.[charId]?.aff ?? 0;
  const prefix = charId === 'boss' ? 'B' : charId === 'rival' ? 'R' : 'H';

  if (stage === 0 && aff >= 0) return `${prefix}1`;
  if (stage === 1 && aff >= 25) return `${prefix}2`;
  if (stage === 2 && aff >= 50) return `${prefix}3`;
  if (charId === 'boss' && state?.flags?.bossBond && !state?.flags?.bossRound2) {
    return 'B3_round2';
  }
  return null;
}

export const ENDINGS = {
  whistleblower: {
    id: 'whistleblower',
    title: 'The Sun Hits Row 44',
    subtitle: 'Whistleblower Ending',
    epilogue: 'You handed the unredacted audit logs to the regulator before the ink dried on Halcyon. The ninth floor empties by noon—and your name stays clean.'
  },
  executive: {
    id: 'executive',
    title: 'Corner Office Quiet',
    subtitle: 'Executive Ending',
    epilogue: 'You kept the variance buried inside the merger terms. The board calls it discipline; Nusrat calls you into her office after hours, the only person who knows what it cost.'
  },
  escape: {
    id: 'escape',
    title: 'Two Badges on the Desk',
    subtitle: 'Escape Ending',
    epilogue: 'You left the audit, the buyout, and the ninth floor behind before Friday close—and you did not walk out to the elevator alone.'
  },
  burnout: {
    id: 'burnout',
    title: 'Fluorescent Static',
    subtitle: 'Loss — Burnout',
    epilogue: 'Your hands stopped steady over the keyboard at 23:00. Sadia called a cab; the ninth floor kept humming without you.'
  },
  scapegoat: {
    id: 'scapegoat',
    title: 'Row 44, Signed',
    subtitle: 'Loss — Scapegoat',
    epilogue: 'Security met you at the turnstile before your coffee cooled. The falsified audit needed a name, and yours was already highlighted.'
  },
  survivor: {
    id: 'survivor',
    title: 'Still Standing on Monday',
    subtitle: 'Survivor Ending',
    epilogue: 'The merger closed, the boxes were packed, and somehow your badge still scanned on Day 8. Not a victory—just survival on the ninth floor.'
  }
};

export const SCENES = {
  ...SCENES_CH2,
  ...SCENES_CH3,
  ...SCENES_CH4,
  ...SCENES_CH5,
  ...SCENES_CH6,
  ...SCENES_CH7,
  ...SCENES_CH8,
  ...SCENES_CH9,
  ...SCENES_CH10,
  intro: {
    who: null,
    once: true,
    steps: [
      { t: 'n', x: 'Day {day} — {slot}. The elevator chime on the ninth floor sounds like a verdict.' },
      { t: 'n', x: 'Glass walls, cool ink carpet, and a merger banner nobody bothered to hang straight.' },
      { t: 'l', w: 'hr', x: 'Badge still warm? Coffee is in the pantry if you need it, {player}. Try not to let the floor swallow you.' },
      { t: 'fx', fx: { flags: { introDone: true }, log: 'Arrived on the ninth floor for the merger week.' } },
      { t: 'end' }
    ]
  },

  M1: {
    who: null,
    once: true,
    steps: [
      { t: 'n', x: 'SUBJECT: Project Halcyon — Final Audit. Row 44 is highlighted in amber.' },
      { t: 'n', x: 'You scroll twice to be sure. The falsified variance sits directly under your team. Under your name.' },
      { t: 'c', o: [
        { l: 'Forward it to Riya.', fx: { aff: { rival: 5 }, flags: { sharedMail: true }, main: 1, log: 'Forwarded Row 44 to Riya.' }, j: 'M1b' },
        { l: 'Take it straight to Nusrat.', fx: { trust: { boss: 5 }, suspicion: 3, main: 1, log: 'Flagged Row 44 directly to Nusrat.' }, j: 'M1c' },
        { l: 'Say nothing. Watch the room.', fx: { reputation: 3, stress: 4, main: 1, log: 'Kept Row 44 quiet and started watching.' }, j: 'M1d' }
      ]}
    ]
  },

  M1b: {
    who: 'rival',
    steps: [
      { t: 'l', w: 'rival', x: 'Row 44? Either someone is sloppy, or someone picked a scapegoat before the ink dried.' },
      { t: 'l', w: 'rival', x: 'Afternoon briefing in the conference room. Watch who defends the deck.' },
      { t: 'end' }
    ]
  },

  M1c: {
    who: 'boss',
    steps: [
      { t: 'l', w: 'boss', x: 'You brought me a discrepancy instead of hiding it. Noted.' },
      { t: 'l', w: 'boss', x: 'Do not repeat Row 44 in the open floor. Meet in the conference room this afternoon.' },
      { t: 'end' }
    ]
  },

  M1d: {
    who: null,
    steps: [
      { t: 'n', x: 'You archive the thread and lock your screen. Whoever wrote Row 44 expects panic.' },
      { t: 'n', x: 'Afternoon briefing in the conference room will show who is holding the pen.' },
      { t: 'end' }
    ]
  },

  M2: {
    who: 'boss',
    once: true,
    steps: [
      { t: 'n', x: 'The conference room air is cold. Nusrat stands at the head of the table; Riya taps a pen against her binder.' },
      { t: 'l', w: 'boss', x: 'Halcyon closes Friday. Clean numbers, clean handoff. Any variance stays off the external deck.' },
      { t: 'l', w: 'rival', x: 'Even if a variance is sitting on someone else’s head?' },
      { t: 'n', x: 'Nusrat’s gaze flicks to you for half a second—measuring whether you flinch.' },
      { t: 'c', o: [
        { l: 'Back Nusrat’s timeline.', fx: { trust: { boss: 6 }, aff: { rival: -3 }, reputation: 4, main: 2, log: 'Backed Nusrat in the Halcyon briefing.' } },
        { l: 'Press for an internal log check.', fx: { aff: { rival: 6 }, trust: { boss: -2 }, suspicion: 6, main: 2, log: 'Pushed for an internal log check at the briefing.' } },
        { l: 'Offer to reconcile the sheet yourself.', fx: { flags: { volunteered: true }, reputation: 5, stress: 6, main: 2, log: 'Volunteered to reconcile the Halcyon sheet.' } }
      ]},
      { t: 'n', x: 'If the raw signature exists, it will be in the Server Room after hours.' },
      { t: 'end' }
    ]
  },

  M3: {
    who: 'rival',
    once: true,
    steps: [
      { t: 'n', x: 'Cold air hums between the server racks. Blue status LEDs blink across the floor.' },
      { t: 'n', x: 'You pull the Halcyon commit history. Someone overwrote Row 44 from an executive terminal at 02:14.' },
      { t: 'c', o: [
        { l: 'Extract the full signed log.', fx: { flags: { hasLog: true }, suspicion: 10, stress: 6, main: 3, log: 'Extracted the full Halcyon audit log.' } },
        {
          l: 'Use Riya’s checksum numbers instead (clean trace).',
          req: (s) => Boolean(s.flags?.riyaNumbers),
          fx: { flags: { hasLog: true, riyaHas: true }, suspicion: 3, main: 3, log: 'Used Riya’s checksum numbers to prove Row 44.' }
        },
        {
          l: 'Route the badge ping through Sadia’s HR cover.',
          req: (s) => Boolean(s.flags?.hrCover),
          fx: { flags: { hasLog: true }, suspicion: 2, main: 3, log: 'Pulled the audit log under Sadia’s HR cover.' }
        },
        { l: 'Grab a partial snapshot and wipe your session.', fx: { flags: { partial: true, noLog: true }, suspicion: 4, main: 3, log: 'Grabbed a partial snapshot from the server terminal.' } }
      ]},
      { t: 'n', x: 'You have the proof. Now decide who on the ninth floor you trust enough to hold it.' },
      { t: 'end' }
    ]
  },

  M4: {
    who: null,
    once: true,
    steps: [
      { t: 'n', x: 'The folder sits heavy on the table. Whoever you confide in tonight shapes how Friday ends.' },
      { t: 'c', o: [
        {
          l: 'Lay the proof in front of Nusrat.',
          fx: { flags: { confided: 'boss' }, trust: { boss: 8 }, main: 4, log: 'Confided the Row 44 proof to Nusrat.' },
          j: 'M4_boss'
        },
        {
          l: 'Bring it to Sadia behind closed doors.',
          req: (s) => (s.chars?.hr?.aff ?? 0) >= 20 || s.location === 'hr',
          fx: { flags: { confided: 'hr' }, trust: { hr: 8 }, suspicion: -5, main: 4, log: 'Confided the Row 44 proof to Sadia.' },
          j: 'M4_hr'
        },
        {
          l: 'Bring it to Riya.',
          req: (s) => (s.chars?.rival?.aff ?? 0) >= 30,
          fx: { flags: { confided: 'rival' }, trust: { rival: 8 }, main: 4, log: 'Confided the Row 44 proof to Riya.' },
          j: 'M4_rival'
        }
      ]}
    ]
  },

  M4_boss: {
    who: 'boss',
    steps: [
      { t: 'l', w: 'boss', x: 'Twenty years to build this floor, and they wanted my signature on a lie.' },
      { t: 'l', w: 'boss', x: 'Meet me on the roof after 18:00. We decide what survives Friday.' },
      { t: 'end' }
    ]
  },

  M4_hr: {
    who: 'hr',
    steps: [
      { t: 'l', w: 'hr', x: 'I keep everyone’s secrets, {player}. Tonight I’m keeping yours—and I can misfile the security ping.' },
      { t: 'l', w: 'hr', x: 'Take the roof tonight. Breathe before you decide.' },
      { t: 'end' }
    ]
  },

  M4_rival: {
    who: 'rival',
    steps: [
      { t: 'l', w: 'rival', x: 'You actually brought it to me. Good. Now nobody gets to pin Row 44 on either of us.' },
      { t: 'l', w: 'rival', x: 'Rooftop, 18:00. Let’s end this clean.' },
      { t: 'end' }
    ]
  },

  M5: {
    who: null,
    once: true,
    steps: [
      { t: 'n', x: 'Nine floors up, the city wind cuts through the noise. Friday’s deadline is hours away.' },
      { t: 'n', x: 'Your phone holds the audit proof. The ninth floor waits for your call.' },
      { t: 'c', o: [
        {
          l: 'Expose Halcyon to the regulator (Whistleblower).',
          fx: { flags: { finalChoice: 'whistleblower' }, main: 5, log: 'Chose to expose Project Halcyon.' }
        },
        {
          l: 'Bury Row 44 inside the merger terms (Executive).',
          fx: { flags: { finalChoice: 'executive' }, main: 5, log: 'Chose to bury Row 44 inside the merger.' }
        },
        {
          l: 'Walk away tonight—and take someone with you (Escape).',
          req: (s) => Math.max(s.chars.boss.aff, s.chars.rival.aff, s.chars.hr.aff) >= 55,
          fx: { flags: { finalChoice: 'escape' }, main: 5, log: 'Chose to walk away from the ninth floor.' }
        },
        {
          l: 'Keep your head down and survive the week.',
          fx: { flags: { finalChoice: 'survivor' }, main: 5, log: 'Chose to keep your head down through Friday.' }
        }
      ]},
      { t: 'end' }
    ]
  },

  M6: {
    who: null,
    once: true,
    steps: [
      { t: 'n', x: 'Morning light hits the ninth floor glass. The merger clock has run out.' },
      { t: 'fx', fx: { main: 6, log: 'The Halcyon week reached its conclusion.' } },
      { t: 'end' }
    ]
  },

  // ---------- SIDE ARC: NUSRAT RAHMAN (boss) ----------
  B1: {
    who: 'boss',
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: 'You work late. I notice. Most people leave at five and call it loyalty.' },
      { t: 'n', x: 'Her pen rests beside an untouched cup of black coffee.' },
      { t: 'c', o: [
        { l: '“You’re still here too, Nusrat.”', fx: { aff: { boss: 8 }, trust: { boss: 5 }, side: { boss: 1 }, log: 'Saw Nusrat past the CEO title.' } },
        { l: '“Just finishing the deck.”', fx: { aff: { boss: 4 }, trust: { boss: 4 }, side: { boss: 1 }, log: 'Kept it professional with Nusrat.' } }
      ]},
      { t: 'end' }
    ]
  },

  B2: {
    who: 'boss',
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: 'The board wants my signature. My hand won’t move. Twenty years to become this.' },
      { t: 'n', x: 'For the first time, the glass office feels too large for one person.' },
      { t: 'c', o: [
        { l: 'Stay with her until the tremor passes.', fx: { aff: { boss: 12 }, trust: { boss: 10 }, side: { boss: 2 }, log: 'Stood with Nusrat at her weakest.' } },
        { l: 'Pour her water and give her space.', fx: { aff: { boss: 6 }, trust: { boss: 8 }, side: { boss: 2 }, log: 'Gave Nusrat quiet support.' } }
      ]},
      { t: 'end' }
    ]
  },

  B3: {
    who: 'boss',
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: 'Black coffee, no sugar. You remembered. Sit. Tell me something true that isn’t work.' },
      { t: 'n', x: 'The office door is locked from the inside. She steps closer, unhurried, waiting for your answer.' },
      { t: 'c', o: [
        {
          l: '“I want to stay tonight—with you, not the CEO.”',
          fx: { aff: { boss: 15 }, trust: { boss: 10 }, side: { boss: 3 }, flags: { bossBond: true, roofBond: true }, log: 'Shared a quiet night with Nusrat.' },
          j: 'B3b'
        },
        {
          l: '“I care about you, Nusrat, but not tonight.”',
          fx: { trust: { boss: 5 }, flags: { bossDeclined: true }, side: { boss: 3 }, log: 'Set a gentle boundary with Nusrat.' },
          j: 'B3_decline'
        }
      ]}
    ]
  },

  B3b: {
    who: 'boss',
    steps: [
      { t: 'n', x: 'She exhales, the armor finally unlatched. The city lights blur through the glass as the room fades to quiet.' },
      { t: 'media', asset: 'G_boss' },
      { t: 'c', o: [
        { l: 'Stay until the skyline turns pale.', fx: { flags: { bossRound2: true }, aff: { boss: 8 } } },
        { l: 'Rest here for the night.', fx: { energy: 10 } }
      ]},
      { t: 'end' }
    ]
  },

  B3_decline: {
    who: 'boss',
    steps: [
      { t: 'l', w: 'boss', x: 'Honest. I respect that more than flattery. Thank you for staying a minute.' },
      { t: 'end' }
    ]
  },

  B3_round2: {
    who: 'boss',
    once: true,
    steps: [
      { t: 'l', w: 'boss', x: 'Two black coffees on the sill. You didn’t run when the title came off.' },
      { t: 'media', asset: 'G_boss2' },
      { t: 'fx', fx: { flags: { bossRound2: true }, trust: { boss: 6 } } },
      { t: 'end' }
    ]
  },

  // ---------- SIDE ARC: RIYA KAPOOR (rival) ----------
  R1: {
    who: 'rival',
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: 'You stole my formatting trick. I’m furious and a little impressed. Buy me espresso.' },
      { t: 'c', o: [
        { l: '“Only if you admit mine’s cleaner.”', fx: { aff: { rival: 8 }, trust: { rival: 4 }, side: { rival: 1 }, log: 'Traded sharp banter with Riya.' } },
        { l: '“Deal. Truce for ten minutes.”', fx: { aff: { rival: 6 }, trust: { rival: 6 }, side: { rival: 1 }, log: 'Called a ten-minute truce with Riya.' } }
      ]},
      { t: 'end' }
    ]
  },

  R2: {
    who: 'rival',
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: 'My dad asked when I’ll settle down. I said the games pay his mortgage. He didn’t laugh.' },
      { t: 'n', x: 'She slides a folded printout across your desk—checksum numbers from the audit.' },
      { t: 'c', o: [
        { l: '“You’re a builder, Riya. Don’t let them reduce you.”', fx: { aff: { rival: 12 }, trust: { rival: 10 }, side: { rival: 2 }, flags: { riyaNumbers: true }, log: 'Received Riya’s checksum numbers.' } },
        { l: '“Thank you for trusting me with these.”', fx: { aff: { rival: 8 }, trust: { rival: 8 }, side: { rival: 2 }, flags: { riyaNumbers: true }, log: 'Accepted Riya’s checksum numbers.' } }
      ]},
      { t: 'end' }
    ]
  },

  R3: {
    who: 'rival',
    once: true,
    steps: [
      { t: 'l', w: 'rival', x: 'I pick fights because it’s the only way I get your full attention. Pathetic. Say something.' },
      { t: 'n', x: 'The server room hums around you both. No scoreboard, no audience.' },
      { t: 'c', o: [
        {
          l: 'Step closer. “You already have my full attention.”',
          fx: { aff: { rival: 15 }, trust: { rival: 10 }, side: { rival: 3 }, flags: { rivalBond: true, roofBond: true }, log: 'Dropped the rivalry with Riya.' },
          j: 'R3b'
        },
        {
          l: '“You don’t have to fight me to be seen, Riya. Let’s slow down.”',
          fx: { trust: { rival: 6 }, flags: { rivalDeclined: true }, side: { rival: 3 }, log: 'Reassured Riya gently without crossing a line.' },
          j: 'R3_decline'
        }
      ]}
    ]
  },

  R3b: {
    who: 'rival',
    steps: [
      { t: 'n', x: 'Her restless hands finally go still in yours. The blue rack lights fade to black.' },
      { t: 'media', asset: 'G_rival' },
      { t: 'end' }
    ]
  },

  R3_decline: {
    who: 'rival',
    steps: [
      { t: 'l', w: 'rival', x: 'Okay. Yeah. Thank you for not making it weird.' },
      { t: 'end' }
    ]
  },

  // ---------- SIDE ARC: SADIA ISLAM (hr) ----------
  H1: {
    who: 'hr',
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: 'You look like a browser with forty tabs open. Sit. Chocolate. Which tab is screaming?' },
      { t: 'c', o: [
        { l: '“All of them. Thanks for noticing, Sadia.”', fx: { aff: { hr: 8 }, trust: { hr: 5 }, side: { hr: 1 }, log: 'Opened up to Sadia in the pantry.' } },
        { l: '“Just the merger. How are you holding up?”', fx: { aff: { hr: 10 }, trust: { hr: 6 }, side: { hr: 1 }, log: 'Asked Sadia how she was doing.' } }
      ]},
      { t: 'end' }
    ]
  },

  H2: {
    who: 'hr',
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: 'I keep everyone’s secrets and nobody keeps mine. Tonight I’m off the clock. Ask me real.' },
      { t: 'n', x: 'She sets her lanyard on the counter and slides an HR access slip beside your mug.' },
      { t: 'c', o: [
        { l: 'Listen without trying to fix anything.', fx: { aff: { hr: 12 }, trust: { hr: 10 }, side: { hr: 2 }, flags: { hrCover: true }, log: 'Earned Sadia’s trust and HR cover.' } },
        { l: 'Promise you’ll keep her secret too.', fx: { aff: { hr: 10 }, trust: { hr: 12 }, side: { hr: 2 }, flags: { hrCover: true }, log: 'Kept Sadia’s confidence; gained HR cover.' } }
      ]},
      { t: 'end' }
    ]
  },

  H3: {
    who: 'hr',
    once: true,
    steps: [
      { t: 'l', w: 'hr', x: 'I’m not going to pretend this is professional. Do you want to be the person who shows up?' },
      { t: 'n', x: 'Midnight in the pantry. Two mugs of cocoa cooling between you.' },
      { t: 'c', o: [
        {
          l: '“I’m here, Sadia. Off the clock, all yours.”',
          fx: { aff: { hr: 15 }, trust: { hr: 10 }, side: { hr: 3 }, flags: { hrBond: true, roofBond: true }, log: 'Showed up for Sadia after midnight.' },
          j: 'H3b'
        },
        {
          l: '“I want to be here for you—just as a friend tonight.”',
          fx: { trust: { hr: 6 }, flags: { hrDeclined: true }, side: { hr: 3 }, log: 'Kept things warm and platonic with Sadia.' },
          j: 'H3_decline'
        }
      ]}
    ]
  },

  H3b: {
    who: 'hr',
    steps: [
      { t: 'n', x: 'She smiles—real, unguarded—and leans into the quiet. The pantry light clicks off.' },
      { t: 'media', asset: 'G_hr' },
      { t: 'end' }
    ]
  },

  H3_decline: {
    who: 'hr',
    steps: [
      { t: 'l', w: 'hr', x: 'Thank you for being gentle with me. Drink your cocoa before it gets cold.' },
      { t: 'end' }
    ]
  },

  // ---------- RANDOM EVENTS (E1–E8) ----------
  E1: {
    who: 'hr',
    steps: [
      { t: 'n', x: 'The espresso machine hisses and stalls mid-pour.' },
      { t: 'l', w: 'hr', x: 'Percussive maintenance? Or do we switch to tea like civilized adults?' },
      { t: 'c', o: [
        { l: 'Coax the machine back to life.', fx: { energy: 8, aff: { hr: 3 } } },
        { l: 'Share a quiet cup of tea instead.', fx: { stress: -6, aff: { hr: 4 } } }
      ]},
      { t: 'end' }
    ]
  },

  E2: {
    who: 'rival',
    steps: [
      { t: 'n', x: 'Riya’s chair squeaks loudly across the quiet open floor.' },
      { t: 'l', w: 'rival', x: 'If you tell anyone I’m nervous before the audit closes, I’ll deny it.' },
      { t: 'c', o: [
        { l: 'Slide her a spare oil pen with a grin.', fx: { aff: { rival: 4 }, stress: -3 } },
        { l: 'Keep your head down and let her focus.', fx: { trust: { rival: 4 }, reputation: 2 } }
      ]},
      { t: 'end' }
    ]
  },

  E3: {
    who: 'boss',
    steps: [
      { t: 'n', x: 'A board observer walks past the glass wall. Nusrat’s posture sharpens.' },
      { t: 'c', o: [
        { l: 'Hand her the clean summary folder on cue.', fx: { trust: { boss: 5 }, reputation: 3 } },
        { l: 'Step back and stay invisible.', fx: { suspicion: -3 } }
      ]},
      { t: 'end' }
    ]
  },

  E4: {
    who: null,
    steps: [
      { t: 'n', x: 'A yellow sticky note is tucked under your keyboard: "Row 44 wasn’t an accident."' },
      { t: 'c', o: [
        { l: 'Pocket the note carefully.', fx: { flags: { note: true }, suspicion: 2 } },
        { l: 'Shred it immediately.', fx: { stress: -4, suspicion: -2 } }
      ]},
      { t: 'end' }
    ]
  },

  E5: {
    who: 'hr',
    steps: [
      { t: 'n', x: 'Amber light spills across the rooftop parapet.' },
      { t: 'l', w: 'hr', x: 'Five minutes where nobody on the ninth floor knows where we are.' },
      { t: 'c', o: [
        { l: 'Stay for the full five minutes.', fx: { stress: -8, aff: { hr: 4 } } },
        { l: 'Head back downstairs early.', fx: { reputation: 2 } }
      ]},
      { t: 'end' }
    ]
  },

  E6: {
    who: 'rival',
    steps: [
      { t: 'n', x: 'Riya drops a USB stick beside your elbow without looking up.' },
      { t: 'c', o: [
        { l: 'Pocket it and nod once.', fx: { flags: { riyaNumbers: true }, trust: { rival: 4 } } },
        { l: 'Ask what’s on it first.', fx: { aff: { rival: 3 }, suspicion: 2 } }
      ]},
      { t: 'end' }
    ]
  },

  E7: {
    who: null,
    steps: [
      { t: 'n', x: 'Lobby security glances at your badge as you pass the turnstile.' },
      { t: 'c', o: [
        { l: 'Flash an easy smile and wave.', fx: { suspicion: -4 } },
        { l: 'Keep walking without breaking stride.', fx: { stress: 2 } }
      ]},
      { t: 'end' }
    ]
  },

  E8: {
    who: 'rival',
    steps: [
      { t: 'n', x: 'Cold overtime pizza sits in the open-floor bullpen.' },
      { t: 'l', w: 'rival', x: 'Last slice. Fight me for it or split it.' },
      { t: 'c', o: [
        { l: 'Split it down the middle.', fx: { energy: 10, aff: { rival: 4 } } },
        { l: 'Let her have it.', fx: { trust: { rival: 5 }, stress: -3 } }
      ]},
      { t: 'end' }
    ]
  }
};
