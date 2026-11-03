# Handoff: the OSGK action mapping, frozen 2026-10-27

This workspace's design work stops here. It continues as an OSGK roadmap in the
kit repository (input draft: `docs/kit-roadmap-draft.md`), and the workspace
itself is imported into the kit as `openspec-kit2/`, non-normative and outside
the release payload (owner, 2026-10-27). This file is the
register of what is settled, what is drafted and what is still open, so the
roadmap can pick each item up without re-reading the sittings. Last commit
before the freeze: `407cea2` (remediation R2+R4 part 2).

## a. Settled, and where it lives

- **Action list and current cards:** `framework.md`, thirteen actions. Since A4a (2026-11) it holds the adopted rules, Facts, Commands, profiles and preamble and the planning, frame and change actions; the review, execute and complete actions keep their earlier cards until A4b.
- **Action schema:** `schema/action-schema.md` (step types including `review`, routes, records, invariants; a missing entry behind a Context contingency reads `same`, §6a; the whole procedure runs on every entry, §6b).
- **Method, roles and decision register:** `docs/mapping-brief.md` (§5 the actions and sources, §6 register M1–M16 rewritten in place, §9 passes with the compressed shape, §13 errata and owner corrections).
- **Review design:** `docs/review-design.md` (intent, principles, D1–D11a; superseded parts annotated).
- **Owner decisions, dated:** `STATUS.md` decision log; earlier `framework.md` history in `docs/framework-history.md`.
- **Rules:** `framework.md`'s Rules, adopted from `drafts/rules.md` (now `history/adopted-drafts/`) by A4a; mapping `history/adopted-drafts/rules.mapping.md`.
- **Records and their shape:** `templates/` (idea, research, idea-ledger, change-ledger; properties as `key: value` lines above the body) with one example per template and the runs under `templates/examples/`.
- **Principles:** `docs/principles.md` (15 settled: branch and worktree at execution).
- **Infrastructure needs:** `docs/infrastructure-requirements.md` (§3 rewritten to the current design 2026-10-27; §1, §2, §4 and "How they could be built" unchanged since 2026-10-20).
- **Evidence behind every draft:** `conversion/<workflow>/` (ledger, distillation, audit, for-owner sheet, progress) for planning, frame and change; `conversion/propagation/audit.md` for the propagation audit.
- **Later, not in the roadmap:** non-software outcomes through a core and domain packs, `docs/domain-packs.md`.

## b. Drafted and not drafted

Adopted into `framework.md` by A4a (2026-11). The files named below are now in `history/adopted-drafts/`, each with its mapping file:

- **Planning, five actions:** `idea.intent`, `idea.research`, `research.execute`, `idea.propose-sequence`, `change.propose` in `drafts/planning.md`, with the `idea`, `research` and `idea-ledger` Information items, the facts `idea.summary`, `project.inventory`, `project.context`, `project.spec-text`, `sequence.item-status`, the commands `project-context` and `sequence-status`, and the `planner` profile. Mapping: `drafts/planning.mapping.md`.
- **Frame:** `drafts/frame.md`: the preamble topics `blocked-route`, `context-rules`, `record-header`, `findings-route`, `how-to-work`, `how-to-read-a-step`; the `change-ledger` Information item; the facts `git.changes`, `plan.artifacts`, `plan.progress`; the Commands catalogue (`admission`, `branch-cleanup`, `git-changes`, `github-repository-policy`, `integrate`, `integrate-paths`, `model-roles`, `openspec-apply-instructions`, `openspec-archive-rehearsal`, `openspec-preflight`, `openspec-show`, `plan-readiness`, `reviewer-dispatch`, `session-launch`, `target-creation-check`, `worktree`); the profiles `worker`, `reviewer`, `user-selected`. Mapping: `drafts/frame.mapping.md`.
- **Change:** `change.write` in `drafts/change.md`, with the preamble topic `open-items`, the `change` Information item (one whole item since PA14) and the `change.write` command. Mapping: `drafts/change.mapping.md`.
- **Rules:** `drafts/rules.md` (above).

