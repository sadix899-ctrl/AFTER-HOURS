export const SCENES = {
  // ---------- CHAPTER 1: ARRIVAL & M1–M2 (adapts story/ch 1 into v2.0 cast & rooms) ----------
  intro: {
    who: 'hr',
    steps: [
      { t: 'n', x: 'The glass doors of the ninth floor slide open. Your new ID badge is still warm from the printer.' },
      { t: 'n', x: 'A merger team from upstairs is due by week’s end. Everything on this floor smells like dark roast and quiet panic.' },
      { t: 'l', w: 'hr', x: '“Morning! You made it before the rush. I’m Sadia—HR, office manager, keeper of the mints.”' },
      { t: 'l', w: 'hr', x: '“Your desk is in the center bay. Oh, and there’s a flagged email already waiting in your inbox. Don’t tell Nusrat I told you.”' },
      { t: 'n', x: 'Down the corridor, Riya Kapoor leans against a standing desk watching the clock, while Nusrat Rahman’s glass office stays shut.' },
      { t: 'fx', fx: { flags: { introDone: true }, log: 'Arrived on the ninth floor. Sadia pointed you toward your desk.' } },
      { t: 'end' }
    ]
  },

  M1: {
    who: null,
    steps: [
      { t: 'n', x: 'Your name is taped cleanly to the monitor corner. A sticky note reads: “Login on whiteboard. Coffee in pantry.”' },
      { t: 'n', x: 'One unread message sits pinned at the top. SUBJECT: Project Halcyon — Pre-Merger Audit.' },
      { t: 'n', x: 'You scroll to Row 44. It is highlighted in amber. Your team. Your sign-off code. Falsified.' },
      { t: 'c', o: [
        { l: 'Forward Row 44 to Riya Kapoor to compare numbers.', fx: { aff: { rival: 5 }, flags: { sharedMail: true }, main: 1, log: 'Forwarded Row 44 to Riya.' }, j: 'M1b' },
        { l: 'Take the printout straight to Nusrat Rahman.', fx: { trust: { boss: 5 }, suspicion: 3, main: 1, log: 'Took Row 44 straight to Nusrat.' }, j: 'M1c' },
        { l: 'Say nothing yet. Archive it locally and watch.', fx: { reputation: 3, stress: 4, main: 1, flags: { note: true }, log: 'Archived Row 44 quietly.' }, j: 'M1d' }
      ]}
    ]
  },

  M1b: {
    who: 'rival',
    steps: [
      { t: 'n', x: 'Two minutes later, Riya’s chair rolls over without a sound.' },
      { t: 'l', w: 'rival', x: '“You noticed Row 44 on day {day}. Either you’re sharp or someone left the door unlocked on purpose.”' },
      { t: 'l', w: 'rival', x: '“Conference room briefing is this afternoon. Sit across from me and watch Nusrat’s hands.”' },
      { t: 'end' }
    ]
  },

  M1c: {
    who: 'boss',
    steps: [
      { t: 'n', x: 'The CEO’s office is sparse: one white orchid, one framed photo turned face-down.' },
      { t: 'l', w: 'boss', x: '“You brought this directly to me instead of the floor. Smart—or reckless.”' },
      { t: 'l', w: 'boss', x: '“Wait for the afternoon briefing in the conference room. Say nothing until I ask.”' },
      { t: 'end' }
    ]
  },

  M1d: {
    who: null,
    steps: [
      { t: 'n', x: 'You save an encrypted copy and close the tab. Across the open floor, Riya catches your eye and looks away first.' },
      { t: 'n', x: 'Afternoon briefing in the conference room will put everyone at the same table.' },
      { t: 'end' }
    ]
  },

  M2: {
    who: 'boss',
    steps: [
      { t: 'n', x: 'Conference room, {slot}. Glass walls, cold water carafes, and Nusrat at the head of the table.' },
      { t: 'l', w: 'boss', x: '“The acquiring group wants final sign-off by Day 8. Every discrepancy gets buried or explained before then.”' },
      { t: 'l', w: 'rival', x: '“Some rows don’t reconcile, Nusrat. Whoever signed Row 44 used a service key from the server room.”' },
      { t: 'n', x: 'Nusrat’s pen stops moving for half a beat. Her eyes flick to you.' },
      { t: 'c', o: [
        { l: 'Back Riya publicly: demand the raw server access logs.', fx: { aff: { rival: 6 }, suspicion: 7, main: 2, log: 'Pressed for server logs in the merger meeting.' } },
        { l: 'Shield Nusrat: offer to audit the variance quietly yourself.', fx: { trust: { boss: 7 }, reputation: 4, flags: { volunteered: true }, main: 2, log: 'Volunteered to audit Row 44 quietly.' } },
        { l: 'Stay unreadable and watch who sweats first.', fx: { reputation: 3, stress: 3, main: 2, log: 'Watched the conference room silence.' } }
      ]},
      { t: 'n', x: 'When the room clears, one thing is obvious: the proof sits in the Server Room—after hours, at 23:00.' },
      { t: 'end' }
    ]
  },

  // ---------- SHORT REPEATABLE TALKS (adapted from story/ch 1) ----------
  talk_boss_short: {
    who: 'boss',
    steps: [
      { t: 'l', w: 'boss', x: '“You work late. I notice. Most people leave at five and call it loyalty.”' },
      { t: 'c', o: [
        { l: '“Just keeping the deck clean.”', fx: { trust: { boss: 2 } } },
        { l: '“Do you ever leave before midnight?”', fx: { aff: { boss: 3 } } },
        { l: '“Back to it, then.”', fx: {} }
      ]},
      { t: 'end' }
    ]
  },

  talk_rival_short: {
    who: 'rival',
    steps: [
      { t: 'l', w: 'rival', x: '“You stole my formatting trick. I’m furious and a little impressed.”' },
      { t: 'c', o: [
        { l: '“Try to keep up.”', fx: { aff: { rival: 3 }, stress: 2 } },
        { l: '“Show me your macro sometime.”', fx: { aff: { rival: 2 }, trust: { rival: 2 } } },
        { l: '“Any tips for surviving this floor?”', fx: { aff: { rival: 2 }, reputation: 1 } }
      ]},
      { t: 'end' }
    ]
  },

  talk_hr_short: {
    who: 'hr',
    steps: [
      { t: 'l', w: 'hr', x: '“You look like a browser with forty tabs open. Which tab is screaming?”' },
      { t: 'c', o: [
        { l: '“Just trying to breathe through Day {day}.”', fx: { aff: { hr: 3 }, stress: -4 } },
        { l: '“More worried about you, honestly.”', fx: { aff: { hr: 4 }, trust: { hr: 2 } } },
        { l: '“I’m hanging in there.”', fx: { aff: { hr: 1 } } }
      ]},
      { t: 'end' }
    ]
  },

  // ---------- M3–M4 MAIN SPINE ----------
  M3: {
    who: null,
    steps: [
      { t: 'n', x: 'Server Room, {slot}. Blue rack LEDs blink along the cold aisle.' },
      { t: 'n', x: 'You plug in at the maintenance terminal and pull the Halcyon sign-off ledger.' },
      { t: 'c', o: [
        { l: 'Pull the full cryptographic audit log (clean proof).', fx: { suspicion: 10, main: 3, flags: { hasLog: true }, log: 'Pulled full server audit logs for Row 44.' }, j: 'M3_post' },
        { l: 'Use Riya’s reconciliation key (requires Riya’s numbers).', req: s => Boolean(s.flags?.riyaNumbers), fx: { suspicion: 4, main: 3, flags: { hasLog: true, riyaHas: true }, log: 'Cross-referenced server logs using Riya’s numbers.' }, j: 'M3_post' },
        { l: 'Use Sadia’s maintenance cover (requires HR cover).', req: s => Boolean(s.flags?.hrCover), fx: { suspicion: 2, main: 3, flags: { hasLog: true }, log: 'Pulled server logs cleanly under Sadia’s HR cover.' }, j: 'M3_post' },
        { l: 'Grab only the checksums and wipe your trace.', fx: { suspicion: 3, main: 3, flags: { partial: true }, log: 'Grabbed partial checksums without tripping alarms.' }, j: 'M3_post' }
      ]}
    ]
  },

  M3_post: {
    who: null,
    steps: [
      { t: 'n', x: 'The signature timestamp wasn’t yours. Someone routed the liability onto Row 44 to protect the merger valuation.' },
      { t: 'n', x: 'You need someone on the ninth floor in your corner—Nusrat, Sadia, or Riya—before the rooftop decision.' },
      { t: 'end' }
    ]
  },

  M4: {
    who: null,
    steps: [
      { t: 'n', x: 'You lay the printout on the table between you. Row 44, the timestamp, and the buried liability.' },
      { t: 'c', o: [
        { l: 'Confide in Nusrat Rahman (CEO).', req: s => s.location === 'boss', fx: { main: 4, trust: { boss: 8 }, flags: { confided: 'boss' }, log: 'Confided the Row 44 logs to Nusrat.' }, j: 'M4_boss' },
        { l: 'Confide in Sadia Islam (HR).', req: s => s.location === 'hr', fx: { main: 4, trust: { hr: 8 }, aff: { hr: 4 }, flags: { confided: 'hr' }, log: 'Confided the Row 44 logs to Sadia.' }, j: 'M4_hr' },
        { l: 'Confide in Riya Kapoor (Senior Analyst).', req: s => (s.location === 'open' || s.location === 'server') && (s.chars?.rival?.aff ?? 0) >= 35, fx: { main: 4, trust: { rival: 8 }, aff: { rival: 5 }, flags: { confided: 'rival' }, log: 'Confided the Row 44 logs to Riya.' }, j: 'M4_rival' }
      ]}
    ]
  },

  M4_boss: {
    who: 'boss',
    steps: [
      { t: 'l', w: 'boss', x: '“The board wanted my signature by Friday. My hand wouldn’t move. Twenty years to become this.”' },
      { t: 'l', w: 'boss', x: '“If you trust me, meet me on the roof after 18:00. We decide what survives this floor.”' },
      { t: 'end' }
    ]
  },

  M4_hr: {
    who: 'hr',
    steps: [
      { t: 'l', w: 'hr', x: '“I kept everyone’s secrets for three years, and none of them were worth hurting you.”' },
      { t: 'l', w: 'hr', x: '“I can misplace the compliance packet—or we take it to the roof tonight and decide together.”' },
      { t: 'fx', fx: { suspicion: -6 } },
      { t: 'end' }
    ]
  },

  M4_rival: {
    who: 'rival',
    steps: [
      { t: 'l', w: 'rival', x: '“You actually brought it to me. Not Nusrat, not legal. Me.”' },
      { t: 'l', w: 'rival', x: '“Rooftop, 18:00 or later. Let’s decide whether we burn the deck or walk out clean.”' },
      { t: 'end' }
    ]
  },

  // ---------- NUSRAT (BOSS) SIDE ARC: B1–B3 + B3_round2 ----------
  B1: {
    who: 'boss',
    steps: [
      { t: 'n', x: 'Nusrat closes her laptop—not to dismiss you, just to stop looking at the numbers.' },
      { t: 'l', w: 'boss', x: '“You brought black coffee, no sugar. Tell me something true that isn’t work.”' },
      { t: 'c', o: [
        { l: '“You look exhausted, Nusrat. Not just busy.”', fx: { aff: { boss: 10 }, trust: { boss: 6 }, side: { boss: 1 }, log: 'Saw past Nusrat’s CEO armor.' } },
        { l: '“Most people on this floor only see the corner office.”', fx: { aff: { boss: 8 }, trust: { boss: 5 }, side: { boss: 1 }, log: 'Talked honestly with Nusrat.' } }
      ]},
      { t: 'end' }
    ]
  },

  B2: {
    who: 'boss',
    steps: [
      { t: 'n', x: 'The merger binder sits open, pen uncapped beside her hand.' },
      { t: 'l', w: 'boss', x: '“I built this floor from nothing. Signing this erases twenty years in two lines.”' },
      { t: 'c', o: [
        { l: 'Stand beside her quietly until the panic passes.', fx: { aff: { boss: 14 }, trust: { boss: 10 }, side: { boss: 2 }, log: 'Stood with Nusrat at her weakest.' } },
        { l: '“You don’t have to sign away your legacy alone.”', fx: { aff: { boss: 12 }, trust: { boss: 8 }, side: { boss: 2 }, log: 'Reassured Nusrat about the merger.' } }
      ]},
      { t: 'end' }
    ]
  },

  B3: {
    who: 'boss',
    steps: [
      { t: 'n', x: 'Nusrat locks the glass door and pulls the blinds halfway down. She is 34, composed—and looking at only you.' },
      { t: 'l', w: 'boss', x: '“No titles tonight. No board calls. If you want to stay, stay because you want to—not because I’m your CEO.”' },
      { t: 'c', o: [
        { l: '“I want to stay with you, Nusrat.” (Consent)', fx: { aff: { boss: 15 }, trust: { boss: 10 }, side: { boss: 3 }, flags: { bossBond: true, roofBond: true, partner: 'boss' }, log: 'Shared a quiet night after hours with Nusrat.' }, j: 'B3_accept' },
        { l: '“I care about you, Nusrat, but not like this tonight.” (Kind decline)', fx: { trust: { boss: 6 }, side: { boss: 3 }, flags: { bossDeclined: true }, log: 'Set a gentle boundary with Nusrat; she respected it.' }, j: 'B3_decline' }
      ]}
    ]
  },

  B3_accept: {
    who: 'boss',
    steps: [
      { t: 'n', x: 'Her shoulders drop for the first time all week. She takes your hand, warm and steady.' },
      { t: 'media', asset: 'G_boss' },
      { t: 'n', x: 'The city lights smear softly across the glass as the room fades to quiet dark.' },
      { t: 'end' }
    ]
  },

  B3_decline: {
    who: 'boss',
    steps: [
      { t: 'l', w: 'boss', x: '“Thank you for being honest with me. Most people wouldn’t be. Sit—finish your coffee, no pressure.”' },
      { t: 'n', x: 'No tension, no penalty—just two tired people sharing quiet air.' },
      { t: 'end' }
    ]
  },

  B3_round2: {
    who: 'boss',
    steps: [
      { t: 'n', x: 'Late again in Nusrat’s office. The orchid blooms white against the dark glass.' },
      { t: 'l', w: 'boss', x: '“You came back after the noise cleared. Still sure you want my company?”' },
      { t: 'c', o: [
        { l: '“Every time.” (Consent)', fx: { aff: { boss: 8 }, trust: { boss: 6 }, flags: { bossRound2: true }, log: 'Unlocked Nusrat’s second bond memory.' }, j: 'B3_round2_accept' },
        { l: '“Just here to check on you tonight.” (Kind decline)', fx: { trust: { boss: 4 } }, j: 'B3_decline' }
      ]}
    ]
  },

  B3_round2_accept: {
    who: 'boss',
    steps: [
      { t: 'media', asset: 'G_boss2' },
      { t: 'n', x: 'She sets her keys on the desk and lets the ninth floor fall away until morning.' },
      { t: 'end' }
    ]
  },

  // ---------- RIYA (RIVAL) SIDE ARC: R1–R3 ----------
  R1: {
    who: 'rival',
    steps: [
      { t: 'l', w: 'rival', x: '“I pick fights because it’s the only way I get your full attention. Pathetic, right?”' },
      { t: 'c', o: [
        { l: '“You don’t need a scoreboard to get my attention, Riya.”', fx: { aff: { rival: 12 }, trust: { rival: 6 }, side: { rival: 1 }, log: 'Cracked Riya’s competitive armor.' } },
        { l: '“Buy me espresso next time instead of picking a fight.”', fx: { aff: { rival: 10 }, side: { rival: 1 }, log: 'Traded banter with Riya.' } }
      ]},
      { t: 'end' }
    ]
  },

  R2: {
    who: 'rival',
    steps: [
      { t: 'n', x: 'Riya stares at an unsent message on her phone.' },
      { t: 'l', w: 'rival', x: '“My dad asked when I’ll settle down. I said the work pays his mortgage. He didn’t laugh.”' },
      { t: 'l', w: 'rival', x: '“Here—my reconciliation sheet. Nobody else on this floor knows how to read it. You do.”' },
      { t: 'fx', fx: { aff: { rival: 14 }, trust: { rival: 10 }, side: { rival: 2 }, flags: { riyaNumbers: true }, log: 'Riya shared her private reconciliation numbers.' } },
      { t: 'end' }
    ]
  },

  R3: {
    who: 'rival',
    steps: [
      { t: 'n', x: 'Cold air hums through the server room. Riya’s hands finally go still.' },
      { t: 'l', w: 'rival', x: '“I’m tired of pretending I don’t want this. Tell me honestly—do you want me to stay right here with you?”' },
      { t: 'c', o: [
        { l: '“Stay, Riya. No mask.” (Consent)', fx: { aff: { rival: 15 }, trust: { rival: 10 }, side: { rival: 3 }, flags: { rivalBond: true, roofBond: true, partner: 'rival' }, log: 'Shared an intimate moment after hours with Riya.' }, j: 'R3_accept' },
        { l: '“I value you too much to rush this tonight.” (Kind decline)', fx: { trust: { rival: 6 }, side: { rival: 3 }, flags: { rivalDeclined: true }, log: 'Declined gently; Riya smiled with relief.' }, j: 'R3_decline' }
      ]}
    ]
  },

  R3_accept: {
    who: 'rival',
    steps: [
      { t: 'media', asset: 'G_rival' },
      { t: 'n', x: 'She exhales a shaky laugh, pulls you close out of the cold draft, and the lights dim to black.' },
      { t: 'end' }
    ]
  },

  R3_decline: {
    who: 'rival',
    steps: [
      { t: 'l', w: 'rival', x: '“Okay. Fair. Honestly? Thank you for not playing a game with me. Walk me to the elevator?”' },
      { t: 'end' }
    ]
  },

  // ---------- SADIA (HR) SIDE ARC: H1–H3 ----------
  H1: {
    who: 'hr',
    steps: [
      { t: 'l', w: 'hr', x: '“Everyone talks to me when they need a form signed or a rumor buried. Nobody asks how my week’s going.”' },
      { t: 'c', o: [
        { l: '“How is your week actually going, Sadia?”', fx: { aff: { hr: 12 }, trust: { hr: 8 }, side: { hr: 1 }, log: 'Checked in on Sadia as a friend, not HR.' } },
        { l: '“You’re carrying half this floor on your back.”', fx: { aff: { hr: 10 }, trust: { hr: 6 }, side: { hr: 1 }, log: 'Acknowledged Sadia’s quiet caretaking.' } }
      ]},
      { t: 'end' }
    ]
  },

  H2: {
    who: 'hr',
    steps: [
      { t: 'n', x: 'Sadia slips her lanyard off and sets it beside two warm mugs in the pantry.' },
      { t: 'l', w: 'hr', x: '“I keep everyone’s secrets and nobody keeps mine. Tonight I’m off the clock.”' },
      { t: 'l', w: 'hr', x: '“If you need into the server room for Row 44, I can file a routine facilities ticket as cover.”' },
      { t: 'fx', fx: { aff: { hr: 14 }, trust: { hr: 10 }, side: { hr: 2 }, flags: { hrCover: true }, log: 'Sadia gave you HR maintenance cover for the server room.' } },
      { t: 'end' }
    ]
  },

  H3: {
    who: 'hr',
    steps: [
      { t: 'n', x: 'Pantry, near midnight. Only the refrigerator hums.' },
      { t: 'l', w: 'hr', x: '“I’m not going to pretend this is professional. Do you want to be the person who shows up for me tonight?”' },
      { t: 'c', o: [
        { l: '“I’m right here, Sadia.” (Consent)', fx: { aff: { hr: 15 }, trust: { hr: 10 }, side: { hr: 3 }, flags: { hrBond: true, roofBond: true, partner: 'hr' }, log: 'Shared a tender midnight with Sadia.' }, j: 'H3_accept' },
        { l: '“I care about you—let’s just hold hands and talk tonight.” (Kind decline)', fx: { trust: { hr: 6 }, side: { hr: 3 }, flags: { hrDeclined: true }, log: 'Stayed close with Sadia without crossing her boundary.' }, j: 'H3_decline' }
      ]}
    ]
  },

  H3_accept: {
    who: 'hr',
    steps: [
      { t: 'media', asset: 'G_hr' },
      { t: 'n', x: 'She leans into you, warm and finally off the clock, as the pantry light clicks off.' },
      { t: 'end' }
    ]
  },

  H3_decline: {
    who: 'hr',
    steps: [
      { t: 'l', w: 'hr', x: '“You showed up. That’s honestly all I ever wanted. Two cocoas and zero secrets tonight.”' },
      { t: 'end' }
    ]
  },

  // ---------- M5–M6 FINAL SPINE ----------
  M5: {
    who: null,
    steps: [
      { t: 'n', x: 'Rooftop Terrace, {slot}. Wind moves across the parapet. Everyone who matters on the ninth floor is looking for your signature—or your silence.' },
      { t: 'n', x: 'Tomorrow morning (or Day 6 onward) the acquisition closes. What are you willing to lose?' },
      { t: 'c', o: [
        { l: 'Expose Row 44 to the regulators (Whistleblower).', fx: { main: 5, reputation: 10, suspicion: 15, flags: { finalChoice: 'whistleblower' }, log: 'Prepared the Row 44 dossier for external regulators.' }, j: 'M5_post' },
        { l: 'Seal the discrepancy and protect the floor (Executive).', fx: { main: 5, trust: { boss: 10 }, reputation: 8, flags: { finalChoice: 'executive' }, log: 'Agreed to seal Row 44 and keep the ninth floor intact.' }, j: 'M5_post' },
        { l: 'Walk away together before the ink dries (Escape — requires 55+ Affection with someone).', req: s => Math.max(s.chars?.boss?.aff ?? 0, s.chars?.rival?.aff ?? 0, s.chars?.hr?.aff ?? 0) >= 55, fx: { main: 5, stress: -10, flags: { finalChoice: 'escape' }, log: 'Chose to walk away from the ninth floor with someone who matters.' }, j: 'M5_post' },
        { l: 'Keep your head down and ride out the buyout (Survivor).', fx: { main: 5, flags: { finalChoice: 'survivor' }, log: 'Decided to survive the merger quietly.' }, j: 'M5_post' }
      ]}
    ]
  },

  M5_post: {
    who: null,
    steps: [
      { t: 'n', x: 'Your decision is locked in. By Day 6’s morning light (or the next dawn after Day 6), the ninth floor answers back.' },
      { t: 'end' }
    ]
  },

  M6: {
    who: null,
    steps: [
      { t: 'n', x: 'Day {day}, 08:00. The glass doors part one last time. The merger team is already upstairs.' },
      { t: 'n', x: 'Every late night, every quiet alliance, and every risk you took settles into the ledger.' },
      { t: 'fx', fx: { main: 6, log: 'Reached the final reckoning on the ninth floor.' } },
      { t: 'end' }
    ]
  },

  // ---------- RANDOM EVENTS E1–E8 ----------
  E1: {
    who: 'hr',
    steps: [
      { t: 'n', x: 'Someone left a half-full cup on the edge of the pantry counter. It tips right as you walk past.' },
      { t: 'c', o: [
        { l: 'Catch it mid-air and wipe the rim.', fx: { energy: -4, aff: { hr: 4 }, log: 'Caught a coffee spill in the pantry.' } },
        { l: 'Grab paper towels and clean up with Sadia.', fx: { stress: -3, aff: { hr: 5 }, trust: { hr: 2 } } }
      ]},
      { t: 'end' }
    ]
  },

  E2: {
    who: 'rival',
    steps: [
      { t: 'n', x: 'Riya’s chair squeaks across the open floor. She drops a marked-up printout onto your keyboard.' },
      { t: 'l', w: 'rival', x: '“Your margin formula is off by two basis points. Fix it before Nusrat sees—or buy me espresso.”' },
      { t: 'c', o: [
        { l: 'Fix it cleanly and give her credit.', fx: { aff: { rival: 4 }, trust: { rival: 3 }, reputation: 2 } },
        { l: 'Tease her back and bet an espresso on the close.', fx: { aff: { rival: 5 }, stress: -2 } }
      ]},
      { t: 'end' }
    ]
  },

  E3: {
    who: 'boss',
    steps: [
      { t: 'n', x: 'Nusrat steps out of her glass office holding two black coffees—and hands one to you without breaking stride.' },
      { t: 'l', w: 'boss', x: '“Look busy for the visitors from upstairs. Loyalty is half posture, half nerve.”' },
      { t: 'c', o: [
        { l: 'Take the cup and fall into step beside her.', fx: { trust: { boss: 4 }, aff: { boss: 3 }, energy: 6 } },
        { l: 'Thank her quietly and return to your deck.', fx: { trust: { boss: 3 }, reputation: 2 } }
      ]},
      { t: 'end' }
    ]
  },

  E4: {
    who: null,
    steps: [
      { t: 'n', x: 'Under your keyboard sits an unsigned sticky note—just two words in neat ink: “Check Row 44.”' },
      { t: 'c', o: [
        { l: 'Pocket the note carefully.', fx: { flags: { note: true }, suspicion: 2, reputation: 2 } },
        { l: 'Shred it and clear your desk.', fx: { suspicion: -3, stress: -2 } }
      ]},
      { t: 'end' }
    ]
  },

  E5: {
    who: 'hr',
    steps: [
      { t: 'n', x: 'Rooftop dusk paints the glass towers copper. Sadia leans on the rail with two paper cups.' },
      { t: 'l', w: 'hr', x: '“Five minutes off the clock. No titles, no forms. Promise?”' },
      { t: 'c', o: [
        { l: 'Stay for the quiet sunset.', fx: { aff: { hr: 5 }, stress: -7 } },
        { l: 'Ask how she is really holding up.', fx: { aff: { hr: 4 }, trust: { hr: 4 }, stress: -5 } }
      ]},
      { t: 'end' }
    ]
  },

  E6: {
    who: 'rival',
    steps: [
      { t: 'n', x: 'Riya slides a USB stick under your notebook when nobody is looking.' },
      { t: 'l', w: 'rival', x: '“My backup reconciliation sheet. If you go into that server room, don’t go in blind.”' },
      { t: 'c', o: [
        { l: 'Take it and nod once.', fx: { flags: { riyaNumbers: true }, trust: { rival: 5 }, aff: { rival: 4 } } },
        { l: 'Tell her you’ll return it before midnight.', fx: { flags: { riyaNumbers: true }, trust: { rival: 6 } } }
      ]},
      { t: 'end' }
    ]
  },

  E7: {
    who: null,
    steps: [
      { t: 'n', x: 'The lobby guard pauses over the turnstile log, eyeing your late-hour badge swipes.' },
      { t: 'c', o: [
        { l: 'Offer an easy smile and mention the Friday merger deck.', fx: { suspicion: -5, reputation: 1 } },
        { l: 'Keep walking briskly and avoid eye contact.', fx: { suspicion: 4, stress: 2 } }
      ]},
      { t: 'end' }
    ]
  },

  E8: {
    who: 'rival',
    steps: [
      { t: 'n', x: 'Past 20:00 on the open floor, two cooling pizza boxes sit beside the printer.' },
      { t: 'l', w: 'rival', x: '“Overtime fuel. Grab a slice before HR claims it’s team-building.”' },
      { t: 'c', o: [
        { l: 'Share a slice and trade audit theories.', fx: { energy: 10, stress: -4, aff: { rival: 4 } } },
        { l: 'Grab a slice and bring one to Sadia too.', fx: { energy: 8, aff: { rival: 2, hr: 3 } } }
      ]},
      { t: 'end' }
    ]
  }
};

