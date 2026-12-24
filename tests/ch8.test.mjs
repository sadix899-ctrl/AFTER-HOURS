import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';
import { freshState } from '../js/state.js';
import { evaluateEnding } from '../js/stats.js';

describe('Chapter 8 (SCENES_CH8)', () => {
  it('merges SCENES_CH8 into SCENES with valid jumps and exit path', () => {
    const required = [
      'ch8_day8_start', 'ch8_lobby', 'ch8_elevator', 'ch8_office', 'ch8_desk',
      'ch8_allhands_enter', 'ch8_post_allhands', 'ch8_evening_gate',
      'ch8_boss_crisis_start', 'ch8_rival_crisis_start', 'ch8_hr_crisis_start',
      'ch8_loss_burnout', 'ch8_loss_exposed', 'ch8_day8_end', 'ch8_exit'
    ];
    for (const k of required) {
      assert.ok(SCENES[k], `Missing ${k}`);
    }
    for (const [id, scene] of Object.entries(SCENES)) {
      if (!id.startsWith('ch8_')) continue;
      for (const st of scene.steps) {
        if (st.t === 'jump') assert.ok(SCENES[st.j], `${id} broken jump ${st.j}`);
        if (st.t === 'c') {
          for (const opt of st.o) {
            if (opt.j) assert.ok(SCENES[opt.j], `${id} broken choice jump ${opt.j}`);
          }
        }
      }
    }
  });

  it('evaluates ch8 hard-loss flags to burnout and scapegoat', () => {
    const s = freshState();
    s.flags.loss_burnout = true;
    assert.equal(evaluateEnding(s), 'burnout');

    const s2 = freshState();
    s2.flags.loss_exposed = true;
    assert.equal(evaluateEnding(s2), 'scapegoat');
  });
});
