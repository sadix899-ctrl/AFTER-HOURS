# TRIGGER / UNLOCK MATRIX (when it happens · when it unlocks)

## Main spine (sequential, gated)
| id | trigger | where | when | requires | grants |
|----|---------|-------|------|----------|--------|
| intro | dayStart | lobby | Day1 Morning | — | introDone |
| M1 | action:read-email | desk | any | main==0 | main=1 |
| M2 | action:meeting | conf | Afternoon | main==1, slot>=1 | main=2 |
| M3 | action:pull-logs | server | Night | main==2, slot==3 | main=3, hasLog |
| M4 | action:confide | boss/hr | any | main==3, !confided | main=4, confided |
| M5 | action:decide | roof | Evening+ | main==4, slot>=2 | main=5, finalChoice |
| M6 | dayStart | auto | next morning | main==5, day>=6 | main=6 → ending |

## Side arcs (affection-gated, talk trigger)
| id | trigger | where | requires | grants |
|----|---------|-------|----------|--------|
| B1/R1/H1 | talk | boss/open/pantry | aff>=0, side==0 | side=1 |
| B2/R2/H2 | talk | same | aff>=25, side==1 | side=2 (+riyaNumbers/hrCover) |
| B3/R3/H3 | talk | boss/server/pantry | aff>=50, side==2 | consent→Bond+roofBond+gallery; decline→kind branch |
| B3_round2 | choice in B3b | boss | bossBond | bossRound2 + G_boss2 |

## Gallery (explicit prose = external slot)
| id | unlock flag | char | base text |
|----|------------|------|-----------|
| G_boss | bossBond | boss | non-graphic |
| G_boss2 | bossRound2 | boss | non-graphic |
| G_rival | rivalBond | rival | non-graphic |
| G_hr | hrBond | hr | non-graphic |

## Random events (~30% on work/network/gossip/breathe; once per day each)
E1 pantry/hr · E2 open/rival · E3 boss · E4 desk · E5 roof/hr · E6 open/rival · E7 lobby · E8 open/rival

## Endings (checked on newDay + after M6; loss first, then finalChoice, then day8)
burnout(susp independent) → scapegoat → finalChoice(whistleblower/executive/escape/survivor) → day8 fallback(executive/escape/survivor)

## Loss states
stress>=100 → burnout · suspicion>=100 → scapegoat