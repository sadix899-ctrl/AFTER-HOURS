import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';

describe('Chapter 5 (SCENES_CH5)', () => {
  it('merges SCENES_CH5 into SCENES with valid jumps and exit path', () => {
    const required = [
      'ch5_day5_start', 'ch5_lobby', 'ch5_elevator', 'ch5_office', 'ch5_desk',
      'ch5_rival_day', 'ch5_boss_door', 'ch5_hr_door', 'ch5_breakroom',
      'ch5_evening_choice', 'ch5_boss_round2_start', 'ch5_rival_round2_start',
      'ch5_hr_round2_start', 'ch5_consequence_scare', 'ch5_day5_end', 'ch5_exit'
    ];
    for (const k of required) {
      assert.ok(SCENES[k], `Missing ${k}`);
    }
    for (const [id, scene] of Object.entries(SCENES)) {
      if (!id.startsWith('ch5_')) continue;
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
