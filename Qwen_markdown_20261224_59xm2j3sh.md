# PRD — AFTER HOURS: Ninth Floor
Version 2.0 · Browser office life-sim / narrative RPG · Vanilla HTML/CSS/JS · No backend

## 1. Vision
One office floor. Three women. One buried truth. A small, dense, "alive" drama where
time is a resource, relationships are stats, and every choice has a price.
The player lives a work-week (8 days) inside a company being bought out, discovers a
falsified audit, and must decide what (and who) they are willing to lose.

## 2. Design Pillars
1. TIME IS A RESOURCE — 4 slots/day; every action costs time; night rolls the day.
2. RELATIONSHIPS ARE STATS — per-character affection + trust; global energy/money/
   reputation/stress/suspicion.
3. ONE SPINE, MANY THREADS — a single main mystery advanced one beat at a time, plus
   three optional side arcs that interlock with it (see STORY.md for narrative).
4. CONSEQUENCE — six endings selected by stats + flags + loyalty, evaluated by Day 8.
5. ALIVE — schedules, moods, location-specific events, dialogue that references the
   current day/slot/flags. Nothing feels like a static script.
6. SIMPLE, HONEST UI — flat solid colors, no gradients, no glass, no neon. The interface
   is a clean editorial instrument, not a light show. (See UI_RULES.md.)

## 3. Scope
- Single-page app. No frameworks, no build step, no network calls. localStorage save.
- 9 rooms, 3 romanceable fictional adults (all explicitly 18+).
- 6 main beats, 3 side arcs × 3 stages, ~8 random events, 6 endings, 2 loss states.
- Mature romance tone. ALL intimate content fade-to-black in base script; optional
  unlockable gallery (non-explicit placeholders unless licensed assets supplied).
- Target session: 30–45 minutes to one ending; replayable for other endings.

## 4. Content & Compliance (HARD RULES)
- Every character is explicitly 18+ before any romance or intimate content.
- Every intimate scene requires a consent choice OR prior established willingness.
  A "no" branch always exists, is respected, and is never punished with coercion.
- No explicit sexual descriptions in base script. Fade-to-black + gallery flag only.
- No non-consensual content, no minors, no incest.
- If real-person photos are used: written consent must cover adult/romantic game use
  plus age verification; otherwise ship fictional stylized art (default).

## 5. Cast (detail in CHARACTERS.md)
- Nusrat Rahman — CEO. Power, legacy, hidden exhaustion.
- Riya Kapoor — Senior Analyst. Rival mask, ambition, need to be seen.
- Sadia Islam — HR / Office Manager. Caretaker, keeper of secrets, wants to be chosen.

## 6. World & Time (detail in SYSTEMS.md)
Rooms: desk, open, pantry, boss, conf, hr, server, roof, lobby.
Slots: Morning / Afternoon / Evening / Night. Night → newDay (recover energy, decay
stress & suspicion). Schedules decide who is where per slot.

## 7. Systems (detail in SYSTEMS.md)
Stats, difficulty, actions, events, shop, inventory, gifts, journal, gallery, consent
gates, flags, save/load, settings, audio, loss states, ending evaluation.

## 8. Data & Architecture (detail in SCHEMA.md / ARCHITECTURE.md)
Pure-data scenes (steps: narration/line/choice/media/effects/jump/end), conditions,
tokens, triggers, chapters, media registry. Module split, single render lifecycle,
versioned save.

## 9. UI (detail in UI_RULES.md)
Flat palette, serif display + grotesque body, solid bars/chips/buttons, flat SVG floor
map, solid dialogue box, modals, toasts, styled flat scrollbars, minimal motion,
essential controls only (audio, text speed, difficulty, save/load, restart).

## 10. Acceptance Checklist
- Full loop Day 1 → ending → restart with zero console errors.
- Every intimate step has a consent choice; a kind "no" branch exists.
- All 6 endings reachable; both loss states trigger correctly.
- Save/load round-trips; settings persist; audio mute works and shows state.
- No gradients anywhere; palette matches UI_RULES tokens exactly.
- Mobile 360px usable; no overlap/clipping/unreachable controls; no TODO/placeholder.

## 11. Build Phases (for Claude Code)
P0 docs → P1 engine skeleton + schema → P2 main M1–M2 + schedules →
P3 M3–M4 + side stage 1 + consent gates → P4 M5–M6 + endings + loss states →
P5 side stages 2–3 + events + shop/inventory/journal/gallery →
P6 audio/responsive/flat-UI polish + full acceptance pass.
Each phase: run the acceptance checklist for that phase; leave no TODO.