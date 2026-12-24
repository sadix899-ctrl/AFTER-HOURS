import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';

describe('Chapter 9 (SCENES_CH9)', () => {
  it('merges SCENES_CH9 into SCENES with valid jumps and exit path', () => {
    const required = [
      'ch9_day9_start', 'ch9_lobby', 'ch9_elevator', 'ch9_office', 'ch9_desk',
      'ch9_rival_day', 'ch9_boss_door', 'ch9_hr_door', 'ch9_breakroom',
      'ch9_evening_choice', 'ch9_boss_final_start', 'ch9_rival_final_start',
      'ch9_hr_final_start', 'ch9_soft_ending_hint', 'ch9_day9_end', 'ch9_exit'
    ];
    for (const k of required) {
      assert.ok(SCENES[k], `Missing ${k}`);
    }
    for (const [id, scene] of Object.entries(SCENES)) {
      if (!id.startsWith('ch9_')) continue;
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
});
