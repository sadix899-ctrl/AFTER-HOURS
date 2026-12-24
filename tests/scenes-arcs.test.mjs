import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES, sideSceneFor } from '../js/scenes.js';
import { freshState } from '../js/state.js';

describe('M3-M4 & side arcs B1-B3, R1-R3, H1-H3', () => {
  it('gates side arcs by affection 0 / 25 / 50', () => {
    const s = freshState();
    assert.equal(sideSceneFor('boss', s), 'B1');
    s.side.boss = 1;
    assert.equal(sideSceneFor('boss', s), null);
    s.chars.boss.aff = 25;
    assert.equal(sideSceneFor('boss', s), 'B2');
    s.side.boss = 2;
    s.chars.boss.aff = 50;
    assert.equal(sideSceneFor('boss', s), 'B3');
  });

  it('includes an explicit consent choice AND kind decline in B3, R3, H3', () => {
    for (const id of ['B3', 'R3', 'H3']) {
      const scene = SCENES[id];
      const choiceStep = scene.steps.find(st => st.t === 'c');
      assert.ok(choiceStep && choiceStep.o.length >= 2, `${id} missing consent choice`);
      const decline = choiceStep.o.find(o => !o.fx?.flags?.roofBond);
      assert.ok(decline, `${id} missing non-coercive decline option`);
      assert.ok((decline.fx?.trust?.boss || decline.fx?.trust?.rival || decline.fx?.trust?.hr || 0) >= 0);
    }
  });

  it('defines M3 and M4 scenes', () => {
    assert.ok(SCENES.M3);
    assert.ok(SCENES.M4);
  });
});
