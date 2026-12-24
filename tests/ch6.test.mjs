import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';
import { ITEMS } from '../js/shop.js';

describe('Chapter 6 (SCENES_CH6)', () => {
  it('merges SCENES_CH6 into SCENES with valid jumps and exit path', () => {
    const required = [
      'ch6_day6_start', 'ch6_lobby', 'ch6_elevator', 'ch6_office', 'ch6_desk',
      'ch6_rival_day', 'ch6_boss_door', 'ch6_hr_door', 'ch6_breakroom',
      'ch6_event_overhear', 'ch6_evening_choice', 'ch6_boss_b2_start',
      'ch6_rival_b2_start', 'ch6_hr_b2_start', 'ch6_day6_end', 'ch6_exit'
    ];
    for (const k of required) {
      assert.ok(SCENES[k], `Missing ${k}`);
    }
    for (const [id, scene] of Object.entries(SCENES)) {
      if (!id.startsWith('ch6_')) continue;
      for (const st of scene.steps) {
        if (st.t === 'jump') assert.ok(SCENES[st.j], `${id} broken jump ${st.j}`);
        if (st.t === 'c') {
          for (const opt of st.o) {
            if (opt.j) assert.ok(SCENES[opt.j], `${id} broken choice jump ${opt.j}`);
          }
        }
      }
    }
    assert.ok(ITEMS.blanket, 'Missing blanket item in shop ITEMS');
  });
});
