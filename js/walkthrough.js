import { el, formatFxSummary } from './util.js';
import { getUnlockedGallery } from './media.js';

export function getWalkthroughTabs() {
  return [
    { id: 'main', label: 'Main Story' },
    { id: 'boss', label: 'Nusrat Rahman' },
    { id: 'rival', label: 'Riya Kapoor' },
    { id: 'hr', label: 'Sadia Islam' }
  ];
}

export function getFlowchartFor(tabId, state) {
  if (tabId === 'boss') {
    return [
      {
        title: 'Stage 1 · CEO Office (Affection ≥ 0)',
        where: 'Talk to Nusrat in CEO Office (Morning–Evening)',
        done: (s) => s.side.boss >= 1,
        options: [
          { label: '“You’re still here too, Nusrat.”', fx: { aff: { boss: 8 }, trust: { boss: 5 }, side: { boss: 1 } }, outcome: 'Side Arc Stage 1' },
          { label: '“Just finishing the deck.”', fx: { aff: { boss: 4 }, trust: { boss: 4 }, side: { boss: 1 } }, outcome: 'Side Arc Stage 1' }
        ]
      },
      {
        title: 'Stage 2 · Weakest Hour (Affection ≥ 25)',
        where: 'Gift Emerald Orchid ($60) + Talk in CEO Office',
        done: (s) => s.side.boss >= 2,
        options: [
          { label: 'Stay until the tremor passes', fx: { aff: { boss: 12 }, trust: { boss: 10 }, side: { boss: 2 } }, outcome: 'Side Arc Stage 2' },
          { label: 'Pour water & give space', fx: { aff: { boss: 6 }, trust: { boss: 8 }, side: { boss: 2 } }, outcome: 'Side Arc Stage 2' }
        ]
      },
      {
        title: 'Stage 3 · Consent Bond (Affection ≥ 50) & Ch 4/5/9',
        where: 'CEO Office · Requires Aff ≥ 50 or Ch 4–9 Invite',
        done: (s) => Boolean(s.flags?.bossBond),
        options: [
          { label: 'Stay tonight (Accept + Protection)', fx: { aff: { boss: 15 }, trust: { boss: 10 }, gallery: 'G_boss' }, outcome: 'Unlocks bossBond + G_boss' },
          { label: 'Set a gentle boundary (Decline)', fx: { trust: { boss: 5 } }, outcome: 'Kind decline, no penalty' }
        ]
      },
      {
        title: 'Round 2 & Ch 10 Committed Finale',
        where: 'CEO Office (with bossBond) / Ch 5 / Ch 10 Morning',
        done: (s) => Boolean(s.flags?.bossRound2) && Boolean(s.flags?.boss_intimate_final),
        options: [
          { label: 'Nusrat Round 2 (Ch 5 / B3_round2)', fx: { trust: { boss: 6 }, gallery: 'G_boss2' }, outcome: 'Unlocks G_boss2' },
          { label: 'Ch 10: Meet -> Future -> Private', fx: { aff: { boss: 12 }, trust: { boss: 8 }, gallery: 'G_boss_end' }, outcome: 'Unlocks G_boss_end + Boss Epilogue' }
        ]
      }
    ];
  }

  if (tabId === 'rival') {
    return [
      {
        title: 'Stage 1 · Ice-Cracks Banter (Affection ≥ 0)',
        where: 'Talk to Riya in Open Floor (Morning–Evening)',
        done: (s) => s.side.rival >= 1,
        options: [
          { label: '“Only if you admit mine’s cleaner.”', fx: { aff: { rival: 8 }, trust: { rival: 4 }, side: { rival: 1 } }, outcome: 'Side Arc Stage 1' },
          { label: '“Deal. Truce for ten minutes.”', fx: { aff: { rival: 6 }, trust: { rival: 6 }, side: { rival: 1 } }, outcome: 'Side Arc Stage 1' }
        ]
      },
      {
        title: 'Stage 2 · Seen as Builder (Affection ≥ 25)',
        where: 'Gift Double Espresso ($40) + Talk in Open Floor',
        done: (s) => s.side.rival >= 2,
        options: [
          { label: '“You’re a builder, Riya.”', fx: { aff: { rival: 12 }, trust: { rival: 10 }, side: { rival: 2 }, flags: { riyaNumbers: true } }, outcome: 'Unlocks riyaNumbers (clean M3 proof)' },
          { label: '“Thank you for trusting me.”', fx: { aff: { rival: 8 }, trust: { rival: 8 }, side: { rival: 2 }, flags: { riyaNumbers: true } }, outcome: 'Unlocks riyaNumbers' }
        ]
      },
      {
        title: 'Stage 3 · Server Room Bond (Affection ≥ 50) & Ch 4–9',
        where: 'Server Room (Night 23:00) or Ch 4–9 Invite',
        done: (s) => Boolean(s.flags?.rivalBond),
        options: [
          { label: '“You already have my full attention.”', fx: { aff: { rival: 15 }, trust: { rival: 10 }, gallery: 'G_rival' }, outcome: 'Unlocks rivalBond + G_rival' },
          { label: '“Let’s slow down.” (Decline)', fx: { trust: { rival: 6 } }, outcome: 'Kind decline, trust preserved' }
        ]
      },
      {
        title: 'Ch 10 · Rooftop & Committed Finale',
        where: 'Ch 10 Messages -> Open Riya Thread',
        done: (s) => Boolean(s.flags?.rival_intimate_final),
        options: [
          { label: 'Meet -> Real -> Private -> Stay', fx: { aff: { rival: 12 }, trust: { rival: 8 }, gallery: 'G_rival_end' }, outcome: 'Unlocks G_rival_end + Riya Epilogue' }
        ]
      }
    ];
  }

  if (tabId === 'hr') {
    return [
      {
        title: 'Stage 1 · Ally, Not HR (Affection ≥ 0)',
        where: 'Talk to Sadia in Pantry / HR Office',
        done: (s) => s.side.hr >= 1,
        options: [
          { label: '“Just the merger. How are you holding up?”', fx: { aff: { hr: 10 }, trust: { hr: 6 }, side: { hr: 1 } }, outcome: 'Side Arc Stage 1' },
          { label: '“All of them. Thanks for noticing.”', fx: { aff: { hr: 8 }, trust: { hr: 5 }, side: { hr: 1 } }, outcome: 'Side Arc Stage 1' }
        ]
      },
      {
        title: 'Stage 2 · Off-Clock Honesty (Affection ≥ 25)',
        where: 'Gift Dark Chocolate ($35) + Talk in Pantry / HR',
        done: (s) => s.side.hr >= 2,
        options: [
          { label: 'Listen without trying to fix anything', fx: { aff: { hr: 12 }, trust: { hr: 10 }, side: { hr: 2 }, flags: { hrCover: true } }, outcome: 'Unlocks hrCover (lowers M3 suspicion)' },
          { label: 'Promise to keep her secret too', fx: { aff: { hr: 10 }, trust: { hr: 12 }, side: { hr: 2 }, flags: { hrCover: true } }, outcome: 'Unlocks hrCover' }
        ]
      },
      {
        title: 'Stage 3 · Midnight Pantry Bond (Affection ≥ 50) & Ch 4–9',
        where: 'Pantry / HR (with Aff ≥ 50 or Ch 4–9 Invite)',
        done: (s) => Boolean(s.flags?.hrBond),
        options: [
          { label: '“I’m here, Sadia. Off the clock.”', fx: { aff: { hr: 15 }, trust: { hr: 10 }, gallery: 'G_hr' }, outcome: 'Unlocks hrBond + G_hr' },
          { label: '“Just as a friend tonight.” (Decline)', fx: { trust: { hr: 6 } }, outcome: 'Kind decline, trust preserved' }
        ]
      },
      {
        title: 'Ch 10 · Park Walk & Committed Finale',
        where: 'Ch 10 Messages -> Open Sadia Thread',
        done: (s) => Boolean(s.flags?.hr_intimate_final),
        options: [
          { label: 'Meet -> Careful & Real -> Private -> Stay', fx: { aff: { hr: 14 }, trust: { hr: 10 }, gallery: 'G_hr_end' }, outcome: 'Unlocks G_hr_end + Sadia Epilogue' }
        ]
      }
    ];
  }

  // Default: 'main'
  return [
    {
      title: 'Ch 1 (M1) · Read Row 44 Email',
      where: 'Your Desk · Any slot',
      done: (s) => Boolean(s.flags?.introDone) && s.main >= 1,
      options: [
        { label: 'Forward it to Riya', fx: { aff: { rival: 5 }, main: 1 }, outcome: 'Goes to M1b' },
        { label: 'Take it straight to Nusrat', fx: { trust: { boss: 5 }, suspicion: 3, main: 1 }, outcome: 'Goes to M1c' },
        { label: 'Say nothing. Watch.', fx: { reputation: 3, stress: 4, main: 1 }, outcome: 'Goes to M1d' }
      ]
    },
    {
      title: 'Ch 2 (M2) · Halcyon Briefing & Day 2',
      where: 'Conference Room (Afternoon+) · Lobby (Day 2)',
      done: (s) => s.main >= 2 || Boolean(s.flags?.ch2_complete),
      options: [
        { label: 'Back Nusrat’s timeline', fx: { trust: { boss: 6 }, aff: { rival: -3 }, reputation: 4, main: 2 }, outcome: 'Favors Nusrat' },
        { label: 'Press for internal log check', fx: { aff: { rival: 6 }, trust: { boss: -2 }, suspicion: 6, main: 2 }, outcome: 'Favors Riya' },
        { label: 'Volunteer to reconcile sheet', fx: { reputation: 5, stress: 6, main: 2 }, outcome: 'Balanced' }
      ]
    },
    {
      title: 'Ch 3 (M3) · Pull Audit Logs & Day 3',
      where: 'Server Room (Night 23:00 or Spare Keycard)',
      done: (s) => s.main >= 3 || Boolean(s.flags?.ch3_complete),
      options: [
        { label: 'Use Riya’s checksum (riyaNumbers)', fx: { suspicion: 3, main: 3 }, outcome: 'Clean proof, low suspicion' },
        { label: 'Use Sadia’s HR cover (hrCover)', fx: { suspicion: 2, main: 3 }, outcome: 'Lowest suspicion' },
        { label: 'Extract full log directly', fx: { suspicion: 10, stress: 6, main: 3 }, outcome: 'Full proof, high suspicion' }
      ]
    },
    {
      title: 'Ch 4–7 (M4) · Confide & Choice Point',
      where: 'CEO / HR Office · Day 4–7 Evenings',
      done: (s) => s.main >= 4 || Boolean(s.flags?.ch4_complete),
      options: [
        { label: 'Confide in Nusrat', fx: { trust: { boss: 8 }, main: 4 }, outcome: 'Executive path lean' },
        { label: 'Confide in Sadia', fx: { trust: { hr: 8 }, suspicion: -5, main: 4 }, outcome: 'Reduces suspicion' },
        { label: 'Confide in Riya (Aff ≥ 30)', fx: { trust: { rival: 8 }, main: 4 }, outcome: 'Riya ally path' }
      ]
    },
    {
      title: 'Ch 8 (M5) · Rooftop Call & All-Hands',
      where: 'Rooftop (Evening+) · Day 8 All-Hands',
      done: (s) => s.main >= 5 || Boolean(s.flags?.ch8_complete),
      options: [
        { label: 'Expose Halcyon (Whistleblower)', fx: { main: 5, flags: { finalChoice: 'whistleblower' } }, outcome: 'Whistleblower Ending' },
        { label: 'Bury Row 44 (Executive)', fx: { main: 5, flags: { finalChoice: 'executive' } }, outcome: 'Executive Ending' },
        { label: 'Walk away together (Aff ≥ 55)', fx: { main: 5, flags: { finalChoice: 'escape' } }, outcome: 'Escape Ending' },
        { label: 'Keep head down (Survivor)', fx: { main: 5, flags: { finalChoice: 'survivor' } }, outcome: 'Survivor Ending' }
      ]
    },
    {
      title: 'Ch 9–10 (M6) · Resolution & Final Epilogue',
      where: 'Day 9 Side Finales · Day 10 Messages',
      done: (s) => Boolean(s.flags?.ch10_complete) || Boolean(s.ending),
      options: [
        { label: 'Commit to Nusrat / Riya / Sadia', fx: { gallery: 'G_boss_end' }, outcome: 'Committed Epilogue + End Gallery' },
        { label: 'Leave messages unread / Ask for space', fx: { stress: -6 }, outcome: 'Alone or Soft Epilogue' }
      ]
    }
  ];
}

