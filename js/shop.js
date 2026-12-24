import { fx } from './state.js';
import { el, toast } from './util.js';

export const ITEMS = {
  coffee: { id: 'coffee', name: 'Black Coffee', price: 18, desc: '+22 Energy', fx: { energy: 22 } },
  'energy-drink': { id: 'energy-drink', name: 'Energy Drink', price: 30, desc: '+38 Energy, -4 Stress', fx: { energy: 38, stress: -4 } },
  orchid: { id: 'orchid', name: 'Emerald Orchid', price: 60, desc: 'Gift for Nusrat (+10 Aff, +4 Trust)', giftTo: 'boss', fx: { aff: { boss: 10 }, trust: { boss: 4 } } },
  espresso: { id: 'espresso', name: 'Double Espresso', price: 40, desc: 'Gift for Riya (+10 Aff)', giftTo: 'rival', fx: { aff: { rival: 10 } } },
  chocolate: { id: 'chocolate', name: 'Dark Chocolate', price: 35, desc: 'Gift for Sadia (+10 Aff)', giftTo: 'hr', fx: { aff: { hr: 10 } } },
  'silk-tie': { id: 'silk-tie', name: 'Silk Tie / Lapel Pin', price: 55, desc: '+8 Reputation', fx: { reputation: 8 } },
  'calming-tea': { id: 'calming-tea', name: 'Calming Tea', price: 25, desc: '-18 Stress', fx: { stress: -18 } },
  'spare-badge': { id: 'spare-badge', name: 'Spare Keycard', price: 70, desc: '-15 Suspicion, unlocks Server Room early', fx: { suspicion: -15, flags: { spareBadge: true } } },
  mints: { id: 'mints', name: 'HR Mints', price: 10, desc: '-4 Stress', fx: { stress: -4 } },
  cookies: { id: 'cookies', name: 'Breakroom Cookies', price: 12, desc: '+8 Energy, -3 Stress', fx: { energy: 8, stress: -3 } },
  water: { id: 'water', name: 'Cold Water', price: 8, desc: '+6 Energy', fx: { energy: 6 } },
  condom: { id: 'condom', name: 'Protection', price: 15, desc: 'For consent-gated late-night scenes', fx: {} },
  blanket: { id: 'blanket', name: 'Folded Blanket', price: 20, desc: '-12 Stress', fx: { stress: -12 } }
};

export function buyItem(state, itemId) {
  const item = ITEMS[itemId];
  if (!item) return { ok: false, reason: 'Unknown item.' };
  if (state.money < item.price) {
    return { ok: false, reason: `Need $${item.price} (have $${state.money}).` };
  }
  fx(state, { money: -item.price, item: itemId, log: `Bought ${item.name} ($${item.price}).` });
  return { ok: true };
}

export function renderShop(state, onUpdate) {
  const wrap = el('div', {});
  wrap.appendChild(el('p', { style: 'margin:0 0 14px;color:var(--dim);', text: `Available balance: $${state.money}` }));

  const grid = el('div', { class: 'grid-2' });
  for (const item of Object.values(ITEMS)) {
    const canAfford = state.money >= item.price;
    const owned = state.inv[item.id] || 0;
    grid.appendChild(
      el('div', { class: 'card', style: 'background-color:var(--surface-2);display:flex;flex-direction:column;justify-content:space-between;gap:10px;' }, [
        el('div', {}, [
          el('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;' }, [
            el('strong', { text: item.name }),
            el('span', { class: 'chip chip-teal', text: `$${item.price}` })
          ]),
          el('div', { style: 'font-size:13px;color:var(--dim);', text: item.desc }),
          owned > 0 ? el('div', { class: 'label-mono', style: 'margin-top:6px;', text: `In bag: ${owned}` }) : null
        ]),
        el('button', {
          class: 'btn btn-primary',
          type: 'button',
          disabled: canAfford ? null : 'disabled',
          text: canAfford ? 'Buy' : 'Insufficient Funds',
          onClick: () => {
            const res = buyItem(state, item.id);
            if (res.ok) {
              toast(`Purchased ${item.name}.`, 'success');
              onUpdate?.();
            } else {
              toast(res.reason, 'warning');
            }
          }
        })
      ])
    );
  }
  wrap.appendChild(grid);
  return wrap;
}
