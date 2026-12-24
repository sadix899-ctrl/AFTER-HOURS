import { ITEMS } from './shop.js';
import { fx } from './state.js';
import { presentAt } from './schedule.js';
import { CHAR_META, el, toast } from './util.js';

export function useItem(state, itemId, presentChars = []) {
  const count = state.inv?.[itemId] || 0;
  if (count <= 0) return { ok: false, reason: 'None left in bag.' };

  const item = ITEMS[itemId];
  if (!item) return { ok: false, reason: 'Unknown item.' };

  if (item.giftTo) {
    if (!presentChars.includes(item.giftTo)) {
      const targetName = CHAR_META[item.giftTo]?.name || item.giftTo;
      return { ok: false, reason: `${targetName} is not in this room right now.` };
    }
  }

  fx(state, { ...item.fx, removeItem: itemId, log: `Used ${item.name}.` });
  return { ok: true };
}

export function renderBag(state, onUpdate) {
  const wrap = el('div', {});
  const entries = Object.entries(state.inv || {}).filter(([, qty]) => qty > 0);
  if (entries.length === 0) {
    wrap.appendChild(el('p', { style: 'margin:0;color:var(--dim);', text: 'Your bag is empty. Visit the Shop to stock up.' }));
    return wrap;
  }

  const present = presentAt(state.location, state.slot);
  const list = el('div', { class: 'list-stack' });

  for (const [itemId, qty] of entries) {
    const item = ITEMS[itemId];
    if (!item) continue;
    list.appendChild(
      el('div', { class: 'action-row', style: 'cursor:default;' }, [
        el('div', { class: 'action-meta' }, [
          el('span', { class: 'action-title', text: `${item.name} ×${qty}` }),
          el('span', { class: 'action-desc', text: item.desc })
        ]),
        el('button', {
          class: 'btn btn-primary',
          type: 'button',
          text: item.giftTo ? 'Give' : 'Use',
          onClick: () => {
            const res = useItem(state, itemId, present);
            if (res.ok) {
              toast(`Used ${item.name}.`, 'success');
              onUpdate?.();
            } else {
              toast(res.reason, 'warning');
            }
          }
        })
      ])
    );
  }

  wrap.appendChild(list);
  return wrap;
}