// Legacy helper kept for compatibility
export function getWalkthroughPath(state) {
  return getFlowchartFor('main', state).map((n, i) => ({
    id: `wt_${i}`,
    route: 'Main Story',
    title: n.title,
    where: n.where,
    reward: n.options?.[0]?.outcome || '',
    done: n.done
  }));
}

export function renderWalkthrough(state) {
  let activeTab = 'main';
  const tabs = getWalkthroughTabs();
  const wrap = el('div', { class: 'list-stack', style: 'gap:14px;' });

  const unlockedCount = getUnlockedGallery(state).length;
  const headerBar = el('div', { class: 'wt-summary' }, [
    el('span', { class: 'chip chip-teal', text: `Galleries Unlocked: ${unlockedCount}/7` }),
    el('span', { class: 'label-mono', text: 'Select a story tab to trace every option & stat effect' })
  ]);
  wrap.appendChild(headerBar);

  const tabRow = el('div', { class: 'wt-tabs' });
  const flowContainer = el('div', { class: 'wt-path' });

  function drawFlow() {
    tabRow.replaceChildren();
    flowContainer.replaceChildren();

    for (const t of tabs) {
      tabRow.appendChild(
        el('button', {
          class: `btn ${activeTab === t.id ? 'btn-primary' : 'btn-ghost'}`,
          type: 'button',
          text: t.label,
          onClick: () => {
            activeTab = t.id;
            drawFlow();
          }
        })
      );
    }

    const nodes = getFlowchartFor(activeTab, state);
    let foundNext = false;

    for (const node of nodes) {
      const isDone = node.done(state);
      const isCurrent = !isDone && !foundNext;
      if (isCurrent) foundNext = true;

      const statusClass = isDone ? 'is-done' : isCurrent ? 'is-current' : '';
      const statusLabel = isDone ? '✓ Done' : isCurrent ? '● Next' : '○ Later';

      const optList = el('div', { class: 'wt-options' });
      for (const opt of node.options) {
        const fxText = formatFxSummary(opt.fx);
        optList.appendChild(
          el('div', { class: 'wt-opt-row' }, [
            el('div', { class: 'wt-opt-label', text: `▸ ${opt.label}` }),
            fxText ? el('div', { class: 'wt-opt-fx', text: fxText }) : null,
            opt.outcome ? el('div', { class: 'wt-opt-out', text: `Result: ${opt.outcome}` }) : null
          ])
        );
      }

      flowContainer.appendChild(
        el('div', { class: `wt-node ${statusClass}` }, [
          el('div', { class: 'wt-dot', 'aria-hidden': 'true' }),
          el('div', { class: 'wt-card' }, [
            el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;' }, [
              el('strong', { style: 'font-size:15px;', text: node.title }),
              el('span', { class: `chip ${isDone ? 'chip-teal' : isCurrent ? 'chip-amber' : ''}`, text: statusLabel })
            ]),
            el('div', { style: 'font-size:12px;color:var(--mute);margin-bottom:8px;', text: node.where }),
            optList
          ])
        ])
      );
    }
  }

  drawFlow();
  wrap.appendChild(tabRow);
  wrap.appendChild(flowContainer);
  return wrap;
}
