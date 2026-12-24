# AFTER HOURS: Ninth Floor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build *AFTER HOURS: Ninth Floor*, a vanilla HTML/CSS/JS single-page office life-sim and narrative RPG with 9 rooms, 3 romanceable adult characters, 8-day time-slot loop, interlocking main/side story arcs, consent-gated bond scenes, 6 endings, 2 loss states, WebAudio, and a strictly flat editorial UI.

**Architecture:** Pure ES modules under `js/` with a single source-of-truth state (`state.js`), data-driven scenes (`scenes.js`, `chapters.js`, `media.js`), event-driven HUD/map/screen rendering (`hud.js`, `map.js`, `render.js`, `runner.js`), and versioned `localStorage` persistence (`afterhours_v2`). CSS is split into `tokens.css`, `layout.css`, and `components.css` with zero gradients, zero blur, and responsive breakpoints at `900px` and `600px`.

**Tech Stack:** Vanilla HTML5, CSS3, ES2022 Modules, WebAudio API, inline SVG, Node.js `v22` (`node --test`) for unit/integration tests.

**Spec:**
- UI: `Qwen_markdown_20261224_01ep5o085.md` (`UI_RULES.md`)
- Characters: `Qwen_markdown_20261224_33sohcq8d.md` (`CHARACTERS.md`)
- PRD: `Qwen_markdown_20261224_59xm2j3sh.md` (`PRD.md`)
- Schema: `Qwen_markdown_20261224_hpmw1v98g.md` (`SCHEMA.md`)
- Trigger Matrix: `Qwen_markdown_20261224_ks38l7alm.md`
- Architecture: `Qwen_markdown_20261224_nlgskf9xd.md` (`ARCHITECTURE.md`)
- Systems: `Qwen_markdown_20261224_shkxhn2fw.md` (`SYSTEMS.md`)
- *Note:* `STORY.md` is referenced in the specs but absent from the workspace; scene copy will be authored directly from the voice samples, beats, and compliance rules in `CHARACTERS.md`, `SYSTEMS.md`, `PRD.md`, and the Trigger Matrix.

## Global Constraints

- **No frameworks, no build step, no network calls** (`PRD.md §3`); use local/system font fallbacks alongside `"Fraunces"`, `"IBM Plex Sans"`, and `"IBM Plex Mono"` rather than external CDN requests.
- **No gradients anywhere** (`UI_RULES.md §0`): no `linear-gradient`, `radial-gradient`, `conic-gradient`, glassmorphism, `backdrop-filter`, neon glow, or aurora.
- **Exact flat hex palette** (`UI_RULES.md §1`): `--bg:#12151A`, `--surface:#1A1F26`, `--surface-2:#222831`, `--line:#2E3540`, `--line-soft:#262C35`, `--ink:#ECEFF4`, `--dim:#A9B1BD`, `--mute:#71798A`, `--teal:#3AB8A8`, `--crimson:#D4506A`, `--amber:#E5AE4A`, `--rose:#E0798C`, `--blue:#5B9BD5`, `--green:#4CAF7D`; dark text on accent buttons `#0E1418`.
- **Content & consent hard rules** (`PRD.md §4`, `SYSTEMS.md §8`): all characters explicitly 18+; every intimate/bond scene has an explicit accept AND a kind decline (never punished with coercion); fade-to-black only, no explicit sexual descriptions in base script.
- **Persistence & QA** (`SYSTEMS.md §11`, `ARCHITECTURE.md`): `localStorage` key `afterhours_v2`; `window.__AH = { state, openScene, fx, newDay, setEnding }`.
- **Responsive & Accessible** (`UI_RULES.md §8–9`): usable at `360px` with zero horizontal overflow; contrast >= 4.5:1; `2px solid --teal` focus ring; `Esc` closes modals; `Space`/`Enter` advances dialogue; locked choices show `🔒` + reason; `prefers-reduced-motion` disables typewriter & slides.

## Review Focus

- **Gift delivery when target is absent** (`SYSTEMS.md §7`): gifting `orchid`/`espresso`/`chocolate` when the target character is not in the current room/slot must refund/not consume the item and show a toast.
- **Ending evaluation precedence** (`SYSTEMS.md §10`): `burnout` and `scapegoat` loss states must be evaluated before `finalChoice` and `day >= 8` fallbacks so hitting 100 stress or suspicion never grants a victory ending.
- **Corrupted `localStorage` recovery** (`ARCHITECTURE.md`): malformed JSON or missing fields in `afterhours_v2` must safely fall back to `freshState()` via `try/catch` without crashing boot.
- **Typewriter interval leak & choice-step guard** (`ARCHITECTURE.md`): advancing or closing a scene must clear the single active typewriter `setInterval`, and `Space`/`Enter` must not skip past a `choice` step.
- **Zero-energy work block & kind consent decline** (`SYSTEMS.md §2, §8`): `energy <= 0` must block work actions (`req` returns false with reason), and declining a stage-3 bond scene must grant small `trust+` and a respectful flag without locking the character out.

