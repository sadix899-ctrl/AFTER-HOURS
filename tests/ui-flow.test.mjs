import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { freshState } from '../js/state.js';
import { formatFxSummary } from '../js/util.js';
import { getWalkthroughTabs, getFlowchartFor } from '../js/walkthrough.js';

describe('zero-reset, option fx preview & flowchart walkthrough', () => {
  it('resets all player and character stats to zero in freshState()', () => {
    const s = freshState();
    assert.equal(s.energy, 0);
    assert.equal(s.money, 0);
    assert.equal(s.reputation, 0);
    assert.equal(s.stress, 0);
    assert.equal(s.suspicion, 0);
    for (const cid of ['boss', 'rival', 'hr']) {
      assert.equal(s.chars[cid].aff, 0);
      assert.equal(s.chars[cid].trust, 0);
    }
  });

  it('formats option fx deltas clearly showing increases and decreases', () => {
    const text = formatFxSummary({
      energy: -12,
      money: 30,
      stress: 6,
      aff: { rival: 5 },
      trust: { boss: -2 },
      flags: { sharedMail: true },
      gallery: 'G_rival'
    });
    assert.ok(text.includes('-12 Energy'));
    assert.ok(text.includes('+$30'));
    assert.ok(text.includes('+6 Stress'));
    assert.ok(text.includes('+5 Riya Aff'));
    assert.ok(text.includes('-2 Nusrat Trust'));
    assert.ok(text.includes('Gallery: G_rival'));
  });

  it('provides Main Story and all 3 Character Story flowchart tabs with option outcomes', () => {
    const tabs = getWalkthroughTabs();
    assert.deepEqual(tabs.map(t => t.id), ['main', 'boss', 'rival', 'hr']);

    const s = freshState();
    for (const t of tabs) {
      const nodes = getFlowchartFor(t.id, s);
      assert.ok(nodes.length >= 3, `Tab ${t.id} should have flowchart nodes`);
      assert.ok(nodes.some(n => Array.isArray(n.options) && n.options.length > 0), `Tab ${t.id} should have option branches`);
    }
  });
});