Not drafted (only `framework.md`'s cards exist):

- `review.planning`, `review.delivery`, `review.worker`, `review.dispose` (review workflow).
- `change.execute`, `execute.worker` (execute workflow).
- `change.complete` (complete workflow).
- The routing layer (`governance.routing`, `feedback.routing`, the `routing.*` rules) is held by decision (brief M8) and is a separate schema.

## c. Open items

Each item: what is open, where it is recorded, which roadmap item takes it (`docs/kit-roadmap-draft.md`). Numbered for reference; 43 items.

**Remediation R3 (deferred; scope from `conversion/propagation/launch-prompt-remediation-r2-r4.md` and the committed audit, `git show 3511abe:conversion/propagation/audit.md`, Part 5)**

1. **PA16.** Ten planning rows now at `review-sequence` and `review-meaning` (R140c, R143, R144, R480, R483, R484, R953, R975, R1001, R601c) sit in Part B G34/G36; move them to Part A groups, read each against the draft step, absorb any lost condition into `drafts/planning.md`, add the mapping rows; re-point R140b, R944, R983 from `write-sequence/isolation`. Recorded: audit PA16. Takes it: A2.
2. **PA17, the 26 AU12 rows.** Rows other ledgers send to `change.propose` that planning's distillation does not cite (24 from frame Part A G1, change R69d, R69g); they are the 26 warnings of `check-mapping planning`. Recorded: audit PA17; STATUS decision log 2026-10-27 ("agreed absent same"). Takes it: A2.
3. **PA18.** Rewrite planning distillation Part B's G28 and G34–G39 headings to the rows' current destinations, or move groups to Part A. Recorded: audit PA18. Takes it: A2.
4. **PA29.** Declare the record-header helper as a command (proposed id `record-header`, kind helper) in the frame additions and `drafts/frame.md`. Recorded: audit PA29. Takes it: A2. (PA28 is done, R1+R5.)
5. **The R3 launch prompt was never written.** Part 2 of R2+R4 was asked to write `conversion/propagation/launch-prompt-remediation-r3.md`; STATUS instead marks R3 deferred. Whoever runs R3 writes the prompt from the r2-r4 prompt and audit Part 5. Recorded: here. Takes it: A2. *(Added at closing.)*
6. **`conversion/propagation/audit-rerun.md`.** The audit session's second, uncommitted write, kept as reference only (`5681c81`); no one has compared it with `audit.md` for findings the committed audit lacks. Recorded: commit `5681c81`. Takes it: A2 (optional read). *(Added at closing.)*

**The owner's ledger direction (STATUS decision log, last entry, `09eaa63`)**

7. **`of:` on review lines.** Every review line names what it reviewed (entry numbers, or the artifact entry and version), so a helper can show any entry with its reviews, dispositions and supersessions beneath it. The same pattern for finding and disposition, blocker and its decision, report supersession, and acceptance reading evidence per done item. Takes it: A1 (review workflow pass 0), then C2 (the grouped view).
8. **`task` on evidence.** Evidence carries its task number as a property. Takes it: A1 (review and execute pass 0).
9. **Verify, not redo, on execution re-entry.** Work for a task with drafted evidence and no passing verification is verified, not redone. Takes it: A1 (execute pass 0), then B2 and C5.
10. **The verify-units fold question (owner).** Whether `verify-units`' result folds into its evidence entry as a Verification section (same run, same commit; invariant 14 and `review.dispose` then read it). Takes it: A3, decided before A1's execute drafting. *Answered 2026-11-02 (A3; STATUS decision log).*
11. **The review.md sentence.** `templates/change-ledger/review.md` line 33, "Class and reach (open lines, filled by review.dispose)", reads as an edit to a committed line; the disposition is written in `review.dispose`'s own entry. One-sentence fix. Takes it: A1 (review pass 0).

**Unanswered for-owner questions and unconfirmed defaults**

12. **A superseded sequence entry.** What becomes of the sequence entry when a correction leaves one item (rewritten, kept as history, removed). Recorded: `conversion/frame/for-owner.md`, Templates question 2 and "Pending you". Takes it: A3. *Answered 2026-11-02 (A3; STATUS decision log).*
13. **The idea-ledger review's `subject` value `meaning`:** keep it, or `proposal and design` as on the change ledger. Recorded: `conversion/frame/for-owner.md`, Propagation item 7 and "Pending you". Takes it: A3. *Answered 2026-11-02 (A3; STATUS decision log).*
14. **Named by a rule, declared by no Information item:** the evidence result vocabulary (supported, contradicted, inconclusive, superseded, `waived`, "not applicable" apart from "not verified", a permitted correction's change and reason); the origin entry's planning-only exception; the research plan's experiment gate record; a report source's date or version and the exploratory or confirmatory label; `review.dispose`'s disposition entry (no template). Recorded: `conversion/frame/for-owner.md`, "Named by a rule, declared by no Information item". Takes it: A1 (review, execute) and A4. *Shared-rule part done 2026-11 (A4a): see SR §5 of change `adopt-planning-frame-change-drafts`; the review and execute parts stay with A1.*
15. **Defaults the owner never confirmed** (each recommended, each reversible): the idea's feature/bug kind and likely owner left out, and no "proposed" item status (`conversion/planning/for-owner.md`, Drops); the launch confirmation setting as an install-time setting of `session-launch` (frame for-owner A1); `integrate-paths` not callable on its own and `build.coding` Applies `pasted` (`drafts/frame.mapping.md` Q2, Q6); the light change items R44, R183, R198 (`conversion/change/for-owner.md`). Takes it: A3. *Answered 2026-11-02 (A3; STATUS decision log).*
16. **Explorer profile.** Q6 of 2026-10-18, new profile or the planner at a stronger tier, still open. Recorded: `STATUS.md` "Open questions (asked 2026-10-18)". Takes it: A3. *(Added at closing.)* *Answered 2026-11-02 (A3; STATUS decision log).*
17. **Infrastructure open questions 1–3** (research revalidation or freshness; an idea's own integration approval; roadmap ledger placement). Likely overtaken by the decisions of 2026-10-25 to 27; confirm and close or answer. Recorded: `docs/infrastructure-requirements.md` "Open questions". Takes it: A3. *(Added at closing.)* *Answered 2026-11-02 (A3; STATUS decision log).*
18. **Conflict, for the owner: `blocked-route`.** Planning G80 returns through the blocked route "when one exact owner decision or one concrete blocker remains"; frame G55 says blocked is distinct from a stop where one named owner decision remains. Recorded: `drafts/frame.md` `blocked-route` Kit source. Takes it: A3. *Answered 2026-11-02 (A3; STATUS decision log).*
19. **Conflict, for the owner: `project.context`.** Planning forbids copying the context into any entry; the frame forbids verbatim copying unless the owner separately asks. Recorded: `drafts/planning.md` `project.context` Kit source. Takes it: A3. *Answered 2026-11-02 (A3; STATUS decision log).*
20. **Owner spot-read of the planning drafts**, open since 2026-10-25. Recorded: STATUS plan of record, planning row. Takes it: A3. *A3's Human Acceptance readings.*
21. **Owner review of the change drafts.** Recorded: STATUS plan of record, change row and "Next step". Takes it: A3. *A3's Human Acceptance readings.*

(The Change Initiate sheet, `conversion/change-initiate/for-owner.md`, is history: its C1 is settled by the two-layer overlap decision and its C2 by the publication policy at install.)

**bin/ (the owner's)**

22. **Stale `tick` comment**, `bin/lib/framework.mjs` line 61: says the body is protected and only completion marks change; the tasks entry now has two writers (unticked tasks the writer's). Recorded: STATUS "Next step"; audit PA4. Takes it: C1.
23. **Structured `when:` for Records conditions** (decision C; planning T5; audit PA26): until it exists, `framework.md`'s Records lines are edited by hand only, since a parse-then-serialize drops the bracketed conditions. The schema wording for `when:` is not written either. Takes it: C1 (parser), A4 (schema wording). *Schema wording done 2026-11 (A4a); the parser stays with C1.*
24. **A `Command` field on routes.** Route commands on any route (decision of 2026-10-26, night) need schema wording, parser and checker support; `plan-readiness` and `execution-stop` wait on it. Recorded: change for-owner T1; brief §13 2026-10-26; schema §11. Takes it: A4 (wording) and C1. *Schema wording and invariant done 2026-11 (A4a); parser and checker support stay with C1.*
25. **Remaining tooling notes:** `information:<record>.<entry>` not parseable (planning T1, frame T2); an answer prefix matching two Options (planning T6); group rows read from distillations, not Kit source (planning T7); actions have no Status or Kit source field (frame T7); round trip not byte-exact (frame T9); `Properties:` split on commas, no value syntax (frame T10, planning T4); `preamble:` resolved only through group rows (frame T11); Purpose rows cited by number (change T2). Recorded: the three for-owner sheets' Tooling sections. Takes it: C1 (check each against the code first; some may be fixed).

**Adoption and schema**

26. **Adopt the drafts into `framework.md`** (decision A): rules with Intent and Statement style, Facts, Commands, preamble, `change.write`'s `plan-documentation` step, the properties the drafts declare and `framework.md` does not. Recorded: STATUS plan of record; audit "For the owner" 2. Takes it: A4. *Done 2026-11 (A4a).*
27. **Schema wording the owner replaces:** audit PA10 (§4 the execution approval is `review.planning`'s, `review.dispose` stops only at the round limit; §6 drop `Context transition`; §6a and §10 retired names in examples; §8 route commands on any route) and the agent-wording drafts of 2026-10-26 in the schema and `framework.md`. Recorded: audit PA10; STATUS "Next step" ("In parallel, the owner replaces..."). Takes it: A4. *Done 2026-11 (A4a).*
28. **Read the infrastructure §3 rewrite.** R2+R4 part 1 rewrote `docs/infrastructure-requirements.md` §3 to the current design; the owner has not read it. Recorded: STATUS "Next step" item 1. Takes it: A3 (B3 and C2 then read it as their requirements). *A3's Human Acceptance readings.*

**Design weak points and remaining drafting**

29. **`change.write` must make no new decisions.** The brief (M1) and the `change.write` Purpose say it writes from the frozen proposal and design; but task decomposition, order and each task's proof are choices no owner approves. They are covered by `review-plan-fidelity` and `review.planning`'s judgments, not by approval. Whether that is enough, or what the design must fix in advance, is open. Recorded: brief M1; `drafts/change.md` Purpose; raised at closing. Takes it: A1 (`review.planning` drafting) and B5.
30. **Review workflow:** draft `review.planning`, `review.delivery`, `review.worker`, `review.dispose`, with `review.dispose`'s one route to the earliest reach, the `overtaken` resolution, the round limit, the coverage set on correction routes, the disposition entry and its template, and the `execution-stop` command on the routes reaching the plan or earlier. Recorded: STATUS plan of record and decision log 2026-10-26 (night), 2026-10-27. Takes it: A1.
31. **Execute workflow:** draft `change.execute`, `execute.worker`; absorb the 24 held rows (change strict 23, frame strict 1, R475b); the re-entry with a revised plan; check the kit's rows on stopping a run against `execution-stop`. Recorded: change for-owner A2; frame for-owner observations; STATUS decision log 2026-10-26. Takes it: A1.
32. **Complete workflow:** draft `change.complete` (acceptance as the one stop; the realized question read against derived statuses; pending success measures). Recorded: STATUS decision log 2026-10-25. Takes it: A1.
33. **Archive rehearsal ignores `drafts/`.** The kit's archive-rehearsal helper, when built for the design, must be checked to ignore a change's `drafts/` tree (OpenSpec itself does, 1.14.1 and 1.8.0). Recorded: STATUS decision log 2026-10-27 (AU9 finding and change Q3). Takes it: C4.
34. **`sequence-status` is a condition, not an option.** Derived item status is accepted only with a helper that shows each sequence's items, status and change. Recorded: STATUS decision log 2026-10-25; infrastructure §3.9. Takes it: C2.
35. **The three entry cases.** Third example run from a delivered change whose objective is corrected; one scenario per case per action; live runs. Recorded: STATUS decision log 2026-10-27 (AU2 entry). Takes it: B2.
36. **Method choice for the remaining workflows (owner).** Decided 2026-10-27: the full mapping method (compressed shape, three sittings per workflow, a row for every kit statement, an independent audit); a step is simplified only where an audit shows it added nothing; models per sitting type (method notes below). Takes it: A1.
37. **Design docs into the kit.** The whole workspace, provenance included, is imported into the kit as `openspec-kit2/`, non-normative and outside the release payload (`.openspec-kit/distribution.txt`) (owner, 2026-10-27). Takes it: A5, the bootstrap change and the roadmap's first item.
38. **Feasibility spike not run.** Git+Pi and Paseo spikes proposed 2026-10-20, never run. Recorded: `docs/infrastructure-requirements.md` "Feasibility spike". Takes it: B3, B6.
39. **The kit's roadmap and change-boundary standards** have not been checked against the roadmap draft's shape. Recorded: `docs/kit-roadmap-draft.md`. Takes it: the owner, before the draft enters the kit's planning workflow.
40. **The front end stays working (owner, 2026-10-27).** `bin/framework-server.mjs` becomes the permanent front end for configuring, reviewing and editing OSGK. Every item that moves what it reads keeps it working (`node bin/check-server.mjs`); the running service is repointed at the bootstrap; where its saves land inside the governed kit is open. Takes it: every item (standing), A5 (repoint), C9 (governed saves, payload, vendored libraries).
41. **Overlap routing for every scenario (owner, 2026-11-02, A3).** The owner disposes overlap with sequenced work at the objective (withdraw the new idea, nothing recorded; or split) and at the proposal (split, both updated; or the sequenced idea withdrawn and superseded). How a disposition is stated and carried to the other work, and routing that accounts for every scenario, including a change already written that a new idea then affects, are not drafted, nor what a superseded idea's withdrawn disposition records about what supersedes it. Recorded: STATUS decision log 2026-11-02 (4). Takes it: A6.
42. **Stops only where a step permits one (owner, 2026-11-02, A3 acceptance).** A step stops only where its `Stop` field permits. An owner decision or permission needed at any other step is not taken as a stop: the action re-routes it to `review.dispose` for disposition, and when it bears on protected meaning the disposition may need upstream corrections. This narrows the `blocked-route` sentence "when one owner decision or permission is all that remains, the action stops at its step", which A3 left as landed; reconcile it with the schema wording for which steps may stop (STATUS decision log 2026-11-02 (2)). Takes it: A4a. *Done 2026-11 (A4a): schema §4 and §6, `blocked-route`, `findings-route` and `owner.continue-or-stop`; at any other step the need is a blocker (owner, 2026-11-03).*
43. **Left by A4a (2026-11).** Recorded: `wording-sitting.md`, "Open points", and `plan-review.md`, round 1, in change `adopt-planning-frame-change-drafts` (archived with it). (a) `review.dispose`'s card may say in one sentence that it routes an owner need to the earliest action whose stop can ask it (schema §4), and where the resolution of a line routed to `idea.propose-sequence`'s single change path is recorded, since no review step runs there. Takes it: A1a (A6 for the routing side). (b) Template lines for the declarations item 14's shared-rule part added: `change-ledger/evidence.md` (result vocabulary; A1b), `change-ledger/origin.md` (planning-only exception), `research/plan.md` (experiment gate record), `research/report.md` (source date or version, exploratory or confirmatory label). A tasks template with a Documentation section, which the documentation-family improvement named, does not exist either; the documentation duties are in `change.write`'s `plan-documentation` and `write-specs-and-tasks` steps. Takes it: A1b and C1's template work. (c) `change.propose`'s Context reads `change-ledger` only; the §6a two-record form could serve a solution-layer line raised before the change exists. Takes it: C1, with the parser. (d) Schema §5's list of conditional records ("The three today") misses `change › drafts` and the `idea-ledger` review conditions, and the schema's opening paragraph still calls it a draft for the owner's review. Takes it: A4b, with the last adoption. (e) With the drafts retired, `bin/check-mapping.mjs` reads `framework.md` and skips its drafts-only checks (strict step and route resolution, tracing to ledger rows, cross-ledger citation warnings), so later edits to adopted items are not traced by any tool. Takes it: C1, or whoever next owns the mapping tool.

## d. Method notes for whoever continues

- **Checkers and expected results at the freeze** (run from the workspace root, `2>&1`):
  - `node bin/check-mapping.mjs planning` and `--strict`: 0 problems, 26 warnings (item 2).
  - `node bin/check-mapping.mjs frame`: 0 problems; `--strict`: 1 (R475b, held for `change.execute`).
  - `node bin/check-mapping.mjs change`: 0 problems; `--strict`: 23 (`change.execute/step:*`, held).
  - `framework.md`: `node --input-type=module -e "import {readFileSync} from 'fs'; import {parse,check} from './bin/lib/framework.mjs'; console.log(check(parse(readFileSync('framework.md','utf8'))).length)"` prints 0.
- **Agent-read text rule (#30, owner 2026-10-27).** Purpose, steps, routes, Records lines, rule Intent and Statement, catalogue Definition, Location, Write rules, Effects, entries and template bodies carry no dates, "(owner, …)" attributions, draft tags, decision or group ids, schema codes or "replaces/earlier" history. Provenance goes in Notes and Kit source; the `framework.md` check flags violations.
- **Method for the remaining workflows** (item 36, decided by the owner 2026-10-27: the full mapping method; a step is simplified only where an audit shows it added nothing):
  - *Full mapping method, chosen* (brief §9, compressed shape): 0–2a converter, 2b–4b distiller, audit and sheet by a fresh converter. Every kit statement gets a row and a destination; the audit can prove nothing was lost. Three sittings per workflow, nine in all, plus remediation. Models per sitting type: Fable 5.1 or Opus 5.5 at high effort for distiller and drafting work, Opus 5.5 at high effort for audits, Opus 5.5 at medium effort for converter, propagation and hygiene work.
  - *Cheaper path, not chosen:* draft each remaining workflow from `framework.md`'s card, the decision log and targeted reads of the kit sources in brief §5, one sitting each, then one owner read. Faster; loses the row-level proof, so a kit condition can drop unseen. The planning and change audits found the misses came from cross-workflow held rows, not fatigue, so a cheaper sitting should at least read the rows other ledgers hold for its actions (`check-mapping`'s AU12 warning lists them).
- **Ledger rules that still hold:** one commit per sitting; ledgers and distillations are evidence, the drafts are the reference; mark a row changed after an owner decision `prop:`; `framework.md` Records lines by hand only.