---

### Task 1: Project Scaffold, Flat Design System CSS & Pure Utilities

**Files:**
- Create: `index.html`
- Create: `css/tokens.css`
- Create: `css/layout.css`
- Create: `css/components.css`
- Create: `js/util.js`
- Test: `tests/util.test.mjs`

**Interfaces:**
- Produces (`js/util.js`):
  - `$(selector, root?) -> Element | null`
  - `$$(selector, root?) -> Element[]`
  - `clamp(val, min, max) -> number`
  - `toast(message, kind?) -> void` (`kind`: `'info' | 'success' | 'warning' | 'danger'`)
  - `addLog(state, text) -> void` (pushes `{ day, slot, text }` capped to recent entries)
  - `interpolate(text, state, charId?) -> string` (resolves `{player}`, `{partner}`, `{relation}`, `{day}`, `{slot}`, `{char.name}`, `{char.role}`)

- [ ] **Step 1: Write the failing test for `util.js` (`clamp`, `interpolate`, `addLog`)**

```js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { clamp, interpolate, addLog } from '../js/util.js';

describe('util', () => {
  it('clamps numbers within [min, max]', () => {
    assert.equal(clamp(120, 0, 100), 100);
    assert.equal(clamp(-5, 0, 100), 0);
    assert.equal(clamp(42, 0, 100), 42);
  });

  it('interpolates scene tokens', () => {
    const mockState = { day: 3, slot: 2, flags: {} };
    const out = interpolate('Day {day} ({slot}) with {char.name} — {char.role}', mockState, 'boss');
    assert.equal(out, 'Day 3 (Evening) with Nusrat Rahman — CEO');
  });

  it('appends log entries with day and slot', () => {
    const s = { day: 1, slot: 0, log: [] };
    addLog(s, 'Arrived on the ninth floor.');
    assert.equal(s.log.length, 1);
    assert.deepEqual(s.log[0], { day: 1, slot: 0, text: 'Arrived on the ninth floor.' });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/util.test.mjs`
Expected: FAIL with module not found (`../js/util.js`).

- [ ] **Step 3: Implement `js/util.js`**

Export `$`, `$$`, `clamp(val, min, max)`, `toast(message, kind = 'info')` (no-op safely when `document` is undefined in Node tests), `addLog(state, text)`, and `interpolate(text, state, charId)`. Use slot labels `['Morning', 'Afternoon', 'Evening', 'Night']` and character metadata `{ boss: { name: 'Nusrat Rahman', role: 'CEO' }, rival: { name: 'Riya Kapoor', role: 'Senior Analyst' }, hr: { name: 'Sadia Islam', role: 'HR / Office Manager' } }`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/util.test.mjs`
Expected: PASS (3/3).

- [ ] **Step 5: Create `css/tokens.css`, `css/layout.css`, `css/components.css`, and `index.html`**

- `css/tokens.css`: Exact hex tokens from `UI_RULES.md §1`, typography stacks (`"Fraunces", Georgia, serif`; `"IBM Plex Sans", system-ui, sans-serif`; `"IBM Plex Mono", ui-monospace, monospace`), radii (`6px`, `8px`, `20px`), `0 1px 0 rgba(0,0,0,.35)` hairline, focus-visible `2px solid var(--teal)` offset `2px`, flat scrollbar (`10px`, track `--surface`, thumb `--teal`, hover `--rose`), and `@media (prefers-reduced-motion: reduce)` disabling transitions/typewriter animations.
- `css/layout.css`: App shell, HUD top bar, `>=900px` 2-col map/location grid, `<900px` stacked single column, `<600px` wrapping HUD, full-width bars, hidden dialogue portrait, `360px` zero-horizontal-overflow, phase tint flat overlay (`morning` amber `.06`, `afternoon` blue `.04`, `evening` rose `.08`, `night` ink `.45`).
- `css/components.css`: Flat buttons (`.btn-primary`, `.btn-ghost`, `.btn-danger`), `.bar` (`6px` height, `3px` radius, solid semantic fill), `.chip`, `.card`, `.choice-row` (`3px solid` char-color left border on hover), `.toast`, `.modal-scrim` (`rgba(10,12,16,.85)` flat, no blur), `.dialogue-box`. Zero gradients anywhere.
- `index.html`: Single-page shell with semantic containers for `#hud`, `#screen-title`, `#screen-map`, `#screen-location`, `#screen-ending`, `#dialogue-overlay`, `#modal-overlay`, `#toast-root`, `#phase-tint`, and `<script type="module" src="js/main.js"></script>`.

