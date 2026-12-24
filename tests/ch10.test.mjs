import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';
import { MEDIA, getUnlockedGallery } from '../js/media.js';
import { freshState, fx } from '../js/state.js';
import { evaluateEnding } from '../js/stats.js';

describe('Chapter 10 (SCENES_CH10)', () => {
  it('merges SCENES_CH10 into SCENES with valid jumps and all 5 epilogues', () => {
    const required = [
      'ch10_start', 'ch10_messages', 'ch10_boss_contact', 'ch10_rival_contact',
      'ch10_hr_contact', 'ch10_no_contact', 'ch10_alone_path', 'ch10_soft_ending',
      'ch10_epilogue_boss', 'ch10_epilogue_rival', 'ch10_epilogue_hr',
      'ch10_epilogue_alone', 'ch10_epilogue_soft', 'ch10_final'
    ];
    for (const k of required) {
      assert.ok(SCENES[k], `Missing ${k}`);
    }
    for (const [id, scene] of Object.entries(SCENES)) {
      if (!id.startsWith('ch10_')) continue;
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

  it('registers G_boss_end, G_rival_end, and G_hr_end in MEDIA and unlocks them', () => {
    for (const gid of ['G_boss_end', 'G_rival_end', 'G_hr_end']) {
      assert.ok(MEDIA.some(m => m.id === gid), `Missing media ${gid}`);
    }
    const s = freshState();
    fx(s, { gallery: 'G_boss_end' });
    assert.ok(getUnlockedGallery(s).some(m => m.id === 'G_boss_end'));
  });

  it('evaluates ch10_complete to the appropriate ending', () => {
    const s = freshState();
    s.day = 10;
    s.flags.ch10_complete = true;
    s.flags.boss_good_ending = true;
    s.chars.boss.trust = 70;
    s.reputation = 70;
    assert.equal(evaluateEnding(s), 'executive');

    const s2 = freshState();
    s2.day = 10;
    s2.flags.ch10_complete = true;
    s2.flags.hr_good_ending = true;
    s2.chars.hr.aff = 75;
    s2.flags.roofBond = true;
    assert.equal(evaluateEnding(s2), 'escape');
  });
});