export const ENDINGS = {
  whistleblower: {
    id: 'whistleblower',
    title: 'Whistleblower',
    subtitle: 'Truth over silence',
    epilogue: 'You handed the Row 44 logs to the regulators before the merger ink dried. The buyout collapsed in forty-eight hours. Your desk is gone—but your name stays clean, and the people who stood with you never forgot who held the line.'
  },
  executive: {
    id: 'executive',
    title: 'The Ninth Floor',
    subtitle: 'Legacy preserved',
    epilogue: 'Working shoulder to shoulder with Nusrat, you closed the variance behind closed doors and saved the floor from gutting. Power has a quiet price, yet late at night behind the glass, she still pours two black coffees.'
  },
  escape: {
    id: 'escape',
    title: 'After Hours',
    subtitle: 'Chose each other',
    epilogue: 'You left your badge on the turnstile and walked out into the night air—not alone. Whatever the acquiring firm builds on the ninth floor tomorrow, the two of you kept what actually mattered.'
  },
  burnout: {
    id: 'burnout',
    title: 'Burnout',
    subtitle: 'Loss state — Exhaustion',
    epilogue: 'Too many midnight spreadsheets, too little air. Your hands finally stopped moving over the keyboard on the ninth floor, and HR called you a cab home. Some prices aren’t meant to be paid in silence.'
  },
  scapegoat: {
    id: 'scapegoat',
    title: 'Scapegoat',
    subtitle: 'Loss state — Compromised',
    epilogue: 'Suspicion crossed the line before you had cover. By morning, Row 44 had only one name attached to it—yours—and your badge stopped working at the lobby turnstile.'
  },
  survivor: {
    id: 'survivor',
    title: 'Survivor',
    subtitle: 'Another Monday',
    epilogue: 'Day 8 came and went. The merger closed, faces shifted, and Row 44 vanished into a footnote. You kept your desk and your paycheck—though sometimes after hours, you still wonder what might have changed.'
  }
};

export function sideSceneFor(charId, state) {
  if (!state?.chars?.[charId]) return null;
  const aff = state.chars[charId].aff ?? 0;
  const stage = state.side?.[charId] ?? 0;
  const prefix = charId === 'boss' ? 'B' : charId === 'rival' ? 'R' : 'H';

  if (stage === 0 && aff >= 0) return `${prefix}1`;
  if (stage === 1 && aff >= 25) return `${prefix}2`;
  if (stage === 2 && aff >= 50) return `${prefix}3`;
  if (charId === 'boss' && state.flags?.bossBond && !state.flags?.bossRound2 && state.location === 'boss') {
    return 'B3_round2';
  }
  return null;
}
