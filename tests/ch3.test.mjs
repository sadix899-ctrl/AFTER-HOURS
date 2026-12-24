import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';

describe('Chapter 3 (SCENES_CH3)', () => {
  it('merges SCENES_CH3 into SCENES with valid jumps and exit path', () => {
    const ch3Keys = [
      'ch3_day3_start', 'ch3_lobby', 'ch3_desk', 'ch3_work_outline',
      'ch3_work_harder', 'ch3_rival_talk', 'ch3_boss_door', 'ch3_hr_door',
      'ch3_breakroom', 'ch3_evening_office', 'ch3_boss_final',
      'ch3_soft_register', 'ch3_night_end', 'ch3_day3_end', 'ch3_exit'
    ];
    for (const k of ch3Keys) {
      assert.ok(SCENES[k], `Missing ${k}`);
    }
    for (const [id, scene] of Object.entries(SCENES)) {
      if (!id.startsWith('ch3_')) continue;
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
