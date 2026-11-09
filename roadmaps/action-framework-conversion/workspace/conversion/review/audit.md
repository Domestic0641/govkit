# Audit: review (pass 5a)

Written by S3 of change `draft-review-workflow`: the converter, fresh (Claude Opus 5.5, high), on 2026-11-09. The ledger reads the kit at `9fd9aedd`, and the drafts are at `dfd68276`. The audit reads:
- `conversion/review/{ledger,distillation,catalogue-additions,for-owner}.md`;
- `drafts/review.md`, `drafts/review.mapping.md` and the nine review files under `drafts/templates/`;
- `openspec-kit2/framework.md` and `openspec-kit2/schema/action-schema.md` (K, read-only).

It fixes nothing; the remediation list at the end says where each fix goes.

**The checker before the audit** (`node bin/check-mapping.mjs <wf> 2>&1`, run from W):

| Ledger | Rows | Normal | `--strict` |
|---|---|---|---|
| review | 1,284 | 0 problems, 0 warnings | 0 problems, 0 warnings |
| planning | 1,532 | 7 problems, 3 warnings | 7 problems, 3 warnings |
| frame | 2,656 | 3 problems, 36 warnings | 4 problems, 36 warnings |
| change | 720 | 0 problems, 25 warnings | 23 problems, 25 warnings |

- `git diff --quiet 9fd9aedd -- openspec-kit2/` exits 0.
- The checker reads `drafts/review.md` but not `drafts/review.mapping.md`. The mapping's citations were checked by a separate script (part 2).

Destinations in the review ledger:

| Destination | Rows |
|---|---|
| actions | 271 (`review.planning` 79, `review.delivery` 81, `review.worker` 8, `review.dispose` 78; held: `change.write` 5, `change.execute` 4, `change.complete` 16) |
| rule | 310 |
| command | 91 |
| tool | 43 |
| preamble | 35 |
| routing-layer | 24 |
| information | 17 |
| left-to | 12 |
| profile | 7 |
| fact | 3 |
| superseded | 180 |
| out-of-scope | 291 |

## 1. Coverage, rows to drafts

**Sample.**
- 1,284 rows, of which 734 are in scope (not `out-of-scope:`, `superseded:`, `left-to:` or `tool:`).
- k = round(734/10) = **74**.
- Method: mulberry32 with seed **20261109**, then a Fisher–Yates shuffle over the in-scope ids in ledger order, taking the first 74. This is the generator of the earlier audits.
- Every in-scope id is in a distillation group.
- Overlap with the 47-row pass 2b sample: R146n only. It was judged again.

**Ids.** R2a R6b R8a R52b R54 R58l R59 R69a R69b R77b R87c R94a R94b R126 R138 R140 R146n R149d R157b R161b R164a R165b R189b R204 R217a R222a R242 R251 R259 R285b R285c R295a R295b R300b R309 R351 R356a R371 R404b R405a R433a R443c R446 R490b R491b R516 R518 R533 R536 R577 R594 R595 R607 R608a R617 R621 R622a R634c R648 R651b R662 R666b R676 R678 R679 R703b R714 R716 R717 R720 R758 R759 R771a R772a

Each row was read against its kit source text, its destination, its group's surviving statement and the drafted text (or the `framework.md` item for an "adds nothing" group).

