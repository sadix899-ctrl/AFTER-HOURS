import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';
import { ITEMS } from '../js/shop.js';

describe('Chapter 2 (SCENES_CH2)', () => {
  it('merges SCENES_CH2 into SCENES with adapted cast names and valid jumps', () => {
    const ch2Keys = [
      'ch2_day2_start', 'ch2_lobby', 'ch2_desk', 'ch2_work_start',
      'ch2_work_push', 'ch2_rival_talk', 'ch2_boss_door', 'ch2_hr_door',
      'ch2_breakroom', 'ch2_day2_end', 'ch2_home'
    ];
    for (const k of ch2Keys) {
      assert.ok(SCENES[k], `Missing ${k}`);
    }
    // Every jump target in ch2_* must exist in SCENES
    for (const [id, scene] of Object.entries(SCENES)) {
      if (!id.startsWith('ch2_')) continue;
      for (const st of scene.steps) {
        if (st.t === 'jump') assert.ok(SCENES[st.j], `${id} broken jump ${st.j}`);
        if (st.t === 'c') {
          for (const opt of st.o) {
            if (opt.j) assert.ok(SCENES[opt.j], `${id} broken choice jump ${opt.j}`);
          }
        }
      }
    }
    // Items granted by ch2 exist in ITEMS for bag use
    assert.ok(ITEMS.mints && ITEMS.cookies && ITEMS.water);
  });
});
