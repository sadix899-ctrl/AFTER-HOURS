import { CHAR_META, el } from './util.js';
import { ROOMS, presentAt } from './schedule.js';
import { actionsFor } from './actions.js';
import { moodTier } from './stats.js';
import { characterPortraitSVG, isLocalMediaEnabled, pickLocalMedia } from './media.js';
import { ENDINGS } from './scenes.js';

export function showScreen(name) {
  const screens = ['title', 'map', 'location', 'ending'];
  for (const s of screens) {
    const node = document.getElementById(`screen-${s}`);
    if (node) node.classList.toggle('is-active', s === name);
  }
  const hud = document.getElementById('hud');
  if (hud) {
    hud.classList.toggle('is-hidden', name === 'title' || name === 'ending');
  }
}

export function renderTitle(state, { canContinue, onNewGame, onContinue, onHow }) {
  const root = document.getElementById('screen-title');
  if (!root) return;
  root.innerHTML = '';

  const castOrder = ['boss', 'rival', 'hr'];
  const bios = {
    boss: 'Built this floor from nothing. Guards her legacy behind black coffee and dry wit.',
    rival: 'Sharp, restless, and keeping score—until she sees someone worth trusting.',
    hr: 'Keeps everyone’s secrets on the ninth floor. Waiting for someone to show up for her.'
  };

  const cards = castOrder.map(cid => {
    const meta = CHAR_META[cid];
    const portraitBox = el('div', { class: 'char-card__portrait' });
    portraitBox.innerHTML = characterPortraitSVG(cid);

    return el('article', { class: 'char-card' }, [
      el('div', { class: 'char-card__bar', style: `background:${meta.color}` }),
      portraitBox,
      el('div', { class: 'char-card__body' }, [
        el('div', { class: 'label-mono', text: `${meta.role} · Age ${meta.age}` }),
        el('div', { class: 'serif-h2', style: `font-size:20px;color:${meta.color}`, text: meta.name }),
        el('div', { class: 'action-row__desc', text: bios[cid] })
      ])
    ]);
  });

  const wrap = el('div', { class: 'title-wrap' }, [
    el('div', { class: 'title-kicker', text: 'Browser Office Life-Sim · Narrative RPG' }),
    el('h1', { class: 'title-heading', text: 'AFTER HOURS: Ninth Floor' }),
    el('p', {
      class: 'title-sub',
      text: 'Eight days. Three adult colleagues. One falsified Row 44 audit. Spend your hours carefully—every alliance and secret changes who survives the merger.'
    }),
    el('div', { class: 'title-cast' }, cards),
    el('div', { class: 'title-btns' }, [
      el('button', { type: 'button', class: 'btn btn-primary', text: 'New Game', onClick: () => onNewGame?.() }),
      el('button', {
        type: 'button',
        class: 'btn btn-ghost',
        text: 'Continue',
        disabled: !canContinue ? true : null,
        onClick: () => onContinue?.()
      }),
      el('button', { type: 'button', class: 'btn btn-ghost', text: 'How to Play', onClick: () => onHow?.() })
    ])
  ]);

  root.appendChild(wrap);
}

