# Audit: change, pass 5a, with the compression assessment

Converter, Claude Opus 5.5, 2026-10-27, fresh session (sitting B of the compressed-pass trial). Kit `<kit>` at `main@fdc4dc43`, read-only. Repository head at the start: `cb3fe7d`. Audited: `ledger.md`, `distillation.md`, `catalogue-additions.md`, the distiller's `for-owner.md`, `drafts/change.md`, `drafts/change.mapping.md`, and the sentences the change groups added to `drafts/rules.md` (`git diff 00c0501^ 00c0501 -- drafts/rules.md`). This sitting changed only this file, `for-owner.md`, `progress.md`, `launch-prompt-remediation.md` and the change row of `STATUS.md`. It fixed nothing.

Ids: AU1 to AU12. They are ordered by weight in the remediation list in Part 2. Verdict key for samples: **Y** holds; **N** a miss; **–** not judged (held for another workflow, `distillation.md` Part B, no surviving statement).

Scripts (outside the repository): `/tmp/audit/lib.mjs` (ledger parse, kit text through `bin/lib/sources.mjs` `readSources`, Mulberry32 plus Fisher–Yates), `draw.mjs` (both samples), `show.mjs` and `showl.mjs` (rows of this or another workflow's ledger), `repro.mjs` (re-draws the distiller's 2b sample).

## 1. Coverage, rows to drafts

### Sample

- **In scope.** 351 rows have an action, rule, fact, information, command, profile or preamble destination: exactly the rows in the distillation's 43 groups.
- **Draw.** Seed **20261028**. Mulberry32 feeds a Fisher–Yates shuffle of the in-scope ids in ledger order; the first ceil(351/10) = **36** are taken.
- **Each row checked against:**
  - the kit text at its locator, at `fdc4dc43` (R418 is a decision row with no kit text);
  - the destination;
  - the group's surviving statement;
  - the draft text: `drafts/change.md` for change items, and for a rule, its Statement in `drafts/rules.md`.

| Row | Group | Destination | Duty | Dest. | Kept | Note |
|---|---|---|---|---|---|---|
| R2a | G5 | `change.write/step:does-the-written-plan` | Y | Y | Y | The row cuts "return an exact scope packet to Plan Review". R2b carries that on the route, as the records and the commit (M4). |
| R4b | G15 | `review.dispose/route:correct-plan` | Y | Y | – | Reached only by the route, never as an owner entry. |
| R6a | G43 | `preamble:batching` | Y | Y | Y | The topic has no item, as with planning R4a and the frame (`drafts/frame.md:7`: schema §4 and `owner.requests`). Known; not a miss. |
| R14a | G34 | `command:openspec-preflight` | Y | Y | Y | Diagnostics, then status. |
| R15g | G6 | `change.write/step:review-plan-fidelity` | Y | Y | Y | "repository-local sources alone" is in the review criterion. |
| R33 | G42 | `preamble:record-header` | Y | Y | Y | The `authority` header line. |
| R36 | G42 | `preamble:record-header` | Y | Y | Y | Approved scope: the header plus the action's Records. |
| R40d | G15 | `review.dispose/step:verify-each` | Y | Y | – | |
| R41a | G40 | `preamble:open-items` | Y | Y | Y | "nothing is taken from the conversation or briefed again". |
| R42c | G28 | `rule:roadmap.relationship` | Y | Y | Y | "Who owns what", "no recurring freshness … gate". |
| R42d | G5 | `does-the-written-plan` | Y | Y | Y | "Revise the specs in place"; the completed-glob child exception is `left-to:openspec` (Cut). |
| R59c | G16 | `review.planning/step:execute-now-or-hold` | Y | Y | – | |
| R69f | G29 | `rule:planning.outcome-fidelity` | Y | Y | Y | "The confirmed result governs". |
| R70d | G5 | `does-the-written-plan` | Y | Y | Y | "corrected here before the route is taken"; the route command blocks the commit. |
| R73a | G8 | `route:plan-written` | Y | Y | Y | Its second sentence ("does not decide that the plan is stable") is in the Purpose. |
| R83 | G5 | `does-the-written-plan` | Y | Y | Y | The reasons arrive as open items (Cut); changed owner intent reaches the meaning. |
| R88a | G15 | `review.dispose/step:how-far-back-does` | Y | Y | – | |
| R96a | G27 | `rule:review.correction-routing` | Y | Y | Y | "Where a correction goes". |
| R117a | G28 | `rule:roadmap.relationship` | Y | Y | Y | "Who owns what". |
| R119a | G8 | `route:plan-written` | Y | Y | Y | The packet is dissolved (M4); the invalidated claims reach the tasks as re-prove tasks. |
| R131d | G31 | `rule:review.isolation` | Y | Y | Y | "By rigor, once each". |
| R132a | G33 | `command:plan-readiness` | Y | Y | Y | "keeps the route from being taken" (Notes). |
| R141b | G33 | `command:plan-readiness` | Y | Y | Y* | Kept in G33's statement. See AU4: G33's additions reach no draft. |
| R171 | G20 | `rule:verification.proportionate-tests` | Y | Y | Y | "Assess related tests together". |
| R173 | G20 | same | Y | Y | Y | "What each proposed test identifies", plus the fast-runtime sentence. |
| R175 | G20 | same | Y | Y | Y | "Expensive groups". |
| R195 | G23 | `rule:evidence.experiments` | Y | Y | Y | The terms are used without definitions (Cut; light, §3). |
| R219 | G23 | same | Y | Y | Y | "a comparison missing either side". |
| R233 | G10 | `change.execute/step:*` | Y | Y | – | Held (A2). |
| R243 | G10 | `change.execute/step:*` | Y | Y | – | Held (A2). |
| R272 | G19 | `rule:verification.observable-completion` | Y | Y | Y | "One honest terminal result". |
| R275 | G19 | same | Y | Y | Y | "What evidence says", last sentence. |
| R282 | G25 | `rule:docs.one-owner` | Y | Y | Y | "What to document". |
| R306 | G4 | `change.write/step:plan-documentation` | Y | Y | Y | Kit text matched. |
| R407b | G27 | `rule:review.correction-routing` | Y | Y | Y | The cut "Planning artifacts only" is R407a (`tool:role-separation`). |
| R418 | G9 | `change.write/record:change.drafts` | Y | Y | Y | Decision row M7; the conditional record is in the draft's Records. |

