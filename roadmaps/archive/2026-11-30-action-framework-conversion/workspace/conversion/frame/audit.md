# Audit: frame (pass 5a)

Converter, Claude Opus 5.5, 2026-10-26. The kit is read-only at `main@fdc4dc43` (verified: HEAD `fdc4dc43`, only `dist/` untracked). Nothing was changed except this file, the pass 5a row and handoff in `progress.md`, and `launch-prompt-distiller-5b.md`. Each finding has an id (AU1 to AU17), and "For pass 5b" lists them once, ordered by how much they change the drafts.

## 1. Coverage, ledger to source

**Method.**
- **Kit text.** Taken with `readSources` from `bin/lib/sources.mjs` (2,294 items), so each locator resolves to the paragraph the checker sees.
- **Automatic cut test.** For every one of the 812 grouped rows: is the statement's word sequence a subsequence of the kit paragraph's words? Result: 765 rows pass and 47 do not.
  - Most of the 47 are whole-file rows that summarise rather than cut: the yaml items R325–R327 and R336–R347, the compatibility json R330, and the helper scripts R394–R409. These are summaries by design, not errors.
  - Every other miss was read by hand.
- **Sample of one in ten.** Python `random.Random(20261026)`, applied to the 812 grouped rows (destination kind action, rule, fact, information, command, profile or preamble).
  - Rows are grouped by source file, 36 files sorted by path. Each file gets k = max(1, round(n/10)) rows, using Python's `round`.
  - This gives 95 rows. R311–R313 are added, for 98 in all.
- **Sample of one in four.** `random.Random(20261030)`, applied to the 54 `4c:` rows whose destination starts with `action:review.plan` or `action:review.delivery`.
  - Rows are grouped by destination step, with k = max(1, round(n/4)), giving 14 rows.
  - All of them were also checked: the seven `read-delivery` rows, R1834, and the 51 rows that were review rows before 4c.

**Counts.**

| Set | Rows | Confirmed | Questioned |
|---|---|---|---|
| One in ten, plus R311–R313 | 98 | 89 | 9 |
| One in four, `4c:` rows | 14 | 14 | 0 |
| `read-delivery` rows and R1834 (targeted) | 8 | 6 | 2 |

**The 9 questioned rows in the one-in-ten sample:**
- **R1302, R1337, R1395, R1402: destination.** These are four of the 26 rows in AU10.
- **R1469b** (`openspec-update-change/SKILL.md` ¶61).
  - Kit: "point to `$openspec-apply-change (Codex) or /openspec-apply-change (other agents)`".
  - Ledger: "point to the apply workflow".
  - Reading: this is a rewording, not a cut.
- **R1740b** (governed-review spec, Stage 2 entry paths).
  - Kit: "eligible human Feedback, Direction, comments, or review requests … send the input directly to Stage 2 under its original source and qualified authority".
  - Ledger: drops "eligible" and turns the clause into a passive sentence.
  - Reading: "eligible" is a condition.
- **R1850b** (governed-review spec, isolation question).
  - Kit: "no plan, Direction or question-free setting answers … stating local as the default only when the review role supplies a pair … The owner SHALL NOT choose the local mechanism".
  - Ledger: "nothing answers", and the last two clauses are missing.
  - Reading: this is a paraphrase. The external branch is `superseded:M7`, but the two dropped clauses are not.
- **R1890b** (governed-work, "Owner controls post-execution feedback handling").
  - Kit: "retain every consequential decision and authority expansion … when an exact bounded correction is already covered by qualified presiding-workflow authority".
  - Ledger: drops "and authority expansion", "exact" and "by qualified presiding-workflow authority".
  - Reading: all three are conditions (AU5). The same paragraph's R1890a also drops "agent" and "then", which is trivial.
- **R1901a** (governed-work, plain language).
  - Kit: "including brief messages", followed by a list of triggers ("substantial reasoning, a recommendation, decision, review, plan or roadmap preview, handoff, Explore conclusion, or other consequential communication") and the exact question to ask.
  - Ledger: collapses this to "before consequential communication the producer asks whether it can be simpler".
  - Reading: this is a summary, not a cut.

Two more rows have trivial word drops and are counted as confirmed: R1779b ("already-decided" becomes "decided") and R1877a ("governed-skill phase" becomes "governed phase").

