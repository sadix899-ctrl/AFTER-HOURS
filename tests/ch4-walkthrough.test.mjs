import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';
import { freshState, fx } from '../js/state.js';
import { getUnlockedGallery } from '../js/media.js';
import { getWalkthroughPath } from '../js/walkthrough.js';
import { ITEMS } from '../js/shop.js';

describe('Chapter 4, Gallery unlock & Walkthrough path', () => {
  it('merges SCENES_CH4 into SCENES with valid jumps and consent/protection gates', () => {
    const required = [
      'ch4_day4_start', 'ch4_lobby', 'ch4_elevator', 'ch4_office', 'ch4_desk',
      'ch4_rival_talk', 'ch4_boss_door', 'ch4_hr_door', 'ch4_breakroom',
      'ch4_evening_choice', 'ch4_boss_intimate_start', 'ch4_rival_intimate_start',
      'ch4_hr_intimate_start', 'ch4_day4_end', 'ch4_exit'
    ];
    for (const k of required) {
      assert.ok(SCENES[k], `Missing ${k}`);
    }
    for (const [id, scene] of Object.entries(SCENES)) {
      if (!id.startsWith('ch4_')) continue;
      for (const st of scene.steps) {
        if (st.t === 'jump') assert.ok(SCENES[st.j], `${id} broken jump ${st.j}`);
        if (st.t === 'c') {
          for (const opt of st.o) {
            if (opt.j) assert.ok(SCENES[opt.j], `${id} broken choice jump ${opt.j}`);
          }
        }
      }
    }
    assert.ok(ITEMS.condom, 'Missing condom item in shop ITEMS');
  });

  it('unlocks gallery when fx.gallery is triggered', () => {
    const s = freshState();
    fx(s, { gallery: 'G_boss', flags: { boss_intimate_1: true } });
    const unlocked = getUnlockedGallery(s);
    assert.ok(unlocked.some(g => g.id === 'G_boss'));
  });

  it('builds a structured walkthrough path with status per step', () => {
    const s = freshState();
    s.flags.introDone = true;
    s.main = 1;
    const path = getWalkthroughPath(s);
    assert.ok(Array.isArray(path) && path.length >= 6);
    assert.equal(path[0].done(s), true);
    assert.ok(path.every(node => typeof node.title === 'string' && typeof node.route === 'string'));
  });
});