**Result.**
- 36 rows sampled: 30 fully judged and 6 held.
- 0 misses of any kind, and 0 destination queries. R6a's topic without an item was already recorded in planning and frame.

### The rows the sample cannot see: held for `change.write` in other ledgers (AU1)

The change ledger covers only the change source set. The planning and frame distillations hold rows for `change.write` in their own ledgers. The planning workflow's handoff makes them this workflow's.
- `drafts/planning.md:343` says "The specs and tasks entries are the change workflow's (held in distillation group G33)".
- The pass 0 prompt names "the held groups for `change.write`" (planning G28 [*sic*: G29], G33; frame G2).

I checked every held group against the change distillation and mapping:

| Held group | Rows | Cited by the change distillation or mapping |
|---|---|---|
| planning G27 (purpose) | 797, 799a, 1141 | Yes (G1) |
| planning G29 (`does-the-written-plan`) | 18b, 49, 68a, 68l, 68p, 69a, 325, 326, 534, 540, 541, 560a, 801, 810b, 817, 830, 833, 836, 882, 883, 901 (21) | **No** |
| planning G31 (`command:change.write`) | 9a, 47, 60b, 61a, 61c, 62a, 75, 800 | Yes (G32) |
| planning G33 (`information:change` specs and tasks) | 19, 536, 543, 544, 545, 546a, 556, 558a, 803, 831, 840, 841, 842, 845, 881, 887, 888a, 890, 926, 927, 931, 933 (22) | **No** |
| frame R267 (context) | 1 | Yes (G2) |
| frame `step:*` (documentation) | R707–R736 (17) | Yes (G4) |
| frame `does-the-written-plan`, `does-the-approved-meaning` | 825, 878, 997, 1092, 1409a, 1440, 1442, 1444, 1452, 1899, 1909, 2029, 2081, 2130, 2131; 1443b, 2132 (17) | **No**. `sources.txt` promises 825, 878, 997 and 1092; the distiller's handoff note found that gap after 4b. |
| frame G49–G51 (specs, tasks, templates) | — | Yes (the `change` item's Kit source) |

**60 held rows uncited.**
- Most duplicate change rows that read the same skills (for example R15g, R70b, R382, R390, R419).
- Planning row 810b is the planning audit's query, addressed to "the change workflow's pass 3", and it was not taken up. G77 carries it, so nothing is lost.
- The change ledger's R69o (`out-of-scope:pointer`: "Use Planning's Structure delivery tasks…") points to a substance whose own rows are planning G33, and no change group carries them.

**What is lost.** The following are in no draft. A search of `drafts/*.md` and `framework.md` for "checkbox", "thin working", "another host", "no behaviour change expected", "incidental" and "build–check" finds nothing.
1. **Environment readiness** (planning rows 556, 931): for each task that runs on another host or environment, a task inside the envelope that checks or prepares what the host needs (interpreter, dependencies, release files, staging folders, credentials or login), placed before the first dependent task and using the fastest faithful check. The kit reads it as "for every task that runs on another host"; nothing in the drafts says it.
2. **Order work for fast feedback** (545, 927):
   - check a thin working path early, in short build–check–fix loops;
   - run slow checks once the parts they cover are ready, unless an early expensive check could change the design or expose a safety or permission problem.
3. **Task structure** (543, 544, 840, 841, 926):
   - numbered groups named for checkable working results, with their tests and documentation inside them;
   - each checkbox owns one small, independently verifiable result;
   - split materially independent work;
   - a parent checkbox only for real integration;
   - no fixed size, count or nesting.
4. **What execution chooses** (546a, 882, 927): incidental test, fixture and debugging choices, and normal mechanical path or syntax choices, stay with the executor unless correctness requires a particular method.
5. **Discovery now, no generic tasks** (frame 878, 1092): do the codebase discovery while writing the plan, and leave no generic "explore the codebase" or "make a plan" task. A follow-up investigation stays specific to one unresolved question.
6. **Behaviour claims** (planning 49, 933):
   - meaning-neutral rewording may record "no behaviour change expected";
   - the runs of live checks sit inside the effect envelope.
7. **Light:**
   - an absent object or empty obligation set is not "assessed" (frame 2029);
   - readiness does not require predicting runtime results (frame 2130).

**Kit, for the heaviest.** "For each task that runs on another host or environment, plan its environment readiness: what the host needs before the task can run (interpreter, dependencies, release files, staging folders, credentials or login) and a task that checks or prepares it inside the envelope. Put the check before the first task that depends on it, using the fastest faithful check." (`.openspec-kit/standards/planning-and-exploration.md`, Structure delivery tasks; planning row 556.) **Draft:** the tasks entry (`drafts/change.md:104`) says nothing about hosts or environments.

**Weight: material.** These are the plan writer's own task-writing duties. The tasks entry was "restated here whole so the frame's partial item can retire", so after retirement nothing would carry them.

## 2. Coverage, drafts to rows

**Scope.** 49 elements were checked against their groups and rows:

| Item | Elements | Count |
|---|---|---|
| `change.write` | Purpose, Context, Profile, five steps, four Records, the route and four Notes paragraphs | 17 |
| `open-items` | two paragraphs | 2 |
| `change` | Definition, Location, the four Write-rules paragraphs and Entries | 7 |
| Command `change.write` | Definition (two paragraphs) and Effects | 3 |
| `drafts/rules.md` additions | by-risk 6 (four paragraphs, Intent, Applies); observable-completion 5 (one fold, four paragraphs); proportionate-tests 3; least-elaborate-method 3; reuse-truthfully 1; experiments 1; recovery.bounded 1 | 20 |

**Method.**
- Every mapping row was checked against the groups it cites, and every group statement against the draft text, sentence by sentence.
- Every added rule paragraph was checked against the rows its mapping row names. For the paragraphs marked "already stated", the existing paragraph was read for each named row.
- Every row of G18–G24 was read.

**Results.**
- Every element cites a group or a decision row.
- The step texts of `change.write` (G3–G7) and the Purpose (G1) are the surviving statements nearly verbatim, by design (see Part 2, independence).
- Every rule sentence added in 4b traces to its rows. No condition of an existing paragraph was changed. The mapping's "already stated" claims hold, with three light exceptions (§3).

**Findings.**

**AU2. The re-entry start step contradicts the preamble and schema §6b (medium; F2's knock-on, not recorded).**
- The Notes (`drafts/change.md:81`) say "a substance item that reaches the plan at `read-approved-meaning`".
- The preamble topic in the same file (`:16`) and schema §6b say "a substance item at the action's first judge step and then through any approval stop".
- F2 retyped the card's `does-the-written-plan` from judge to act. `change.write`'s first judge step is now `does-the-approved-meaning`, step 5, after all the writing. Applying §6b literally would skip the rewrite, so the Notes picked step 1 instead. Neither for-owner nor the mapping records this.
- Options:
  - (a) keep the card's judge type, which keeps §6b's derivation;
  - (b) widen §6b: "a substance finding at its first judge step, or at the first step that reads the entry when no judge step precedes the act step that writes it";
  - (c) record a per-action departure F6.
- Recommendation: (b). It is general, and `change.execute` will meet the same case. This is for the owner (schema).

**AU3. Forward-only tasks leave a now-wrong unticked task with no treatment (medium; open question, replay b).**
- The draft says "never undo or edit a recorded task" (`:72`, `:104`).
- STATUS 2026-10-26 says `change.execute` "runs the unticked tasks in order".
- A correction that makes a not-yet-delivered task wrong can neither edit it nor stop its execution. The correcting tasks are appended after it, so they run after it.
- The kit's Update reconciles "every affected … task" (R42b, R85b), so that duty has no home.
- Options:
  - (a) only ticked tasks are frozen, and unticked tasks are revised in place;
  - (b) a revision marks a superseded unticked task with a completion mark naming its replacement (`tick` write kind), so execution skips it;
  - (c) appended tasks undo it after the fact.
- Recommendation: (b). It keeps the ledger moving forward and keeps the order sensible. This is for the owner, and it touches the execute workflow.

**AU4. G33–G36 additions reach no draft (medium).**
- The mapping (`drafts/change.mapping.md:47`) says what the change rows add to `plan-readiness`, `openspec-preflight`, `openspec-archive-rehearsal` and `admission` "reaches the drafts through `change.write`'s Definition and Notes". That is true only for the route placement and the failure return.
- **Not in any draft:**
  - R138: unresolved repeated scenario names are rejected even when strict validation passes, except when the runtime demonstrably requires temporary pre-archive multiplicity and the plan carries one completion-owned normalization task with direct final-inventory proof. The specs entry has only the writer's half ("retains … exactly once").
  - G35: a rehearsal setup failure blocks readiness; merge conflicts are report-only.
  - G36: a transfer to another session or environment verifies the exact accessible checkpoint before the action starts.
- These are edits to `drafts/frame.md` and `drafts/planning.md` items, so they need the owner's leave, as Q4 does.

**AU5. Pending owner direction makes two drafted positions provisional (medium; recorded by the distiller after 4b).**
- The handoff note records that the owner agrees the no-delta classification belongs in an OpenSpec artifact. The distiller recommends a tasks front-matter property, which would replace D2 and Q2.
- The owner also confirms that effectively new can only be a correction reaching the meaning or the objective. The fresh-planner contingency would then sit on `change.propose` and `idea.intent`, and `change.write` would be plain `same`, which would replace F1.
- The drafted Notes paragraph 2 (`:80`), the Command Definition's "launched through `session-launch`" sentence (`:139`), D2 and F1 all predate this direction.

**Light.**
- **L1.** The Location "archived with the change" and the drafts path: nobody has checked that `openspec validate --strict` and `openspec archive` tolerate a `drafts/` tree inside a change. The front matter was tested; this was not. (Q3)
- **L2.** `review-plan-fidelity` Ref `review.rigor` cites no group (it is from the card).
- **L3.** `verification.by-risk` Applies `pasted` is the distiller's choice for an owner item whose Applies was empty. The distiller flagged it.

## 3. Dedup (§8 rule 4)

**Method.** I read every absorbed row of G1–G9 and G18–G24 in full against the group's statement, its Cut and Already-stated lines, and the draft. I read the rows of the "adds nothing" groups (G25–G31, G37, G39, G41–G43) against the paragraph each names.

**Conditions, exceptions or limits dropped with no Cut line:**

| Group | Row | Kit condition | Draft | Weight |
|---|---|---|---|---|
| G5 | R44 | "Add [the no-delta marker] and remove delta files only under exact correction authority for a newly proved behavior-preserving plan … Record the prior and new classification." | "when the outcome preserves every accepted behaviour contract, create no delta and state that classification": no authority condition on removing an existing delta; the prior classification is not recorded | light (re-entry applies routed lines only, so authority is implicit) |
| G20 | R183 | "Do not require a registry, score, quota, per-test form, universal tier, or a change to every group of tests." | "no registry, score, quota or per-test form" | light |
| G23 | R198 | "Setup checks and excluded pilots do not count [as scored observations]." | "keep a live-uncertainty pilot separate from scored observations": setup checks not named | light |
| G33 | R138 | the repeated-name rejection and its runtime exception | in the group, in no draft | medium (AU4) |

Every other "already stated" claim holds. I spot-read R253 against "What a correction rests on" and "Other stops", R176–R179 against "Expensive groups", R257–R263 against "Where a first plan starts" and "Gaps stay limitations", and R86b, R100b, R106b and R354 against `owner.authority`.

**Kind query (light, AU10).**
- R133 and R121 (`tool:one-commit`) state the kit's rule that one unpublished working commit is shared and amended across rounds until reliance.
- The design does the opposite: one commit per transition, never amended. That reads as `superseded` (schema §7), not as a duty a tool guarantees.
- The Note says so, so nothing is lost.

## 4. Replay

**(a) A first plan that changes one spec and one guide document.**

| # | Point | Drafts | Kit at `fdc4dc43` (Change Initiate) | Departure checked |
|---|---|---|---|---|
| 1 | Entry | `change.propose`'s meaning-written route; the command commits it, runs `admission` and ordinary preflight, renders the schema paths, pastes `project.context` (no open items) | Initiate creates the proposal, design, specs and tasks in one run after confirmation | M1 (proposal and design are `change.propose`'s): holds |
| 2 | `read-approved-meaning` | Proposal and design at the approval commit, the intent's done items, the accepted spec in full, project context; investigate only what the plan needs | "Do this discovery now" (frame 878) | **Not covered:** no-generic-explore-task (AU1 item 5) |
| 3 | `plan-documentation` | Decide the guide's documentation; inspect the related set; draft the guide whole to `drafts/<target path>` | Documentation Plan in the design; a substantial accepted draft preserved with a locator | D1, D3: recorded; Location unverified (L1) |
| 4 | `does-the-written-plan` | One delta for the capability, reconciled against its owner and every affected owner; tasks with proofs; done items mapped; the task applying the guide names the target, draft and kind | Delta, `skip_specs` reassessment, Structure delivery tasks, E&A Plan labels | M4: holds. **Not covered:** task groups, checkbox granularity, fast-feedback order, environment readiness, executor choices (AU1 items 1–4) |
| 5 | `review-plan-fidelity` | Self-check incl. the drafted guide; corrected locally | Readiness result plus fresh-agent test before review | F4: holds |
| 6 | `does-the-approved-meaning` | Yes | — | F5: holds |
| 7 | Route `plan written` | `plan-readiness` before the commit; a failure returns to step 4 | Readiness immediately before checkpoint; incomplete plan not checkpointed | T1 (Command field in Notes): holds; R138 exception missing (AU4) |

**(b) A re-entry after `review.dispose` routes a correction that reaches the plan after two tasks were delivered.**

| # | Point | Drafts | Kit (Change Update) | Departure checked |
|---|---|---|---|---|
| 1 | Routing | `review.dispose` accepts the line (class, reach plan); route `correct plan` → `change.write` | Stage 2 packet with disposition `Plan and execute` or `Plan and remediate` | Frame D2 (reach replaces dispositions): holds |
| 2 | Entry | The command commits the route, runs admission, pastes the open item (entry, class, reach, accepted realization) and `plan.progress` (tasks 1–2 ticked) | Consume the packet; detect the bound branch | §6b; A4 (`plan.progress` reader, frame item unchanged) |
| 3 | Start step | Notes: fidelity at `does-the-written-plan`, substance at `read-approved-meaning` | — | **Conflict with preamble/§6b (AU2)** |
| 4 | Rewrite | Apply only the routed line at equal or greater fidelity; specs in place; add re-prove tasks; unwind tasks only "when the design changed"; the tasks entry says "a revision adds the tasks that make it" | Edit tasks; reassess `skip_specs`; repeat only invalidated acceptance tasks; R398: carry the delta into code | Forward-only (owner 2026-10-26): holds for ticked tasks. **Not covered:** an unticked task 3 the correction makes wrong, and the order of appended tasks (AU3) |
| 5 | Route | `plan written` → `review.planning` (coverage bounded, in context) → `execute-now-or-hold` asks only when no approval is recorded → `change.execute` → `review.delivery` | Plan Review then Execute remediation, back to the originating Change Review (R108b) | M14, C2: the ordinary routes carry the ultimate return; holds |
| 6 | Commit | One commit per transition | One shared working commit until reliance (R133) | `tool:one-commit` (AU10, light) |

**Departures exercised:** D1, D3 and F2–F5 hold. D2 and F1 are provisional (AU5). F2 has an unrecorded knock-on (AU2).

## 5. Counts

**Checker.** `node bin/check-mapping.mjs change` at the start and after writing: **682 rows, 0 problems, 0 warnings.** `--strict`: **exit 1, 23 problems**, identical before and after. All are `action:change.execute/step:*` placeholders R225–R235 and R237–R248 (A2).

| Destination | Rows | Destination | Rows |
|---|---|---|---|
| `action:change.write` | 84 | `information` | 13 |
| `action:change.execute` | 24 | `preamble` | 29 |
| `action:review.dispose` | 18 | `rule` | 140 |
| `action:review.planning` | 16 | `fact` | 1 |
| `action:change.propose`, `idea.propose-sequence`, `review.delivery` | 1 each | `left-to` | 35 |
| `command` | 23 | `out-of-scope` | 158 |
| `routing-layer` | 25 | `superseded` | 64 |
| `tool` | 49 | | |

**Own counts.**

| Measure | Count |
|---|---|
| In-scope rows | 351 (43 groups) |
| Rows sampled (seed 20261028) | 36: 30 fully judged, 6 held |
| Misses: row lacks duty / wrong destination / statement loses duty | 0 / 0 / 0 |
| Held rows in other ledgers for `change.write`, uncited | 60 of 89 (planning 43 of 54, frame 17 of 35); 6 duties absent from every draft, plus 2 light (AU1) |
| Elements checked | 49 (29 change items, 20 rule additions) |
| Elements without support or contradicting their source | 1 (AU2); 3 light (L1–L3) |
| Group additions that reach no draft | 4 groups (G33–G36; AU4) |
| Conditions lost (§3) | 4: 1 medium (R138), 3 light (R44, R183, R198) |
| Open gaps found by replay | 2 (AU2, AU3) |

# Part 2. Compression assessment

## The independent 2b check

- **Draw.** Seed **20261029**, same generator, over the distiller's eligible set. The draw excludes:
  - decision rows R413–R421;
  - the two `review:` rows, R11 and R69i;
  - `out-of-scope:split` parents, and `§` and front-matter rows;
  - the distiller's 27 sampled rows.
- **Size.** 535 rows are eligible, 508 after the exclusion, and ceil(508/20) = **26** were drawn: R38 R41b R42g R53b R108b R116b R117b R122 R133 R147 R153 R166 R180 R191b R195 R203 R205 R221 R256 R261 R269 R272 R300 R360 R366 R385a.
- **Check.** Each row was read against its kit text and destination, and judged as if 2b were a separate sitting.

| Result | Rows |
|---|---|
| Destination right, statement complete | 24: R38 R42g R53b R108b R116b R117b R122 R147 R153 R166 R180 R195 R203 R205 R221 R256 R261 R269 R272 R300 R360 R366 R385a, R41b |
| Right, with a light note | 2: **R133**, which reads as `superseded` (AU10); **R191b**, `out-of-scope:execute set`, whose planning half survives as `evidence.least-elaborate-method` "Agent behaviour claims" (R156), though the owner-waiver option is stated only through observable-completion's "waived" |
| Misclassified | **0** |

**The distiller's own sample record** (`progress.md`, "Pass 2b sample") is complete:
- **Seed and generator:** seed 20261027, Mulberry32 with Fisher–Yates, 535 eligible, 27 rows. I re-drew it with `repro.mjs` and got the same 27 rows (27 of 27).
- **Corrections:** none in the sample. The judgment calls the converter named are recorded separately, with two re-pointings (R103a, R137) and their reasons.
- **The judgment calls the audit prompt names:**
  - the 17 `step:*` rows, labelled `plan-documentation`;
  - the 23 held execute rows (A2);
  - the 11 `preamble:open-items` rows, confirmed as A1 and drafted;
  - helper H11 (G10, left undeclared, as the prompt allowed);
  - support material and intent capabilities: looked for, and no row touches either.
- **Missing:** the planning held groups. The 2b–4b prompt did not name them and the pass 0 prompt misnumbered one.

## Is the distillation independent of the draft wording?

**Commit order.**

| Pass | Commit | Time |
|---|---|---|
| 2b | `eff1d3c` | 04:16 |
| 3 | `068fbc3` | 04:20 (350 lines) |
| 4a | `af740fb` | 10:48 |
| 4b | `00c0501` | 10:53 |

- The distillation was committed six and a half hours before any draft, and 4b changed no line of it. The draft therefore cannot have rewritten the groups after the fact.
- The short gaps (4 and 5 minutes) fit fast sequential generation. They neither prove nor rule out overlapping composition.

**The text.**
- G1–G8's statements are the action text nearly word for word. The progress note says this is by design, so a draft-shaped group would show up as a group that reads like the card rather than its rows.
- I tested that through G5 and G8 (the most cut) and the 5a sample. Each statement carries row conditions the card lacks:
  - in G5: `skip_specs` reassessment after every revision, "a marker alone is not proof", forward-only re-entry, equal or greater fidelity;
  - in G8: no scope packet, readiness before commit.
  - Every sampled row is kept.
- Where the card wins over the rows (G6's done-item criterion, G7's two-directional check), the Rows line or the mapping Note says so.

**Judgment.** The distillation was written from the rows, not from the draft. Its weakness is scope, not independence: it read only this workflow's ledger, plus the cross-ledger rows the prompts named (AU1).

## The 4a catalogue items drafted by the distiller

- **`open-items`.** Faithful to G40 and §6b. It is the right place for the derived lines ("a proposal and design newer than the specs and tasks"). Its start-step sentence is the one the action's Notes contradict (AU2).
- **`change`.**
  - Strong: it merges frame G49–G51 with this workflow's additions, and the specs entry's archive applicability and repeated-name rule are exact.
  - Its tasks entry is where AU1's six duties belong, and it lacks them. The item claims to be "restated here whole so the frame's partial item can retire", which makes the gap worse.
  - Location is unverified (L1).
- **Command `change.write`.**
  - Faithful to G32/planning G31, G34 and G36.
  - Its fresh-planner sentence is provisional (AU5).
  - The admission causes are carried. The transfer-checkpoint cause is not (AU4).
- **Overall.** The fields are as complete as the frame's 4a items. One material gap is inherited from pass 3.

## Thinning across the sitting

| Part (time order) | Finding rate | Rushed? |
|---|---|---|
| 2b | 0 misclassifications in 26 independent rows; two well-reasoned re-pointings | No |
| 3 | 351 rows grouped, no in-ledger miss in 36; **the cross-ledger held groups not taken up** (AU1); G33–G36 statements written "as drafted in the frame, with what the rows add" and never placed (AU4) | **Yes, at its edges.** The groups are full; the reach beyond the change ledger is thin, and was written 4 minutes after the 2b commit. |
| 4a | Fields complete; inherits AU1 | No |
| 4b | Rule sentences (last written) clean: every added paragraph traces, 3 light condition drops in 20 elements; one unrecorded knock-on (AU2) and one inaccurate mapping claim (AU4) | Light. The rule work shows no thinning. The two 4b defects are cross-checks against other files (schema §6b, the frame items). |

- The thinning is not at the end of the sitting.
- It sits where the work had to reach outside the files in hand: other ledgers, the schema rule a departure touches, and catalogue items owned by other workflows.
- A separate pass 3 sitting with the same prompt would plausibly have missed AU1 too. The planning audit's R810b query was addressed to "the change workflow's pass 3", and no prompt carried it forward.
- The distiller's after-commit self-check found part of AU1 (frame 878 and 1092). That is a good sign for the compressed shape, provided the remediation sitting is planned.

## Limits of the distiller's owner sheet

- It records no conflict, no drop and no counts.
- It does not see:
  - AU1 (it believes nothing material is dropped);
  - AU2 (it presents F2 as harmless);
  - AU3 (the forward-only gap);
  - AU4.
- D2, F1, Q1 and Q2 are overtaken by the owner's later direction, which appears only in the progress handoff.
- A5 notes that R69i is held but does not say what the follow-through touches. The places are:
  - `framework.md` lines 340 and 366;
  - `drafts/planning.md` lines 240, 301, 549 and 622;
  - `drafts/rules.md` `roadmap.relationship` lines 295 and 297, where the derived status reads "a change's origin entry";
  - `drafts/frame.md`'s `origin` entry and `templates/change-ledger/origin.md`.
- It also does not ask whether the origin entry retires or stays beside the front matter.
- Its departure, assumption and question entries are accurate and well reasoned. The rewritten sheet keeps every one.

## Comparison with the planning and frame audits

| Measure | Planning (5a, 2026-10-25) | Frame (5a, 2026-10-26) | Change (this audit, compressed) |
|---|---|---|---|
| Rows sampled / misses | 75 / 1 miss, 1 destination query | 98 / 9 questioned (4 destination, 5 content) | 36 / 0 |
| Separate 2b sample | 1 correction (planning 2b) | — | distiller 27 / 0; independent 26 / 0 misclassified, 2 light notes |
| Elements checked / unsupported / light | 84 / 2 / 3 | 74 / 0 (9 citing no group, all explained) / — | 49 / 1 / 3 |
| Conditions lost | 5 (2 medium, 3 light) | about 10 in 4 groups (G28, G17, G11, G10) | 4 in groups (1 medium, 3 light), plus AU1 (6 duties, material) |
| Findings needing the owner | — | AU1, AU2 (material) | AU2 (schema), AU3 (forward-only ledger), AU5 (pending direction) |

- Inside its own ledger, the compressed sitting is at or below the separate-sitting rates.
- The one material loss (AU1) is a cross-ledger scope miss of a kind that neither earlier audit could have met, since neither workflow inherited held groups.
- The frame's material findings (unusable result with no next step; packet contents) were design gaps. The change's AU2 and AU3 are of that kind.

## Verdict

**Keep, with named adjustments.**
- The trial produced work of the same quality as the separate sittings in every part the ledger can see, and the rule sentences written last are among the cleanest.
- The material miss (AU1) and the medium ones (AU2, AU4) come from reaching beyond the sitting's files, not from fatigue.

**Adjustments for review, execute and complete:**
1. The 2b–4b prompt lists, by group and row, every group the earlier distillations hold for the workflow's actions and items. Pass 3 cites or absorbs each one, and says which.
2. Pass 4b checks each departure from the card against the schema rules it touches (§6b's start step, §5's records) and records the knock-on.
3. Pass 3 or 4b places every "adds to another workflow's item" statement: either as an addendum (drafted where owner leave exists) or as a named held item in the mapping. It does not claim that Notes carry it.
4. The audit sitting keeps the cross-ledger check of §1.

**Remediation comes before the owner review of the drafts.** AU1 is material, and the tasks entry is about to be read as complete.

## Remediation list

| Id | Loss | Weight | Fix location | Who | Status |
|---|---|---|---|---|---|
| AU1 | Planning G29 and G33 and the frame's held `change.write` rows uncited. Lost: environment readiness, fast-feedback order, task structure, executor choices, no generic discovery tasks, "no behaviour change expected" and runs in the envelope | material | `distillation.md` G5 and G38 (cite by number, absorb); `drafts/change.md` tasks entry and `does-the-written-plan`; `drafts/change.mapping.md` | Claude Fable 5.1, high | fixed, remediation A `770b001` |
| AU2 | Re-entry start step: Notes vs preamble and §6b after F2 | medium | owner decision (schema §6b or the card type), then `drafts/change.md:81`, mapping F-list | owner, then Claude Fable 5.1, high | decided by the owner; applied, remediation C `49262ff` |
| AU3 | Unticked task made wrong by a revision; order of appended tasks | medium | owner decision, then `drafts/change.md` tasks entry and step 3; noted for the execute workflow | owner, then Claude Fable 5.1, high | decided by the owner; applied, remediation C `49262ff` |
| AU4 | G33–G36 additions in no draft (R138 rejection and exception; rehearsal setup failure blocks, merge conflicts report-only; transfer checkpoint) | medium | addenda to `drafts/frame.md` `plan-readiness` and `openspec-archive-rehearsal`, `drafts/planning.md` `admission`, with the owner's leave; else name them held in the mapping and fix its line 47 | Claude Opus 5.5, medium | fixed on the owner's leave (2026-10-27): the three sentences placed in `plan-readiness`, `openspec-archive-rehearsal` (`drafts/frame.md`) and `admission` (`drafts/planning.md`); held first in `a9b2ed6`, placed in remediation B's second commit `mapping(change): remediation B, owner decisions (AU4, AU10, Q3)` |
| AU5 | D2 and F1 overtaken by the owner's direction | medium | after the owner's word: `drafts/change.md` Notes and Command Definition, mapping D2, F1, Q1, Q2; contingency on `change.propose` and `idea.intent` (planning drafts, owner's leave) | Claude Fable 5.1, high | decided by the owner; applied, remediation C `49262ff` |
| AU6 | R44: authority to remove a delta; prior classification | light | `drafts/change.md` step 3 | Claude Opus 5.5, medium | fixed, in the re-entry paragraph beside "Revise the specs in place" (remediation C's placement); `a9b2ed6` |
| AU7 | R183: "universal tier", "a change to every group" | light | `drafts/rules.md` proportionate-tests "Cheap checks stay light" | Claude Opus 5.5, medium | fixed; `a9b2ed6` |
| AU8 | R198: setup checks are not scored observations | light | `drafts/rules.md` experiments "Check the scored route" | Claude Opus 5.5, medium | fixed; `a9b2ed6` |
| AU9 | Drafts folder unverified under OpenSpec 1.8.0 validate and archive | light | a Linux test as for the front matter; result in STATUS | Claude Opus 5.5, medium | tested in `a9b2ed6`: accepted by OpenSpec 1.14.1 (pinned) and 1.8.0; finding in `STATUS.md` and for-owner Q3; Q3 decided yes by the owner (2026-10-27) |
| AU10 | R121 and R133 kind `tool:` where the design supersedes | light | ledger Notes or kind (`superseded`, schema §7) | Claude Opus 5.5, low | Note extended in `a9b2ed6`; then re-pointed to `superseded:M4` on the owner's word (2026-10-27), remediation B's second commit |
| AU11 | R69i follow-through not scoped | medium (owner) | owner question; one propagation sitting across `framework.md`, the planning and frame drafts, `roadmap.relationship` and `templates/` | owner, then Claude Fable 5.1, high | closed (owner, 2026-10-27): overtaken by Q5, the origin entry stays and the proposal stays pure OpenSpec; the follow-through was the origin template's properties, applied the same day |
| AU12 | The checker cannot see other ledgers' held rows (why AU1 went unflagged) | tooling | `bin/check-mapping.mjs`: list rows in other ledgers whose destination is an action or item this workflow drafts, and are not cited in its distillation | Claude Opus 5.5, medium | built (2026-10-27): warnings for action destinations, ranges read; information items left out because two workflows draft `change`; first run lists 26 planning rows |

`launch-prompt-remediation.md` covers AU1, AU4 (the held-in-mapping branch unless leave is given), AU6–AU10 and, once the owner has answered, AU2, AU3 and AU5.