- [ ] **Step 6: Verify no gradients or external network links exist in HTML/CSS**

Run: `grep -rnE "gradient|backdrop-filter|https?://" index.html css/ || echo "CLEAN"`
Expected: `CLEAN`

---

### Task 2: Core State, Difficulty Multipliers, Time & Persistence

**Files:**
- Create: `js/state.js`
- Create: `js/stats.js`
- Create: `js/time.js`
- Create: `js/save.js`
- Test: `tests/core-state.test.mjs`

**Interfaces:**
- Produces (`js/state.js`):
  - `freshState() -> GameState` (matches `ARCHITECTURE.md` save v2 shape: `day:1, slot:0, energy:100, money:80, reputation:20, stress:10, suspicion:5, chars:{boss:{aff:10,trust:10}, rival:{aff:10,trust:10}, hr:{aff:15,trust:15}}, flags:{}, inv:{}, location:'lobby', main:0, side:{boss:0,rival:0,hr:0}, log:[], seen:{}, ending:null, settings:{audio:true,speed:22,diff:'normal'}`)
  - `fx(state, effects) -> GameState` (applies deltas, clamps 0–100 for energy/reputation/stress/suspicion/aff/trust, updates flags/inv/main/side/log)
- Produces (`js/stats.js`):
  - `DIFFICULTY` (`easy: {drain:0.7, gain:1.3, susp:0.7}`, `normal: {drain:1, gain:1, susp:1}`, `hard: {drain:1.35, gain:0.8, susp:1.4}`)
  - `applyActionCost(state, delta) -> Effects` (scales energy drain, money gain, suspicion gain by `DIFFICULTY[state.settings.diff]`)
  - `moodTier(affection) -> 'guarded' | 'curious' | 'warm' | 'devoted'` (`0–14`, `15–39`, `40–69`, `70–100`)
  - `evaluateEnding(state) -> string | null` (checks `burnout` → `scapegoat` → `finalChoice` → `day >= 8` fallbacks)
- Produces (`js/time.js`):
  - `SLOTS` (`['Morning', 'Afternoon', 'Evening', 'Night']`), `CLOCKS` (`['08:00', '13:00', '18:00', '23:00']`)
  - `spendSlot(state, count?) -> { rolledDay: boolean }`
  - `newDay(state) -> void` (`day + 1`, `slot = 0`, `energy + 46`, `stress - 9`, `suspicion - 5`, clamped `0..100`)
  - `canEndDay(state) -> boolean` (`state.slot >= 2`)
- Produces (`js/save.js`):
  - `SAVE_KEY = 'afterhours_v2'`
  - `saveGame(state, storage?) -> boolean`
  - `loadGame(storage?) -> GameState | null` (validates version/shape in `try/catch`, returns `null` on corruption)
  - `hasSave(storage?) -> boolean`
  - `clearSave(storage?) -> void`

- [ ] **Step 1: Write failing tests for state, difficulty scaling, time rollover, ending precedence, and corrupted save recovery**

