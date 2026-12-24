import { ROOMS, presentAt } from './schedule.js';
import { storyMarkerRoom } from './actions.js';
import { CHAR_META, el } from './util.js';
import { SLOTS } from './time.js';

export function renderMap(state, { onMove, onEnterCurrent, onTalk }) {
  const root = document.getElementById('screen-map');
  if (!root) return;
  root.innerHTML = '';

  const markerRoom = storyMarkerRoom(state);
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 760 440');
  svg.setAttribute('class', 'map-svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Ninth Floor interactive map');

  for (const room of Object.values(ROOMS)) {
    const g = document.createElementNS(svgNS, 'g');
    g.setAttribute('class', `map-room${state.location === room.id ? ' is-current' : ''}`);
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `Move to ${room.name}`);

    const rect = document.createElementNS(svgNS, 'rect');
    rect.setAttribute('x', String(room.x));
    rect.setAttribute('y', String(room.y));
    rect.setAttribute('width', String(room.w));
    rect.setAttribute('height', String(room.h));
    rect.setAttribute('rx', '6');
    g.appendChild(rect);

    const title = document.createElementNS(svgNS, 'text');
    title.setAttribute('x', String(room.x + 14));
    title.setAttribute('y', String(room.y + 26));
    title.textContent = room.name;
    g.appendChild(title);

    if (markerRoom === room.id) {
      const marker = document.createElementNS(svgNS, 'circle');
      marker.setAttribute('cx', String(room.x + room.w - 18));
      marker.setAttribute('cy', String(room.y + 22));
      marker.setAttribute('r', '5.5');
      marker.setAttribute('fill', '#E5AE4A');
      g.appendChild(marker);
    }

    const chars = presentAt(room.id, state.slot);
    chars.forEach((cid, i) => {
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', String(room.x + 22 + i * 22));
      dot.setAttribute('cy', String(room.y + room.h - 22));
      dot.setAttribute('r', '7');
      dot.setAttribute('fill', CHAR_META[cid]?.hex || '#ECEFF4');
      g.appendChild(dot);
    });

    const activate = () => onMove?.(room.id);
    g.addEventListener('click', activate);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
    svg.appendChild(g);
  }

  const mapPanel = el('div', { class: 'panel stack' }, [
    el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap' }, [
      el('div', {}, [
        el('div', { class: 'label-mono', text: 'Ninth Floor Plan' }),
        el('h2', { class: 'serif-h2', text: 'Select a Room' })
      ]),
      el('button', {
        type: 'button',
        class: 'btn btn-primary',
        text: `Open ${ROOMS[state.location]?.name || 'Room'}`,
        onClick: () => onEnterCurrent?.()
      })
    ]),
    svg,
    el('div', { style: 'display:flex;gap:12px;flex-wrap:wrap' }, [
      el('span', { class: 'chip', text: '● Nusrat (Teal)' }),
      el('span', { class: 'chip', text: '● Riya (Crimson)' }),
      el('span', { class: 'chip', text: '● Sadia (Amber)' }),
      el('span', { class: 'chip', text: '● Story Beat (Amber top-right)' })
    ])
  ]);

  const herePeople = presentAt(state.location, state.slot);
  const peopleNodes = herePeople.length
    ? herePeople.map(cid => {
        const meta = CHAR_META[cid];
        return el('div', { class: 'action-row', style: `border-left: 3px solid ${meta.color}` }, [
          el('div', { class: 'action-row__meta' }, [
            el('div', { class: 'action-row__title', text: meta.name }),
            el('div', { class: 'action-row__desc', text: meta.role })
          ]),
          el('button', {
            type: 'button',
            class: 'btn btn-ghost',
            text: 'Talk',
            onClick: () => onTalk?.(cid)
          })
        ]);
      })
    : [el('div', { class: 'log-row', text: 'Nobody is in this room right now.' })];

  const recentLogs = (state.log || []).slice(-6).reverse();
  const logNodes = recentLogs.length
    ? recentLogs.map(entry =>
        el('div', { class: 'log-row', text: `D${entry.day} ${SLOTS[entry.slot] || ''} — ${entry.text}` })
      )
    : [el('div', { class: 'log-row', text: 'No entries yet.' })];

  const sidePanel = el('div', { class: 'stack' }, [
    el('div', { class: 'panel stack' }, [
      el('div', { class: 'label-mono', text: `Present in ${ROOMS[state.location]?.name}` }),
      ...peopleNodes
    ]),
    el('div', { class: 'panel stack' }, [
      el('div', { class: 'label-mono', text: 'Activity Log' }),
      ...logNodes
    ])
  ]);

  root.appendChild(el('div', { class: 'two-col' }, [mapPanel, sidePanel]));
}
