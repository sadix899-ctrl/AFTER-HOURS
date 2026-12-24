import { ROOMS, presentAt } from './schedule.js';
import { actionsFor } from './actions.js';
import { CHAR_META, el } from './util.js';
import { moodTier } from './stats.js';
import { pickCharacterMedia, createMediaElement } from './media.js';
import { ENDINGS } from './scenes.js';

export function showScreen(name) {
  const screens = ['title', 'map', 'location', 'ending'];
  for (const s of screens) {
    const node = document.getElementById(`screen-${s}`);
    if (node) node.classList.toggle('hidden', s !== name);
  }
  const hud = document.getElementById('hud');
  if (hud) {
    hud.classList.toggle('hidden', name === 'title' || name === 'ending');
  }
}

export function renderTitle({
  hasSavedGame,
  savedSummary,
  diff = 'normal',
  onDiffChange,
  onNewGame,
  onContinue,
  onHowTo,
  onWalkthrough,
  onFullscreen
}) {
  const root = document.getElementById('screen-title');
  if (!root) return;
  root.replaceChildren();

  let activeChar = 'all';
  let mediaSeed = 0;

  const QUOTES = {
    all: 'One office floor. Three women. Row 44 is under your name. Choose who you trust before Friday closes.',
    boss: '“You work late. I notice. Most people leave at five and call it loyalty.” — Nusrat Rahman, CEO (34)',
    rival: '“You stole my formatting trick. I’m furious and a little impressed.” — Riya Kapoor, Senior Analyst (29)',
    hr: '“I keep everyone’s secrets and nobody keeps mine. Tonight I’m off the clock.” — Sadia Islam, HR (27)'
  };

  const bg = el('div', { class: 'renpy-title-bg' });
  const scrim = el('div', { class: 'renpy-title-scrim' });
  const heroQuote = el('p', { class: 'title-sub', text: QUOTES.all });
  const castPills = el('div', { class: 'title-cast-pills' });
  const diffPills = el('div', { class: 'title-diff-pills' });

  function renderBackground() {
    bg.replaceChildren();
    if (activeChar === 'all') {
      bg.classList.remove('is-single');
      for (const cid of ['boss', 'rival', 'hr']) {
        const panel = el('div', { class: 'renpy-title-bg-panel' });
        const item = pickCharacterMedia(cid, 'chat', mediaSeed, true);
        const mediaEl = createMediaElement(item, { alt: CHAR_META[cid].name });
        if (mediaEl) panel.appendChild(mediaEl);
        panel.addEventListener('click', () => {
          activeChar = cid;
          updateInteractive();
        });
        bg.appendChild(panel);
      }
    } else {
      bg.classList.add('is-single');
      const panel = el('div', { class: 'renpy-title-bg-panel' });
      const item = pickCharacterMedia(activeChar, 'chat', mediaSeed, false);
      const mediaEl = createMediaElement(item, { alt: CHAR_META[activeChar].name, autoplay: true });
      if (mediaEl) panel.appendChild(mediaEl);
      bg.appendChild(panel);
    }
  }

  function renderCastControls() {
    castPills.replaceChildren();
    const opts = [
      { id: 'all', label: 'All Cast' },
      { id: 'boss', label: 'Nusrat' },
      { id: 'rival', label: 'Riya' },
      { id: 'hr', label: 'Sadia' }
    ];
    for (const o of opts) {
      castPills.appendChild(
        el('button', {
          class: `btn-icon ${activeChar === o.id ? 'is-active' : ''}`,
          type: 'button',
          text: o.label,
          onClick: () => {
            activeChar = o.id;
            updateInteractive();
          }
        })
      );
    }
    castPills.appendChild(
      el('button', {
        class: 'btn-icon',
        type: 'button',
        title: 'Cycle photo / video',
        text: '↻ Next Photo',
        onClick: () => {
          mediaSeed += 1;
          renderBackground();
        }
      })
    );
  }

  function renderDiffControls() {
    diffPills.replaceChildren();
    for (const d of ['easy', 'normal', 'hard']) {
      diffPills.appendChild(
        el('button', {
          class: `btn-icon ${diff === d ? 'is-active' : ''}`,
          type: 'button',
          text: d.toUpperCase(),
          onClick: () => {
            diff = d;
            onDiffChange?.(d);
            renderDiffControls();
          }
        })
      );
    }
  }

  function updateInteractive() {
    renderBackground();
    renderCastControls();
    heroQuote.textContent = QUOTES[activeChar] || QUOTES.all;
  }

  const sidebar = el('aside', { class: 'renpy-sidebar' }, [
    el('div', {}, [
      el('div', { class: 'label-mono', text: 'Visual Novel · Ninth Floor' }),
      el('nav', { class: 'renpy-nav-list', 'aria-label': 'Main menu' }, [
        el('button', { class: 'renpy-menu-btn is-primary-menu', type: 'button', text: 'New Game', onClick: onNewGame }),
        el('button', {
          class: 'renpy-menu-btn',
          type: 'button',
          text: savedSummary ? `Continue (${savedSummary})` : 'Continue',
          disabled: hasSavedGame ? null : 'disabled',
          onClick: onContinue
        }),
        el('button', { class: 'renpy-menu-btn', type: 'button', text: 'Walkthrough', onClick: onWalkthrough }),
        el('button', { class: 'renpy-menu-btn', type: 'button', text: 'How to Play', onClick: onHowTo }),
        el('button', { class: 'renpy-menu-btn', type: 'button', text: 'Fullscreen', onClick: onFullscreen })
      ])
    ]),
    el('div', { class: 'title-sidebar-foot' }, [
      el('div', { class: 'label-mono', style: 'margin-bottom:6px;', text: 'Difficulty' }),
      diffPills
    ])
  ]);

  const hero = el('div', { class: 'renpy-hero' }, [
    el('span', { class: 'chip chip-amber', style: 'margin-bottom:12px;', text: 'Chapters 1–10 · Interactive Edition' }),
    el('h1', { class: 'title-heading', text: 'AFTER HOURS' }),
    heroQuote,
    castPills
  ]);

  updateInteractive();
  renderDiffControls();

  const layout = el('div', { class: 'renpy-title-layout' }, [sidebar, hero]);

  root.appendChild(bg);
  root.appendChild(scrim);
  root.appendChild(layout);
}

