# Propagation audit: the owner's decisions since 2026-10-24

<!-- Second write by the same audit session (2026-10-27 19:14), made after the committed audit (`3511abe`, conversion/propagation/audit.md) and never committed. Its PA numbers differ from the committed audit; remediation R1+R5 and R2+R4 use the committed audit. Kept for reference only. -->

Independent reviewer, Claude Fable 5.1 (high), fresh session, 2026-10-27. Findings only; nothing was fixed. Repository head at the start: `72ee044`. Checker output before and after this sitting is identical to the starting material §2 (change 0 / strict 23; planning 0 / strict 0 with the 26 AU12 warnings; frame 0 / strict 1 (R475b); `framework.md` `check()` 0 problems).

**What was read.** `STATUS.md` (plan of record, then the decision log from the first 2026-10-25 entry to the end), `docs/mapping-brief.md` whole, `schema/action-schema.md`, `docs/principles.md`, `conversion/propagation/starting-material.md`; then every file of the primary set (`framework.md`; `schema/action-schema.md`; the eight files in `drafts/`; the twelve templates, twelve single examples, four runs and the timeline under `templates/`; brief §1–§12) and the secondary set (`docs/infrastructure-requirements.md`, `docs/review-design.md`, `docs/principles.md`); `docs/framework-history.md` and the three `for-owner.md` sheets for what was decided; the three ledgers' Notes and the distillations' held parts for Part 2; `bin/lib/framework.mjs` read-only for Part 4. Line numbers are those of head `72ee044`.

**Classes.** carried · held (a named sitting has not run) · lapsed (held for a sitting that has run, not taken up) · missing (nothing defers it, the place does not carry it) · contradicted (the place says the opposite or an earlier version). Leftovers in Part 3: leftover · legitimate · history-in-live-text.

**Reading rule applied to `framework.md`.** Its catalogues are thin until the drafts are adopted (`STATUS.md`, "Earlier next step"). A catalogue item, fact or command that exists only in the drafts is classed **held** (adoption), not missing, unless the decision says it was propagated to `framework.md` or `framework.md` already carries text about it that is wrong.

## Part 1. Decision by decision

### The 2026-10-24 points (schema §11, brief M8, M13)

| Decision | Place | Class | Evidence |
|---|---|---|---|
| Step labels, not numbers; Facts read, Information written; entries are properties plus body; several asks may share one stop; delegation units are the presiding agent's | `framework.md` | carried | labels on every step; `# Information` 1355, `# Facts` 1522; Entries carry `Properties:` (1414, 1471, 1475, 1479, 1509); `owner-acceptance` Ask 531 batches acceptance and the realized question |
| | schema §3, §8, §8a, §4 | carried | §3 76–80 "a label (a short slug …)"; §8a "An entry is a block with properties and a body" |
| | schema §6 | **contradicted** (2026-10-24, M3) | 220–221 "Each route: name, target, `Kind`, `Decided by`, optional `Context transition`, `Information`" while §2 70–72 says route `Context transition` is retired and §6 262 "Routes carry no context or profile" |
| | schema §6a, §10 | leftover examples | 285–286 `` `change-ledger` › plan-review.coverage``, `` `planning-record` › intent.kind → … roadmap-planner``: entry names and a profile that no catalogue has; §10 uses `planning-record` (self-annotated at 490–491) |
| | templates | carried | every template opens with the `key: value` block |
| M8 routing layer separate, held | `framework.md` 81, 341 (re-route targets), 90 (Notes), rules 809–868 (routing rules, no Applies) | carried | "Relationship to other ideas … is deferred to the routing layer" (90, Notes) |
| | drafts/planning.md 71, 325; brief §5 110–111, M8 | carried | |
| M13 what is a decision | `framework.md` 10–18; schema §3 99–107 | carried | "a judge step is a *deciding* step, with Options, only if …" |

### #1 · 2026-10-25 · plan of record

