import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';

describe('Chapter 7 (SCENES_CH7)', () => {
  it('merges SCENES_CH7 into SCENES with valid jumps and exit path', () => {
    const required = [
      'ch7_day7_start', 'ch7_lobby', 'ch7_elevator', 'ch7_office', 'ch7_desk',
      'ch7_rival_day', 'ch7_boss_door', 'ch7_hr_door', 'ch7_breakroom',
      'ch7_event_glance', 'ch7_evening_choice', 'ch7_boss_deep_start',
      'ch7_rival_deep_start', 'ch7_hr_deep_start', 'ch7_day7_end', 'ch7_exit'
    ];
    for (const k of required) {
      assert.ok(SCENES[k], `Missing ${k}`);
    }
    for (const [id, scene] of Object.entries(SCENES)) {
      if (!id.startsWith('ch7_')) continue;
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