```js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { freshState, fx } from '../js/state.js';
import { applyActionCost, evaluateEnding, moodTier } from '../js/stats.js';
import { spendSlot, newDay, canEndDay } from '../js/time.js';
import { saveGame, loadGame } from '../js/save.js';

describe('core state, stats, time, save', () => {
  it('applies fx and clamps bounded stats to 0..100', () => {
    const s = freshState();
    fx(s, { energy: 500, stress: -50, aff: { boss: 200 }, flags: { introDone: true } });
    assert.equal(s.energy, 100);
    assert.equal(s.stress, 0);
    assert.equal(s.chars.boss.aff, 100);
    assert.equal(s.flags.introDone, true);
  });

  it('scales work energy drain, money gain, and suspicion gain by difficulty', () => {
    const s = freshState();
    s.settings.diff = 'hard';
    const scaled = applyActionCost(s, { energy: -20, money: 100, suspicion: 10 });
    assert.equal(scaled.energy, -27);
    assert.equal(scaled.money, 80);
    assert.equal(scaled.suspicion, 14);
  });

  it('rolls day on Night slot spend and recovers stats', () => {
    const s = freshState();
    s.slot = 3;
    s.energy = 20;
    s.stress = 40;
    s.suspicion = 20;
    const res = spendSlot(s, 1);
    assert.equal(res.rolledDay, true);
    assert.equal(s.day, 2);
    assert.equal(s.slot, 0);
    assert.equal(s.energy, 66);
    assert.equal(s.stress, 31);
    assert.equal(s.suspicion, 15);
    assert.equal(canEndDay(s), false);
  });

  it('prioritizes burnout and scapegoat loss states over finalChoice and day 8', () => {
    const s = freshState();
    s.day = 8;
    s.flags.finalChoice = 'executive';
    s.stress = 100;
    assert.equal(evaluateEnding(s), 'burnout');

    s.stress = 85;
    s.energy = 0;
    assert.equal(evaluateEnding(s), 'burnout');

    s.stress = 20;
    s.energy = 50;
    s.suspicion = 100;
    assert.equal(evaluateEnding(s), 'scapegoat');
  });

  it('maps mood tiers accurately', () => {
    assert.equal(moodTier(0), 'guarded');
    assert.equal(moodTier(15), 'curious');
    assert.equal(moodTier(40), 'warm');
    assert.equal(moodTier(70), 'devoted');
  });

  it('recovers cleanly from corrupted localStorage', () => {
    const mockStorage = {
      data: { afterhours_v2: '{broken json' },
      getItem(k) { return this.data[k] ?? null; },
      setItem(k, v) { this.data[k] = v; },
      removeItem(k) { delete this.data[k]; }
    };
    assert.equal(loadGame(mockStorage), null);
    const s = freshState();
    s.day = 4;
    assert.equal(saveGame(s, mockStorage), true);
    const loaded = loadGame(mockStorage);
    assert.equal(loaded.day, 4);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/core-state.test.mjs`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `js/state.js`, `js/stats.js`, `js/time.js`, and `js/save.js`**

- `js/state.js`: `freshState()` and `fx(state, effects)` handling `energy`, `money` (unbounded >= 0), `reputation`, `stress`, `suspicion`, `aff`, `trust`, `flags`, `main`, `side`, `item` (+1 to `inv[id]`), `removeItem` (-1 from `inv[id]`), and `log`.
- `js/stats.js`: `DIFFICULTY`, `applyActionCost(state, delta)`, `moodTier(aff)`, `evaluateEnding(state)` checking `burnout` (`stress >= 100 || (energy <= 0 && stress >= 85)`), `scapegoat` (`suspicion >= 100`), `finalChoice` (`whistleblower`, `executive`, `escape`, `survivor`), and `day >= 8` fallbacks (`executive` if `reputation >= 60 && chars.boss.trust >= 60`; `escape` if any `aff >= 70 && flags.roofBond`; else `survivor`).
- `js/time.js`: `SLOTS`, `CLOCKS`, `newDay(state)`, `spendSlot(state, count = 1)`, `canEndDay(state)`.
- `js/save.js`: `SAVE_KEY = 'afterhours_v2'`, `saveGame`, `loadGame` (validates `version === 2` and required fields inside `try/catch`), `hasSave`, `clearSave`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/core-state.test.mjs`
Expected: PASS (6/6).

---

### Task 3: World Schedule, Actions & Random Event Triggering

**Files:**
- Create: `js/schedule.js`
- Create: `js/actions.js`
- Create: `js/events.js`
- Test: `tests/world.test.mjs`

**Interfaces:**
- Consumes: `clamp` (`util.js`), `applyActionCost` (`stats.js`)
- Produces (`js/schedule.js`):
  - `ROOMS` (metadata for all 9 rooms: `desk, open, pantry, boss, conf, hr, server, roof, lobby` with `id`, `name`, `flavor`, `x`, `y`, `w`, `h`)
  - `presentAt(room, slot, state?) -> charId[]` (matches `SYSTEMS.md §4` exact table)
- Produces (`js/actions.js`):
  - `actionsFor(room, state) -> Action[]` (`{ id, ic, label, desc, cost, story, req: (state) => { ok, reason? }, fx?, sceneId?, eventChance? }`)
  - `storyMarkerRoom(state) -> string | null` (returns room ID where next main story beat is available for HUD/map amber marker)
- Produces (`js/events.js`):
  - `RANDOM_EVENTS` (`E1`–`E8` definitions with room/char eligibility)
  - `maybeEvent(state, room, rng?) -> string | null` (~35–40% chance on `work`/`network`/`gossip`/`breathe`, unseen today, returns scene ID and marks `state.seen[eventId] = state.day`)

- [ ] **Step 1: Write failing tests for schedules, energy=0 work lock, story triggers, and daily random event guard**

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/world.test.mjs`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `js/schedule.js`, `js/actions.js`, and `js/events.js`**

