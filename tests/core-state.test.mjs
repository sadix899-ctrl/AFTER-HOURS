import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { freshState, fx } from '../js/state.js';
import { applyActionCost, evaluateEnding, moodTier } from '../js/stats.js';
import { spendSlot, newDay, canEndDay } from '../js/time.js';
import { saveGame, loadGame } from '../js/save.js';

describe('core state, stats, time, save', () => {
  it('applies fx and clamps bounded stats to 0..100', () => {
    const s = freshState();
    fx(s, { energy: 500, stress: -50, aff: { boss: 200 }, flags: { introDone: true } });
    assert.equal(s.energy, 100);
    assert.equal(s.stress, 0);
    assert.equal(s.chars.boss.aff, 100);
    assert.equal(s.flags.introDone, true);
  });

  it('scales work energy drain, money gain, and suspicion gain by difficulty', () => {
    const s = freshState();
    s.settings.diff = 'hard';
    const scaled = applyActionCost(s, { energy: -20, money: 100, suspicion: 10 });
    assert.equal(scaled.energy, -27);
    assert.equal(scaled.money, 80);
    assert.equal(scaled.suspicion, 14);
  });

  it('rolls day on Night slot spend and recovers stats', () => {
    const s = freshState();
    s.slot = 3;
    s.energy = 20;
    s.stress = 40;
    s.suspicion = 20;
    const res = spendSlot(s, 1);
    assert.equal(res.rolledDay, true);
    assert.equal(s.day, 2);
    assert.equal(s.slot, 0);
    assert.equal(s.energy, 66);
    assert.equal(s.stress, 31);
    assert.equal(s.suspicion, 15);
    assert.equal(canEndDay(s), false);
  });

  it('prioritizes burnout and scapegoat loss states over finalChoice and day 8', () => {
    const s = freshState();
    s.day = 8;
    s.flags.finalChoice = 'executive';
    s.stress = 100;
    assert.equal(evaluateEnding(s), 'burnout');

    s.stress = 85;
    s.energy = 0;
    assert.equal(evaluateEnding(s), 'burnout');

    s.stress = 20;
    s.energy = 50;
    s.suspicion = 100;
    assert.equal(evaluateEnding(s), 'scapegoat');
  });

  it('maps mood tiers accurately', () => {
    assert.equal(moodTier(0), 'guarded');
    assert.equal(moodTier(15), 'curious');
    assert.equal(moodTier(40), 'warm');
    assert.equal(moodTier(70), 'devoted');
  });

  it('recovers cleanly from corrupted localStorage', () => {
    const mockStorage = {
      data: { afterhours_v2: '{broken json' },
      getItem(k) { return this.data[k] ?? null; },
      setItem(k, v) { this.data[k] = v; },
      removeItem(k) { delete this.data[k]; }
    };
    assert.equal(loadGame(mockStorage), null);
    const s = freshState();
    s.day = 4;
    assert.equal(saveGame(s, mockStorage), true);
    const loaded = loadGame(mockStorage);
    assert.equal(loaded.day, 4);
  });
});