| Place | Class | Evidence |
|---|---|---|
| brief §5 109 | **contradicted** (by #9) | "The 17 actions of `framework.md`"; `framework.md` has 13 (24–729) |
| brief §5 110 | minor | lists `routing.owner-messages` as a routing-layer *action*; in `framework.md` 809 it is a rule |
| M11, M15; `STATUS.md` checkpoint | carried | |

### #2 · 2026-10-25 · planning C1–C3 and the artifacts

| Sub-decision | Place | Class | Evidence |
|---|---|---|---|
| a. Approve, then write, then review; Stage 2 holds no approval | `framework.md` idea.intent 50–64, idea.propose-sequence 226–240, change.propose 301–315 | carried | stop → act → review in each |
| | `framework.md` idea.propose-sequence Purpose 209 | **contradicted** | "The draft goes to review.sequence; the owner approves it, with the review's findings, in the matching Stage 2" |
| | schema §4 179–183 | carried, one stale clause | "The review's Stage 2 therefore holds no owner approval; its only stop is the execution approval after the plan passes": the execution approval is `review.planning`'s since #9 and `review.dispose` has a round-limit stop (749–753) |
| | M1; drafts/planning.md; §13 | carried | |
| | fidelity → writing step, substance → conversation (as a re-entry rule) | superseded by #25; see #25a for the leftovers | |
| b. Meaning written whole as proposal and design; no meaning entry; folder created at `change.propose`; branch at execution; a deferrable design question is answered on the task that depends on it | `framework.md` 307, 372, 1400; M1, M4, M10; schema §3 112–114; drafts | carried | 307 "the approved meaning is OpenSpec's proposal and design, with no separate meaning entry" |
| | "a deferrable design open question is answered on the task that depends on it" | **missing** | no live place states it (`framework.md`, schema, drafts, templates, brief searched: nothing) |
| c. External effects are protected meaning; execution approved separately | `framework.md` 302, 613–618; drafts/planning.md 273, 355; M1 | carried | 614 "The approval persists through fidelity and bounded plan corrections" |
| | M1 162 | **contradicted** (name) | "execution is approved separately at `review.plan.dispose` once the plan passes": a retired action; §13 822–824 says `review.plan.dispose` "stays as written" |
| d. The intent defines acceptance; sections dissolve; proposal pure OpenSpec | `framework.md` 41, 517, 531, 1366, 1400; templates/idea/intent.md 23–31; M4; drafts | carried | intent template "Only the owner adds to or changes this list" |
| e. Acceptance is `change.complete`'s one stop; "not accepted" is feedback | `framework.md` 526–555; M14; templates/change-ledger/acceptance.md | carried | 550–555 route "not accepted → review.dispose … an open line" |
| f. Sequence relationship reviewed at every review; realization at the last item | `framework.md` 608, 674, 776–782, 531 | carried | 531 "for the last item of a sequence not dropped … confirm that the sequence's objective is realized" |
| | `framework.md` roadmap.relationship 975; drafts/rules.md 307 | **contradicted** (by #7's move) | "realization of the sequence's objective is the owner's disposition at the last item's delivery review"; it is `change.complete`'s acceptance stop |
| | M5 258; drafts/planning.md 551 | **contradicted** | "`review.delivery.dispose`'s `sequence-realized`" (retired action) |
| g. Publication policy at install | M16; `framework.md` 531; drafts/frame.md 309 | carried | |
| h. Evidence at the intent | `framework.md` 65–73, 109, 1436; templates/research/report.md 16; schema §5 214; drafts | carried | |
| Register propagation (M1, M4, M10, M14, M16) | brief | carried | each carries the stated text |

### #3 · 2026-10-25 · after the planning 5a audit

| Sub-decision | Place | Class | Evidence |
|---|---|---|---|
| `idea.propose` → `change.propose` | every live file | carried | no live hit outside M2 170 ("renamed from `idea.propose`") |
| Underway derived; `change.propose` writes nothing to the sequence | `framework.md` 307, 975; drafts/planning.md 278; M4; templates/change-ledger/origin.md | carried | 307 "the origin entry this route writes is what makes the item underway" |
| Delivered derived; status field goes; `sequence-status` helper; infrastructure 3.9 | `framework.md` 232, 533; drafts/planning.md 208, 545–560, 615–630; templates/idea/sequence.md 27; infrastructure 416–434; M4, M5 | carried | |
| | `framework.md` 232 | leftover | "Write the sequence entry exactly as approved, **status approved**": the sequence entry has no status field in the template or the Information item (planning mapping 64 says it was not carried) |
| | `framework.md` Commands catalogue 1538 | held (adoption) | `sequence-status` named at 531 and 975, no item |
| Questions grouped (`owner.requests`); stance's one-at-a-time cut | `framework.md` 1239; drafts/rules.md 21, 883; schema §4; M9 | carried | |
| Sequencing decision entry; `idea › sequence` conditional | `framework.md` 243, 257–264, 1472–1475; templates/idea-ledger/sequencing-decision.md; schema §5 195–198, §11; M2 | carried | |
| | M2 174 | leftover | "a planning-ledger `sequencing decision` entry" (name retired by #19; M2 181 then says "`planning-ledger` until 2026-10-27") |

### #4 · 2026-10-25 · Q1–Q9

| Q | Place | Class | Evidence |
|---|---|---|---|
| Q1 (reversed by #21) | `framework.md` 123, 168, 358; drafts/planning.md 113, 140, 325; M14 346–350 | carried (new reading) | 123 "an open line whose reach is the objective: … review.dispose, which routes it to idea.intent" |
| | infrastructure 361–378 | **contradicted** (secondary) | "`change.propose` raises it with the owner … `review.meaning.dispose` routes back" |
| Q2 (reversed by #17) | `framework.md` 168; drafts/planning.md 140; schema §5–§6 | carried | "There is no unproductive stop and no park" |
| | infrastructure 372–375 | contradicted (secondary) | "**unproductive** … or park" |
| Q3 (reversed by #17) | `framework.md` 318, 358; drafts/planning.md 289, 325 | carried | 358 "Q3 of 2026-10-25 closed as 'no home'" |
| | schema §5 208, §11 499 | leftover | "only on start now"; "(Q3: the change folder is created only on 'start now')" |
| | `framework.md` 228, 303; drafts/planning.md 204, 274 | minor wording | Options "approve and start now": "start now" was the counterpart of park |
| Q4 conditional records | schema §5 205–216, invariant 4; `framework.md` 73, 243, 318 | carried | |
| Q5 Applies as drafted | drafts/rules.md | carried | every item has its value |
| | `framework.md` rules | held (adoption; owner item O2) | Applies blank on 29 of 32 rules |
| Q6 experiment plan split | `framework.md` 1372; drafts/planning.md 356 | carried | |
| Q7 `outcome` on answered reports only | templates/research/report.md 1, 17; drafts/planning.md 433 | carried | |
| | `framework.md` 1443–1445 | **missing** | the `report` entry declares no Properties (`kind`, `outcome`); drafts and template do |
| Q8 `conduct-where` kept | `framework.md` 119–122; drafts/planning.md 99–103 | carried | |
| Q9 dispositions; "became" moves nothing (narrowed by #17) | `framework.md` 1458; templates/idea-ledger/disposition.md 1, 16–17; M2 | carried | "the records never move" |

### #5 · 2026-10-25 · escape routes

| Place | Class | Evidence |
|---|---|---|
| `framework.md` 52–55, 81–84, 303–306, 341–353; drafts/planning.md 34–37, 63–66, 274–277, 310–322; schema §5 211–213; §13 | carried | 306 "or, before anything is written, route the idea to an existing target … or withdraw it" |

### #6 · 2026-10-25 · frame C1–C3, C1 confirmed

| Sub-decision | Place | Class | Evidence |
|---|---|---|---|
| C1 isolation follows rigor, once per subject, corrections in context | `framework.md` 568, 659, 727, 1186; drafts/rules.md 699–707; M3; templates `## Isolation` | carried | |
| C2 one approval covers plan corrections; execution approval once per meaning | `framework.md` 614–617; drafts/rules.md 852; M14 | carried | 617 "Stop: only if no execution approval is recorded for this meaning" |
| C3 CLI, `plan.progress`, workers never tick | `framework.md` 468, 475; drafts/frame.md 196–211, 334–349; M14 | carried | |
| | `framework.md` Facts 1522 | held (adoption) | `plan.progress` exists only in drafts/frame.md |
| C1 confirmed: delivery isolated only above Verification; owner-requested always, from the planning session | `framework.md` 1186; drafts/rules.md 701, 705; M3 | carried | 1186 "At Verification rigor nothing is isolated … dispatched from the planning session" |

### #7 · 2026-10-26 · review as part of every action (D1–D11, S2)

Most of this entry was reshaped the same day by #8 and #9; the parts that survive are checked here.

| Part | Place | Class | Evidence |
|---|---|---|---|
| One review entry per action, lines, local vs prior | `framework.md` Records of every reviewing action; schema §3a, §5 203; templates `*/review.md` | carried | |
| `review.dispose` the one Stage 2, target of blocked and feedback; S2 (routes directly) | `framework.md` 735, 804; schema §6 236–240, 243–246; drafts/frame.md 15; M14 | carried | 804 "feedback.routing serves owner messages only" |
| Every command pastes the open items; corrections flow forward | schema §6b; drafts/change.md 9–20; drafts/planning.md 325 | carried | |
| | `framework.md` | **missing** | no Preamble section: the default `blocked` route, the default `findings` route and the `open-items` fact are stated nowhere in `framework.md`; its only statements stood in the dated top paragraphs that #30 moved verbatim to `docs/framework-history.md` (26, 40: "the default `findings` route (stated here once, like `blocked`, …)"). Catalogue text still points at "preamble `record-header`" (1408, 1437, 1465, 1500) |
| Realized question joins `change.complete`'s acceptance stop | `framework.md` 531 | carried | |
| | `framework.md` 975; drafts/rules.md 307; M5 258; drafts/planning.md 551 | contradicted | see #2f |
| M14 rewritten | brief 306–329 | carried, then not amended for #8 | 309 "Review is a field on steps, not a set of actions"; 369 "go to the Review field of the step they check (`action:<id>/step:<label>/review`)" |
| `docs/review-design.md` | secondary | D1 and D11a annotated in place; D7, D10, D11 and the sufficiency rows 64 and 78 still state the morning's design without an annotation |

### #8 · 2026-10-26 · review is a step type

| Place | Class | Evidence |
|---|---|---|
| schema §3 133–146; `bin/lib/framework.mjs` 46, 52; `framework.md` review steps (44, 59, 123, 235, 290, 310, 384, 438, 583–612, 674); drafts | carried | |
| `framework.md` Purpose 276; drafts/planning.md Purpose 186, 250 | leftover (field language) | "the Review on `write-meaning` checks"; "which the Review on `write-sequence` checks" |
| M14 309, 369 | contradicted (minor) | see #7 |
| planning ledger R140b, R944, R983 | leftover destination | `action:idea.propose-sequence/step:write-sequence/isolation`: the retired `/isolation` step field, on a self-check that never isolates (Part 2) |

### #9 · 2026-10-26 evening · gate reviews are actions; thirteen actions

| Place | Class | Evidence |
|---|---|---|
| `framework.md` 562–693 (`review.planning`, `review.delivery` with `**Isolation:**` 576, 667), 384 (`review-plan-fidelity`), 438 (`verify-units`), 550–555, 13 actions | carried | |
| `framework.md` 63, 239, 314 | **contradicted** | `- Isolation: by review.isolation` on `review-intent`, `review-sequence`, `review-meaning`, the self-check steps of producing actions ("never isolated"; schema §3 142 "Isolation is not the step's"). The parser drops step-level `Isolation` lines (`framework.mjs` 49–53: no such step field), so the checker cannot see them and the rendered card hides them; the file still asserts them. Lines 48, 127, 294 carry `Isolation: none` the same way |
| schema §2 59, §3 142–146, §6a 307, invariants 14, 16; drafts/frame.md 26, 428; drafts/rules.md 699; templates review `## Isolation`; examples | carried | templates: "only review.planning and review.delivery carry it, and a self-check entry says none" |
| M14 327–336; brief §5 119 | carried (name `review.plan`, see #22) | |

### #10 · 2026-10-26 night · route commands on any route; `execution-stop`

| Place | Class | Evidence |
|---|---|---|
| schema §11 495 | held (wording the owner's) | "wording to write" |
| schema §8 346 "Route command: for `end` routes"; §6 223–228 | held | the §11 bullet names both as needing the rewrite |
| `framework.md` 804 (Notes) | carried (the duty) | "The route's command stops a live execution and closes its worker sessions when the correction reaches the plan or earlier" |
| `command:execution-stop` | held (review workflow declares it) | brief 746 |
| drafts/change.md 80 | carried (as Notes; parser has no route `Command` field, tooling T1) | |

### #11 · 2026-10-26 · frame Q1–Q4; execution re-entry; the task ledger moves forward

| Sub-decision | Place | Class | Evidence |
|---|---|---|---|
| Q1 isolated review failure by mode | drafts/frame.md 15, 431 | carried | 431 "the dispatch retried once; a mysterious cause, a failed retry … stops and asks the owner" |
| | `framework.md` 727 | held (adoption), partial | "no retry, follow-up or substitution" (true of a flagged result only); the moved-repository and technical-failure modes are in the command draft only |
| Q2 packet contents | drafts/frame.md 428; `framework.md` 727 | carried | |
| Q3 effectively new carries forward; a delivery never effectively new on its own | drafts/rules.md 703; `framework.md` 568, 671, 727 | carried | |
| | `framework.md` `review.isolation` 1186 | **missing** | the pasted rule says "the isolated review follows without a second question" for the plan only; nothing about the plan's first delivery review or a rebuilt delivery |
| | M3 | minor | not amended; §13 745–749 carries the method consequence |
| Q4 `review.delivery` reads `plan.progress` | drafts/frame.md 202, 343 | carried | |
| | `framework.md` 671 | held (adoption) | reads "the tasks with their ticks" without the fact |
| Execution re-entry for the execute workflow | `framework.md` 475 | held | "Open for the execute workflow's pass 0" |
| Task ledger forward-only (narrowed by #25b) | drafts/change.md 46, 105; drafts/frame.md 202 | carried (narrowed form) | |

### #12 · Intent field · #13 · Statement style · #14 · whole rules

| Decision | Place | Class | Evidence |
|---|---|---|---|
| #12 Intent | schema §8 348; drafts/rules.md (32 `Intent:`) | carried | |
| | `framework.md` rules 807–1353 | held (a later sitting of each workflow; owner item O2) | 0 `Intent:` |
| #13 style | schema §8 350–354; drafts/rules.md | carried | |
| | `framework.md` rules | held (owner's text; O2) | |
| | drafts/frame.md command Definitions 309, 326, 343, 360, 377, 411, 428, 445, 462, 479 | **lapsed** | §13 788–796: "the planning and frame drafts are restyled by their next sitting"; the rules merge restyled rules only; these Definitions remain single paragraphs of 150–400 words with no lead phrase (schema §8 350: "The same style applies to the Definition of a command or profile when it exceeds one paragraph") |
| | drafts/frame.md 26, 428 | lapsed (O7) | "(schema §6a)", "(schema invariant 16)", "(schema §3, …)" in Statement and Definition; frame for-owner 80 records the Definitions "still carry theirs (for the templates or web-review sitting, or the owner)"; both sittings ran |
| #14 whole rules | drafts/rules.md; drafts/planning.md 330; drafts/frame.md 45; mapping files | carried | |
| | drafts/frame.md 9, 31 | open (frame mapping Q1) | `blocked-route` and `record-header` are addenda to planning G80/G81 statements that no drafts file carries |

### #15 · three requests (web review, examples, properties)

| Place | Class | Evidence |
|---|---|---|
| `bin/` (out of scope); `templates/examples/` (12 single examples, 4 runs, timeline); every template's `key: value` block; disposition `outcome` property | carried | |
| brief §5 119 and M14 amended in place | carried | |

### #16 · AU17 six observations

| Observation | Place | Class | Evidence |
|---|---|---|---|
| `change.execute` Purpose names `review.dispose` | `framework.md` 425 | carried | |
| `review.worker` returns numbered lines | 712 | carried | |
| one isolated review per target and baseline; one dispatch per calling action | 727 | carried | |
| the effectively new plan's yes covers its first delivery review | 568, 727 | carried | (not in rule 1186, see #11) |
| `review.plan`'s steps cite `planning.protected-meaning` and `docs.quality` | 596, 606 | carried | |
| unexecutable plan takes the blocked route, "with a Blocked-if on `can-the-plan-be`" | 443–446 | partly carried | the step text says blocked; the step has no `Blocked if:` field (judge steps cannot carry one: `framework.mjs` 50) |
| re-entry step left to execute pass 0 | 475 | held | |

### #17 · 2026-10-27 · no parked state; Q3 closed; no second vocabulary

| Place | Class | Evidence |
|---|---|---|
| `framework.md` 39, 51, 91, 168, 358, 1406, 1458; drafts/planning.md 22, 71, 140, 325, 390, 447; drafts/rules.md 33, 866; schema §5 196–198, §6 226–228, §7 331–334, §10 489–491; templates/idea-ledger/disposition.md 16; examples; M2, M4 | carried | 1458 "there is no entry kind for a resumption, a re-scope or a reconfirmation" |
| schema §5 208, §11 499 | leftover | "start now" (see #4 Q3) |
| templates/idea/sequence.md 1 | leftover | "rewrites the sequence part of Current; History keeps each version": the Current/History shape of 2026-10-21, retired with the versioned rewrite-in-place |
| `framework.md` 1170 | leftover | "Rejected items reach the layer of the action that raised them, **which resumes**" |
| infrastructure 3.2 (99, 154–155), 3.3 (198), 3.9 (347, 374, 390), 3.10 (477, 488, 494, 506–518, 538) | contradicted (secondary) | parked, resumed, re-scoped, meaning reconfirmed, `osgk idea.park` |

### #18 · numbered entries, front matter

| Place | Class | Evidence |
|---|---|---|
| schema §8a 384–396; drafts/frame.md 37; `framework.md` 1408, 1437, 1465, 1500; templates (all); examples; sequence items as `key: value` (template 29–37, example idea/sequence.md 30–46); M4 | carried | |
| `framework.md` preamble `record-header` | **missing** | referenced four times, stated nowhere (see #7) |
| "the helper" that writes the header | missing (minor) | no catalogue id anywhere; drafts/frame.md 37 "The helper writes the header" |
| templates/research/report.md 4 and 16; examples research/report.md 10, 18; research-run.md 10/22, 65/77 | **contradicted** (internal) | `kind: report` (header) and `kind: answered | supplied` (property) in one block: the "one queryable record" has a duplicate key |
| infrastructure 3.4 234–252 | contradicted (secondary) | "## E7 · plan-review · 2026-10-20 / - action: …" |

### #19 · `idea-ledger`; the intent summary; support material (recommendation)

| Place | Class | Evidence |
|---|---|---|
| rename | `framework.md`, schema §7/§8a, drafts, `templates/idea-ledger/`, examples | carried |
| | M2 174, M4 212 | leftover | `planning-ledger` used as the current name before the amendment sentence |
| | drafts/planning.md 186 | leftover | "in the planning ledger" (Purpose) |
| summary | `framework.md` 39–40, 1407, 1414, 1524–1536; drafts/planning.md 22, 391, 477–492; templates/idea/intent.md 15; examples; M4 | carried |
| | templates/idea/intent.md 1 | contradicted (comment) | "Properties: none declared" while `framework.md` 1414 declares `summary` |
| support material | see #23 | |

### #20 · overlap at two layers; OpenSpec front matter finding

| Place | Class | Evidence |
|---|---|---|
| `framework.md` 44, 290, 1530; drafts/planning.md 27, 262, 483; examples idea-ledger-run 36, 218; M4, M8 | carried | |
| front matter on `proposal.md` | reversed by #25d; no live place asserts it | drafts/frame.md 95 "the proposal stays pure OpenSpec" |

### #21 · research assessment as a review step; `subject` values; rigor labels

| Place | Class | Evidence |
|---|---|---|
| `framework.md` 123, 168, 1458, 1499; drafts/planning.md 113, 140, 447, 455; drafts/frame.md 104; drafts/rules.md 670; templates review 16–18; examples; M4, M14 | carried | |
| `framework.md` `review.rigor` 1149 | **missing** (dangling) | 1499 says rigor is "Verification, Focused, Deep or Adversarial, as `review.rigor` defines them"; `framework.md`'s `review.rigor` defines no labels (drafts/rules.md 670 does) |
| idea-ledger review `subject` value `meaning` | open (owner, frame for-owner 127, 133) | |

### #22 · `review.planning`, six judgments

| Place | Class | Evidence |
|---|---|---|
| `framework.md` 562–651; templates/examples/change-ledger/review.md; drafts/frame.md 185, 411, 428; drafts/change.md; drafts/rules.md 740, 891; schema §2 59, §3 144; M14 337–345 | carried | |
| brief §5 119 | leftover by rule | `review.plan`; §13 822 sets a reading rule instead of a rewrite (owner item O1) |
| `review-chain`, `review-plan` | gone from `framework.md` | frame distillation G62 prose still names them (Part 2) |

### #23 · three pending items approved

| Item | Place | Class | Evidence |
|---|---|---|---|
| 1. Support material | `framework.md`, schema, drafts, templates | **missing** | nothing carries it; `STATUS.md` "Decided … not yet propagated: the support-material wording" names no sitting. `framework.md` 1430 uses "Support material for the planning record" in another sense. The examples assume it (research-run 25 "kept beside this report as `evidence/…`") |
| 2. Front matter on `proposal.md` | reversed by #25d | carried (nothing asserts it) | |
| 3. Intent summary names capabilities | `framework.md` 1407, 1530; template 15 | carried | |

### #24 · compressed-pass trial (method)

| Place | Class | Evidence |
|---|---|---|
| brief §9 | **lapsed** | "Brief §9 is unchanged until the verdict"; the verdict (keep, with adjustments; `STATUS.md` change row) came 2026-10-27 and §9 still describes the eight-pass shape with no mention of the three-sitting shape for review, execute and complete |

### #25 · 2026-10-27 · AU2, AU3, AU5, Q5, the three cases, several findings

| Sub-decision | Place | Class | Evidence |
|---|---|---|---|
| a. Re-entry runs the whole action; header line names the case | schema §6b 311, §6 238–240; M14 355–360; drafts/change.md 15–17, 82; drafts/planning.md 325; review-design D9 | carried | |
| | `framework.md` 749 | contradicted (known, #30) | "re-enters at the writing step … re-enters at the developing step" |
| | `framework.md` 1170 (`review.correction-routing` Statement) | **contradicted** | "A correction that changes the objective or the meaning (substance) re-enters the proposing action's conversation …; a fidelity correction re-enters the writing step without a new approval" |
| | `framework.md` 804, 268, 357 (Notes) | leftover | 804 "the agent re-enters at the step each reaches and confirms the rest"; 268 "A fidelity correction from Stage 2 re-enters at `write-sequence`"; 357 "re-enters at `write-meaning` … re-enters at `what-solution`" |
| | drafts/rules.md 757, 738 | leftover (residue) | "it goes to the writing step and returns for a bounded recheck"; "the earliest step whose result it changes" |
| | `framework.md` preamble `open-items` | missing | see #7 |
| b. Unticked tasks the writer's | drafts/change.md 46, 82, 105; drafts/frame.md 202 | carried | |
| | `framework.md` 1385–1387 | held (change drafts' adoption) | `tasks` Write: tick with no sentence on the two writers |
| c. Specification impact the design's; contingency on `change.propose` and `idea.intent`; `change.write` same | drafts/planning.md 16, 253, 259, 273, 278, 282, 352; drafts/change.md 33, 45, 56 | carried | |
| | `framework.md` change.propose 285–316 | held (adoption) | no mention of the specification impact; all Contexts plain |
| d. Front matter in the ledger's origin entry | drafts/frame.md 95, 114; templates/change-ledger/origin.md 16–17 | carried | |
| | `framework.md` 1492, 1503–1505 | **missing** | the origin entry declares no Properties; the Definition names none |
| | examples/change-ledger/origin.md 5–17; change-ledger-run.md 9–21 | missing | no `idea:` or `item:` line (the template has both since #29) |
| e. Three entry cases later | `STATUS.md` | held | |
| f. Several findings, one route; `overtaken`; the downstream list | drafts/frame.md 104; drafts/change.md 16 | carried | |
| | `framework.md` review.dispose; templates review Lines; `review.correction-routing` | held (review workflow pass 0) | decision text: "Lands in the review workflow's pass 0" |

### #26 · finding (OpenSpec tolerates `drafts/`) — no propagation. Feeds #27.

### #27 · AU4 leave; R121, R133; drafted documents in the change folder

| Place | Class | Evidence |
|---|---|---|
| drafts/frame.md 411, 360; drafts/planning.md 573; change ledger R121, R133 `superseded:M4`; drafts/change.md 100, 109 | carried | |
| `framework.md` 1369 (Location), Entries 1376–1387 | held (handoff item 4) | no `drafts` entry, no path |
| drafts/frame.md 360 (`openspec-archive-rehearsal`) | **missing** | "the kit's archive-rehearsal helper … is to be checked to ignore `drafts/` as well": the Definition does not say it |

### #28 · eleven labels renamed

| Place | Class | Evidence |
|---|---|---|
| `framework.md`, drafts, ledgers (`prop:`), distillations, for-owner sheets, example change-ledger-run (60–63), `framework.mjs` 242–243 | carried | no old label in any live file |

### #29 · missing Context entry reads `same`; whole-procedure wording; rows 68l, 831; origin template; checker

| Place | Class | Evidence |
|---|---|---|
| schema §6a 299–305, §6 238–240, §6b; drafts/planning.md 16, 253 (no "absent"); M14; review-design D9; planning ledger R68l, R831 → `information:change` (G77 cites them); templates/change-ledger/origin.md 16–17; `check-mapping.mjs` (AU12 warnings) | carried | |
| examples origin entries | missing | see #25d |

### #30 · provenance out of agent-read text

| Place | Class | Evidence |
|---|---|---|
| `framework.md` (check 0 problems); `docs/framework-history.md`; drafts/frame.md 15 (blocked-route content fix); drafts/planning.md 433 (outcome property clean) | carried | |
| `framework.md` 1366, 1492 (Definitions) | leftover (history clause) | "which replace the kit's Evidence and Acceptance Plan and Documentation Plan sections"; "Replaces plan-review.md, findings.md and evidence.md" |
| `framework.md` 73, 243, 318 (Records); drafts/planning.md 55, 218, 289 | leftover (codes) | "(… a conditional record, schema §11)" |
| drafts/planning.md 27, 262 (step text) | leftover (history clause) | ".; replaces the `check-objective` step and its stop)" / ".; replaces the `check-solution` step)" |
| drafts/planning.md 344, 640; drafts/frame.md 26, 95, 241, 428; drafts/planning.md 573 | leftover (codes, history) | "(held in distillation group G33)"; "(G82 names none)"; "(schema §6a)", "(schema invariant 16)"; "Replaces plan-review.md …"; "replaces the kit's per-skill admission gates" |
| `templates/*/*.md` leading comments; examples/change-ledger/review.md 32, change-ledger-run.md 99 | not covered by the decision's named files; owner item O5 | every template comment carries dates and "(owner, …)"; the example entry bodies carry "(the step labels are review.planning's, owner 2026-10-27)" |
| `framework.md` review.dispose 749 | known (#30 left it for the review.dispose drafting) | |

## Part 2. Rows held and never taken up

Checker outputs (before and after): change 0 / strict 23 (R225–R248, `change.execute/step:*`, held for execute); planning 0 / strict 0, 26 AU12 warnings; frame 0 / strict 1 (R475b, held for execute). A script over the three ledgers resolved every `action:<id>/step:<label>` and `/route:<slug>` destination against the labels of `framework.md` and the four drafts: **no row names a step or route label that no longer exists**; the nine frame rows at `change.execute/route:blocked` (R1196–R1239, R2011b) resolve through the preamble's default route only, which `framework.md` does not state (PA5).

- **The 26 AU12 rows** (frame Part A G1 for `change.propose`: R267, R819a, R912a, R839, R936, R1068, R841b, R875–R877, R1089–R1091, R2010a, R897–R899, R950, R1111–R1113, R916, R959, R1129; change R69d, R69g): held for a planning sitting not yet run; recorded, not re-found.
- **Change R267a → `information:idea`** (the intent entry: "the done items are the intent's, each task carries its proof"): held in change Part B G17 for planning; no planning distillation group, `drafts/planning.md` item or `drafts/frame.md` item cites it. The checker warns only for actions, so this row is invisible to it. Same kind as AU12; add it to that sitting.
- **Change rows to planning-owned preamble topics and the context fact** (R4d, R40e, R62d, R79a, R124a, R385c → `preamble:blocked-route`; R30–R38, R48, R63d → `preamble:record-header`; R6a → `preamble:batching`; R385b → `fact:project.context`): dispositioned in change Part D G41–G43 as "adds nothing beyond the planning and frame topics"; taken up.
- **Planning Part B held parts stale after re-pointing.** The rows were re-pointed but the held headings and prose still name retired destinations: G34 `review.sequence` (its rows now `rule:review.isolation`, `profile:reviewer`, `idea.propose-sequence/step:review-sequence` and, for R140b, R944, R983, `idea.propose-sequence/step:write-sequence/isolation`); G35 `review.sequence.dispose` (R146d now `review.dispose/step:verify-each-finding`); G36 `review.meaning` (R601c now `change.propose/step:review-meaning`); G37 "`review.planning` and `review.plan.dispose`" with `step:in-context-or-fresh` (R847 now `rule:review.isolation`) and `review.plan.dispose/route:plan-passed` (R802a, R835 now `review.planning/route:plan-passed`); G38 "`review.delivery` and `review.delivery.dispose`" with `step:what-does-the-delivery` (R602b, R697 now `review.delivery/step:review-delivery`) and `sequence-realized` (R1017 now `change.complete/step:owner-acceptance`); G28 "re-enter through `review.plan.dispose`'s correct-plan route"; G86 "goes to `review.sequence`; a fidelity finding re-enters at the …"; G87 "routes `park`". The three rows R140b, R944, R983 point at the retired `/isolation` step field of a self-check that never isolates (#9); they should be `rule:review.isolation` or `preamble:context-rules`, marked `prop:`.
- **Frame Part A G62** prose still names `review-chain` and `review-plan` ("after `review-chain` and `review-plan` leave no open line"; "is `review-chain`'s") although the rows and the heading were re-pointed to the six judgments (#22).
- **Rows held "for the owner" in a `for-owner.md` whose review is done.** Planning: all nine questions, the escape routes and the AU17 items are decided and applied; nothing lapsed. Frame: the AU17 observations are applied; the template questions 1, 3–7 are answered by #17–#22; **question 2 (what becomes of a superseded sequence entry) and the list "Named by a rule, declared by no Information item" (frame for-owner 109–115) were never decided**, and the idea-ledger review `subject` value `meaning` (127, 133) is still open; none of the three is in `STATUS.md`. Change: all decided; AU12 recorded.
- **`prop:` rows whose re-pointing did not reach a distillation.** Frame R267 → `change.propose/context` is one of the 26 (planning never cites it). Frame R2132 (write-plan), R707–R736 (plan-documentation), planning R68l/R831 (G77), R1178/R1181/R1212/R1218 (G84), R757/R1027 (G78), the label renames: all reached their distillation. The stale held headings above are the only residue.

## Part 3. Leftovers of retired terms

Primary set unless marked (S). Agent-read text is Purpose, steps, routes, records, rule Intent and Statement, catalogue Definition, Location, Write rules, Effects and entries. Notes and Kit source may keep provenance (#30).

| Term | Hit | Reading |
|---|---|---|
| `re-enters at` / start-step reading | `framework.md` 749 (step text) | leftover (known) |
| | `framework.md` 1170 (rule Statement) | **leftover**, agent-read |
| | `framework.md` 804, 268, 357 (Notes) | leftover: Notes may keep provenance, but these assert the retired behaviour as current, not as history |
| | drafts/rules.md 757 "goes to the writing step", 738 "earliest step" | leftover (residue) |
| | drafts/planning.md 208, 278 ("a fidelity finding … corrected here without a new approval; a finding that changes the sequence re-enters `what-sequence`") | legitimate: a local finding's handling inside the action (schema §3a) |
| `review.delivery.dispose` | drafts/planning.md 551 (fact Definition); brief M5 258 | **leftover**; infrastructure 431 (S) leftover |
| `review.meaning` / `review.sequence` | `framework.md` 209 (Purpose) | **leftover** |
| | `framework.md` 268, 357 (Notes) | history-in-live-text ("review.sequence retired", "review.meaning then reviews" as the 2026-10-25 note) |
| | drafts/planning.mapping.md 64, 66, 84, 107, 121 | history-in-live-text (trace tables, annotated) |
| `review.meaning.dispose` | planning.mapping.md 107, 121 | history (annotated 119); infrastructure 370 (S) leftover |
| `review.plan` / `review.plan.dispose` | brief §5 119; M1 162; M14 327, 337 | 119 and 327/337 legitimate under §13's reading rule (owner item O1); **162 leftover** (`review.plan.dispose`, which §13 excludes from the rule) |
| | brief 623, 638, 697, 703, 822, 824 (§13) | history |
| | review-design 53 (S) | history-in-live-text |
| `governance.routing`, `feedback.routing`, "routing layer" | all hits | legitimate (M8 held targets; S2) |
| park, parked, resume, resumption | `framework.md` 51, 91, 168, 358; drafts/planning.md 71, 140, 325; schema 197–198, 226, 240, 490, 501; M2 184–193 | legitimate negatives or dated history |
| | `framework.md` 360 (Notes "PARK the idea") | history-in-live-text (the owner's imported cell, labelled "Earlier Approval text") |
| | `framework.md` 1170 "which resumes" | leftover |
| | drafts/frame.md 479 "at entry, resumption, handoff" | legitimate (a session's resumption in the kit's sense), ambiguous |
| | templates/idea-ledger/disposition.md 1 | history (comment) |
| | infrastructure (S) 1, 5, 78, 154–155, 347, 374, 390, 477, 488, 493–494, 506–518, 544 | leftover |
| `Documentation Plan`, `Evidence and Acceptance`, `Human Acceptance` | `framework.md` 1366; drafts/planning.md 343 | history-in-live-text in a Definition: a finding under #30 |
| | drafts/rules.md 1013; M4 218–220 | legitimate |
| `meaning entry` | `framework.md` 307, 1400 | legitimate negative; infrastructure 148, 481–482, 529–538 (S) leftover |
| `re-scope`, `reconfirm` | `framework.md` 1458; drafts/planning.md 447; M4 242 | legitimate negative; infrastructure 99, 198, 538 (S) leftover |
| `research.worker` | infrastructure 341, 351, 355 (S) | leftover |
| `idea.propose` (the action) | M2 170 | legitimate history |
| `planning-ledger`, "planning ledger", "planning record" | M2 174, M4 212; drafts/planning.md 186 | leftover |
| | `framework.md` 371 "the current planning record", 1430 "Support material for the planning record" | leftover (1430 also collides with the support-material term of #23) |
| | schema 286, 449–470 | leftover examples (§10 self-annotated) |
| | infrastructure 127, 181, 198, 457, 476, 481 (S) | leftover |
| item status, underway | all hits | legitimate (derived) |
| "status approved" | `framework.md` 232 | leftover |
| "start now" | schema 208, 499; `framework.md` 228, 303; drafts/planning.md 204, 274 | leftover (schema), minor wording (Options) |
| `outcome: parked`, `state:` | none / completion `state` of the repository | clean |
| `review-chain`, `review-plan` | `framework.md` none; brief 703 (§13) | clean; frame distillation G62 (Part 2) |
| "one at a time" | drafts/rules.md 38 (Kit source) | legitimate |
| old step labels | none live | clean |
| Stage 1, Stage 2 | `framework.md` 735, 1164, 1373, 1571; schema 237, 292; M3 198–201; M14 317 | legitimate (kit terms read through M14) |
| | `framework.md` 1186 "When a step's Review is isolated … one isolated read-only Stage 1" | field language leftover (#8), term legitimate |
| | schema §4 182 "its only stop is the execution approval" | leftover (#9) |
| | principles 82 (S) "whether that is more effective is still an open question" | lapsed (settled by #7) |
| | infrastructure 299–301, 576 (S) | leftover |
| `addendum` | drafts/frame.md 9, 31, 132, 141, 213, 219, 489, 498 | legitimate (#14 retired addenda for rules only); frame mapping Q1 open for the two preamble addenda |
| "17 actions" | brief 109 | leftover |
| "eleven" | review-design 55 (S) | history-in-live-text (D11 not annotated; D11a is) |
| research assessment | `framework.md` 123, 168, 1458; drafts; template | legitimate (the lines) |
| `plan-documentation`, `execution-stop`, `Intent:` | — | held (§1) |
| rigor labels | drafts/rules.md 670; templates; `framework.md` 1186, 1499 | legitimate; `framework.md` 1149 lacks the definitions 1499 points to |
| "Review on", "Review field" (the field form) | `framework.md` 276; drafts/planning.md 186, 250 (Purpose) | leftover (minor) |
| | `framework.md` 268; drafts/planning.md 69 (Notes); review-design 45, 63, 88–92 (S) | history-in-live-text |
| `check-objective`, `check-solution` | drafts/planning.md 27, 262 (step text) | leftover (history clause, broken punctuation) |
| | drafts/planning.md 69 (Notes); review-design 79 (S) | history |
| old entry kinds (`idea-review`, `plan-review`, `change-review`, `finding`, `assessment`) | `framework.md` 1492; drafts/frame.md 95 (Definitions) | history-in-live-text in a Definition (finding under #30) |
| | `framework.md` 1568; drafts/frame.md 326, 498, 523 (`stage-1-plan-review` role keys) | legitimate (kit configuration keys) |
| | schema 259 (`plan-review: result = corrections`), 285 | leftover examples |
| | templates `*/review.md` 1 "Replaces plan-review, change-review and finding" | history (comment) |
| | infrastructure 201, 216, 234–235, 399, 480 (S); review-design 35, 68 (S) | leftover (S infrastructure); legitimate record (review-design D2) |
| the eight review action names of 2026-10-26 morning | covered above (`review.sequence`, `review.meaning`, `review.plan.dispose`, `review.delivery.dispose`, their pairs) | |
| the old template folder `planning-ledger/` | none | clean |
| `Approval` field | `framework.md` 88, 166, 359 ("Earlier Approval text", Notes) | history-in-live-text; principles 48, acceptance template `## Approval` legitimate |
| "the owner's card", "card" | drafts/change.md 83 (Notes), mapping files | history; principles 3, 110 (S) pre-window vocabulary; brief 394 minor |
| "Change Update" | principles 64 (S) | leftover (M7) |
| "meaning does not hold" (route) | `framework.md` 372 (Purpose) | **leftover**: no such route exists (399–407) |
| `osgk-change-execute` | schema §1 43 | leftover example (the skill is not composed, C3) |
| dates, "(owner, …)", "Draft by the agent" outside Notes/Kit source | `framework.md` none (check 0); drafts: file-level headers only (allowed until propagation) | carried |
| | templates comments; examples/change-ledger/review.md 32, change-ledger-run.md 99 | see #30 (owner item O5) |

## Part 4. Live files against each other

| Pair | Result |
|---|---|
| schema §3 step types vs `framework.mjs` `STEP_TYPES` vs usage | agree: observe, judge, act, delegate, review; all five used (`framework.md` and drafts: 9 observe, 38 judge, 11 act, 1 delegate, 22 review) |
| schema §6a Context values vs `CONTEXTS` vs every `Context:` | agree: same, fresh, fork; contingencies (drafts/planning.md 16, 253) list only the entry's values, no "absent" (#29); `framework.md` has no contingency (held). Disagreement: drafts/planning.md 16 reads `idea-ledger › review.coverage` only, while its Notes 70 say a line raised against the change carries its coverage from the change ledger's entry; the field cannot say both (minor, owner's call) |
| schema §6 route fields vs §2 Retired vs M3 | **disagree**: §6 220–221 lists "optional `Context transition`" |
| schema §8 Commands "Route command: for `end` routes" vs #10 | disagree, held (owner's wording) |
| schema §8/§8a properties vs Information `Properties:` vs templates | `research › report`: `framework.md` declares none; drafts/planning.md 433 declares `kind`, `outcome`; template carries both → **disagree**. `change-ledger › origin`: `framework.md` none; drafts/frame.md 114 `change, idea, item, summary`; template `idea`, `item` (+ header `change`, `summary`) → **disagree**. Review entries, disposition, sequencing decision, intent: agree |
| the header's `kind` vs the report's `kind` property | **disagree** (duplicate key in one block): templates/research/report.md 4 and 16; examples |
| `change-ledger` / `idea-ledger` Information vs templates vs runs | `subject` values agree (`framework.md` 1499, drafts/frame.md 104, templates 16, runs 46/85/250/292); rigor and coverage values agree; `execution-approved` agrees. Example origin entries lack the `idea:`/`item:` lines the template declares (#29). Example change-ledger-run entry 2 records `meaning-still-holds` as "Not a review step; recorded for the route" while drafts/change.md 59 has it `Produces: change-ledger › review` (consistent: it writes the line only when open) |
| `framework.md` action list (13) vs brief §5 vs M14 | §5 says 17 and `review.plan`; M14 says thirteen and `review.planning` (after its last amendment) → §5 disagrees |
| review entry `subject` and resolution values across `framework.md`, drafts/frame.md, templates, examples | `subject` agrees. Resolution: drafts/frame.md 104 names "applied, or overtaken with the reason"; `framework.md` 1499 and both review templates (32–33) say only "the resolution, or the condition that remains" → disagree, held for review pass 0 (#25f) |
| `framework.md` 1499 "as `review.rigor` defines them" vs `framework.md` `review.rigor` 1149 | disagree (dangling reference); drafts/rules.md 670 defines them |
| `framework.md` `research-needed` Options 110 ("yes / none, the evidence resolves it / none now, …") vs drafts/planning.md 91 ("some now / none, …") | differ (planning F-note; "none" prefix ambiguity, tooling T6) |
| `framework.md` `idea.research` routes `conduct` / `another round` vs drafts/planning.md delegate step | differ by design (planning F1, a recommendation to the owner) |
| templates/idea-ledger/disposition.md 23 | body line "withdrawn: the last entry written …" opens with a `key:` token under a heading; a property parser could read it as a property (minor) |

## Part 5. Counts and remediation

**Counts.** Decisions traced: 30 log entries and the three 2026-10-24 points, 82 decision points with the sub-bullets. Places checked: 44 files (`framework.md`, the schema, 8 drafts, 12 templates, 18 example files, the brief's register and §1–§12, 3 secondary documents) plus `framework.mjs` read-only. Gaps by class: carried 118; held 16 (adoption of the drafts 9, review/execute workflows 5, owner's wording 2); lapsed 3 (frame command Definitions' style and codes; brief §9; principles 13); missing 11; contradicted 14 (primary 9, secondary 5). Leftovers by reading (Part 3): leftover 31 (primary 19, secondary 12), legitimate 24, history-in-live-text 15. Contradictions (Part 4): 6 disagreements, 2 of them held.

### Remediation list

Weight: **material** (an agent reading the live text would behave against a decision) or minor. Who: Fable 5.1 for judgment, Opus 5.5 for rule-bound replacements, with the reasoning level.

**Sitting 1 · `framework.md` agent-read text (Opus 5.5, medium; PA3 and PA6 Fable 5.1, medium).**

| Id | Weight | Finding | Fix | File |
|---|---|---|---|---|
| PA1 | material | step-level `Isolation: by review.isolation` on three self-check review steps (#9; parser-invisible) | delete lines 63, 239, 314 (and the `Isolation: none` lines 48, 127, 294) | `framework.md` |
| PA2 | material | `idea.propose-sequence` Purpose 209 sends the draft to `review.sequence` and has the owner approve in Stage 2 (#2a, #7) | replace with the draft's Purpose (drafts/planning.md 186) without "planning ledger" and "the Review on" | `framework.md` |
| PA3 | material | `review.correction-routing` 1170 and `review.dispose` 749, 804, Notes 268, 357 state the retired start-step re-entry and "resumes" (#25a) | restate as "re-enters as open items; the whole procedure runs" (schema §6b; drafts/rules.md 738–743); mark the Notes sentences superseded or delete them | `framework.md` |
| PA4 | material | `change.write` Purpose 372 names a route "meaning does not hold" that does not exist (#7) | "records an open line; the default findings route takes it to review.dispose" (as 390) | `framework.md` |
| PA5 | material | no Preamble: the default `blocked` and `findings` routes, the `open-items` fact, `record-header` and `context-rules` are stated nowhere in `framework.md` after #30 moved the dated paragraphs to `docs/framework-history.md` (#7, #11, #18) | add `# Preamble` from drafts/frame.md 9–41 and drafts/change.md 9–20 (owner item O3) | `framework.md` |
| PA6 | minor | `review.isolation` 1186 lacks Q3's carry-forward and rebuilt-delivery sentences and uses field language (#11) | adopt drafts/rules.md 699–707 | `framework.md` |
| PA7 | minor | 232 "status approved"; Options "approve and start now" (228, 303; drafts/planning.md 204, 274) (#3, #17) | drop "status approved"; Options "approve" | `framework.md`, drafts/planning.md |
| PA8 | minor | history clauses and codes in agent-read text: 1366, 1492 (Definitions), 73, 243, 318 (Records); drafts/planning.md 27, 262, 55, 218, 289, 343, 344, 640; drafts/frame.md 26, 95, 241, 428; drafts/planning.md 573 (#30, O7) | move to Notes or Kit source; strip "schema §…", "G33", "G82", "invariant 16" | `framework.md`, drafts/planning.md, drafts/frame.md |
| PA9 | minor | `research › report` declares no `kind`/`outcome` (#4 Q7); `change-ledger › origin` declares no `change, idea, item, summary` and the route at 333 names no summary (#25d, #29) | add the Properties lines from the drafts; name summary on the route | `framework.md` |
| PA10 | minor | 1499 "as `review.rigor` defines them" while 1149 defines no label (#21) | adopt drafts/rules.md 670 or drop the clause | `framework.md` |
| PA11 | minor | 975 and drafts/rules.md 307 put the realized disposition "at the last item's delivery review" (#7 moved it to `change.complete`'s acceptance stop) | "at the last item's completion, in `change.complete`'s acceptance stop" | `framework.md`, drafts/rules.md |
| PA12 | minor | `plan-executable` 443 has no `Blocked if` (AU17 asked for one; judge steps cannot carry it) | owner: accept the step text as the cause, or retype the step | `framework.md` |

**Sitting 2 · drafts and templates (Opus 5.5, medium; PA16 Fable 5.1, low; PA21 after owner item O4).**

| Id | Weight | Finding | Fix | File |
|---|---|---|---|---|
| PA13 | material | `sequence.item-status` Definition 551 and M5 258 name `review.delivery.dispose › sequence-realized`, a retired action (#7) | "change.complete › owner-acceptance (the realized question)" | drafts/planning.md, brief M5 |
| PA14 | minor | stray ".; replaces the `check-objective` step and its stop)" and ".; replaces the `check-solution` step)" in step text 27, 262 (#30) | delete | drafts/planning.md |
| PA15 | minor | 186 "planning ledger" (#19); 186, 250 "the Review on" (#8) | "idea ledger"; "which `review-sequence` / `review-meaning` checks" | drafts/planning.md |
| PA16 | minor | `review.correction-routing` 757 "goes to the writing step and returns for a bounded recheck", 738 "earliest step" (#25a) | "re-enters the writing action as an open item; the action runs whole and returns for a bounded recheck"; "earliest action" | drafts/rules.md |
| PA17 | minor (lapsed) | frame command Definitions are single 150–400-word paragraphs without lead phrases; codes at 26, 428 (#13, O7) | restyle with lead phrases, no condition changed; strip codes | drafts/frame.md |
| PA18 | minor | `blocked-route` and `record-header` are addenda to planning statements no drafts file carries (#14, #18; frame mapping Q1) | write the whole topics (merge planning G80/G81); folds into PA5 | drafts/frame.md |
| PA19 | minor | `openspec-archive-rehearsal` 360 does not say it ignores `drafts/` (#27) | add the sentence | drafts/frame.md |
| PA20 | minor | `idea.intent` Context contingency reads `idea-ledger` only; Notes 70 say a change-ledger line may carry it | owner: name the entry, or read "the review entry whose line was routed here" | drafts/planning.md |
| PA21 | material | duplicate `kind` key in the report's front matter (header `kind: report`, property `kind: answered | supplied`) (#18 vs #4 Q7) | rename the property (O4), in the template, drafts/planning.md 433, `framework.md`/drafts write rules and the three examples | templates/research/report.md, examples |
| PA22 | minor | example origin entries lack the `idea:` and `item:` lines (#29) | add them | templates/examples/change-ledger/origin.md, change-ledger-run.md |
| PA23 | minor | template comments: sequence "rewrites the sequence part of Current; History keeps each version" (#18); intent "Properties: none declared" (#19); review templates "Replaces plan-review, change-review and finding" | correct the three comments | templates/idea/sequence.md, idea/intent.md, */review.md |
| PA24 | minor | dates and owner attributions in template comments and in two example bodies (#30; O5) | per O5 | `templates/` |
| PA25 | held | review templates lack the `overtaken` resolution and "addressed to" (#25f) | review workflow pass 0 | — |

**Sitting 3 · the brief and the schema (Fable 5.1, medium; needs owner items O1, O7, O9).**

| Id | Weight | Finding | Fix | File |
|---|---|---|---|---|
| PA26 | minor | register leftovers: M1 162 `review.plan.dispose`; M5 258 `review.delivery.dispose`; M14 309, 369 "Review is a field on steps", 371 "until the frame pass 2c re-points them"; M2 174, M4 212 `planning-ledger`; M3 without Q3; §5 109 "17 actions", 119 `review.plan`, 110 `routing.owner-messages` as an action; §4 preamble list without the findings route and open-items | rewrite in place (O1) | docs/mapping-brief.md |
| PA27 | minor (lapsed) | §9 unchanged after the compressed-pass verdict (#24) | rewrite §9 for review, execute, complete (O9) | docs/mapping-brief.md |
| PA28 | minor | schema: §6 "optional `Context transition`" (M3); §6a/§6 examples `planning-record`, `plan-review`, `roadmap-planner`, 259; §4 182; §5 208 and §11 499 "start now"; §1 lifecycle without review; §1 43 `osgk-change-execute`; §8 route command for `end` routes (held, #10); §10 worked example | one owner sitting on the schema's wording (O7) | schema/action-schema.md |

**Sitting 4 · missing homes (Fable 5.1, medium).**

| Id | Weight | Finding | Fix | File |
|---|---|---|---|---|
| PA32 | material | support material (#23 item 1) has no live home | write it into the `research` and `change` Write rules, the report template's instruction and `records.privacy` | drafts/planning.md, drafts/change.md, templates/research/report.md, drafts/rules.md |
| PA33 | minor | "a deferrable design open question is answered on the task that depends on it" (#2b) has no live home | add to the design and tasks Write rules | drafts/planning.md 353, drafts/change.md 105 |
| PA34 | minor | the record-header helper (#18) has no catalogue id | declare it in the frame additions or say the kit's command writes it | drafts/frame.md, conversion/frame/catalogue-additions.md |

**Sitting 5 · ledgers and distillations (Opus 5.5, medium; with the AU12 planning sitting).**

| Id | Weight | Finding | Fix | File |
|---|---|---|---|---|
| PA35 | minor | planning Part B G28, G34–G38, G86, G87 and frame G62 prose name retired destinations; planning R140b, R944, R983 point at the retired `/isolation` field of a never-isolated self-check | re-point the three rows (`rule:review.isolation`), `prop:`; refresh the held headings | conversion/planning/ledger.md, distillation.md; conversion/frame/distillation.md |
| PA36 | minor | change R267a → `information:idea`, held for planning, cited nowhere (checker-blind) | absorb with the 26 AU12 rows | conversion/planning/distillation.md, drafts/planning.md |
| PA37 | known | the 26 AU12 rows | the planned planning sitting | — |

**Secondary set (Opus 5.5, low; after owner item O6).**

| Id | Weight | Finding | Fix | File |
|---|---|---|---|---|
| PA29 | minor | `docs/infrastructure-requirements.md` 3.2, 3.3, 3.4, 3.6, 3.9, 3.10 contradict #2, #4 Q9, #7, #17, #18, #19, #21 (records move; parked, resumed, re-scope, meaning reconfirmed; plan-review and finding kinds; the E7 header; `research.worker`; park routes; `review.meaning.dispose`; `idea.park`) | per O6: a header note that §3 is superseded by `framework.md` and the brief, or a rewrite | docs/infrastructure-requirements.md |
| PA30 | minor | `docs/review-design.md` D7, D10, D11 and sufficiency rows 64, 78 state the superseded morning design without an in-place annotation (D1, D11a have one) | annotate | docs/review-design.md |
| PA31 | minor | `docs/principles.md` 15 "whether planning forks earlier is open" (settled by #2b), 13 "still an open question" (settled by #7), 11 "Change Update" (M7) | one "settled" note each, in the owner's words | docs/principles.md |

### For the owner

1. **Brief §5 and the register (PA26).** Rewrite in place, or leave them under §13's reading rule? Recommend rewrite: M1 and M5 name retired actions, and §13's rule explicitly leaves `review.plan.dispose` as written, so a sitting reading M1 is told the execution approval sits in an action that does not exist.
2. **`framework.md`'s rules (PA3, PA6, PA10, PA11; #12, #13, Q5).** Take the Intent field, the Applies values and the Statement style from `drafts/rules.md` now, or wait for the drafts' adoption? Recommend adopting the 32 drafted rules now: three of `framework.md`'s rule Statements already contradict decisions, and the drafts are merged and complete.
3. **A Preamble in `framework.md` now (PA5).** Recommend yes: #30's move left no live statement of the default routes in the file the owner authors from.
4. **The report's `kind` collision (PA21).** Name the property; recommend `report-kind: answered | supplied`, keeping `kind: report` as the header's.
5. **Does #30 extend to `templates/` (PA24)?** Recommend: example bodies yes (two sentences to cut); template comments keep a short provenance line but no decision narrative.
6. **`docs/infrastructure-requirements.md` (PA29).** Header note now, rewrite of §3 later; recommend the note.
7. **The schema's pending wording (PA28).** One owner sitting; the §6b sentence is done, the rest (§6 route fields, §6a examples, §4, §5/§11 "start now", §8 route commands, §10) is not.
8. **Three open questions recorded only in examples or a for-owner sheet:** what becomes of a superseded sequence entry; whether the idea-ledger review's `subject` value `meaning` should read `proposal and design`; the "named by a rule, declared by no Information item" list (frame for-owner 109–115). Recommend recording them in `STATUS.md` so they are not lost.
9. **Brief §9 after the verdict (PA27).** Recommend the rewrite before the review workflow's pass 0.
