import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { freshState } from '../js/state.js';
import { buyItem } from '../js/shop.js';
import { useItem } from '../js/bag.js';

describe('shop and bag/gifts', () => {
  it('buys items when money is sufficient and blocks when broke', () => {
    const s = freshState();
    s.money = 50;
    assert.equal(buyItem(s, 'orchid').ok, false);
    assert.equal(buyItem(s, 'espresso').ok, true);
    assert.equal(s.money, 10);
    assert.equal(s.inv.espresso, 1);
  });

  it('refuses/does not consume gifts when target character is absent', () => {
    const s = freshState();
    s.inv.orchid = 1;
    const res = useItem(s, 'orchid', ['rival']);
    assert.equal(res.ok, false);
    assert.equal(s.inv.orchid, 1);

    const okRes = useItem(s, 'orchid', ['boss']);
    assert.equal(okRes.ok, true);
    assert.equal(s.inv.orchid || 0, 0);
    assert.equal(s.chars.boss.aff, 10);
    assert.equal(s.chars.boss.trust, 4);
  });
});
