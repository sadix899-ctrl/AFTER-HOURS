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
  }
};