- `js/schedule.js`: Exact 9 rooms and slot matrix from `SYSTEMS.md §4`.
- `js/actions.js`: All room actions from `SYSTEMS.md §5` (`read-email`, `deep-work`, `breathe`, `grind`, `network`, `free-coffee`, `gossip`, `confide`, `1:1`, `meeting`, `prep-deck`, `check-in`, `pull-logs`, `peek`, `decide`, `go-home`, `charm-security`). Work actions with negative energy require `state.energy > 0`. High `chars.boss.trust >= 60` reduces suspicion gain on boss-room actions (`CHARACTERS.md`). `go-home` requires `slot >= 2`. `pull-logs` requires `main === 2 && (slot === 3 || flags.spareBadge)`.
- `js/events.js`: `E1`–`E8` pool filtered by room/presence and `state.seen[id] !== state.day`, returning `null` if `rng() >= 0.4`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/world.test.mjs`
Expected: PASS (4/4).

---

### Task 4: Scene Schema, Media Registry, Chapters & Intro / M1–M2 Spine

**Files:**
- Create: `js/media.js`
- Create: `js/chapters.js`
- Create: `js/scenes.js`
- Test: `tests/scenes-p1.test.mjs`

**Interfaces:**
- Produces (`js/media.js`):
  - `MEDIA` registry (`portraits`, `G_boss`, `G_boss2`, `G_rival`, `G_hr` with `unlockFlag` & non-explicit SVG/text placeholders)
  - `getUnlockedGallery(state) -> MediaEntry[]`
  - `characterPortraitSVG(charId) -> string` (flat geometric SVG portraits using exact palette hexes, no gradients)
- Produces (`js/chapters.js`):
  - `CHAPTERS` (`ep1`–`ep6` matching `SCHEMA.md` & Trigger Matrix)
  - `unlockedChapters(state) -> Chapter[]`
- Produces (`js/scenes.js`):
  - `SCENES` dictionary (`intro`, `M1`, `M1b`, `M1c`, `M1d`, `M2` + branches)

- [ ] **Step 1: Write failing test validating scene schema integrity for `intro`, `M1`, `M2`, `CHAPTERS`, and `MEDIA`**

```js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes.js';
import { CHAPTERS } from '../js/chapters.js';
import { MEDIA, characterPortraitSVG } from '../js/media.js';