export function renderLocation(state, { onBack, onAction, onTalk, onGift }) {
  const root = document.getElementById('screen-location');
  if (!root) return;
  root.innerHTML = '';

  const room = ROOMS[state.location];
  const header = el('div', { class: 'loc-header' }, [
    el('div', {}, [
      el('div', { class: 'label-mono', text: 'Current Location' }),
      el('h2', { class: 'serif-h2', text: room?.name || state.location }),
      el('div', { class: 'action-row__desc', text: room?.flavor || '' })
    ]),
    el('button', { type: 'button', class: 'btn btn-ghost', text: '← Floor Map', onClick: () => onBack?.() })
  ]);

  const actions = actionsFor(state.location, state);
  const actionNodes = actions.map(act => {
    const check = act.req(state);
    const btn = el('button', {
      type: 'button',
      class: `action-row${act.story ? ' is-story' : ''}`,
      disabled: !check.ok ? true : null,
      onClick: () => check.ok && onAction?.(act)
    }, [
      el('div', { class: 'action-row__ic', text: act.ic }),
      el('div', { class: 'action-row__meta' }, [
        el('div', { class: 'action-row__title', text: check.ok ? act.label : `🔒 ${act.label}` }),
        el('div', { class: 'action-row__desc', text: check.ok ? act.desc : check.reason })
      ]),
      act.story
        ? el('span', { class: 'tag-story', text: 'Story' })
        : el('span', { class: 'chip', text: act.cost === 0 ? 'Free' : '1 Slot' })
    ]);
    return btn;
  });

  const leftCol = el('div', { class: 'panel stack' }, [
    el('div', { class: 'label-mono', text: 'Room Actions' }),
    ...actionNodes
  ]);

  const people = presentAt(state.location, state.slot);
  const peopleNodes = people.length
    ? people.map(cid => {
        const meta = CHAR_META[cid];
        const stats = state.chars[cid];
        const tier = moodTier(stats.aff);
        const hasPrefGift = (state.inv?.[meta.prefGift] || 0) > 0;

        const portrait = el('div', { style: 'width:68px;flex-shrink:0' });
        const localImg = isLocalMediaEnabled(state)
          ? pickLocalMedia(cid, 'chat', state, state.day + state.slot)
          : null;
        if (localImg && localImg.type === 'image') {
          const img = document.createElement('img');
          img.src = localImg.file;
          img.alt = meta.name;
          img.style.width = '68px';
          img.style.height = '68px';
          img.style.objectFit = 'cover';
          img.style.borderRadius = '6px';
          portrait.appendChild(img);
        } else {
          portrait.innerHTML = characterPortraitSVG(cid);
          const svgEl = portrait.querySelector('svg');
          if (svgEl) {
            svgEl.setAttribute('width', '68');
            svgEl.setAttribute('height', '68');
          }
        }

        const giftBtn = hasPrefGift
          ? el('button', {
              type: 'button',
              class: 'btn btn-ghost',
              text: `Gift ${meta.prefGift}`,
              onClick: () => onGift?.(meta.prefGift)
            })
          : null;

        return el('div', { class: 'panel stack', style: `border-left: 3px solid ${meta.color}` }, [
          el('div', { style: 'display:flex;gap:12px;align-items:center' }, [
            portrait,
            el('div', { style: 'flex:1;min-width:0' }, [
              el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap' }, [
                el('strong', { style: `color:${meta.color}`, text: meta.name }),
                el('span', { class: 'chip', text: tier })
              ]),
              el('div', { class: 'label-mono', text: meta.role })
            ])
          ]),
          el('div', { class: 'stat-bar' }, [
            el('div', { class: 'stat-bar__head' }, [
              el('span', { class: 'stat-bar__label', text: 'Affection' }),
              el('span', { class: 'stat-bar__val', text: String(stats.aff) })
            ]),
            el('div', { class: 'stat-bar__track' }, [
              el('div', { class: 'stat-bar__fill fill-aff', style: `width:${stats.aff}%` })
            ])
          ]),
          el('div', { class: 'stat-bar' }, [
            el('div', { class: 'stat-bar__head' }, [
              el('span', { class: 'stat-bar__label', text: 'Trust' }),
              el('span', { class: 'stat-bar__val', text: String(stats.trust) })
            ]),
            el('div', { class: 'stat-bar__track' }, [
              el('div', { class: 'stat-bar__fill fill-trust', style: `width:${stats.trust}%` })
            ])
          ]),
          el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap' }, [
            el('button', { type: 'button', class: 'btn btn-primary', text: `Talk to ${meta.short}`, onClick: () => onTalk?.(cid) }),
            giftBtn
          ])
        ]);
      })
    : [el('div', { class: 'panel log-row', text: 'No colleagues are in this room during this time slot.' })];

  const rightCol = el('div', { class: 'stack' }, [
    el('div', { class: 'label-mono', text: 'People Here' }),
    ...peopleNodes
  ]);

  root.appendChild(header);
  root.appendChild(el('div', { class: 'two-col' }, [leftCol, rightCol]));
}

export function renderEnding(state, endingId, onRestart) {
  const root = document.getElementById('screen-ending');
  if (!root) return;
  root.innerHTML = '';

  const info = ENDINGS[endingId] || ENDINGS.survivor;
  const card = el('div', { class: 'panel ending-card' }, [
    el('div', { class: 'label-mono', text: info.subtitle }),
    el('h1', { class: 'ending-title', text: info.title }),
    el('p', { class: 'action-row__desc', style: 'font-size:15px;line-height:1.65', text: info.epilogue }),
    el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;justify-content:center' }, [
      el('span', { class: 'chip', text: `Day ${state.day}` }),
      el('span', { class: 'chip', text: `Reputation ${state.reputation}` }),
      el('span', { class: 'chip', text: `Nusrat ${state.chars.boss.aff}/${state.chars.boss.trust}` }),
      el('span', { class: 'chip', text: `Riya ${state.chars.rival.aff}/${state.chars.rival.trust}` }),
      el('span', { class: 'chip', text: `Sadia ${state.chars.hr.aff}/${state.chars.hr.trust}` })
    ]),
    el('button', { type: 'button', class: 'btn btn-primary', text: 'Play Again', onClick: () => onRestart?.() })
  ]);

  root.appendChild(card);
}
