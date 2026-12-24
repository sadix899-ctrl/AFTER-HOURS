import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRunner } from '../js/runner.js';
import { freshState } from '../js/state.js';

describe('scene runner', () => {
  it('advances narration, blocks advance on choice, and runs postHook on end', () => {
    const s = freshState();
    s.settings.speed = 0;
    let closed = false;
    const runner = createRunner({
      getState: () => s,
      onFx: () => {},
      onClose: () => { closed = true; }
    });
    runner.openScene('M1', () => {});
    assert.equal(runner.isOpen(), true);
    runner.advance(); // step 0 -> 1
    runner.advance(); // step 1 -> 2
    runner.advance(); // step 2 -> 3 (choice)
    const stepBefore = runner.currentStep();
    assert.equal(stepBefore.t, 'c');
    runner.advance(); // must NOT skip choice step
    assert.equal(runner.currentStep().t, 'c');
    runner.choose(0); // selects option -> jumps to M1b
    assert.equal(runner.currentSceneId(), 'M1b');
    runner.closeScene();
    assert.equal(closed, true);
    assert.equal(runner.isOpen(), false);
  });
});
