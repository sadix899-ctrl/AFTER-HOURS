import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';
import { CHAPTERS } from '../js/chapters.js';
import { MEDIA, characterPortraitSVG, getLocalContentFor } from '../js/media.js';

describe('scenes P1 (intro, M1, M2) + chapters + media', () => {
  it('defines valid intro, M1, and M2 scenes with end steps', () => {
    for (const id of ['intro', 'M1', 'M1b', 'M1c', 'M1d', 'M2']) {
      assert.ok(SCENES[id], `Missing scene ${id}`);
      assert.ok(Array.isArray(SCENES[id].steps) && SCENES[id].steps.length > 0);
    }
    assert.equal(CHAPTERS.length, 6);
    assert.ok(MEDIA.some(m => m.id === 'G_boss' && m.unlockFlag === 'bossBond'));
    assert.equal(characterPortraitSVG('boss').includes('gradient'), false);
    assert.ok(getLocalContentFor('boss', 'chat').length > 0);
    assert.ok(getLocalContentFor('boss', 'sex').length > 0);
  });
});