describe('scenes P1 (intro, M1, M2) + chapters + media', () => {
  it('defines valid intro, M1, and M2 scenes with end steps', () => {
    for (const id of ['intro', 'M1', 'M1b', 'M1c', 'M1d', 'M2']) {
      assert.ok(SCENES[id], `Missing scene ${id}`);
      assert.ok(Array.isArray(SCENES[id].steps) && SCENES[id].steps.length > 0);
    }
    assert.equal(CHAPTERS.length, 6);
    assert.ok(MEDIA.some(m => m.id === 'G_boss' && m.unlockFlag === 'bossBond'));
    assert.equal(characterPortraitSVG('boss').includes('gradient'), false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/scenes-p1.test.mjs`
Expected: FAIL with module not found.

- [ ] **Step 3: Implement `js/media.js`, `js/chapters.js`, and `js/scenes.js` (intro + M1–M2)**

Author `intro` (Day 1 Morning lobby arrival, sets `introDone: true`), `M1` + `M1b`/`M1c`/`M1d` (Project Halcyon Row 44 email, sets `main: 1`), and `M2` (Conference room merger meeting, references `sharedMail` / `trust.boss`, sets `main: 2`). Ensure SVG portraits in `media.js` use flat solid fills only.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/scenes-p1.test.mjs`
Expected: PASS (1/1).

---

### Task 5: M3–M4 Spine & Side Arcs (Stages 1–3 with Consent Gates)

**Files:**
- Modify: `js/scenes.js`
- Test: `tests/scenes-arcs.test.mjs`

**Interfaces:**
- Consumes: `SCENES` (`js/scenes.js`)
- Produces: `M3` (+ `riyaNumbers` / `hrCover` interlocks), `M4` (confide to `boss`, `hr`, or `rival` via `riya` aff gate), `B1`/`B2`/`B3`/`B3_round2`, `R1`/`R2`/`R3`, `H1`/`H2`/`H3`, plus helper `sideSceneFor(charId, state) -> string | null`.

- [ ] **Step 1: Write failing test verifying M3–M4 interlocks and mandatory consent + kind-decline branches on all Stage 3 bond scenes**

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/scenes-arcs.test.mjs`
Expected: FAIL.

- [ ] **Step 3: Author `M3`, `M4`, `B1`–`B3` (+ `B3_round2`), `R1`–`R3`, `H1`–`H3`, and `sideSceneFor(charId, state)` in `js/scenes.js`**

- `M3`: Server room log pull; honors `riyaNumbers` (alternative proof path) and `hrCover` (reduced suspicion); sets `main: 3, hasLog: true` (or `partial`/`noLog`/`riyaHas` per choice).
- `M4`: Confide in Nusrat (`boss`), Sadia (`hr`), or Riya (`rival` if `aff >= 35`); references `trust(boss) >= 60`; sets `main: 4, confided: 'boss'|'hr'|'rival'`.
- `B1`–`B3`, `R1`–`R3`, `H1`–`H3`: Match voice samples and emotional beats in `CHARACTERS.md`. Stage 3 scenes (`B3`, `R3`, `H3`) present an explicit consent choice: accept → fade-to-black + `<id>Bond: true` + `roofBond: true` + gallery unlock; decline → kind branch with `trust +4` and respectful flag (`<id>Declined: true`), never punishing or locking out.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/scenes-arcs.test.mjs`
Expected: PASS (3/3).

---

### Task 6: M5–M6 Spine, Random Events E1–E8 & Ending Epilogues

**Files:**
- Modify: `js/scenes.js`
- Test: `tests/scenes-endings.test.mjs`

**Interfaces:**
- Produces (`js/scenes.js`):
  - `M5` (rooftop decision: `whistleblower`, `executive`, `escape` gated on `any aff >= 55`, `survivor`)
  - `M6` (auto next-morning resolution when `main === 5 && day >= 6`, sets `main: 6`)
  - `E1`–`E8` (all 8 random events with 2 micro-choices each)
  - `ENDINGS` (metadata `{ id, title, subtitle, epilogue }` for all 6 endings: `whistleblower`, `executive`, `escape`, `burnout`, `scapegoat`, `survivor`)

- [ ] **Step 1: Write failing test verifying M5, M6, E1–E8, and all 6 ending epilogues**

```js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SCENES, ENDINGS } from '../js/scenes.js';
import { freshState } from '../js/state.js';

describe('M5-M6, E1-E8, and ENDINGS', () => {
  it('defines M5 with escape gated by any aff >= 55 and M6', () => {
    const m5Choices = SCENES.M5.steps.find(st => st.t === 'c').o;
    const esc = m5Choices.find(o => o.fx?.flags?.finalChoice === 'escape');
    assert.ok(esc && typeof esc.req === 'function');
    const s = freshState();
    assert.equal(esc.req(s), false);
    s.chars.hr.aff = 55;
    assert.equal(esc.req(s), true);
    assert.ok(SCENES.M6);
  });

  it('defines all 8 random events E1..E8 and 6 endings', () => {
    for (let i = 1; i <= 8; i++) {
      assert.ok(SCENES[`E${i}`], `Missing E${i}`);
    }
    for (const id of ['whistleblower', 'executive', 'escape', 'burnout', 'scapegoat', 'survivor']) {
      assert.ok(ENDINGS[id]?.title && ENDINGS[id]?.epilogue, `Missing ending ${id}`);
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/scenes-endings.test.mjs`
Expected: FAIL.

- [ ] **Step 3: Author `M5`, `M6`, `E1`–`E8`, and `ENDINGS` in `js/scenes.js`**

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/scenes-endings.test.mjs`
Expected: PASS (2/2).

---

### Task 7: Scene Runner, Typewriter, Token Interpolation & Audio Engine

**Files:**
- Create: `js/runner.js`
- Create: `js/audio.js`
- Test: `tests/runner.test.mjs`

**Interfaces:**
- Consumes: `fx` (`state.js`), `SCENES` (`scenes.js`), `interpolate` (`util.js`)
- Produces (`js/audio.js`):
  - `initAudio() -> void` (WebAudio context on first user gesture, low ambience hum node)
  - `setAudio(enabled) -> void` (mutes/unmutes master gain)
  - `sfx(kind) -> void` (`'click' | 'move' | 'buy' | 'end' | 'story'`, creates short oscillator/gain node, stops & GC)
- Produces (`js/runner.js`):
  - `createRunner({ getState, onFx, onClose, onMedia }) -> Runner`
  - `runner.openScene(sceneId, postHook?) -> void`
  - `runner.advance() -> void` (completes typewriter if typing; otherwise advances step unless current step is `c`; clears interval on jump/end)
  - `runner.choose(index) -> void` (validates `req`, applies `fx`, jumps or advances)
  - `runner.closeScene() -> void` (clears interval, runs `postHook`)
  - `runner.isOpen() -> boolean`

- [ ] **Step 1: Write failing test for runner step progression, choice locking, and interval cleanup**

```js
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
    runner.advance(); // moves from narration to choice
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/runner.test.mjs`
Expected: FAIL.

- [ ] **Step 3: Implement `js/audio.js` and `js/runner.js`**

Ensure `runner.js` works cleanly both with DOM dialogue elements (when running in browser) and headlessly (when tested in Node without `document`, using an optional `ui` adapter). Single `setInterval` for typewriter, cleared immediately on `advance()`, `choose()`, or `closeScene()`, and skipped when `settings.speed === 0` or `prefers-reduced-motion` matches.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/runner.test.mjs`
Expected: PASS (1/1).

---

### Task 8: HUD, Flat SVG Floor Map & Screen Renderers

**Files:**
- Create: `js/hud.js`
- Create: `js/map.js`
- Create: `js/render.js`

**Interfaces:**
- Consumes: `ROOMS`, `presentAt` (`schedule.js`), `actionsFor`, `storyMarkerRoom` (`actions.js`), `moodTier` (`stats.js`), `SLOTS`, `CLOCKS` (`time.js`), `characterPortraitSVG` (`media.js`), `ENDINGS` (`scenes.js`)
- Produces (`js/hud.js`):
  - `refreshHUD(state) -> void` (updates clock, slot chip, 5 flat bars, objective banner with `--amber` tag, mute button `🔊`/`🔇`, and `#phase-tint` flat overlay class)
- Produces (`js/map.js`):
  - `renderMap(state, { onMove, onTalk }) -> void` (flat SVG floor plan with 9 `--surface-2` rects, current room `--teal` 18% fill, `--amber` story marker dot, solid char-color people dots, side panel people list + activity log)
- Produces (`js/render.js`):
  - `showScreen(name) -> void` (`'title' | 'map' | 'location' | 'ending'`)
  - `renderTitle(state, handlers) -> void` (3 flat character cards with solid header + SVG portrait, New Game / Continue buttons)
  - `renderLocation(state, handlers) -> void` (header + left action list with `--amber` left border on story actions + right people list with Talk & Gift triggers)
  - `renderEnding(state, endingId, onRestart) -> void` (centered solid card, `--teal` serif title, epilogue, stat chips, restart)

- [ ] **Step 1: Implement `js/hud.js`**

Render clock (`08:00`–`23:00`), slot chip, 5 flat bars (`Energy`, `Reputation`, `Stress`, `Suspicion`, `Money` chip), objective banner derived from `state.main`, mute button (`🔊`/`🔇`), and phase tint class (`phase-0`..`phase-3`).

- [ ] **Step 2: Implement `js/map.js`**

Build flat `<svg viewBox="0 0 760 440">` floor plan of the 9 rooms using `ROOMS` coordinates, click handlers on room rects to move (free), current-room `rgba(58,184,168,0.18)` fill, `--amber` dot on `storyMarkerRoom(state)`, and solid character dots (`--teal`, `--crimson`, `--amber`) for `presentAt(room, state.slot)`. Populate side panel with present people and recent `state.log` rows.

- [ ] **Step 3: Implement `js/render.js`**

Implement `showScreen`, `renderTitle`, `renderLocation`, and `renderEnding` using DOM creation helpers (no user-input `innerHTML`, event delegation or clean listener attachment).

- [ ] **Step 4: Syntax-check all three modules in Node**

Run: `node --check js/hud.js js/map.js js/render.js`
Expected: Exit code 0.

---

### Task 9: Modals — Shop, Bag/Gifts, Journal/Gallery, Settings & How-to-Play

**Files:**
- Create: `js/modals.js`
- Create: `js/shop.js`
- Create: `js/bag.js`
- Create: `js/journal.js`
- Create: `js/settings.js`
- Test: `tests/shop-bag.test.mjs`

**Interfaces:**
- Produces (`js/modals.js`):
  - `openModal(title, bodyEl) -> void`, `closeModal() -> void`, `isModalOpen() -> boolean` (handles backdrop click & `Esc`)
- Produces (`js/shop.js`):
  - `ITEMS` (all 8 items from `SYSTEMS.md §7`: `coffee` 18, `energy-drink` 30, `orchid` 60, `espresso` 40, `chocolate` 35, `silk-tie` 55, `calming-tea` 25, `spare-badge` 70)
  - `buyItem(state, itemId) -> { ok: boolean, reason?: string }`
  - `renderShop(state, onUpdate) -> HTMLElement`
- Produces (`js/bag.js`):
  - `useItem(state, itemId, presentChars?) -> { ok: boolean, reason?: string }` (consumes 1; gifts `orchid`→`boss`, `espresso`→`rival`, `chocolate`→`hr` only succeed if target is in `presentChars`, else not consumed / refunded)
  - `renderBag(state, onUpdate) -> HTMLElement`
- Produces (`js/journal.js`):
  - `renderJournal(state) -> HTMLElement` (displays unlocked chapters `ep1`–`ep6`, character stats/moods, and unlocked gallery entries from `media.js`)
- Produces (`js/settings.js`):
  - `renderSettings(state, handlers) -> HTMLElement` (audio toggle, text-speed slider `0–60`, difficulty select `easy|normal|hard`, save, load, restart)

- [ ] **Step 1: Write failing test for shop purchases and gift presence guard**

```js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { freshState } from '../js/state.js';
import { buyItem } from '../js/shop.js';
import { useItem } from '../js/bag.js';

describe('shop and bag/gifts', () => {
  it('buys items when money is sufficient and blocks when broke', () => {
    const s = freshState();
    s.money = 50;
    assert.equal(buyItem(s, 'orchid').ok, false);
    assert.equal(buyItem(s, 'espresso').ok, true);
    assert.equal(s.money, 10);
    assert.equal(s.inv.espresso, 1);
  });

  it('refuses/does not consume gifts when target character is absent', () => {
    const s = freshState();
    s.inv.orchid = 1;
    const res = useItem(s, 'orchid', ['rival']);
    assert.equal(res.ok, false);
    assert.equal(s.inv.orchid, 1);

    const okRes = useItem(s, 'orchid', ['boss']);
    assert.equal(okRes.ok, true);
    assert.equal(s.inv.orchid, 0);
    assert.equal(s.chars.boss.aff, 20);
    assert.equal(s.chars.boss.trust, 14);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/shop-bag.test.mjs`
Expected: FAIL.

- [ ] **Step 3: Implement `js/modals.js`, `js/shop.js`, `js/bag.js`, `js/journal.js`, and `js/settings.js`**

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/shop-bag.test.mjs`
Expected: PASS (2/2).

---

### Task 10: Boot, Keyboard Navigation, QA Hooks (`main.js`) & End-to-End Verification

**Files:**
- Create: `js/main.js`
- Test: `tests/e2e-loop.test.mjs`

**Interfaces:**
- Consumes: all `js/*.js` modules
- Produces:
  - `window.__AH = { state, openScene, fx, newDay, setEnding }`
  - Full boot sequence (`ARCHITECTURE.md`): parse DOM refs → bind settings/audio/HUD buttons/keyboard (`Esc` closes modal, `Space`/`Enter` advances dialogue) → load save or fresh → `renderTitle` → on start `initAudio()` → `intro` scene once → `renderMap`.

- [ ] **Step 1: Write failing integration test simulating Day 1 → M1–M6 → Ending**

```js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { freshState, fx } from '../js/state.js';
import { evaluateEnding } from '../js/stats.js';
import { newDay } from '../js/time.js';

describe('e2e loop simulation', () => {
  it('reaches whistleblower ending cleanly after M5/M6', () => {
    const s = freshState();
    fx(s, { main: 5, flags: { finalChoice: 'whistleblower' } });
    for (let i = 0; i < 5; i++) newDay(s);
    assert.equal(s.day, 6);
    assert.equal(evaluateEnding(s), 'whistleblower');
  });
});
```

- [ ] **Step 2: Run test to verify it fails (if any) or passes baseline, then implement `js/main.js`**

- [ ] **Step 3: Run full Node test suite**

Run: `node --test tests/*.test.mjs`
Expected: All tests PASS with 0 failures.

- [ ] **Step 4: Browser smoke & responsive verification**

Serve `/home/carno/Desktop/new` locally and verify in browser (or headless check):
1. Title screen → New Game → `intro` scene → Map (`08:00 Morning`).
2. `Esc` closes modals, `Space`/`Enter` advances dialogue, mute button toggles `🔊`/`🔇`.
3. `window.__AH` hooks trigger all 6 endings and both loss states (`burnout`, `scapegoat`) with zero console errors.
4. `360px`, `768px`, and `1440px` viewports have zero horizontal overflow and all controls reachable.
