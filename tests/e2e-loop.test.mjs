import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { freshState, fx } from '../js/state.js';
import { evaluateEnding } from '../js/stats.js';
import { newDay } from '../js/time.js';

describe('e2e loop simulation', () => {
  it('reaches whistleblower ending cleanly after M5/M6', () => {
    const s = freshState();
    fx(s, { main: 5, flags: { finalChoice: 'whistleblower' } });
    for (let i = 0; i < 5; i++) newDay(s);
    assert.equal(s.day, 6);
    assert.equal(evaluateEnding(s), 'whistleblower');
  });
});
