import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES, ENDINGS } from '../js/scenes.js';
import { freshState } from '../js/state.js';

describe('M5-M6, E1-E8, and ENDINGS', () => {
  it('defines M5 with escape gated by any aff >= 55 and M6', () => {
    const m5Choices = SCENES.M5.steps.find(st => st.t === 'c').o;
    const esc = m5Choices.find(o => o.fx?.flags?.finalChoice === 'escape');
    assert.ok(esc && typeof esc.req === 'function');
    const s = freshState();
    assert.equal(esc.req(s), false);
    s.chars.hr.aff = 55;
    assert.equal(esc.req(s), true);
    assert.ok(SCENES.M6);
  });

  it('defines all 8 random events E1..E8 and 6 endings', () => {
    for (let i = 1; i <= 8; i++) {
      assert.ok(SCENES[`E${i}`], `Missing E${i}`);
    }
    for (const id of ['whistleblower', 'executive', 'escape', 'burnout', 'scapegoat', 'survivor']) {
      assert.ok(ENDINGS[id]?.title && ENDINGS[id]?.epilogue, `Missing ending ${id}`);
    }
  });
});
