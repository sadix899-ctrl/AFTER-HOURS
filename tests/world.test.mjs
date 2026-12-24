import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { freshState } from '../js/state.js';
import { presentAt, ROOMS } from '../js/schedule.js';
import { actionsFor, storyMarkerRoom } from '../js/actions.js';
import { maybeEvent } from '../js/events.js';

describe('schedule, actions, events', () => {
  it('defines all 9 rooms and exact slot schedules', () => {
    assert.equal(Object.keys(ROOMS).length, 9);
    assert.deepEqual(presentAt('conf', 1), ['boss', 'rival']);
    assert.deepEqual(presentAt('server', 3), ['rival']);
    assert.deepEqual(presentAt('roof', 2), ['boss', 'rival', 'hr']);
    assert.deepEqual(presentAt('desk', 0), []);
  });

  it('blocks energy-draining work actions when energy is 0', () => {
    const s = freshState();
    s.energy = 0;
    const deskActions = actionsFor('desk', s);
    const deepWork = deskActions.find(a => a.id === 'deep-work');
    assert.equal(deepWork.req(s).ok, false);
    const breathe = deskActions.find(a => a.id === 'breathe');
    assert.equal(breathe.req(s).ok, true);
  });

  it('gates server pull-logs to Night (or spareBadge) and tracks storyMarkerRoom', () => {
    const s = freshState();
    assert.equal(storyMarkerRoom(s), 'desk');
    s.main = 2;
    s.slot = 0;
    assert.equal(storyMarkerRoom(s), 'server');
    const pull = actionsFor('server', s).find(a => a.id === 'pull-logs');
    assert.equal(pull.req(s).ok, false);
    s.slot = 3;
    assert.equal(pull.req(s).ok, true);
    s.slot = 0;
    s.flags.spareBadge = true;
    assert.equal(pull.req(s).ok, true);
  });

  it('fires an unseen random event at most once per day per event', () => {
    const s = freshState();
    const id = maybeEvent(s, 'pantry', () => 0.1);
    assert.ok(id);
    assert.equal(s.seen[id], s.day);
  });
});
