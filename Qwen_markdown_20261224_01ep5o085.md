# UI RULES — SIMPLE · FLAT · BEAUTIFUL · NO GRADIENTS

## 0. Prime directive
Totally simple, honest, editorial UI. NO gradients anywhere (no gradient text, buttons,
bars, backgrounds). NO glassmorphism, NO neon glow spam, NO aurora, NO particle storms.
Solid beautiful colors, thin solid borders, generous whitespace, small radii, minimal motion.
If a surface needs depth, use a solid darker/lighter step or a 1px border — never a gradient.

## 1. Palette (flat hex tokens; use exactly these)
--bg:#12151A        cool ink background
--surface:#1A1F26   panels / boxes
--surface-2:#222831 raised rows / tracks
--line:#2E3540      borders
--line-soft:#262C35 subtle separators
--ink:#ECEFF4       primary text
--dim:#A9B1BD       secondary text
--mute:#71798A      tertiary / labels
--teal:#3AB8A8      primary accent / Nusrat
--crimson:#D4506A   rival / danger-family
--amber:#E5AE4A     warning / Sadia / story marker
--rose:#E0798C      affection / soft accent
--blue:#5B9BD5      information
--green:#4CAF7D     success
Semantic: success=--green · warning=--amber · danger=--crimson · info=--blue.
Character colors: boss=--teal · rival=--crimson · hr=--amber.
Contrast: all text on bg/surface ≥ 4.5:1; accent-on-dark buttons use dark text #0E1418.

## 2. Typography
Display: "Fraunces" (serif) for titles/headers — editorial, human, not AI-default.
Body: "IBM Plex Sans". Mono: "IBM Plex Mono" for clock/labels/prices.
Sizes: title 40–64 · h2 22–26 · body 15–16 · label 11–12 uppercase letterspaced.
No gradient text. Headings solid --ink or a single solid accent.

## 3. Geometry & depth
Radius: 6px (cards 8px max). Borders: 1px solid --line. Shadows: none, or a single
0 1px 0 rgba(0,0,0,.35) hairline. Focus ring: 2px solid --teal offset 2. No blur/backdrop.

## 4. Components (all flat)
- Bar: track --surface-2 (6px, r3); fill SOLID semantic color; label mono --mute + value --dim.
- Button primary: solid --teal, text #0E1418, r6; hover = solid lighter step (#4CC9B9), no glow.
- Button ghost: transparent, 1px --line, text --dim; hover border --teal text --teal.
- Button danger: 1px --crimson text --crimson; hover solid --crimson text #0E1418.
- Chip/mood: 1px --line, r20, text --dim, bg --surface.
- Card/panel: --surface, 1px --line, r8, padding 14–16.
- Choice row: --surface-2, 1px --line, r6; left 3px solid char-color on hover; hover bg step.
- Toast: --surface, 1px semantic border, r6, slide-in 200ms, auto-out 3s.
- Scrollbar: 10px; track --surface; thumb SOLID --teal (hover --rose); r8; 2px track border.

## 5. Screens
TITLE: centered solid bg; serif title solid --ink with a single solid --teal underline rule;
  three flat character cards (solid color header block + SVG portrait); buttons row; no aurora.
MAP: flat SVG floor plan; rooms = solid --surface-2 rects, 1px --line; current room solid
  --teal at 18% (flat tint, not gradient); story marker = solid --amber dot; people = solid
  char-color dots; labels solid --ink. Side panel: people list + activity log (flat rows).
LOCATION: header (back + serif name + dim flavor); left action list (flat rows w/ solid icon
  tile); right people list (flat cards). Story actions get solid --amber left border.
DIALOGUE: full-screen scrim solid rgba(10,12,16,.85) (flat, no blur); solid --surface box,
  1px --line; name in char color + role chip; text --ink (narration --dim italic);
  typewriter; choices flat rows; "click to continue" mono --mute. Portrait = flat SVG, optional.
MODALS (shop/bag/journal/settings/how): solid --surface card, 1px --line, r8; flat grids/rows.
ENDING: centered solid card; serif title solid --teal; epilogue --dim; flat stat chips; restart.
HUD: solid --surface top bar; clock mono; slot chip; five flat bars; icon buttons (solid
  --surface, 1px --line); objective banner with solid --amber tag. Mute button shows 🔊/🔇.

## 6. Motion (minimal, purposeful)
Screen fade/slide 200ms ease-out. Bar width 400ms. Choice hover 150ms. Toast 200ms.
Typewriter per settings.speed (0 = instant). Phase tint = ONE flat solid overlay color at
low opacity per slot (morning amber .06 / afternoon blue .04 / evening rose .08 / night ink .45).
No continuous ambient animation by default; optional faint static grain toggle (off default).

## 7. Controls (essentials only, always reachable)
HUD: map, journal, shop, bag, mute, settings. Settings: audio toggle, text-speed slider,
difficulty select, save, load, restart. No parameter playground (this is a game, not a toy).

## 8. Responsive
≥900: map 2-col (floor + side), location 2-col. <900: single column, side panels stack.
<600: HUD wraps, bars full-width, dialogue portrait hidden, font steps down one.
No horizontal overflow; all controls reachable at 360px; modals scroll internally.

## 9. Accessibility
Contrast ≥4.5:1; focus-visible rings; Esc closes modals; Space/Enter advances dialogue;
locked choices show 🔒 + reason; reduced-motion → disable typewriter & slides.