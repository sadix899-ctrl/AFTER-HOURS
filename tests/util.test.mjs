import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { clamp, interpolate, addLog } from '../js/util.js';

describe('util', () => {
  it('clamps numbers within [min, max]', () => {
    assert.equal(clamp(120, 0, 100), 100);
    assert.equal(clamp(-5, 0, 100), 0);
    assert.equal(clamp(42, 0, 100), 42);
  });

  it('interpolates scene tokens', () => {
    const mockState = { day: 3, slot: 2, flags: {} };
    const out = interpolate('Day {day} ({slot}) with {char.name} — {char.role}', mockState, 'boss');
    assert.equal(out, 'Day 3 (Evening) with Nusrat Rahman — CEO');
  });

  it('appends log entries with day and slot', () => {
    const s = { day: 1, slot: 0, log: [] };
    addLog(s, 'Arrived on the ninth floor.');
    assert.equal(s.log.length, 1);
    assert.deepEqual(s.log[0], { day: 1, slot: 0, text: 'Arrived on the ninth floor.' });
  });
});
