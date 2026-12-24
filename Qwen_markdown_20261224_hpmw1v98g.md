# SCHEMA — pure-data scene format (consumed by the engine)

## Scene object
{
  id: string,
  who: charId | null,          // default portrait/speaker for the scene
  steps: Step[],
  once?: bool, hidden?: bool,
  requires?: Condition         // scene-level gate
}

## Step types
{ t:'n',  x:string }                       // narration (italic, dim)
{ t:'l',  w:charId, x:string }             // line (speaker colored)
{ t:'c',  o:Choice[] }                     // choices
{ t:'fx', fx:Effects }                     // apply effects, auto-advance
{ t:'jump', j:sceneId }                    // goto scene, idx=0
{ t:'end' }                                // close runner, run post hook
{ t:'media', asset:string }                // show registered media (gallery/portrait)

## Choice
{ l:string, fx?:Effects, j?:sceneId, req?:(state)=>bool }
- req false → render locked (🔒), not clickable.
- choosing applies fx then jumps (j) or advances idx.

## Effects
{ energy?, money?, reputation?, stress?, suspicion?: number,
  aff?:{charId:n}, trust?:{charId:n},
  flags?:{key:value}, main?:n, side?:{charId:n},
  item?:id, removeItem?:id, log?:string }
- suspicion multiplied by difficulty.susp; money gain by difficulty.gain;
  energy drain by difficulty.drain (applied in action layer).

## Condition (scene/step/choice gate)
{ flags?:{key:value}, stats?:{key:{min?,max?}}, slot?:n, dayMin?, dayMax?, main?:n }

## Tokens (string interpolation in x/l)
{player} {partner} {relation} {day} {slot} {char.name} {char.role}
Pronoun tokens resolved from relationship setting; default non-blood.

## Triggers (how a scene starts)
{ trigger:'enter', location, slot? } · { trigger:'talk', character } ·
{ trigger:'dayStart' } · { trigger:'action', actionId } · { trigger:'hotspot', id }

## Chapters (chapters.js)
[ { id:'ep1', title, entryScene:'M1', scenes:[ids], unlock:Condition|null }, … ep6 ]
Side arcs are separate scene chains B1–B3 / R1–R3 / H1–H3 gated by affection (SYSTEMS §8).

## Media registry (media.js)
{ id, kind:'portrait'|'bg'|'gallery', src, unlockFlag?, char? }
Gallery entries unlock via fx.flags / unlockGallery; base src non-explicit placeholder.

## Example (real, minimal)
SCENES.M1 = { who:null, steps:[
  {t:'n', x:'SUBJECT: Project Halcyon. Row 44 is highlighted. It is your team. It is you.'},
  {t:'c', o:[
    {l:'Forward it to Riya.', fx:{aff:{rival:5}, flags:{sharedMail:true}}, j:'M1b'},
    {l:'Take it to Nusrat.',  fx:{trust:{boss:5}, suspicion:3}, j:'M1c'},
    {l:'Say nothing. Watch.', fx:{reputation:3, stress:4}, j:'M1d'} ]}
]};