export function renderLocation(state, { onBack, onAction, onTalk, onOpenBag }) {
  const root = document.getElementById('screen-location');
  if (!root) return;
  root.replaceChildren();

  const room = ROOMS[state.location] || ROOMS.lobby;

  const header = el('div', { class: 'location-header' }, [
    el('div', { class: 'location-title-wrap' }, [
      el('h2', { text: room.name }),
      el('p', { text: room.flavor })
    ]),
    el('button', { class: 'btn btn-ghost', type: 'button', text: '← Floor Map', onClick: onBack })
  ]);

  const actions = actionsFor(room.id, state);
  const actionList = el('div', { class: 'list-stack' });
  for (const act of actions) {
    const check = act.req(state);
    actionList.appendChild(
      el('button', {
        class: `action-row ${act.story ? 'story-action' : ''}`,
        type: 'button',
        disabled: check.ok ? null : 'disabled',
        onClick: () => onAction(act)
      }, [
        el('span', { class: 'action-icon-tile', text: act.ic }),
        el('div', { class: 'action-meta' }, [
          el('span', { class: 'action-title', text: check.ok ? act.label : `🔒 ${act.label}` }),
          el('span', { class: 'action-desc', text: check.ok ? act.desc : check.reason })
        ]),
        el('span', { class: 'chip', text: act.cost === 0 ? 'Free' : `${act.cost} slot` })
      ])
    );
  }

  const actionsPanel = el('div', { class: 'card' }, [
    el('div', { class: 'label-mono', style: 'margin-bottom:10px;', text: 'Actions' }),
    actionList
  ]);

  const people = presentAt(room.id, state.slot);
  const peopleList = el('div', { class: 'list-stack' });
  if (people.length === 0) {
    peopleList.appendChild(el('p', { style: 'margin:0;color:var(--dim);font-size:14px;', text: 'Nobody else is in this room right now.' }));
  } else {
    for (const cid of people) {
      const ch = CHAR_META[cid];
      const stats = state.chars[cid];
      const tier = moodTier(stats.aff);
      const mediaItem = pickCharacterMedia(cid, 'chat', state.day + state.slot);
      const mediaEl = createMediaElement(mediaItem, {
        className: 'location-media-frame',
        alt: ch.name,
        controls: false,
        autoplay: true
      });

      peopleList.appendChild(
        el('div', { class: 'card', style: 'background-color:var(--surface-2);' }, [
          mediaEl,
          el('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px;' }, [
            el('strong', { style: `color:${ch.color};font-family:var(--font-display);font-size:19px;`, text: ch.name }),
            el('span', { class: 'chip', text: `${tier} · Aff ${stats.aff} · Trust ${stats.trust}` })
          ]),
          el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
            el('button', { class: 'btn btn-primary', type: 'button', text: 'Talk', onClick: () => onTalk(cid) }),
            el('button', { class: 'btn btn-ghost', type: 'button', text: 'Give Gift', onClick: () => onOpenBag() })
          ])
        ])
      );
    }
  }

  const peoplePanel = el('div', { class: 'card' }, [
    el('div', { class: 'label-mono', style: 'margin-bottom:10px;', text: 'Present Here' }),
    peopleList
  ]);

  root.appendChild(header);
  root.appendChild(el('div', { class: 'two-col' }, [actionsPanel, peoplePanel]));
}

export function renderEnding(state, endingId, onRestart) {
  const root = document.getElementById('screen-ending');
  if (!root) return;
  root.replaceChildren();

  const data = ENDINGS[endingId] || ENDINGS.survivor;

  const bondedChar = state.flags?.bossBond ? 'boss' : state.flags?.rivalBond ? 'rival' : state.flags?.hrBond ? 'hr' : null;
  const mediaItem = bondedChar ? pickCharacterMedia(bondedChar, 'chat', state.day, true) : null;
  const mediaEl = mediaItem ? createMediaElement(mediaItem, { className: 'location-media-frame', alt: CHAR_META[bondedChar].name }) : null;

  const card = el('div', { class: 'card ending-wrap' }, [
    mediaEl,
    el('span', { class: 'chip chip-amber', text: data.subtitle }),
    el('h1', { style: 'font-family:var(--font-display);color:var(--teal);margin:14px 0 10px;font-size:34px;', text: data.title }),
    el('p', { style: 'color:var(--dim);font-size:16px;line-height:1.65;margin:0 0 20px;', text: data.epilogue }),
    el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px;' }, [
      el('span', { class: 'chip', text: `Day ${state.day}` }),
      el('span', { class: 'chip', text: `Reputation ${state.reputation}` }),
      el('span', { class: 'chip', text: `Nusrat ${state.chars.boss.aff}/${state.chars.boss.trust}` }),
      el('span', { class: 'chip', text: `Riya ${state.chars.rival.aff}/${state.chars.rival.trust}` }),
      el('span', { class: 'chip', text: `Sadia ${state.chars.hr.aff}/${state.chars.hr.trust}` })
    ]),
    el('button', { class: 'btn btn-primary', type: 'button', text: 'Play Again', onClick: onRestart })
  ]);

  root.appendChild(card);
}