**Rows pass 4c re-pointed: §13 "gate reviews are actions".**
- All 14 sampled rows sit where the work happens:
  - `review-delivery`: R1285, R1301, R1309, R1310, R1320, R1321, R1330, R1340, R1359, R1361;
  - `read-delivery`: R1306, R1350;
  - `review-plan`: R1730a;
  - `execute-now-or-hold`: R1730b.
- The seven `read-delivery` rows:
  - **R1306, R1307, R1323, R1350, R1351** each describe what is read (the delta specs, each requirement with its delta section, the RENAMED baseline in the main spec, the design file, and the design's key decisions). Confirmed.
  - **R1299** ("Report complete vs total tasks from `progress`") is what is read. But its Note and G63 say `read-delivery` reads `plan.progress`, and the drafted fact names only `change.execute` as its reader (AU4). Questioned.
  - **R1835** joins two duties: "establish the approved documentation baseline" (what is read) and "verify that every action and owner-consumer relationship was delivered" (a criterion). The Note says the second half belongs to `review-delivery`, and G63's `review-delivery` reading carries it, but no row there does (AU11). Questioned.
- **R1834** ("apply applicable Documentation requirements to the actual planning artifacts"): `review-plan` is a defensible choice, since specs and tasks are the artifacts written last.
  - The Note and G62 give the proposal and design half to `review-chain`, but no row carries that half there (AU12, optional).
  - Confirmed.

**Self-check sentences against the 51 former review rows.**
- `framework.md` `change.write › review-plan-fidelity` checks that specs and tasks carry the proposal and design, that every done item has a proof, that each task is observable and followable, and that the drafted documents are complete.
- `change.execute › verify-units` checks one returned unit against its task and its named proof before the tick.
- None of the 51 rows belongs on either self-check:
  - The 5 plan rows (R732, R1730a, R1774b, R1833, R1834) are named Plan Review or planning-target review duties: the documentation plan, the proof obligations for the whole plan or the affected part, prospective versus actual artifacts.
  - The 46 delivery rows are the verify skill's whole-delivery checks or Change Review requirements.
- R725b ("Compare the delivered document with the draft and record material divergences") is the one borderline row. `verify-units` checks "documentation as the plan writes them" for each unit, but the kit sentence is a delivery-level comparison, so `review-delivery` stands.

## 2. Coverage, drafts to ledger

**Method.** Every row of `drafts/frame.mapping.md` was checked against the groups it cites and the ledger rows those groups contain. Scripts: `map.py` and `carry.py`. The second compares each group's surviving statement with `drafts/frame.md` sentence by sentence, using five-word windows, and every low score was read by hand.

**Counts.**
- 74 mapped elements. Every element of `drafts/frame.md` appears.
- Elements citing no group: 9. Each is explained in the mapping:
  - the Applies values (copied from the planning drafts, or the framework value);
  - `blocked-route` Status and Kit source (layout, A10);
  - batching (no frame item);
  - `change` Category, Location and Entries (`framework.md`);
  - `project.context` Observed by (T4);
  - `reviewer-dispatch` "who invokes it" (schema §6a).
- Every group from G6 to G61 is cited.
- All 812 grouped rows appear in the distillation, with no duplicates and none missing. The 17 `change.write/step:*` rows (R707–R736) only looked missing because of a parsing quirk.
- In every group, the destination of each row matches the group's destination.

**Cited rows whose destination is not the element's.** Five citations, all but one disclosed in the mapping:
- `review.isolation` cites R1749 and R1864 (`rule:review.rigor`), labelled "coverage classes, under `review.rigor`".
- `plan.progress` and `openspec-apply-instructions` cite R1158 (`left-to:openspec`), labelled "the CLI command".
- `git-changes` cites R393 (`left-to:kit-mechanics`), labelled "the runtime that observes it today".
- `recovery.bounded` cites the range "R414–R417a". The range takes in R417, the split parent (`out-of-scope:split`), which is not disclosed (AU16).
- The "missing" ids under `admission`, `openspec-show` and `plan-readiness` (R2c, R4c, R84c, R524c, R538a, R561b) are rows of the planning ledger, cited as "planning:". They are not frame rows.

**Group statements the drafts do not carry.**
- **G17 (`owner.requests`).** The distillation says "execution at `change.write`'s stop". `drafts/frame.md` (owner.requests addendum) and the mapping say `review.plan`'s `execute-now-or-hold`. The draft is right and the distillation was not updated in 4c (AU13).
- Every other low score is a framing phrase in the distillation ("As declared …", "The rows add nothing beyond the definition") or a pass annotation ("4b: a helper to build"). None is content.

**The 20 addenda against their frame groups.**
- Each addendum's Statement is the group's surviving statement with only "Adds to planning G<n>" cut, and each names its frame group.
- The three condition clauses are handled in two different ways (AU7).

## 3. Dedup against §8 rule 4 (conditions lost)

**Method.**
- `cond2.py` split every absorbed row of G6–G61 into clauses and kept those with a condition marker (unless, only, except, never, not, no, until, before, after, without, within, if, when, otherwise, but, even).
- It flagged a clause when 45% or more of its content words appear nowhere in the group, its catalogue-additions entry or its drafts item. That gave 175 flags.
- Each flag was read against the Cut line:
  - G35–G48 (facts and commands): most flags are helper mechanics that the Cut line or the helper itself covers, or that are `left-to:kit-mechanics`. Every flag in the other groups was read in full.
- G62 and G63 were compared with G2 and G3 before 4c (`git show 3707fc1^:conversion/frame/distillation.md`).

**Conditions dropped with no Cut line explaining them.**
- **G28 `review.isolation` (AU3).**
  - R1755a: "an effectively new later delivery is isolated only after the owner's yes". The draft allows a further isolated review only for "a plan correction" marked effectively new, so an effectively new delivery is never isolated. D1 covers only the first delivery.
  - R1743: "unless the owner … asks for an in-context review". Only the external half is cut (M7).
  - R1743: "dispatched from the session where the owner asked" becomes "dispatched from the planning session". This is an alteration that F1 records as an addition. The two agree only if the owner always asks in the planning session.
- **G17 `owner.requests` (AU5).** R1890b: "authority expansion", "exact" and "qualified presiding-workflow authority" are dropped. The draft says "never asked for a redundant approval when a bounded correction is already covered".
- **G11 `evidence.validate-relative-to-claim` (AU6).** Three cases from the verify skill are not stated:
  - R1298: task tracking configured but `tasks` empty means Task Completion is not verified. The list names "unreadable … tracking files", not empty ones.
  - R1290: a change that only removes or renames has its correctness checks marked not applicable. The same row also excludes not-applicable checks from "the archive-readiness assessment", and G11 keeps only "skipped-check counts".
  - R1356: when the design is absent, the task-only case stays limited to task completion.
  - The Cut line removes only check names, cell formats and the warning count.
- **G10 `evidence.reuse-truthfully` (AU8).** R1900: "When a first plan relies on earlier governed-work evidence" becomes "When a plan relies on an earlier change's evidence". This widens the rule from first plans to all plans, and nothing records why.

**The three condition-clause addenda (AU7).**
- `planning.minimum-sufficiency` (G21) keeps its clause in the Statement text: "For work that can change system structure …".
- `evidence.validate-relative-to-claim` (G11: "for every review and verification") and `recovery.bounded` (G25: "as the complete rule for every failing attempt during authorized work (…)") have their clauses only in the intro line, "Addendum to … these sentences add to its Statement, …".
- When an addendum is merged into the planning Statement, the intro line is the line most likely to be dropped, and the scope goes with it.
- The clauses survived the drafting, but in an exposed place.

**G62 and G63 compared with G2 and G3 before 4c.** Every condition survived:
- whole versus bounded (planned proofs in G62; task proofs in G63, now "coverage settled at `read-plan`" and "at `read-delivery`");
- "never marked passed" (G62 `review-plan`);
- "never inferred complete" (G63 `review-delivery`);
- "not applicable, not unverified" for a change that only removes or renames (G63);
- "intentional omissions … never invented to obtain a clean report" (G63);
- the execution-approval conditions (C2 "only if no execution approval is recorded for this meaning", feedback never recorded as acceptance, the two authorities kept distinct).

The documentation-baseline clause moved from the criteria to `read-delivery`, and its "verify every relationship delivered" half stayed in the criteria. That half has no row (AU11). The `tasks-done` reading was rewritten correctly ("once every `verify-units` line is pass or corrected").

**Flags read and found covered** (sample): R704 (cut: CLI-instruction sections), R85b and R569b (G12 list), R693, R998b, R1661, R1946 (cut: proposal fields), R483 (cut: worktree mechanics, `for-owner` drop), R438 (cut: `evidence.experiments`), R1732a (G26: "never scope"), R563, R2012, R444 (findings.md retired, M4), R1724, R1843, R1447c (cut, M9), R226 and the re-read rows in G56, R622, R287, R1980 (the upstream-version reassessment is carried by `planning.compose-existing`).

## 4. Replay

**Request.** An owner-approved change at Focused rigor. Its first plan review is isolated, `reviewer-dispatch` returns drafts with format problems, and the review finds one bounded tasks finding. The finding is corrected and re-reviewed in context. Then come execution, the isolated first delivery review, and completion.

| # | Point in the chain | Drafts | Kit at `fdc4dc43` | Covered by |
|---|---|---|---|---|
| 1 | `change.write` writes the plan; `review-plan-fidelity` self-check; route `plan written` → `review.plan` | `plan-readiness` runs before the commit and again for `read-plan` | Change Update; Plan Review Preflight | M14 |
| 2 | `read-plan` settles coverage `new` and rigor Focused, as the review entry's first line | G52: the first section also records the round, the isolation and the reviewer selection | Preflight classification | M14; register (review entry, review-design D2) |
| 3 | `review.isolation` says isolate (first plan review above Verification) | Same rule for both reviews; never asks the owner | Plan Review: isolated only for `new` at Focused or above (R1753) | C1 (owner 2026-10-25); D1 for delivery; F1 |
| 4 | The tool calls `reviewer-dispatch` once for `review-chain` and `review-plan` | "The action's consecutive review steps are one batch (invariant 14), so one dispatch serves them all" | One isolated Stage 1 per target and baseline (R1761) | Follows from schema §3 "Batches and interruption" plus R1761 and adds no design. The batch rule is §3's, not invariant 14's, which gives only the stop point (AU9). |
| 5 | The packet | Contract, identity block, owner feedback verbatim; no summaries | Frozen packet with the Stage 1 contract | **Not covered (AU2).** `review.worker` `read-product` is "Blocked if: the packet lacks a product, a reference or the criteria", and its Notes say the calling step passes references, criteria and rigor. The drafted packet carries no criteria, references or rigor. |
| 6 | Drafts return with format problems | Warnings plus a validation report; the helper inserts the usable-or-unusable text; the decision and reason go in the first section | Usable: limitations. Unusable: external handoff (R311–R313) | O1/A8 for "usable". **Not covered (AU1)** for "unusable": the external handoff is `superseded:M7`, and no draft says what the review steps then do. Retry, follow-up and substitution are all forbidden, `review.plan`'s review steps have no `Blocked if`, and the preamble's blocked causes list neither an unusable result nor an inadmissible post-check or refused dispatch (R1845, R1856 "admit no partial result"). Schema §3 offers `Blocked if: (the worker returned nothing usable)` as the hook. |
| 7 | One `open` line (tasks) | Invariant 14: the findings route leaves before `execute-now-or-hold` | Plan Review Stage 2 disposes in the presiding session | M14 (review-design D5), D2 |
| 8 | `review.dispose` accepts; reach plan, class fidelity, coverage bounded; route `correct plan` → `change.write` | `review.correction-routing` (G26, G27) | Stage 2 classes and dispositions | D2; M9 |
| 9 | `change.write` re-enters at the step reached; `review-plan-fidelity`; back to `review.plan` | Coverage `bounded`; `review.isolation`: correction rounds reviewed in context; `reviewer-dispatch` would refuse `bounded` anyway | Every automatic correction return reviewed context-integrated (R1753) | Matches the kit |
| 10 | `execute-now-or-hold` | Asked, since no approval is recorded for this meaning; the approval persists through fidelity and bounded corrections | Execute or plan-only after the plan review | C2 |
| 11 | `change.execute` › `verify-units` per unit; tick; evidence entry | Self-check, never isolated; `plan.progress` pasted by the command (C3) | Apply skill per-task verification | M14, C3 |
| 12 | `tasks done` → `review.delivery`; `read-delivery` | G63 says `read-delivery` reads `plan.progress`; the fact and helper serve `change.execute` only | Verify skill reads apply instructions | **Not covered (AU4)**: reader mismatch |
| 13 | Isolated first delivery review (Focused) | `stage-1-change-review` key, planner role | Isolated first delivery always (R1755a) | D1 |
| 14 | `review-delivery` findings | Line format: claim, evidence, confidence, remedy, surface | Verify report: dimensions, severity, file:line, recommendations | `dropped:severity grades` (owner, review-design §4); M14. The kit's report-format rows still sit on `change.execute`'s record (AU10). |
| 15 | `delivery passed` → `change.complete` | Acceptance is the one ask there | Change Complete | M14 |

**Observations on `framework.md`.** These need no 5b edit (the owner's file and the held workflows) and are listed for the for-owner sheet (AU17):
- (a) `change.execute`'s Purpose still says "goes to review.plan.dispose".
- (b) `review.worker › inspect-and-challenge` asks for "a stable label" on each finding, where D3 replaces labels with numbered lines.
- (c) `review.worker` says "at most one isolated review per product and baseline", while one dispatch serves `review-chain` and `review-plan`, which review different products. The kit's rule is per target (R1761).
- (d) G62 says the actual-artifact check applies under `docs.quality` and `planning.protected-meaning`, with the proposal and design half at `review-chain`. Neither `review-plan`'s nor `review-chain`'s Ref names those two rules.
- (e) `can-the-plan-be` sends a plan that cannot be followed down the findings route, while G3's reading and the nine `change.execute/route:blocked` rows say the blocked route (T6).

## 5. Vocabulary and stale names

**Method.** `grep -n` was run over the five files for the nine patterns, and over `drafts/frame.md` and `drafts/frame.mapping.md` for the kit workflow names.

**Hits for the nine patterns:**

| File | Line | Content | Status |
|---|---|---|---|
| `distillation.md` | 56 | G62 preamble ("`change.write`'s plan Review") | expected |
| `distillation.md` | 63 | G63 preamble ("`change.execute`'s delivery Review") | expected |
| `for-owner.md` | 10 | C2 (`review.plan.dispose`) | expected |
| `for-owner.md` | 28 | A6 ("the plan Review, the delivery Review") | expected |
| `for-owner.md` | 34 | A12 (`review.plan.dispose`, `review.delivery.dispose`, `what-does-the-delivery`, `change-ledger.finding`) | history. Expected under the "pass 2c departure line" wording; it is the A12 summary of the 26 corrected Notes. |
| `for-owner.md` | 122 | counts section (`change.write`'s plan Review) | expected |

**Not caught by the literal patterns.** `distillation.md:162` (G17) has "execution at `change.write`'s stop". The backtick between `change.write` and `'s stop` defeats the pattern. This is a real stale name, not history (AU13).

**Kit workflow names.**
- `drafts/frame.md`: 0 hits for Change Initiate, Plan Review, Change Update, Change Review, Change Complete, Preflight, Stage 1 or Stage 2. The configuration keys `stage-1-plan-review` and `stage-1-change-review` appear only in `model-roles`, `planner` and `reviewer`.
- `drafts/frame.mapping.md`: 3 hits (lines 27, 40, 43), each in a note on what was cut or replaced ("'Stage 1' replaced by 'review'", "'Preflight' and 'Stage 1' as phases cut", "'Execute to Plan Review, Plan Review to the owner' cut"). These are history and acceptable.

## 6. Counts

`node bin/check-mapping.mjs frame`:

```
2547 rows
  action:change.complete: 17
  action:change.execute: 49
  action:change.propose: 23
  action:change.write: 35
  action:execute.worker: 4
  action:review.delivery: 46
  action:review.plan: 8
  command: 192
  dropped: 14
  fact: 40
  information: 45
  left-to: 551
  out-of-scope: 513
  preamble: 21
  profile: 8
  routing-layer: 213
  rule: 324
  superseded: 412
  tool: 32
0 problems
exit 0
```

`node bin/check-mapping.mjs frame --strict`:

```
2547 rows
  action:change.complete: 17
  action:change.execute: 49
  action:change.propose: 23
  action:change.write: 35
  action:execute.worker: 4
  action:review.delivery: 46
  action:review.plan: 8
  command: 192
  dropped: 14
  fact: 40
  information: 45
  left-to: 551
  out-of-scope: 513
  preamble: 21
  profile: 8
  routing-layer: 213
  rule: 324
  superseded: 412
  tool: 32
27 problems:
 - R475b: step placeholder * must be a label before --strict
 - R707: step placeholder * must be a label before --strict
 - R708: step placeholder * must be a label before --strict
 - R709: step placeholder * must be a label before --strict
 - R710: step placeholder * must be a label before --strict
 - R711: step placeholder * must be a label before --strict
 - R712: step placeholder * must be a label before --strict
 - R714: step placeholder * must be a label before --strict
 - R715: step placeholder * must be a label before --strict
 - R716: step placeholder * must be a label before --strict
 - R717: step placeholder * must be a label before --strict
 - R718: step placeholder * must be a label before --strict
 - R719: step placeholder * must be a label before --strict
 - R721: step placeholder * must be a label before --strict
 - R722: step placeholder * must be a label before --strict
 - R724: step placeholder * must be a label before --strict
 - R734: step placeholder * must be a label before --strict
 - R736: step placeholder * must be a label before --strict
 - R1196: change.execute has no route "blocked" in the drafts (route slugs: delegate, tasks-done)
 - R1197: change.execute has no route "blocked" in the drafts (route slugs: delegate, tasks-done)
 - R1198: change.execute has no route "blocked" in the drafts (route slugs: delegate, tasks-done)
 - R1206: change.execute has no route "blocked" in the drafts (route slugs: delegate, tasks-done)
 - R1234: change.execute has no route "blocked" in the drafts (route slugs: delegate, tasks-done)
 - R1235: change.execute has no route "blocked" in the drafts (route slugs: delegate, tasks-done)
 - R1238: change.execute has no route "blocked" in the drafts (route slugs: delegate, tasks-done)
 - R1239: change.execute has no route "blocked" in the drafts (route slugs: delegate, tasks-done)
 - R2011b: change.execute has no route "blocked" in the drafts (route slugs: delegate, tasks-done)
exit 1
```

These match the expected results: non-strict gives 0 problems and 0 warnings; strict gives 27 problems, all on held rows (18 `step:*` placeholders, A5; 9 `route:blocked` rows, T6).

**Rows by destination kind:**

| Kind | Rows |
|---|---|
| left-to | 551 |
| out-of-scope | 513 |
| superseded | 412 |
| rule | 324 |
| routing-layer | 213 |
| command | 192 |
| action | 182 |
| information | 45 |
| fact | 40 |
| tool | 32 |
| preamble | 21 |
| dropped | 14 |
| profile | 8 |

- Grouped rows: 812. Groups: 63.
- `4c:` rows: 80. Of these, 54 point to `review.plan` (8) or `review.delivery` (46), and 26 had their Notes corrected. `2c:` rows: 110.
- **Count discrepancy (AU14).** Held action rows are 182, not the 185 that the pass 3 note and the 5a prompt give. Command rows are 192, not 189.
  - The difference is R311–R313, moved from G2 to G45 in pass 4b.
  - The distillation's Counts line ("after pass 4c: `change.write` 38") still uses pre-4b figures. The ledger has `change.write` 35, command 192 and held 182.

## For pass 5b

Ordered by how much each finding changes the drafts.

1. **AU1. An unusable or inadmissible isolated result has no next step.**
   - Where: `drafts/frame.md` `reviewer-dispatch` Effects; preamble `blocked-route`; `review.isolation`.
   - Kit: unusable goes to the external handoff (R313), and failure admits no partial result (R1845, R1856). Both are `superseded:M7`, and nothing replaces them.
   - Choose: a blocked cause (schema §3 `Blocked if`, the preamble list), an in-context review with the isolation recorded as a limitation, or an owner question. This probably needs the owner.
2. **AU2. The packet does not carry what `review.worker` needs.**
   - Where: `drafts/frame.md` `reviewer-dispatch` Definition (the packet).
   - The draft packet has the contract, identity block and owner feedback. `framework.md`'s `review.worker` needs the calling steps' criteria, the references and the rigor, and is blocked without the criteria.
   - Add them as structured fields taken from the action definition and the first section. They are not presiding-agent summaries, so the kit's exclusion still holds.
3. **AU3. `review.isolation` drops two kit conditions and rewords one** (G28: R1755a, R1743).
   - Dropped: an effectively new later delivery is isolated after the owner's yes; the owner may ask for an in-context review.
   - Reworded: "the session where the owner asked" becomes "the planning session".
   - Either restore them or add them to the Cut line with the reason. If the narrowing is intended, it becomes an owner-facing departure next to D1.
4. **AU4. `plan.progress` reader mismatch.**
   - G63's `read-delivery` reading and R1299's Note say `review.delivery` reads `plan.progress`. The fact (`Read by change.execute`), its Use and the helper (`run by change.execute's action command`) do not.
   - Either add `review.delivery` as a reader, with its command pasting the fact, or reword G63 and R1299 to "the tasks entry with its ticks", as `framework.md`'s `read-delivery` has it.
5. **AU5. `owner.requests` loses conditions** (G17, R1890b).
   - Lost: "and authority expansion", "exact" bounded correction, and "covered by qualified presiding-workflow authority".
   - Restore them in the ledger row and in the draft sentence.
6. **AU6. `evidence.validate-relative-to-claim` misses verify-skill cases** (G11).
   - Missing:
     - R1298: tracking configured but no tasks means not verified;
     - R1290: excluded from "the archive-readiness assessment" as well as from skipped-check counts, and a change that only removes or renames has its correctness checks not applicable;
     - R1356: the task-only case stays limited to task completion.
   - Add them, or cut each one with its reason.
7. **AU7. Condition clauses in the intro line.**
   - Where: the `evidence.validate-relative-to-claim` and `recovery.bounded` addenda.
   - Their scope clauses sit only in the "Addendum to …" meta line. `planning.minimum-sufficiency` keeps its clause in the Statement.
   - Move the two clauses into each Statement's first sentence, so a merge keeps them.
8. **AU8. `evidence.reuse-truthfully` widens "first plan" to "a plan"** (G10, R1900). Confirm this is intended and record it, or restore "first".
9. **AU9. `reviewer-dispatch` cites "invariant 14" for the batch rule.** The batch rule is schema §3 "Batches and interruption"; invariant 14 gives only the stop point. Fix the citation. The sentence itself follows and adds no design.
10. **AU10. 26 delivery-review report rows are still on `change.execute`.**
    - Rows: R1284, R1302, R1312, R1313, R1318, R1319, R1326, R1327, R1334, R1337, R1338, R1344, R1345, R1354, R1362, R1363, R1365, R1366, R1374, R1378, R1382, R1389, R1395, R1400, R1401, R1402. They are on `action:change.execute/record:change-ledger.review` in G3.
    - They are the verify skill's report (dimensions, finding text, file:line evidence, actionable recommendations), so they belong on the independent delivery review.
    - Re-point them to `action:review.delivery/record:change-ledger.review`. The 4c Notes of R1355 and R1367 already name that record. Then move them to G63 and update the counts.
11. **AU11. Split R1835.** "Establish the documentation baseline" stays at `read-delivery`, and "verify every relationship delivered" goes to `review-delivery`, where G63 already carries it with no row.
12. **AU12. R1834 (optional).** The half covering the proposal and design is assigned to `review-chain` in the Note and in G62, with no row there. Split the row or leave it as noted.
13. **AU13. Stale wording in distillation G17.** It says "execution at `change.write`'s stop"; it should say `review.plan`'s `execute-now-or-hold`, as in the draft and the mapping. Also extend the stale-name grep to allow a backtick before `'s`.
14. **AU14. Stale counts in the distillation.**
    - The Counts line should read: `change.write` 35 (not 38), command rows 192 (not 189), held action rows 182 (not 185). The difference is R311–R313 moving in 4b.
    - Keep the pass 3 history lines as they are.
15. **AU15. Ledger statements reworded rather than cut.** R1469b, R1740b, R1850b and R1901a, plus a trivial one in R1890a. Re-cut each from the kit text.
16. **AU16. Mapping range in `recovery.bounded`.** "R414–R417a" takes in the split parent R417. Write it as "R414–R416, R417a".
17. **AU17. Observations on `framework.md` for the for-owner sheet** (no 5b edit):
    - `change.execute`'s Purpose names `review.plan.dispose`;
    - `review.worker` asks for stable labels, against D3;
    - `review.worker` says "per product and baseline" where the kit says per target;
    - the Ref of `review-plan` and `review-chain` lacks `docs.quality` and `planning.protected-meaning`, which G62 names;
    - `can-the-plan-be` uses the findings route where G3 and T6 use the blocked route.
