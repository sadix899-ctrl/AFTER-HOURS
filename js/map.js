import { ROOMS, presentAt } from './schedule.js';
import { storyMarkerRoom } from './actions.js';
import { CHAR_META, el } from './util.js';
import { moodTier } from './stats.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

export function renderMap(state, { onMove, onTalk }) {
  const root = document.getElementById('screen-map');
  if (!root) return;
  root.replaceChildren();

  const markerRoom = storyMarkerRoom(state);

  const svg = svgEl('svg', { viewBox: '0 0 760 440', class: 'map-svg', role: 'img', 'aria-label': 'Ninth floor map' });

  for (const room of Object.values(ROOMS)) {
    const isCurrent = state.location === room.id;
    const g = svgEl('g', {
      class: `map-room ${isCurrent ? 'is-current' : ''}`,
      tabindex: '0',
      role: 'button',
      'aria-label': `Move to ${room.name}`
    });
    g.addEventListener('click', () => onMove(room.id));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onMove(room.id);
      }
    });

    g.appendChild(svgEl('rect', { x: room.x, y: room.y, width: room.w, height: room.h, rx: 6 }));

    const label = svgEl('text', { x: room.x + 10, y: room.y + 22, class: 'map-room-label' });
    label.textContent = room.name;
    g.appendChild(label);

    if (markerRoom === room.id) {
      g.appendChild(svgEl('circle', { cx: room.x + room.w - 14, cy: room.y + 16, r: 5, fill: '#E5AE4A' }));
    }

    const people = presentAt(room.id, state.slot);
    people.forEach((cid, idx) => {
      const ch = CHAR_META[cid];
      if (!ch) return;
      g.appendChild(svgEl('circle', {
        cx: room.x + 16 + idx * 16,
        cy: room.y + room.h - 16,
        r: 5.5,
        fill: ch.hex
      }));
    });

    svg.appendChild(g);
  }

  const mapCard = el('div', { class: 'card' }, [
    el('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;' }, [
      el('h2', { style: 'margin:0;font-family:var(--font-display);font-size:22px;', text: 'Ninth Floor Plan' }),
      el('span', { class: 'label-mono', text: 'Click a room to enter' })
    ]),
    svg
  ]);

  // Simplified single side panel: On the Floor + Recent Log
  const sideCard = el('div', { class: 'card' }, [
    el('div', { class: 'label-mono', style: 'margin-bottom:10px;', text: 'On the Floor Now' })
  ]);
  const peopleList = el('div', { class: 'list-stack', style: 'margin-bottom:16px;' });

  const seenChars = new Set();
  for (const room of Object.values(ROOMS)) {
    const chars = presentAt(room.id, state.slot);
    for (const cid of chars) {
      if (seenChars.has(cid)) continue;
      seenChars.add(cid);
      const ch = CHAR_META[cid];
      const stats = state.chars[cid];
      peopleList.appendChild(
        el('button', {
          class: 'action-row',
          type: 'button',
          onClick: () => {
            onMove(room.id);
            if (state.location === room.id) onTalk?.(cid);
          }
        }, [
          el('div', { class: 'action-meta' }, [
            el('span', { class: 'action-title', style: `color:${ch.color}`, text: `${ch.name} · ${room.name}` }),
            el('span', { class: 'action-desc', text: `${moodTier(stats.aff)} · Aff ${stats.aff} · Trust ${stats.trust}` })
          ]),
          el('span', { class: 'chip', text: 'Go' })
        ])
      );
    }
  }
  if (seenChars.size === 0) {
    peopleList.appendChild(el('p', { style: 'margin:0;color:var(--dim);font-size:13px;', text: 'The floor is quiet right now.' }));
  }
  sideCard.appendChild(peopleList);

  sideCard.appendChild(el('div', { class: 'label-mono', style: 'margin-bottom:8px;', text: 'Recent Log' }));
  const logs = state.log.slice(0, 4);
  if (logs.length === 0) {
    sideCard.appendChild(el('p', { style: 'margin:0;color:var(--dim);font-size:13px;', text: 'No entries yet.' }));
  } else {
    for (const item of logs) {
      sideCard.appendChild(el('div', { class: 'log-row', text: `D${item.day} · ${item.text}` }));
    }
  }

  root.appendChild(el('div', { class: 'two-col' }, [mapCard, sideCard]));
}
