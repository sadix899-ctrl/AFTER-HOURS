# SYSTEMS — AFTER HOURS
All numbers are balance targets; tune in playtest. No gradients in any UI representation.

## 1. Time
- Slots: [Morning, Afternoon, Evening, Night]; clock labels 08:00 / 13:00 / 18:00 / 23:00.
- Most actions cost 1 slot. Moving rooms is free. "End day" allowed from Evening onward.
- Night action → newDay(): day+1, slot=0, energy+46, stress-9, suspicion-5 (clamped 0–100).
- Day cap: 8. Ending evaluated on newDay and after key scenes.

## 2. Global stats (0–100 unless noted)
energy (fuels work; 0 blocks work), money (currency, no cap), reputation (doors/options),
stress (≥100 → burnout), suspicion (≥100 → scapegoat).
Per character: affection, trust (0–100).

## 3. Difficulty multipliers
easy: drain×0.7 gain×1.3 susp×0.7 · normal: ×1 · hard: drain×1.35 gain×0.8 susp×1.4
Applied to: energy drain on work, money gain, suspicion gain.

## 4. Schedule (who is where per slot)
desk:      — / — / — / —
open:      rival / rival+hr / rival / —
pantry:    hr / rival / hr / hr
boss:      boss / boss / boss / —
conf:      — / boss+rival / — / —
hr:        hr / hr / — / —
server:    — / — / — / rival
roof:      — / — / boss+rival+hr / hr
lobby:     hr / — / rival / —

## 5. Actions per room (cost 1 slot unless noted)
desk:   read-email(story M1, main0) · deep-work(+4rep +26money -16energy +5stress) ·
        breathe(-8stress +6energy)
open:   grind(+3rep +30money -18energy +6stress) · network(+5rep +4stress, event chance)
pantry: free-coffee(+14energy) · gossip(+3aff hr +2rep, event chance)
boss:   confide(story M4 if main3 & !confided) · 1:1(+4trust boss +4stress)
conf:   meeting(story M2, main1, slot≥1) · prep-deck(+5rep +10money -12energy +4stress)
hr:     confide(story M4 if main3 & !confided) · check-in(+3aff hr -6stress)
server: pull-logs(story M3, main2, slot==3) · peek(+6susp +2rep)
roof:   decide(story M5, main4, slot≥2) · breathe(-14stress +4energy, event chance)
lobby:  go-home(end day, free) · charm-security(-6susp)

## 6. Events
- On work/network/gossip/breathe: ~40% chance fire an unseen random event (E1–E8).
- Events are short scenes with 2 micro-choices; small stat deltas; reference flags.
- E1 coffee-machine (hr) · E2 squeaky-chair (rival) · E3 look-loyal (boss) ·
  E4 sticky-note Row44 · E5 rooftop-sunset (hr) · E6 riya-numbers handoff ·
  E7 badge-check (lobby) · E8 overtime-pizza (open).
- Scheduled: dayStart log line; main auto-beat M6 when main5 & day≥6.

## 7. Shop & inventory
Items (price, effect): coffee 18 (+22energy) · energy-drink 30 (+38energy -4stress) ·
orchid 60 (gift boss +10aff +4trust) · espresso 40 (gift rival +10aff) ·
chocolate 35 (gift hr +10aff) · silk-tie 55 (+8rep) · calming-tea 25 (-18stress) ·
spare-badge 70 (-15susp, flag spareBadge, opens server early).
- Gifts only deliverable when the target is present in the current room/slot; else refunded.
- Inventory counts; use consumes 1.

## 8. Consent gates (HARD)
- Every intimate/bond step presents an explicit accept AND a kind decline.
- Decline sets a respectful flag, small trust+, never coercion, never locks the route cruelly.
- Bond (stage3) requires affection ≥ 50 AND explicit accept → sets <id>Bond + roofBond.

## 9. Flags (canonical)
main (0–6) · side{boss,rival,hr} (0–3) · introDone · hasLog · partial · noLog · riyaHas ·
confided ('boss'|'hr'|'rival') · volunteered · hrCover · spareBadge · note · riyaNumbers ·
sharedMail · bossBond / rivalBond / hrBond · roofBond · finalChoice (ending id).

## 10. Endings (conditions; narrative text in STORY.md)
whistleblower: finalChoice=whistleblower (M5 expose).
executive:     finalChoice=executive (M5 bury) OR day8 rep≥60 & trust boss≥60.
escape:        finalChoice=escape (M5, requires any aff≥55) OR day8 any aff≥70 & roofBond.
burnout:       stress≥100 (or energy≤0 & stress≥85).
scapegoat:     suspicion≥100.
survivor:      day≥8 with none of the above.
Loss states checked before finalChoice; finalChoice overrides day-8 fallback.

## 11. Save / settings
- localStorage key afterhours_v2; versioned; save on every fx/newDay/setting change.
- Settings: audio(bool), textSpeed(0–60 ms/char), difficulty(easy|normal|hard).
- Save/Load/Restart exposed in settings; Continue on title enabled only if a save exists.

## 12. Audio
- WebAudio generated: low ambience hum + UI blips (click/move/buy/end). No external files.
- Starts on first user gesture; single visible mute control top-right showing state.
- Every sound tied to a visible event; nothing reads as noise.

## 13. Balance targets
- One ending reachable by Day 6–8 with focused play; side arcs optional but interlocking.
- Work loop sustainable: coffee/breathe offset drain; stress managed via roof/tea/check-in.
- Suspicion managed via charm-security/spare-badge/hrCover; hard mode punishes greed.