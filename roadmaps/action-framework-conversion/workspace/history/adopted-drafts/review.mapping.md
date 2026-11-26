# Mapping: review drafts → groups → rows

Pass 4b (distiller, Claude Fable 5.1 high, S2 of change `draft-review-workflow`, 2026-11-09, after the pass 4a commit `9935d08e`). For each of the four actions in `drafts/review.md`: every step, field, record and route, the distillation groups it carries (`conversion/review/distillation.md`) and the ledger rows behind them (`conversion/review/ledger.md`). Then the same for each catalogue item and each drafted template under `drafts/templates/`; the held items for A4b (additions to adopted items, with their exact text); the departures from the kit and from the cards, each with the schema rule it touches and the knock-on; the rows held for other workflows; and the open questions. Rows R775–R779 have source `decision:M14` (appended in pass 3). Rows of the planning, frame and change ledgers are cited as "planning row n", "frame row n", "change row n".

## review.planning

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G1 | R2a, R8a, R181, R183a | The card's Purpose (owner's six-judgment design) kept; "or by the owner's request" from R8a |
| Context: same; Profile: planner; Isolation: by review.isolation | G2 | (delivery rows R146a, R393a, R587b; M14 for the plan review) | No review row states the plan review's own context: the kit's plan review ran in the writing session; M14 fixes the values |
| step `read-plan` (observe) | G3 | R13, R52c, R53d, R62a, R72e, R185b, R186c, R205a, R214a, R274c, R599; change rows 28e, 52, 53b, 119b, 131c, 139c | Ref `review.rigor`, `review.isolation` as the card; the readiness result and the origin entry added from the rows; the disposition's coverage read (G31) |
| step `read-plan` Blocked if | G3 | R69e, R608c | Departure D2 |
| step `objective-sound` (review) | G4 | R775 | The card's sentence; Ref adds `planning.explore-stance` (G42, Deep or Adversarial rigor) |
| step `research-settled` (review) | G5 | R38a, R194, R248, R249 | Against adds nothing to the card; Ref adds `evidence.reuse-truthfully`, `evidence.least-elaborate-method`, `evidence.experiments`, `planning.explore-stance` (the rules the criteria rest on, G44–G46) |
| step `solution-follows` (review) | G6 | R58m, R241, R647, R666b, R668 | Ref adds `planning.explore-stance`; the burden sentence from R58m and R241 |
| step `done-items-reached` (review) | G7 | R58k, R74, R232a, R233, R235b, R240a, R408a, R452b, R742a; frame rows 1730a, 1774b | Ref adds `verification.proportionate-tests` (the planned tests, G48), `evidence.least-elaborate-method` (R57, R291 in G45: the missing behaviour claim as an evidence gap), `evidence.reuse-truthfully` (G44) |
| step `plan-faithful` (review) | G8 | R25, R58e, R60, R200, R225a, R267, R268, R270, R511, R512, R655–R665, R666a, R669; change rows 136a, 329; frame rows 732, 1833, 1834; planning rows 530b, 538b | Against adds `change › proposal` (the specification-impact statement is the design's, read against the specs) and keeps `change › drafts`; Ref adds `planning.minimum-sufficiency`, `planning.explore-stance`, `work.delegation` (the sizing criterion). decision: owner 2026-11-09, for-owner question 1 (item 29): the distiller's sentence ("task decomposition, order and proof are the writer's choices, judged here against the design and the tasks entry's rules") is replaced by the owner's task standard: each task a bounded unit one worker can carry out and prove alone from repository-local sources, sized for one worker session, with inputs, dependencies and proof stated; independent tasks marked, dependent ones in order; small related tasks may be grouped; a choice the design leaves open follows the design and the research and changes no meaning. The owner rejected the sheet's option (a) and decided it in this change. The writer's side is held: H-K6, H-K7, H-K8 |
| step `envelope-and-sequence` (review) | G9 | R58h, R286; planning row 601d; R58g, R255 (G49, the planned recovery terms) | Ref adds `recovery.bounded` for the recovery terms of costly runs |
| step `execute-now-or-hold` (judge, deciding) | G10 | R71, R75c, R193b, R222a, R234a, R355b, R408b, R742b; planning rows 45f, 525b, 802a, 802b; change rows 59c, 100a, 120c; frame rows 623, 1730b, 1874a | The acceptance preview, presented in the reply that reports the result (departure D3); Ref adds `owner.clear-communication` (the preview's presentation, G52); no Stop and no Ask: execution follows the approval of the meaning (owner, 2026-11-16; `drafts/sessions.mapping.md`, H-S25) |
| record `change-ledger › review` | G12 | R53g, R184, R209a | As the card, every step producing it |
| route `plan passed` → change.execute | G11 | R40a, R66e, R83b; planning rows 68c, 72, 78b, 804, 834, 835, 837, 851; change rows 53d, 73b, 108c, 120b, 125 | As the card |
| route `hold` → held | G11 | R83d | As the card |
| route `blocked` → review.dispose (explicit) | G11, G58 | R52e | Repeats the preamble's default (tooling T4); A4b drops it |
| Notes | G11, G2, G10 | R83a, R214b; the groups above | The route set, the batch through review.worker, the item 29 decision (owner 2026-11-09, question 1) and its held items, the `session-launch` route command |

## review.delivery

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G13 | R85a, R91a, R293 | The card's Purpose with the three judgments named |
| Context: same; Profile: planner; Isolation: by review.isolation | G2 | R146a, R393a, R587b | As the card |
| step `read-delivery` (observe) | G14 | R96, R99, R108, R146k, R159, R295b, R300b, R396, R513a, R671, R672, R673, R674, R675; frame rows 1299, 1306, 1307, 1323, 1350, 1351, 1835a | Ref adds facts `plan.progress`, `git.changes` (G70); the documentation baseline, the pre-integration record and the archived-correction scope (departure D5) added from the rows |
| step `read-delivery` Blocked if | G3, G14 | R69e, R608c | Departure D2 |
| step `review-delivery` (review) | G15 | R100, R151a, R154a, R155a, R155c, R155d, R175a, R318, R394a, R394b, R395; frame rows 1258, 1285, 1286, 1287, 1289a, 1300, 1301, 1308, 1309, 1310, 1311, 1314, 1315, 1316, 1317, 1320, 1321, 1322, 1324, 1325, 1330, 1332, 1333, 1335, 1336, 1340, 1341, 1342, 1343, 1346, 1352, 1353, 1359, 1360, 1361, 1980; change row 439c | Narrowed to the implementation (departure D1); the delta-section reading from the frame's rows; the pre-integration record (KM-11) from the kit's rows; Ref adds `verification.proportionate-tests` (G48: delivered tests), `evidence.reuse-truthfully`, `owner.authority` (the waiver), `planning.explore-stance` |
| step `documents-match-plan` (review) | G16 | R149g, R150b, R298, R309, R325, R326, R372, R373, R513b, R514, R676, R677, R678, R679, R680, R681, R682, R683, R684, R685, R686, R687, R688a; change row 322b; frame rows 725b, 1835b, 1836 | New step (departure D1); the roadmap's A1a criterion; the four regression scenarios (table below) |
| step `outcome-evidenced` (review) | G17 | R149d, R164a, R165a, R167, R303a, R305, R310, R350, R351, R360, R484a, R743a; planning rows 602b, 697; frame row 1806a; R168, R392 (G45), R364 (G49), R306 (G46) | New step (departure D1); Against adds `idea › sequence` (the sequence impact); Ref the rules its criteria rest on |
| record `change-ledger › review` | G18 | R102, R146n, R169a, R336a, R389; frame rows 1284, 1302, 1312, 1313, 1318, 1319, 1326, 1327, 1334, 1337, 1338, 1344, 1345, 1354, 1362, 1363, 1365, 1366, 1374, 1378, 1382, 1389, 1395, 1400, 1401, 1402 | As the card; the archived change's ledger for an archived correction |
| route `delivery passed` → change.complete | G20 | R85c, R103, R135a, R157b, R164b, R172b, R336b, R353 | Decided by the three review steps; passes as the card |
| route `blocked` → review.dispose (explicit) | G20, G58 | R97 | Repeats the preamble's default (tooling T4); A4b drops it |
| Notes | G20, G2, G13 | R179a; the groups above | The route set, the conditions of delivery passed (G20), the batch, the command's facts |

### The documentation-family criterion: the four regression scenarios

Roadmap A4a places the enforcement criterion of the archived packet `2026-10-28-documentation-family-authoring-in-planning` (recommendation part 5) in A1a. Each scenario is met by `documents-match-plan` (G16); S3 walks each through the draft.

| Scenario | Expected | Sentence of `documents-match-plan` that meets it | Rows |
|---|---|---|---|
| 1. A correct link plus a duplicated procedure | fails | "A correct link beside a duplicated procedure fails, since deleting the copy and keeping the reference with its justified local content would lose nothing the reader needs"; "no unnecessary duplication"; "A checked task, a present link ... is not proof" | R373, R684, R683; `docs.one-owner` "In review" |
| 2. A thin link that drops a safety condition | fails | "a thin reference that drops a condition the reader must know before acting fails"; "preserved conditions and boundaries"; "every planned ... retained local prerequisite or constraint ... was delivered" | R680, R309, R150b |
| 3. A justified local summary | passes | "each affected consumer carries the treatment the plan chose for it, a thin reference with only its justified local context, a justified summary that names its source"; "a justified local summary ... pass[es]" | R150b, R683, R325 |
| 4. A required synchronized copy | passes | "or a required synchronized copy"; "intentional synchronized copies" inspected as surfaces; "a required synchronized copy pass[es]" | R686, R372, R150b |

The judgment is of the delivered documents and the plan's decision, not of matching prose: "a checked task, a present link, a named owner, a passing test or conformity with a flawed plan is not proof" (R373, R514, R676, R688a). The planning-side half of the packet's part 5 (the test of a link protects the link and the justified local context, never copied text) is `verification.proportionate-tests` and A1b's execution check; not this action's.

## review.worker

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G21 | R560 | The card's Purpose kept |
| Context: fresh; Profile: reviewer | G21 | (M14, the card) | As the card |
| step `read-product` (observe) | G22 | R629 | The card's sentence plus "nothing else arrives"; the Blocked if becomes text (departure D8) |
| step `inspect-and-challenge` (judge) | G23 | R189a, R207b, R341, R651a, R698b | The card's sentence; Ref adds `planning.explore-stance` in place of "composing the Explore stance" prose (G42) |
| route `return` → caller | G24 | R636a | Drafts the review entry lines; "writes nothing, one result, then the session ends" from the row |
| Notes | G21–G24 | the groups above | The card's Notes kept, the packet's composition named |

## review.dispose

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G25 | R217a | The card's Purpose (M14, owner decision B) with the disposition entry in place of writing on the review line |
| Context: same; Profile: planner | G26 | R66a, R285a | As the card |
| step `read-open-items` (observe) | G27 | R8b, R65a, R588b, R702 | The card's sentence; sources kept apart, the earlier disposition entries and resolutions read; Ref `review.rigor` (the round and coverage read) |
| step `verify-each-finding` (judge, developing) | G28 | R65e, R67a, R157a, R197, R229a, R258, R259, R342b, R697c, R701b, R705, R706, R707, R708, R709, R710, R711, R712, R713, R714, R715, R717, R720; change rows 40d, 84a, 91c, 118b; planning row 146d | The card's sentence restated as the rule's order of work with this action's decisions (accept, narrow, reject; the blocking-now test; the separate outcome; the safety blocker; overtaken); Ref adds `planning.minimum-sufficiency` (H-R3), `planning.change-boundaries`, `evidence.reuse-truthfully`; Produces the disposition entries (departure D7) |
| step `correction-reach` (judge, deciding) | G29 | R53a, R53c, R65c, R69b, R73, R146h, R146j, R162c, R210, R229b, R287, R289, R342c, R344a, R390, R608b, R700c, R716, R718, R735b, R738c, R770, R772a, R772b; change rows 59b, 86a, 88a, 96c, 98b, 99c, 104c, 116a, 120a, 129b | Options gain `none` (departure D4); the coverage proposed, the one route, the waiting lines and resolutions, the owner-need sentence (item 43 a), the sequence impact, the round limit with its Stop and Ask; Ref adds `review.rigor`, `owner.authority` |
| record `change-ledger › review disposition` | G31 | R66c, R67c, R285b | New entry (departure D7); `when:` the lines were raised against the change |
| record `idea-ledger › review disposition` | G31 | R779 | `when:` the lines were raised against the idea (assumption A1) |
| route `revise objective` → idea.intent | G30 | R777 | Command `execution-stop`; sets reach and coverage on the disposition entry |
| route `more research` → idea.research | G30 | R778 | Command `execution-stop`; passes the research plan with the open questions |
| route `revise sequence` → idea.propose-sequence | G30 | R58l, R240b, R723 | Command `execution-stop` |
| route `revise meaning` → change.propose | G30 | R66d, R735c | Command `execution-stop` |
| route `correct plan` → change.write | G30 | R51d, R72a, R212b, R232b, R257a, R722, R732, R735d; change rows 4b, 9a, 79c, 89a | Command `execution-stop`; coverage bounded (a plan correction is never effectively new on its own) |
| route `rework` → change.execute | G30 | R161a, R161c, R329, R733 | Under the approval of the meaning, recorded as `execution-approved: yes`; no command |
| route `resume` → the raising action | G30 | R776 | New route (departure D4); reach `none` |
| Notes | G25–G31 | the groups above | The disposition's ledger, the execution stop, the resume target, the rework condition, the effectively-new question (Q2) |

## Information

| Item | Field | Groups | Rows | Note |
|---|---|---|---|---|
| `change-ledger` | Write rules: review entry (the `of` line, an open line ends in its entry, the resolution in the addressed action's entry) | G56 | R165b, R698a, R703a, R752a, R757–R760; owner direction 2026-10-27 | Held item H-I1 |
| `change-ledger` | Write rules: review disposition entry; Entries: review disposition (Write append, Properties of, reach, coverage, round, route; no Template until A4b) | G31, G56 | R66c, R67c, R285b | Held item H-I2 |
| `change-ledger` | Entries: review, Properties + of | G56 | R165b | Held item H-I1 |
| `change-ledger` | everything else | `framework.md` | — | Copied whole, unchanged (design D4) |
| `idea-ledger` | Write rules: the `of` line, the open line, the single-change resolution; review disposition entry; Entries | G57, G31 | R779; R165b; item 43 (a) | Held items H-I3, H-I4 |
| `idea-ledger` | everything else | `framework.md` | — | Copied whole, unchanged |

## Commands

| Item | Field | Groups | Rows | Note |
|---|---|---|---|---|
| `execution-stop` | Kind route; Definition; Effects | G30 | R735d, R72a, R732; STATUS 2026-10-26 (night); HANDOFF item 30 | Declared in `catalogue-additions.md`; named by the five routes to the plan and earlier |

## Drafted templates (`drafts/templates/`)

| File | Change | Groups | Rows | Held item |
|---|---|---|---|---|
| `change-ledger/review.md` | the `of` property; each line opens with `of:`; the "Class and reach (open lines, filled by review.dispose)" sentence replaced by "An open line ends here ..." and an "Incoming item" line | G56, G12, G18 | R165b, R698a, R752a, R757–R761b | H-T1 |
| `idea-ledger/review.md` | the same | G57 | R165b, R779 | H-T2 |
| `change-ledger/review-disposition.md` | new | G31 | R66c, R67c, R285b | H-T3 |
| `idea-ledger/review-disposition.md` | new | G31, G57 | R779 | H-T4 |
| `examples/change-ledger/review.md`, `examples/idea-ledger/review.md`, `examples/change-ledger-run.md`, `examples/idea-ledger-run.md` | replacements: the `of` lines; the delivery review's three lines | G12, G16, G17, G18 | as above | H-T5 (the K examples contradict the drafted templates: no `of`) |
| `examples/change-ledger/review-disposition.md` | new example | G31 | — | H-T6 |

`templates/examples/timeline.md` is not replaced: it summarizes entries and names "review-delivery pass" for entry 12; A4b's rewording ("three lines") is one phrase, listed under H-T5.

## Held items for A4b (exact text)

Additions to items the owner adopted into `framework.md`; none is edited here (design D4, adjustment 3). "Where" names the paragraph or field the sentences join.

| Held item | Item | Where | Exact text | Groups | Rows |
|---|---|---|---|---|---|
| H-R1 | rule `review.correction-routing` | after "The round count" | The count runs across new baselines and new sessions until it resets, and the reset applies to every review entry of the change, in both ledgers. Only an owner decision whose sole effect is to let the agent continue its own correction rounds past the limit continues the same count; any other owner direction on the review starts a new one. The first review of a complete delivery starts a new count at round 1; a plan review entered for a delivery finding carries that delivery count and is one correction round of that delivery, not a count of its own. | G36 | R547, R771b, R772c; the delivery-count sentence: owner 2026-11-09, for-owner question 2 (a), audit AF-3 |
| H-R2 | rule `review.rigor` | a paragraph "**What coverage means.**" after "Record rigor and coverage first" | The review baseline is the last independently reviewed commit and the claims that review covered. New: the target has no baseline. Bounded: every changed surface and direct effect is known, protected meaning is stable, and earlier review and proof are rechecked only where their evidence or assumptions changed. Effectively new: replacement-level reframing, extensive interacting changes or cumulative effects make the target equivalent to a first review. Unbounded: scope, authority, effects or evidence dependencies cannot be established reliably, a blocked cause. A review in context is still complete and proportionate: bounded names what is rechecked, never a smaller scope or rigor. A helper's refusal, limitation or usage text never changes coverage, and `revision` is not a coverage value. Where documentation is material, two sources exist, the documentation decision and the actual surfaces; review them separately, neither proving the other. | G37 | R577, R594, R604, R605, R606, R607, R613, R614, R653, R549, R608d, R53d, R146k |
| H-R3 | rule `planning.minimum-sufficiency` | appended to "In review" | A review inspects the producer's comparison and its evidence rather than repeating the producer's step: a bare conclusion that the result is already minimal, alternatives that are all obviously incomparable, a comparison without consequences, or later-item or optional work absorbed without it is a finding; so is objective drift. Complexity needed for correctness, security, permissions, recovery, compatibility, migration, documentation or truthful proof is kept while its concrete reason holds, and nothing is removed merely to reduce a count. When `review.dispose` accepts a correction that materially changes protected meaning, the affected comparison (objective to outcome, or outcome to plan) is made again before the correction is routed; an immaterial wording repair or a restoration of already-reviewed meaning triggers no comparison, and a bare assertion that the corrected plan is still minimal satisfies none. | G39 | R58a, R68, R149f, R192, R242, R244, R245, R246, R247 |
| H-R5 | rule `evidence.reuse-truthfully` | appended to "Broader evidence and acceptance evidence" | A material counterexample to an assumption that several accepted obligations share invalidates the broad claim until replacement proof covers the materially affected set; repairing the named example alone restores nothing, and the evidence the counterexample does not touch stays usable and is named. | G44 | R166, R361 |
| H-R7 | rule `verification.proportionate-tests` | appended to "Retention and broad runs" | For an approved repository-wide cleanup, the rule and the project's testing guide are usable before any assessment, every in-scope group of tests has one current evidence-backed decision, the cleanup is delivered and the burden before and after recorded; an inventory or recommendations without delivered cleanup is not completion, and automated proof stays distinct from the owner's acceptance decision. | G48 | R150g, R150h, R385, R386 |
| H-I1 | information `change-ledger` | Entries › review › Properties: add `of`; Write rules, review entry: replace "and, for open lines once `review.dispose` has decided, the class, the reach, the disposition with its reason and the resolution or remaining condition." with the drafted sentences (each line opens with `of:`; an open line ends in this entry; the addressed action records the resolution in its own review entry's line for the incoming item; every review entry names what it reviewed in `of`) | as `drafts/review.md`, `change-ledger`, Write rules "Review entry" paragraph | G56 | R165b, R698a, R703a, R752a, R757–R760 |
| H-I2 | information `change-ledger` | Entries: add `review disposition` (Write append; Template `templates/change-ledger/review-disposition.md`, added when A4b moves the drafted template; Properties of, reach, coverage, round, route); Write rules: add the "Review disposition entry." paragraph | as `drafts/review.md` | G31, G56 | R66c, R67c, R285b |
| H-I3 | information `idea-ledger` | Entries › review › Properties: add `of`; Write rules: add the `of` sentence, the open-line sentence and the single-change resolution sentence | as `drafts/review.md`, `idea-ledger` | G57 | R165b, R779; item 43 (a) |
| H-I4 | information `idea-ledger` | Entries: add `review disposition` (Template `templates/idea-ledger/review-disposition.md` when moved; Properties of, reach, coverage, round, route); Write rules: the "Review disposition entry." paragraph | as `drafts/review.md` | G31, G57 | R779 |
| H-T1–H-T6 | templates and examples | `templates/change-ledger/review.md`, `templates/idea-ledger/review.md` replaced by the drafted files; `templates/change-ledger/review-disposition.md`, `templates/idea-ledger/review-disposition.md` added; the four replacement examples and the new disposition example moved to `templates/examples/`; one phrase of `templates/examples/timeline.md` entry 12 ("review-delivery pass" → "three lines pass") | the drafted files | G12, G16, G17, G18, G31, G56, G57 | as the templates table |
| H-C1 | preamble `blocked-route`, actions `review.planning`, `review.delivery` | drop the two explicit `blocked` routes at adoption (they repeat the default; tooling T4) | — | G11, G20 | R52e, R97 |
| H-K1 | `change.propose` and `idea.intent` Context contingencies (adopted planning actions) | read `review disposition.coverage` in place of `review.coverage`: the correction's coverage is set on the disposition entry, the review entry's `coverage` is the coverage the review ran at | `by \`change-ledger\` › review disposition.coverage → effectively new: fresh \| bounded: same` (and the idea ledger for `idea.intent`) | G29, G30 | R53c, R69b, R146j, R608b |
| H-K2 | information `idea-ledger` › sequencing decision | the entry records the resolution of a line routed to `idea.propose-sequence` and resolved as a single change (`of`: the review entry and line); A6 designs the routing side | one Properties addition `of` (optional) and one Write-rules sentence | G29, G57 | item 43 (a); R779 |
| H-K3 | preamble `blocked-route` or the ledger items | the blocker entry the blocked route writes is declared on neither ledger item; `review.dispose`'s `of` names "the blocker" as the open-items fact pastes it | declare `blocker` as an entry of both ledgers (A4b, frame) | G27, G31 | assumption A2 |
| H-K4 | command `openspec-archive-rehearsal` | Definition, the sentence "At completion it also runs the bounded whitespace policy …" | Every run, at readiness before the plan commit, at the delivery review and at completion, applies the full-tree whitespace policy to the prospective tree against the qualified default ref, not only the completion run. A finding on captured evidence proven byte-identical to its reviewed source is recorded as non-blocking with its raw diagnostics and byte proof, never as a clean result or a waiver; a finding without that proof, or without a helper label, blocks: a plan defect at readiness, a finding at the delivery review. The completion-owned formatting corrections stay completion's. (R1, audit AF-1) | G66 | R52a, R283a, R283c; change row 141a (read as stated by change G35) |
| H-K5 | command `openspec-apply-instructions` (the propagation to status also reaches `openspec-preflight`, which runs status; A4b places that half) | Definition, after the sentence naming the CLI command it runs | When the owner names a store or the environment reliably detects one, verify first that the installed CLI supports store discovery and `--store` propagation; with a capable CLI, discover the store id and pass it to status, instructions and every applicable follow-up call. When a store is required and the CLI lacks the capability, fail closed and report it; never fall back to the nearest local root. When no store applies, record the local-root result and the exact capability limitation, and claim no store-handling proof. (R1, audit AF-2; the frame's `left-to:openspec` rows cover the OpenSpec skills' store selection, not this guard) | G65 | R94b, R347, R348 |
| H-K6 | action `change.write` | Purpose: replace "so that a cheap executor can decompose and implement it step by step" with "so that a cheap executor can implement it task by task, the decomposition being the writer's"; step `write-plan`: after "Structure the delivery tasks from the confirmed meaning and local sources so a fresh executor can follow them from repository-local sources:", before "each task names its proof" | each task is a bounded unit that one worker can carry out and prove alone from repository-local sources, sized for one worker session (`work.delegation`), with its inputs, dependencies and proof stated; tasks that can run independently are marked so and dependent ones are in order; small related tasks may be grouped; where a task settles something the design leaves open (the split, the order, the proof), the choice follows the design and the research and changes no meaning (owner 2026-11-09, for-owner question 1, item 29; agent wording of the owner's approved standard, marked draft) | G8 | R117b, R371 (item 29 named); the owner's decision |
| H-K7 | action `change.write`, step `review-plan-fidelity` | after "each task is observable, names its proof and can be followed by a fresh executor working from repository-local sources alone" | and is a bounded unit one worker can carry out and prove alone, sized for one worker session, its inputs, dependencies and proof stated, independent tasks marked and dependent ones in order, a choice the design leaves open following the design and the research (owner 2026-11-09, question 1); `Ref` adds `work.delegation` | G8 | as H-K6 |
| H-K8 | rule `work.delegation` | a paragraph after the Statement's one paragraph; `Applies: linked`; the rule is then cited by `change.write` (`write-plan`, `review-plan-fidelity`), `review.planning` (`plan-faithful`, cited in the draft now) and `change.execute` (`next-tasks`, already cited), so the sizing criterion is stated once | **One task, one worker.** A task is sized for one worker session: one worker can carry it out and prove it alone from repository-local sources, with its inputs, dependencies and proof stated on the task. Tasks that can run independently are marked so, and dependent ones are in order. Small related tasks may be grouped. (owner 2026-11-09, question 1; agent wording, marked draft; the rule's Status `owner` and Intent are A4b's to settle with the owner) | G8 | as H-K6 |

**Renames.** None: every step and route label another ledger cites (`read-plan`, `plan-faithful`, `done-items-reached`, `envelope-and-sequence`, `execute-now-or-hold`, `plan passed`; `read-delivery`, `review-delivery`; `verify-each-finding`, `correction-reach`, `correct plan`) keeps its label. The frame ledger's 40 rows at `review-delivery` now split across three steps; the rows that belong to `documents-match-plan` (frame rows 725b, 1835b, 1836) and `outcome-evidenced` (frame row 1806a) are named in Part H of the distillation and listed here as a held re-pointing for the frame ledger (A4b's sweep), not changed.

## Rows held for other workflows

| Workflow | Rows | Existing step or route named | Note |
|---|---|---|---|
| A1c `change.complete` | R169c, R170, R171, R172a, R179b, R297, R319, R321, R322, R323, R324, R354, R355a, R452c, R485, R743b | `owner-acceptance` | G32; item 7's pair "acceptance reading evidence per done item" (the `outcome-evidenced` line's `of` names the entries) |
| A1b `change.execute` | R93a, R295a, R300a, R586 | route `tasks done` | G34; `framework.md`'s route already says it |
| adopted `change.write` | R4e, R186a, R187a, R584, R585 | route `plan written` | G33; the five cross-ledger warnings on the change checker (tooling T3) |
| A6 routing layer | the 24 `routing-layer:` rows of G35 | — | M8 |

No `out-of-scope:<workflow> set` row was needed: every held row names an existing step or route.

## Item 7: the pairs this item leaves

| Pair | Who | Where |
|---|---|---|
| review line and what it reviewed | this item | `of` on both review templates and items (H-I1, H-I3) |
| finding and disposition | this item | the `review disposition` entry's `of` names the review entries and lines, and a blocker `review.dispose` decides (H-I2, H-I4, H-T3, H-T4) |
| the execute blocker and its decision | A1b | the blocker entry (H-K3) and `review.dispose`'s disposition of it |
| acceptance reading evidence per done item | A1c | `change.complete › owner-acceptance` reads the `outcome-evidenced` line's `of` |
| report supersession, the grouped view | C2 | the helper that shows an entry with its reviews, dispositions and supersessions beneath it |

## Departures

From the kit and from the cards, each with the schema rule it touches and the knock-on (adjustment 2):

- **D1. Three review steps in `review.delivery`.** Schema §3 (review steps are positioned per product; consecutive review steps are one batch), invariant 14. Knock-on: the batch is three lines, disposed together; the frame's rows at `review-delivery` split (held re-pointing above); `reviewer-dispatch`'s packet carries three criteria sentences instead of one; the example entry 8 has three lines (H-T5).
- **D2. The Preflight owner stop becomes a Blocked if.** Schema §4 (a step stops only where its `Stop` permits; an observe step has none; the need is a blocker), §6 (the blocked route writes the blocker entry). Knock-on: `review.dispose` routes the effectively-new question to the proposing action's stop (`change.propose` or `idea.intent`), whose yes also covers the fresh planner (the planning actions' Context contingency, H-K1); the kit's "redo the correction in a fresh planner" is that same yes.
- **D3. The acceptance preview at the execution stop.** Schema §3 (a review step has no Stop) and §4 (batching: the preview and the execution ask are one request). Knock-on: `done-items-reached` keeps the assessment of the planned proof; the preview's rows moved (R71, R234a, R355b, R742b).
- **D4. The `resume` route and the `none` reach.** Schema §6 (a re-route's target), invariant 5 (the answer matches an option). Knock-on: the raising action re-runs (§6b: the whole procedure, confirming untouched records) and records the rejected lines' resolution in its review entry; the target varies with the lines' source, so the route names "the raising action", which the tool does not resolve to one id (tooling T5, for C1).
- **D5. The archived-correction review as a scope condition.** Schema §5 (a record's `when:`), the archived-change admission (`admission`). Knock-on: `delivery passed` → `change.complete` for an archived change means completion resumes at its integration step (A1c decides whether the recovery remains; if it does not, the sentences go).
- **D6. Effectively new proposed by `review.dispose`, asked by the proposing action.** Schema §4 (`review.dispose` stops only at the round limit; an owner question is routed to the stop that can ask it, which asks even when the approval is unchanged), §6a (the contingency reads a property an earlier action committed). Knock-on: H-K1 (the contingency reads the disposition entry's coverage); the yes approves plan, fresh planner and isolated review together (`review.isolation`).
- **D7. The `review disposition` entry.** Schema §5 (action records, committed by the terminal route), §6 (a route `sets` only properties of the action's records), §8a (append-only ledgers). Knock-on: the correction routes `set` reach and coverage on the disposition entry, not on the review line; `review.dispose`'s Records are the two disposition entries, not the review entries; the open-items fact pastes the disposition's lines with the review lines they dispose; invariant 15's "marked corrected" is unchanged (local findings).
- **D8. `review.worker`'s packet check is text, not a Blocked if.** Schema §4 (a worker has only its return route), invariant 6. Knock-on: a defective packet is a failed dispatch handled by `reviewer-dispatch`'s failure modes (owner Q1 of the frame); nothing is routed from the worker.
- **D9 (tooling).** `review.planning` and `review.delivery` carry an explicit `blocked` route repeating the preamble's default, because the server's `/api/drafts` check and the mapping checker merge no preamble topic from `framework.md` (tooling T4). A4b drops them (H-C1); no design content.
- **D10. No correction inside a review round.** The kit let a plan review correct one newly exposed defect batch inside the same round (R344a, "one further batch only for a defect newly introduced or newly exposed"). Schema §3 and §3a (a review step reports and changes nothing but its records) and the one-disposer rule of `review.correction-routing`: under the drafts such a defect is an open line, disposed by `review.dispose` and corrected by `change.write`, and R344a's one further batch is kept at `correction-reach` as the route, not as a correction inside the review. Knock-on: each such correction is one round of the count, which bore on the round-count question (for-owner question 2, audit AF-3; the owner chose (a) on 2026-11-09, so the plan's rounds no longer use up the delivery's: H-R1); in the audit's replay of the archived change `adopt-planning-frame-change-drafts`, its R2-1 costs a third plan review round, and the first delivery review is round 1 of its own count. Added by R1 (audit AF-4).

From the kit's text, recorded per group in the distillation (`departure:`): the Stage 1 and Stage 2 phases, the packet, the two review records, the five response classes and four disposition values, the per-blocker count, the owner-opened fresh session and the "only automatic entry isolates" sentences, all superseded by register decisions (M3, M4, M14) and the owner's decisions of 2026-10-25 to 27.

## Open questions

- **Q1 (owner).** The disposition entry's name, `review disposition` in both ledgers. Decided by the owner on 2026-11-09 as drafted (for-owner question 3, option (a)); A4b adds the Template fields.
- **Q2 (owner).** The effectively-new question asked at the proposing action's stop. Decided by the owner on 2026-11-09 as drafted (for-owner question 4; knock-on H-K1 stands).
- **Q3 (owner).** Item 29. Decided by the owner on 2026-11-09 (for-owner question 1): not the recommendation; the owner's task standard is drafted at `plan-faithful` (G8) and the writer's side is held as H-K6, H-K7 and H-K8. Nothing pending.
- **Q4.** Whether `review.dispose` should `Ref` the `open-items` fact by id: the preamble declares it as a fact every command observes, but no Facts item carries it, so no step can cite it (tooling, for the frame or C1).
- **Q5.** Whether the `resume` route's target can be expressed for the tool (D4; C1).
- **Q6.** Whether `review.delivery` should also `Ref` `openspec-apply-instructions` as a helper on `read-delivery`; the command observes `plan.progress`, so the draft names the fact and not the helper.

## Added by carry-v1-changes (03d40b79 → 26f6c0f43)

Change `carry-v1-changes` (roadmap item K1) carried the changes the original kit made after the conversion read it. The register is `conversion/drift/register.md`, section "Drift register: 03d40b79 → 26f6c0f43". Each line below was added to `openspec-kit2/framework.md` or its trace in that change, and the row names where it came from. The draft text above was not rewritten.

| Added line | Where | New ledger rows (replaced rows) | Why |
| --- | --- | --- | --- |
| (k) per-test criteria, and the finding for a large test the tasks do not name | `review.planning`, step `plan-faithful` | review R796a; change R475c, R476c (no row replaced) | Carried from the original kit's test-suite contract, less the review threshold and its recorded reason (owner decision of 2026-11-26, design D10; review R796b); the `Allowed large test:` line is in the plan's tasks, adapted by owner decision of 2026-11-26 (design D3). |
| (k) per-test criteria on every added or changed test, and the finding for an unplanned large test | `review.delivery`, step `review-delivery` | review R795a; execute R476c, R477a (no row replaced) | The review applies the project's criteria; the threshold and reasons are not carried (design D10; review R795b); `review.dispose` routes the finding to `change.execute`, so nothing is deleted (design D3, D4). |