| Row | Group | Destination | Judgment |
|---|---|---|---|
| R2a | G1 | `action:review.planning/purpose` | kept: Purpose (one complete plan reviewed before execution) |
| R6b | G50 | `rule:owner.authority` | kept: `owner.authority` "Stops and limits apply at once" |
| R8a | G1 | `action:review.planning/purpose` | kept: Purpose; entry from `change.write`'s plan written route or an owner request (`review.isolation`) |
| R52b | G36 | `rule:review.correction-routing` | kept: `review.correction-routing` "Review changes nothing but its records" |
| R54 | G55 | `command:reviewer-dispatch` | kept: `reviewer-dispatch` Definition (packet freeze, model role, refusal, one retry) |
| R58l | G30 | `action:review.dispose/route:revise-sequence` | kept: route `revise sequence` → `idea.propose-sequence` (M2) |
| R59 | G66 | `command:openspec-archive-rehearsal` | kept: `openspec-archive-rehearsal` (archive-applicability of changed deltas; a failure is a plan defect) |
| R69a | G36 | `rule:review.correction-routing` | kept: a protected-meaning correction reaches the meaning, where the proposing action asks (`correction-reach`; D6) |
| R69b | G29 | `action:review.dispose/step:correction-reach` | kept: the coverage set on the disposition entry (`correction-reach`, template `coverage`); "a bounded correction stays in this session" is Context `same` |
| R77b | G36 | `rule:review.correction-routing` | kept: the worker writes nothing (`review.worker`); dispositions are `review.dispose`'s |
| R87c | G58 | `preamble:blocked-route` | kept: preamble `blocked-route` (a target or authority contradiction) |
| R94a | G67 | `command:openspec-preflight` | kept: `openspec-preflight` |
| R94b | G65 | `command:openspec-apply-instructions` | **miss (condition lost)**: see M1 |
| R126 | G72 | `profile:reviewer` | kept: `profile:reviewer` (selection and truthful record) |
| R138 | G60 | `preamble:record-header` | kept: preamble `record-header` (target in the header) |
| R140 | G60 | `preamble:record-header` | kept: preamble `record-header` (`authority`, `source`) |
| R146n | G18 | `action:review.delivery/record:change-ledger.review` | kept: the review entry's first section (round); also in the 2b sample, judged again |
| R149d | G17 | `action:review.delivery/step:outcome-evidenced` | kept: `outcome-evidenced` (five classes; "roadmap defect" becomes "sequence defect") |
| R157b | G20 | `action:review.delivery/route:delivery-passed` | kept: route `delivery passed`; "record nonblocking items, run scoped checks" cut to the entry and the command (G20 Cut) |
| R161b | G36 | `rule:review.correction-routing` | kept: one route to the earliest layer, other lines wait (`correction-reach`); no strategic publication is implied |
| R164a | G17 | `action:review.delivery/step:outcome-evidenced` | kept: `outcome-evidenced` (what each result means; the check that starts where the real user starts) |
| R165b | G56 | `information:change-ledger` | kept: `information:change-ledger` evidence entry |
| R189b | G36 | `rule:review.correction-routing` | kept: `read-open-items` keeps owner feedback with its source apart |
| R204 | G48 | `rule:verification.proportionate-tests` | kept: `verification.proportionate-tests` "The testing guide", applied by `plan-faithful` |
| R217a | G25 | `action:review.dispose/purpose` | kept: `review.dispose` Purpose; "owns plan-review.md" becomes its own disposition entry (D7) |
| R222a | G10 | `action:review.planning/step:execute-now-or-hold` | kept: `execute-now-or-hold` ("Plan stability alone supplies no execution authority, and the approval is recorded apart from it"); continuation policy cut (M3) |
| R242 | G39 | `rule:planning.minimum-sufficiency` | kept: `planning.minimum-sufficiency` "In review" plus H-R3 |
| R251 | G44 | `rule:evidence.reuse-truthfully` | kept: `evidence.reuse-truthfully` "Where a first plan starts" and "Gaps stay limitations" |
| R259 | G28 | `action:review.dispose/step:verify-each-finding` | kept: `verify-each-finding` (concrete current consequence; usefulness alone makes nothing a prerequisite) |
| R285b | G31 | `action:review.dispose/record:change-ledger.review` | kept: the disposition entry's `of` names the escalation (blocker) it disposes |
| R285c | G36 | `rule:review.correction-routing` | kept: the owner is reached only through a meaning stop or the round limit (`review.dispose` Purpose, `correction-reach`) |
| R295a | G34 | `action:change.execute/route:tasks-done` | kept (held for A1b): `change.execute` route `tasks done` |
| R295b | G14 | `action:review.delivery/step:read-delivery` | kept: `read-delivery`; roadmap trace and Git scope cut to the origin entry and admission (G14 Cut) |
| R300b | G14 | `action:review.delivery/step:read-delivery` | kept: baseline at `read-delivery`; Stage 1 selection cut to `review.isolation` (G14 Cut) |
| R309 | G16 | `action:review.delivery/step:documents-match-plan` | kept: `documents-match-plan` |
| R351 | G17 | `action:review.delivery/step:outcome-evidenced` | kept: `outcome-evidenced` (the check that starts where the real user starts; tests of parts prove no whole) |
| R356a | G38 | `rule:review.isolation` | kept: `review.isolation` (frame C1: one isolated review dispatched from the planning session, or in context when the owner asks) |
| R371 | G36 | `rule:review.correction-routing` | kept: the disposition entry's affected and preserved surfaces and authority; a plan-level correction routes to `change.write` with the realization |
| R404b | G37 | `rule:review.rigor` | kept: `review.worker` `inspect-and-challenge` and `review.rigor` |
| R405a | G50 | `rule:owner.authority` | kept: `owner.authority` "Advisory, direction and existing grants" |
| R433a | G38 | `rule:review.isolation` | kept: `review.isolation` |
| R443c | G38 | `rule:review.isolation` | kept: `review.isolation` |
| R446 | G36 | `rule:review.correction-routing` | kept as the design's accept, narrow or reject with class and reach (frame departure D2; G28 Cut); "pending owner decision" becomes the routed owner need (item 43 a) |
| R490b | G52 | `rule:owner.clear-communication` | kept: `owner.clear-communication` "Distinguish what matters" |
| R491b | G50 | `rule:owner.authority` | kept: `owner.authority` "What an approval does not reach" |
| R516 | G41 | `rule:planning.change-boundaries` | kept: `planning.change-boundaries` "A finding creates no scope" |
| R518 | G64 | `command:model-roles` | **partial (record error)**: see M2 |
| R533 | G55 | `command:reviewer-dispatch` | kept: `reviewer-dispatch` post-check |
| R536 | G69 | `command:session-launch` | kept: `session-launch` (one command from the worktree derives repository, branch, change and checkpoint) |
| R577 | G37 | `rule:review.rigor` | kept: H-R2 (the review baseline) |
| R594 | G37 | `rule:review.rigor` | kept: H-R2 (the review baseline) |
| R595 | G70 | `fact:plan.progress` | kept: `fact:plan.progress` |
| R607 | G37 | `preamble:blocked-route` | kept: preamble `blocked-route` (unbounded is a blocked cause) and H-R2 |
| R608a | G37 | `rule:review.rigor` | kept: `review.rigor` (bounded unless it replaces the result or its framing) and the read steps' Blocked if |
| R617 | G37 | `rule:review.rigor` | kept: `review.rigor` |
| R621 | G37 | `rule:review.rigor` | kept: `review.rigor` (Adversarial) |
| R622a | G42 | `rule:planning.explore-stance` | kept: `planning.explore-stance` "In a review"; cited by the review steps |
| R634c | G55 | `command:reviewer-dispatch` | kept: `reviewer-dispatch` Effects (the usability decision) |
| R648 | G37 | `rule:review.rigor` | kept: `review.rigor` "What every review does" |
| R651b | G37 | `rule:review.rigor` | kept: `review.rigor` (one shared assessment) |
| R662 | G8 | `action:review.planning/step:plan-faithful` | kept: `plan-faithful` documentation treatment ("navigation"; entry points as "structure and relationships") |
| R666b | G6 | `action:review.planning/step:solution-follows` | kept: `solution-follows` (the planning artifacts against `docs.quality` and `planning.protected-meaning` "Readable to the owner") |
| R676 | G16 | `action:review.delivery/step:documents-match-plan` | kept: `documents-match-plan` ("A checked task ... is not proof") |
| R678 | G16 | `action:review.delivery/step:documents-match-plan` | kept: `documents-match-plan` (completeness, accuracy and currency) |
| R679 | G16 | `action:review.delivery/step:documents-match-plan` | kept: `documents-match-plan` (the reader's purpose and next action) |
| R703b | G52 | `rule:owner.clear-communication` | kept: `owner.clear-communication` "Lead with the practical result" |
| R714 | G28 | `action:review.dispose/step:verify-each-finding` | kept: `verify-each-finding` (verify the claim against the records, implementation and evidence) |
| R716 | G29 | `action:review.dispose/step:correction-reach` | kept: `correction-reach` (class) |
| R717 | G28 | `action:review.dispose/step:verify-each-finding` | replaced by design: "pending owner decision" becomes the owner need routed to the earliest stop that can ask it (item 43 a; for-owner, Conflicts) |
| R720 | G28 | `action:review.dispose/step:verify-each-finding` | kept: a rejected line records its reason (`verify-each-finding`) |
| R758 | G56 | `information:change-ledger` | kept: `information:change-ledger` review entry, open line contents (claim, evidence, confidence or limitation, remedy, surface); the label set cut (M4) |
| R759 | G56 | `information:change-ledger` | kept: the `review disposition` entry's Lines section (assessment, disposition, authority, surfaces, route) |
| R771a | G56 | `information:change-ledger` | kept: the review entry's first section (round, checkpoint, baseline, coverage, rigor) |
| R772a | G29 | `action:review.dispose/step:correction-reach` | kept: `correction-reach` (the same finding returning stops) |

**Result.** 72 of the 74 rows are kept. R717 is replaced by design, and the distiller's sheet records the replacement. Two rows are misses:

- **M1 · R94b. Condition lost; material.**
  - **Destination:** `command:openspec-apply-instructions` (G65).
  - **Siblings:** R347 and R348, which are not sampled, go to the same item and share the miss.
  - **Kit words:**
    - R94b: "Use store discovery and `--store` only when applicable and supported; otherwise fail closed for a required store."
    - R347: verify that the installed CLI "supports store discovery and `--store` propagation … propagate it to status, instructions, and every applicable follow-up … fail closed rather than silently use the nearest local root".
    - R348: "When no store applies, … record the local-root result and exact capability limitation and SHALL NOT claim store-handling proof."
  - **Draft words:** G65 says the item "already states … store discovery used only when supported, the local-root result and limitation recorded otherwise". But `framework.md`'s `openspec-apply-instructions` Definition (line 2522) says only that it "runs `openspec instructions apply --change <name> --json` … unchanged". The word "store" appears nowhere in `framework.md`.
  - **Lost:**
    - the store check;
    - `--store` propagation to every follow-up;
    - the fail-closed rule for a required store;
    - the recorded local-root limitation.

    With these gone, a review can silently read the nearest local root.
- **M2 · R518. Partial; record error; minor.**
  - **Destination:** `command:model-roles` (G64).
  - **Kit words:** "precedence SHALL be the controlling plan, then current owner Direction, then the role covering the review kind's Stage 1 key …"
  - **Draft words:** G64 says the item already states "the pair resolved … from the controlling plan, current direction or the role's default tier, … rigor informing the recommendation".
  - **What `framework.md` actually says** (`model-roles`, line 2505): the pair comes from the role configuration and project overlay, or from an owner-named pair. A tier above default is "a situational recommendation with reasons and needs the owner's recorded approval".
  - **Lost:** nothing material.
    - The controlling-plan step of the precedence was dropped when M3 removed plan-held reviewer choices (frame R1841 and R1842 are `superseded:M3`).
    - Rigor informing the recommendation is the "situational recommendation".
  - **The error:** G64 claims as stated a precedence that `framework.md` does not have. It should name the M3 cut instead.

## 2. Coverage, drafts to rows

**What was checked** (73 elements):

| Element | Count |
|---|---|
| Purposes | 4 |
| Contexts | 4 |
| Steps | 17 (`review.planning` 8, `review.delivery` 4, `review.worker` 2, `review.dispose` 3) |
| Routes | 13 (`review.planning` 3, `review.delivery` 2, `review.worker` 1, `review.dispose` 7) |
| Records lines | 4 |
| Catalogue items | 3 (`change-ledger`, `idea-ledger`, `execution-stop`) |
| Template and example files | 9 |
| Held items | 19 (H-R1, H-R2, H-R3, H-R5, H-R7, H-I1–H-I4, H-T1–H-T6, H-C1, H-K1–H-K3) |

**Mapping citations** (script `/tmp/s3audit/mapcheck.mjs`).
- Every group and row the mapping names exists: 0 hard problems.
- Five soft references name a row outside the cited group's Rows line. Each is a deliberate cross-reference, not an error:
  - mapping line 73: R3, which is `out-of-scope:no duty`;
  - lines 94, 108 and 129: R165b, which is in G56;
  - line 107: R761, an `out-of-scope:split` parent.

**Step text against the surviving statements** (script `/tmp/s3audit/stepdiff.mjs`, word-level):
- **Identical:** G4–G8, G16, G23 and G27.
- **G3 and G14:** the only difference is the `Blocked if`, which is a separate bullet (`drafts/review.md:30`, `:125`) under departure D2.
- **G15:** one wording change ("holds to" for "against").
- **G63 absorbed into `review-delivery`** (the distiller asked for this check):
  - The removed and renamed cases are in the step: "a removed requirement gone with no code path still delivering it", and "a renamed requirement by the unchanged behaviour under its new name".
  - The removal-only case (frame R1330: mapping and scenario coverage "not applicable") is in `evidence.validate-relative-to-claim` "Not applicable versus not verified" (`framework.md:1400`).
  - Nothing is lost.

The other differences, each traced:

| Group · step | Difference | Support | Judgment |
|---|---|---|---|
| G9 `envelope-and-sequence` | adds the recovery terms of costly runs (finite, not over-restrictive) | R58g and R255 (G49, cited in mapping line 18); Ref `recovery.bounded` | supported |
| G10 `execute-now-or-hold` | moves "so the stop is asked only when no execution approval is recorded" into the `Stop` field; adds the question form | the schema's Stop field | supported, nothing lost |
| G17 `outcome-evidenced` | adds "a successor that relied on finite recovery stayed inside its envelope" | R364 (G49, cited in mapping line 36) | supported |
| G22 `read-product` | drops "by its mode: a worker has only its return route" | departure D8 | supported |
| G28 `verify-each-finding` | adds the overtaken rejection ("rejected as overtaken, with the reason") | HANDOFF §c item 30 (the `overtaken` resolution); G29's statement ("rejected or overtaken"); mapping line 73 | supported. "Never rejected" in `framework.md:861` applies to a line still needed, so there is no contradiction |
| G29 `correction-reach` | adds the question form; the `none` reach; "that stop asks it even when its approval is otherwise unchanged"; the sequence-impact classification; "only the owner's decision to continue past the limit continues the count" | D4 (`none`); `framework.md:148` `open-items` and schema §6b ("unless an open item routed to it is an owner question for that stop"); `roadmap.relationship` "Sequence impact of a correction" (`framework.md:1290`, G51); H-R1 | supported. The "asks even when unchanged" clause is named in D6 but not cited to `open-items` in mapping line 74 (a note only) |

**Unsupported elements: 0.** Every addition traces to a row, a departure, a held item or an adopted `framework.md` statement.

**Information items against `framework.md`** (word diff, script `/tmp/s3audit/wd.mjs`).

`change-ledger`:
- Hunks 1–8 change the review entry's write rules:
  - an open line ends in its entry;
  - class, reach, disposition and the action addressed are written by `review.dispose` in its own entry;
  - nothing is added to a committed line;
  - the resolution goes in the addressed action's review entry, on the line for the incoming item;
  - the `of` paragraph.

  These are exactly H-I1.
- The "Review disposition entry" paragraph and the `review disposition` entry (append; of, reach, coverage, round, route) are H-I2.

`idea-ledger`:
- The `of` paragraph, the open-line sentence, the single-change sentence and `of` on the review properties are H-I3.
- The disposition paragraph (layers objective to meaning only) and the `review disposition` entry are H-I4.

Nothing else differs from `framework.md`. Neither new entry has a Template field. That is intended: H-I2 and H-I4 say A4b adds it when it moves the template.

**Templates and examples** (H-T1–H-T6).
- Both review templates carry item 7's `of:` lines:
  - `change-ledger/review.md:21,31,36`;
  - `idea-ledger/review.md:20,30,35`.
- The two disposition templates differ only where the ledger differs:
  - `idea:` replaces `change:`;
  - the reaches stop at meaning;
  - the routes have no correct plan or rework;
  - the single-change sentence is added.
- The disposition example (entry 9: `of: review 8 line 2`, reach plan, coverage bounded, round 1, Correct plan → `change.write`) is consistent with the step text and the template.
- **One defect.** The header comment of `examples/idea-ledger/review.md` says "the delivery review's one line became three". That example is entry 6, a `change.propose` review with no delivery review, so the comment was copied from the change-ledger example (AF-6).

## 3. Dedup (brief §8 rule 4)

All 35 groups with a **Cut** line were read; the other groups have nothing to cut. For each cut, the place named for it was checked against `framework.md` or the drafts. The rest are placed where their Cut says:
- admission;
- the records;
- `review.isolation`;
- `session-launch`;
- the route chain;
- or register decisions M2, M3, M4, M7, M10, M14 and M16.

For the "adds nothing" groups, the **Already stated** claims were checked against the item text. Material losses and record errors:

| Group | Dropped | Claimed home | Finding |
|---|---|---|---|
| G65 `openspec-apply-instructions` | store discovery and propagation, fail closed for a required store, the local-root limitation recorded (R94b, R347, R348) | "already stated by the item" | **Not stated. Condition lost, material** (M1, AF-2) |
| G66 `openspec-archive-rehearsal` | "Run the practice archive on every round … Use the full-tree whitespace policy … policy `passed` with preserved findings is neither a clean raw check nor a waiver. Missing proof remains blocking." (R52a, R283a, R283c) | "already stated: the rehearsal on every round … with the whitespace policy" | **Not stated.** `framework.md:2539` runs the whitespace policy only "At completion", and that policy is the bounded one. **Condition lost, material.** The replay (part 7) shows the effect (AF-1) |
| G64 `model-roles` | the controlling-plan precedence (R518, R539) | "already stated" | Superseded by M3, not stated. **Record error, minor** (M2, AF-5) |
| G10 `execute-now-or-hold` | "unless the owner previously authorized the exact corrected meaning and execution sequence" | "the recorded approval persists through bounded corrections: that is the condition" | Not a loss. The persistence covers corrections; an approval given in advance is carried by the preamble (`framework.md:66`: an owner direction about a later boundary "is carried as the approval recorded on the entry that boundary's step reads (for example the review entry's `execution-approved` property)") |
| G29 `correction-reach` | the per-blocker count for Execute escalations; "a genuinely new blocker starts a new" count | one count per change, owner decision B | Decided by the owner (decision B, 2026-10-27), so not a loss. What one count across both review records means is underspecified (AF-3) |
| G28 `verify-each-finding` | the values `defer` and `pending owner decision`; the five-class set | frame departure D2; item 43(a) | Not a loss. A deferred opportunity is a rejected line or a new idea; an owner need is routed |

**Exactly one group** (brief pass 3). Eight rows are in the **Rows** line of two groups:

| Row | Groups |
|---|---|
| R53d | G3, G37 |
| R69e | G3, G14 |
| R608c | G3, G14 |
| R146k | G14, G37 |
| R66c | G31, G56 |
| R67c | G31, G56 |
| R285b | G31, G56 |
| R779 | G31, G57 |

Eleven more are in one group's Rows line and are named under "Already stated" in another: R647, R52e, R97, R560, R636a, R66d, R735c, R607, R613, R549 and R608d. Two are named under "Already stated" in two groups and in no Rows line: R649 (G37, G39) and R137 (G60, G71).

The cross-references lose nothing; listing a row in two Rows lines breaks the rule only formally. The fix is mechanical: in the second group, mention the row as "also cited" (AF-7).

## 4. Cross-ledger check

**Held groups from the S2 task** (135 rows; script `/tmp/s3audit/held.mjs`).

| Ledger | Groups | Rows | Not cited |
|---|---|---|---|
| planning | G37, G28, G35, G92+G37, G38 | 18 | 0 |
| frame | G62, G63, G63+G61 | 81 | 0 |
| change | G15, G16, G14, and R439c in no group | 36 | 0 |

R439c is absorbed into G15 (distillation line 502).

**Rows elsewhere that point at a review action** (script `/tmp/s3audit/xl.mjs`).

| Ledger | Rows pointing at `review.*` | Uncited | Label not in the drafts |
|---|---|---|---|
| planning | 18 | 0 | 0 |
| frame | 80 | 0 | 0 |
| change | 36 | 0 | 0 |

**Renames.** The mapping says there are none. Every label another ledger cites is present in the drafts:
- steps: `read-plan`, `plan-faithful`, `done-items-reached`, `envelope-and-sequence`, `execute-now-or-hold`, `read-delivery`, `review-delivery`, `verify-each-finding`, `correction-reach`;
- routes: `plan passed`, `correct plan`.

The frame's rows at `review-delivery` that now belong to `documents-match-plan` (725b, 1835b, 1836) or `outcome-evidenced` (1806a) are held as a re-pointing for A4b (mapping line 137). This is correct: a split, not a rename.

**Reverse direction.** Review rows held for other workflows each name an existing step or route:
- `change.complete` `owner-acceptance` (16 rows);
- `change.execute` `tasks done` (4 rows);
- `change.write` `plan written` (5 rows, which cause the change checker's 5 extra warnings);
- the 24 `routing-layer:` rows (G35).

## 5. Compressed-shape adjustments

1. **Held groups cited.** Held. Every held group is cited or absorbed, and Part H says which (part 4 above).
2. **Departures checked against the schema rules.** Held. Each of D1–D9 names the schema section or invariant it touches and its knock-on. One kit difference has no departure: the in-round correction (part 7, AF-4).
3. **Cross-workflow additions as held items, not Notes.** Held. All additions to adopted items are named held items with exact text:
   - rules H-R1 to H-R7;
   - Information H-I1 to H-I4;
   - the planning Context contingencies and the sequencing decision entry (H-K1, H-K2);
   - the blocker entry (H-K3).

   The drafts edit no adopted item; the two Information items are drafted whole under design D4, and their diff is exactly H-I1 to H-I4.
4. **The cross-ledger check.** Held (part 4). The checker's 5 extra change warnings (T3) are the check working as built.

## 6. The A1a items

| Item | Locator | Judgment |
|---|---|---|
| 7: `of:` on review lines | `drafts/templates/change-ledger/review.md:21,31,36`; `idea-ledger/review.md:20,30,35`; `drafts/review.md` `change-ledger` and `idea-ledger` write rules (H-I1, H-I3); the disposition `of` (H-I2, H-I4); mapping "Item 7: the pairs this item leaves" | **Done.** Every line names what it checked; the disposition names what it disposes; the pairs are left to A1b (the execute blocker and its decision), A1c (acceptance reading evidence per done item) and C2 (report supersession, the grouped view) |
| 11: the review.md sentence | both review templates, the line-section list (`change-ledger/review.md:31–36`, `idea-ledger/review.md:30–35`): an open line ends in the entry, and class, reach and disposition are written by `review.dispose` in its own entry | **Done in both templates.** The committed line is never edited (D7) |
| 14, review part: the disposition entry with no template | `drafts/review.md` `review disposition` entries in both ledgers (lines 324, 367); templates `*/review-disposition.md`; H-I2, H-I4 (Template field at A4b) | **Done.** The evidence vocabulary is A1b's |
| 29: `change.write`'s unapproved choices | `drafts/review.md` `plan-faithful` ("task decomposition, order and proof are the writer's choices, judged here against the design and the tasks entry's rules"); `execute-now-or-hold` (the preview shows "the task shape the plan takes"); for-owner Q3; mapping Q3 | **Drafted as option (a), pending the owner.** The weak point: "judged against the design" catches a task that contradicts the design, not a task that settles something the design leaves open. That case relies on the owner reading the preview. See the sheet's question 1 |
| 30: the review workflow | the four actions; `review.dispose`'s one route (Purpose; `correction-reach`), `overtaken` (`verify-each-finding`), the round limit (`correction-reach` Stop and Ask), the coverage set on correction routes (template `coverage`; H-K1), the disposition entry and its template, and `execution-stop` (`drafts/review.md:384`) on the five routes that reach the plan or earlier | **Done.** The round count across the two review kinds is underspecified (AF-3) |
| 43(a): route an owner need; the single-change resolution | `correction-reach` ("goes, like any accepted item, to the earliest action whose stop can ask it"; the single-change sentence); `idea-ledger` write rules (H-I3); H-K2 (the sequencing decision's `of`, A6 for the routing side) | **Done.** R717's "pending owner decision" is replaced as the item asks |

**A disposition record per layer, with no name collision.** `review disposition` is declared in both ledgers.
- The change ledger reaches objective to delivery or none, with all seven routes.
- The idea ledger reaches objective to meaning or none, with five routes.
- It does not collide with `idea-ledger` › `disposition` (an idea's outcome: withdrawn, became, absorbed, realized); the name is for-owner Q1.

**The disposition template names what it disposes**: the `of` property and an `of:` line per section. The mapping names the item 7 pairs left to A1b, A1c and C2.

**The documentation-family regression scenarios** (improvement `2026-10-28-documentation-family-authoring-in-planning`, part 5), walked through `review.delivery` › `documents-match-plan` (`drafts/review.md:131`):

| # | Scenario | Expected | Step text that decides it | Result |
|---|---|---|---|---|
| 1 | a correct link beside a duplicated procedure | fail | "A correct link beside a duplicated procedure fails, since deleting the copy and keeping the reference … would lose nothing the reader needs" | pass |
| 2 | a thin link that drops a safety condition | fail | "a thin reference that drops a condition the reader must know before acting fails" | pass |
| 3 | a justified local summary | pass | "a justified local summary … pass" | pass |
| 4 | a required synchronized copy | pass | "… and a required synchronized copy pass" | pass |

**`git diff --quiet 9fd9aedd -- openspec-kit2/`** exits 0, both at the start and after the audit.

## 7. Replay: `openspec/changes/archive/2026-11-03-adopt-planning-frame-change-drafts/`

Sources: `plan-review.md` (173 lines), `findings.md` (112) and `tasks.md` (59). At each point the table gives what the kit had the agent do, what the drafts have it do, and the differences.

**Plan Review round 1 (isolated).**
- **Kit:**
  - Preflight: readiness, `validate --strict`, practice archive, coverage new, Focused.
  - Stage 1: an isolated `pi-reviewer`, Claude Opus 5.5 high, through the helper. It returned RF1–RF9; the result was usable, with limitations recorded.
  - Stage 2: the presiding planner verified each finding and accepted all nine (corrections within protected meaning, disclosure, wording, record).
  - Route: Change Update in this session, expected coverage bounded, with a correction packet.
- **Drafts:**
  - `change.write`'s `plan written` route runs `plan-readiness` (strict validation and the rehearsal) → `review.planning`.
  - `read-plan`: coverage new, rigor Focused, as the entry's first line.
  - `review.isolation` isolates the first plan. `reviewer-dispatch` starts `review.worker` (`read-product`, `inspect-and-challenge`, `return`), and the usability decision goes in the entry's first section.
  - The presiding agent records the review steps' lines: nine open lines in the `change-ledger` › review entry. With open lines, the procedure leaves by the default findings route → `review.dispose` (Context `same`, planner).
  - `verify-each-finding`: nine accepted.
  - `correction-reach`: reach plan, class fidelity, coverage bounded; round 1.
  - Route **correct plan** → `change.write`. Command `execution-stop`: nothing live, recorded on the entry.
  - Records: the review entry and one `review disposition` entry (`of: review N lines 1–9`).
- **Differences:**
  - The two kit records become two ledger entries (D7, M4).
  - Disposition moves from the review action to `review.dispose` (the one-disposer rule, `framework.md:1705`).
  - `execution-stop` is new (item 30).
  - No finding.

**Plan Review round 2 (context-integrated).**
- **Kit:**
  - Entry: the Change Update return (`b80eaa7d`); count round 2; coverage bounded; Stage 1 in context with a scratch run.
  - **R2-1** (new, low) was accepted and **corrected within the same round** as "the one newly exposed defect batch the round allows". The plan was declared stable at the round's commit.
  - Acceptance preview; route Change Execute.
- **Drafts:**
  - `change.write` re-runs its whole procedure → `plan written` (readiness) → `review.planning` round 2, coverage bounded, in context (`review.isolation`).
  - R2-1 is an open line. A review step changes nothing but its records (`review.correction-routing`; G29 Cut "a local finding never reaches here: the raising action corrects it"), so the review cannot correct the plan itself. The line goes to `review.dispose` (round 2, the second correction round, unattended) → correct plan → `change.write` → `review.planning` **round 3** → pass.
  - Then `execute-now-or-hold`.
- **Differences:**
  - The drafts need one more disposition entry and one more review round, and the correction counts toward the limit.
  - R2-1 is not local in the sense of `framework.md:1705` ("a finding whose remedy stays within the raising action's own records"): its remedy is in the plan, not in `review.planning`'s review entry.
  - The kit's in-round correction has **no departure** in the mapping. It follows from the one-disposer rule (`framework.md:1705`, 1748), so this is a **finding (minor)**: name it (AF-4).

**The execution ask.**
- **Kit:** "Execution authority: the owner's 'Approve' of the plan meaning, given together with the approval of the unattended run" (`plan-review.md:89`). No stop.
- **Drafts:** the advance approval is an owner direction about a later boundary. The preamble carries it as the `execution-approved` property `review.planning` records (`framework.md:66`), so `execute-now-or-hold`'s Stop ("only if no execution approval is recorded for this meaning") does not ask. The acceptance preview is still presented. Route `plan passed` → `change.execute`.
- **Difference:** none. Because nothing was asked, no owner direction falls between the first plan review and the first delivery review, and that matters for the next point.

**Change Review round 1 (isolated).**
- **Kit:**
  - Entry: automatic, from Change Execute's delivery handoff to the planner.
  - Pre-integration record `pass`, tree matched to the delivery tip; coverage new; isolated.
  - The first helper `start` was refused (`review-diff-unavailable`) because the baseline was mistyped. It was corrected and run once more.
  - Findings CR1–CR3 and a cosmetic item. Stage 2 accepted each as a plan defect within protected meaning and passed them to Plan Review Stage 2.
- **Drafts:**
  - `change.execute` `tasks done` (rehearsal and pre-integration record by its route command) → `review.delivery` (Context `same`).
  - `read-delivery`: baseline is the plan commit, coverage new; the record's tree is compared with the delivery commit (`review-delivery`, never rerun).
  - Isolated through `reviewer-dispatch`. The refused start is a technical failure: a credible correction within the agent's authority (the mis-invocation), retried once, and the failed attempt does not count against the guard (`framework.md:2641`, Effects). This is identical to the kit.
  - Four open lines → `review.dispose`: accepted; reach plan; class fidelity; coverage bounded → correct plan → `change.write`.
  - `execution-stop`: the delivery is complete and nothing is live; ticked tasks stay, and the revised plan adds tasks 8.x.
  - **Round:** H-R1 runs one count "across new baselines and new sessions until it resets … in both ledgers", and nothing has reset it since the owner approved the meaning. The planning reviews were rounds 1–3 (round 3 exists because of R2-1, above), so this review is **round 4**.
  - `reviewer-dispatch` refuses to start ("a round number of at most three (an owner decision lifts the limit)"), although `review.isolation` requires the first delivery review to be isolated. The run stops for the owner. Counted by correction rounds instead, the CR1–CR4 disposition is the third correction, and `review.dispose` "routes nothing and stops for the owner" (`framework.md:1752`).
- **Differences:**
  - The kit disposed twice (Change Review Stage 2, then Plan Review Stage 2); the drafts dispose once (one disposer).
  - The kit's Change Review kept its own count: round 1 at the first review of the delivery. Under the drafts, the archived run stops for the owner at its first delivery review, which the kit ran unattended. Decision B set the limit, but neither it nor H-R1 says that the planning rounds use up the delivery's rounds. **Finding (material)** (AF-3).

**The correction routed back to the plan, its new count and the practice archive.**
- **Kit:**
  - `plan-review.md` "Round 1 (new count: originating Change Review round 1)". Stage 2 disposed CR1–CR3. The correction went through Change Update.
  - The practice archive on the correction checkpoint `e5e7e216` returned **`whitespace-failed`**: trailing whitespace in a captured evidence file. With `--preserved-evidence` it passed, which is "not a clean result and not a waiver".
  - CR4 was accepted as a plan defect, the one newly exposed batch, corrected by tasks 8.3 and 8.4 (a raw practice archive must pass before the checkpoint).
  - Round 2: bounded, stable. A new Change Execute; then Change Review round 2: bounded, in context, no findings, ready for acceptance.
- **Drafts:**
  - `change.write` → `plan written` runs `plan-readiness`. Its rehearsal **does not run the whitespace policy**: `framework.md:2539` runs it "At completion" only, and the bounded form. So CR4 is not found there, nor at `review.delivery`, whose rehearsal is the same helper.
  - `review.planning` (per H-R1, "one correction round of that delivery", not a count of its own; reached only after the owner continues past the stop above) → pass. The execution approval persists through the bounded correction, so there is no ask → `change.execute` → `review.delivery` (bounded, in context) → `delivery passed` → `change.complete`.
  - CR4 surfaces only at `change.complete`'s `archived` route, after the owner's acceptance.
- **Differences:**
  - The kit's "new count" for the plan review becomes one correction round of the delivery (H-R1, decision B): covered.
  - The whitespace defect is caught one lifecycle stage late, after acceptance: **finding (material)**, the G66 condition lost (AF-1).

**The owner's feedback after round 2.**
- **Kit:**
  - After control returned, the owner asked about blockers. The planner recommended a correction and asked whether to make it.
  - The owner's "Yes, to all three" was owner direction and started a new count in both records.
  - OF1 was accepted as a protected-meaning change with the owner's approval → Plan Review Stage 2 → Change Update → Plan Review → Change Execute → Change Review.
- **Drafts:**
  - The owner's feedback arrives at `change.complete`'s acceptance stop (A1c) as an open line with its source → `review.dispose`: `read-open-items` keeps it as owner feedback.
  - `verify-each-finding`: accepted. `correction-reach`: reach meaning, class substance, coverage bounded.
  - Route **revise meaning** → `change.propose`, whose `approve-meaning` stop asks the owner. The owner's yes starts a new count.
  - → `change.write` → `review.planning`. The meaning correction cleared the execution approval, so `execute-now-or-hold` asks again, unless the owner's yes also directed execution (carried by `framework.md:66`; the kit read it so, `plan-review.md:173`) → `change.execute` → `review.delivery`.
- **Differences:**
  - `review.dispose` asks nothing; the question is asked at the proposing action's stop (D6, item 43(a)). Covered.
  - The execution ask after a meaning correction follows the step's "a meaning correction clears it". By design, not a finding.
  - The kit's "Not part of this correction" offers (four later items) have no counterpart. They become new ideas through the owner, as a rejected separate outcome would (`verify-each-finding`). Covered.

**The owner's blocker correction (Change Review "Round 1 (new count, bounded)").**
- **Kit:** entry Change Execute return; bounded; in context; scratch application identical; no findings; ready for Human Acceptance.
- **Drafts:** `review.delivery` round 1 of the count the owner's yes started: bounded, in context, the changed surfaces and dependent proof only → `delivery passed` → `change.complete`.
- **Difference:** none.

**Replay counts.**
- 7 points replayed.
- 3 differences with no departure or decision: AF-1, AF-3, AF-4.
- The other differences are covered by D6, D7, decision B, the one-disposer rule, H-R1 and `framework.md`'s execution-approval rules (lines 66 and 2215).
- The round limit is reached once, at the first delivery review (AF-3). The kit never reached it.
- `overtaken` was not exercised: no line became moot.
- `resume` was not exercised: no run rejected every line.

## 8. Counts

**The checker** (after the audit, unchanged; the audit writes none of the checked files):

| Ledger | Normal | `--strict` | Design D6 |
|---|---|---|---|
| review | 0 problems, 0 warnings | 0 problems, 0 warnings | no ledger at base |
| planning | 7 problems, 3 warnings | 7 problems, 3 warnings | 7, 3 / 7, 3: matches |
| frame | 3 problems, 36 warnings | 4 problems, 36 warnings | 3, 36 / 4, 36: matches |
| change | 0 problems, 25 warnings | 23 problems, 25 warnings | 0, 20 / 23, 20: problems match; the 5 extra warnings are review rows R4e, R186a, R187a, R584 and R585 held for `change.write` (tooling T3) |

**The audit's own counts:**

| Measure | Count |
|---|---|
| Rows sampled | 74 of 734 in scope |
| Misses: condition lost | 1, material (R94b) |
| Misses: record error | 1, minor (R518) |
| Misses: wrong destination | 0 |
| Misses: duty lost | 0 |
| Elements checked | 73 |
| Elements without support | 0 |
| Conditions lost (dedup) | 2, both material: G65 store handling; G66 per-round whitespace policy |
| "Already stated" record error | 1 (G64) |
| Formal one-group breaches | 8 rows |
| Replay differences with no departure | 3 |

**Rates compared:**

| Audit | Rows sampled | Misses | Miss rate | Elements | Unsupported | Conditions lost |
|---|---|---|---|---|---|---|
| planning | 75 | 1 | 1.3% | 84 | 2 | 5 |
| change | 36 | — | — | — | — | 12 findings in all (AU1–AU12) |
| review | 74 | 2 (1 material) | 2.7% (material 1.4%) | 73 | 0 | 2 |

The review drafts' misses, like the planning and change audits', are not fatigue. Both material losses sit in "adds nothing" catalogue groups, where the distiller recorded a kit condition as already stated without its being in `framework.md`. The replay found the one with an observable effect. Future audits should check every "Already stated" claim against the item text.

## Remediation list

| Id | Weight | Kind | Finding | Fix and where | Owner |
|---|---|---|---|---|---|
| AF-1 | material | judgment | The rehearsal's full-tree whitespace policy on every plan and delivery round is lost (R52a, R283a, R283c). G66 claims `framework.md` states it, but `openspec-archive-rehearsal` runs only the bounded policy, and only at completion. In the replay, CR4 would surface only after acceptance | Add held item H-K4 for A4b, on the `openspec-archive-rehearsal` Definition: every run (readiness, delivery review, completion) applies the full-tree whitespace policy; a verified preserved-evidence finding is recorded as non-blocking, never as a clean result or a waiver; missing proof blocks. Also correct G66's "Already stated" | no |
| AF-2 | material | judgment | Store handling is lost (R94b, R347, R348). G65 claims it is stated, but `openspec-apply-instructions` has no store text | Add held item H-K5 for A4b, on the `openspec-apply-instructions` Definition: verify the CLI's store support when a store is named or detected; propagate `--store` to status, instructions and every follow-up; fail closed for a required store; when none applies, record the local-root result and the limitation and claim no store proof. Also correct G65. If stores are outside the design, re-point the three rows to `superseded:` with the reason instead | no |
| AF-3 | material | judgment | H-R1 runs one round count across both ledgers' review entries, so planning rounds use up the delivery's rounds. In the replay, the first delivery review is round 4: `reviewer-dispatch` refuses the isolated review that `review.isolation` requires, and the run stops for the owner where the kit ran unattended | Owner's choice (sheet question 2). Recommended: in H-R1 (mapping, and its row in G36), say that the first review of a complete delivery starts a new count at round 1, and that a plan review entered for a delivery finding carries that delivery count. Alternative: keep one count and record a departure that names the extra owner stop | yes |
| AF-4 | minor | mechanical | The kit's in-round correction of one newly exposed defect batch (R2-1) is gone with no departure. The drafts route it through `review.dispose`, which costs a round. The nearest row, R344a ("one further batch only for a defect newly introduced or newly exposed"), is kept at `correction-reach` as a route, not as a correction inside the review | Mapping, Departures: add D10 (schema §3: a review step changes nothing but its records; the one-disposer rule, `framework.md:1705`, 1748). Knock-on: the correction counts as a round, which feeds AF-3 | no |
| AF-5 | minor | mechanical | G64's "Already stated" names a controlling-plan precedence `framework.md` does not have | In G64, cite R518's and R539's plan-entry precedence as cut by M3 (as frame R1841 is). Name "rigor informing the recommendation" as the item's "situational recommendation" | no |
| AF-6 | minor | mechanical | The header comment of `drafts/templates/examples/idea-ledger/review.md` was copied from the change-ledger example ("the delivery review's one line became three") | Rewrite the comment for entry 6, the `change.propose` review | no |
| AF-7 | minor | mechanical | Eight rows sit in the Rows line of two groups (R53d, R69e, R608c, R146k, R66c, R67c, R285b, R779), against brief pass 3 | Keep each row in its destination's group, and mention it as "also cited" in the other | no |

R1 (Claude Fable 5.1 high, 2026-11-09), one line per finding:

- **AF-1.** Remediated: held item H-K4 added for A4b on the `openspec-archive-rehearsal` Definition (the full-tree whitespace policy on every run, a proven preserved-evidence finding non-blocking and never clean, missing proof blocking); G66 reheaded "adds: held item H-K4" with its "Already stated" corrected and change row 141a cited (`drafts/review.mapping.md`, `conversion/review/distillation.md`, `636936e7`)
- **AF-2.** Remediated: stores judged inside the design (the frame's `left-to:openspec` rows cover the OpenSpec skills' store selection, not the kit's guard, and no register decision removes stores), so R94b, R347 and R348 keep their destination; held item H-K5 added for A4b on the `openspec-apply-instructions` Definition (verify store support, propagate `--store`, fail closed for a required store, record the local-root limitation); G65 reheaded "adds: held item H-K5" with its "Already stated" corrected (`drafts/review.mapping.md`, `conversion/review/distillation.md`, `925fb8a3`; citation form `080e69d0`)
- **AF-3.** Left by R1: material, needs the owner's answer to for-owner question 2; recommended (a); R2 drafts H-R1's sentence if the owner chooses it
- **AF-3.** Remediated in R2 (Claude Fable 5.1 high, 2026-11-09): the owner chose (a) (for-owner question 2, 2026-11-09); H-R1 now says the first review of a complete delivery starts a new count at round 1 and a plan review entered for a delivery finding carries that delivery count (`drafts/review.mapping.md` H-R1, `conversion/review/distillation.md` G36; the change-ledger review and review-disposition templates and the disposition example name the delivery's count; R547, R771b, R772c carry the decision). In the replay, the first delivery review becomes round 1 and runs unattended, as the kit did
- **AF-4.** Remediated: departure D10 added, the in-round correction, with schema §3/§3a and the one-disposer rule and the knock-on on the round count naming question 2 (`drafts/review.mapping.md`, `8942a610`)
- **AF-5.** Remediated: G64's "Already stated" now names the item's actual sources (role configuration, owner-named pair, situational recommendation) and cites R518's and R539's controlling-plan precedence as cut by M3, as frame rows 1841 and 1842 are (`conversion/review/distillation.md`, `0fc64fd3`)
- **AF-6.** Remediated: the header comment of the idea-ledger review example rewritten for entry 6, `change.propose`'s self-check review (`drafts/templates/examples/idea-ledger/review.md`, `b280c126`)
- **AF-7.** Remediated: each of the eight rows stays in its destination's group (R53d, R69e, R608c in G3; R146k in G14; R66c, R67c, R285b, R779 in G31) and the other group's Rows line says "also cited" (G14, G37, G56, G57) (`conversion/review/distillation.md`, `0fc64fd3`)

**Totals.**
- 7 findings: 3 material, 4 minor.
- 3 judgment, 4 mechanical.
- 1 needs the owner: AF-3.

**Order.** Remediation should come first. AF-1 and AF-2 need no owner decision. AF-3 needs the owner's answer before its fix is drafted. (After R2: all seven remediated.)

**Withdrawn during the audit.** A suspected lost exception at G10 (the owner's advance execution approval) is not a finding. The preamble (`framework.md:66`) carries that approval as `execution-approved`.
