# ARCHITECTURE — vanilla, no deps, single page

## Folder tree
index.html
css/ tokens.css layout.css components.css
js/  main.js state.js time.js stats.js schedule.js actions.js events.js
     scenes.js chapters.js media.js runner.js render.js hud.js map.js
     modals.js shop.js bag.js journal.js settings.js audio.js save.js util.js
data/ (optional split of scenes/chapters/media)
assets/ (optional licensed art; default = inline SVG portraits)

## Modules & responsibilities
state.js   : freshState(), single source of truth, clamp, fx(effects)
time.js    : spendSlot(), newDay(), endDay(), slot labels
stats.js   : difficulty multipliers, loss-state checks, ending evaluation
schedule.js: presentAt(room,slot)
actions.js : actionsFor(room) → [{id,ic,label,desc,cost,run,story,req}]
events.js  : maybeEvent(), random pool, seen-guard per day
scenes.js  : SCENES data (pure)
chapters.js: episode list + unlock conditions
media.js   : registry + unlock
runner.js  : openScene/advance/closeScene, typewriter, choices, post hook
render.js  : show(screen), renderTitle/Map/Location/Ending
hud.js     : refreshHUD (bars, clock, objective, phase tint)
map.js     : flat SVG floor, room nodes, story marker, people dots
modals.js  : open/close, backdrop click, Esc
shop/bag/journal/settings.js : respective UI + handlers
audio.js   : WebAudio init/setAudio/sfx; mute control
save.js    : versioned localStorage save/load
util.js    : $, $$, clamp, toast, log
main.js    : boot, wire buttons, keyboard, start loop

## State shape (save v2)
{ day, slot, energy, money, reputation, stress, suspicion,
  chars:{boss:{aff,trust},rival:{…},hr:{…}},
  flags:{}, inv:{}, location, main, side:{boss,rival,hr},
  log:[], seen:{}, ending, settings:{audio,speed,diff} }

## Render lifecycle
boot → load? → renderTitle → (new/continue) → startGame → renderMap
action/talk → runner.openScene → closeScene → post hook → renderLocation/Map
newDay → stats.checkEndings → renderEnding | renderMap
Single requestAnimationFrame only for optional subtle ambience; NO per-frame DOM rebuild.
HUD refreshed on fx/time change only. Map re-rendered on move/day change only.

## Boot sequence
1 parse DOM refs 2 bind settings/audio 3 load save or fresh 4 renderTitle
5 on start: initAudio(gesture) → startGame → intro scene once → renderMap

## Performance & safety
- No innerHTML with user input; all content is authored data (safe).
- Event delegation for dynamic lists; listeners bound once per render, removed on re-render.
- Typewriter uses one interval, cleared on advance/close (no leak).
- Audio nodes created per sfx, stopped+GC; ambience single persistent node.
- Save throttled to state changes; JSON round-trip guarded try/catch.

## QA hooks
window.__AH = { state, openScene, fx, newDay, setEnding } for console testing.
Acceptance: run full loop, all endings, both loss states, save/load, resize 360/768/1440.