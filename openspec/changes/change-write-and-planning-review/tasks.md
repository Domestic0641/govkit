# Tasks: `change.write` and `review.planning` with the acceptance preview (item C4)

Short names as in [`design.md`](design.md): **K**, **F**, **S**, **HA**, **TE**, **the base** (`1d08bc0d9`), **C3b**, **Sb**, **M3**, **the gaps**, **the marks**, **the lineage**, **T** and **R** (`~/.cache/osgk-work/c4-live/`). `<C>` is `openspec/changes/change-write-and-planning-review`. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- The design's decisions D1 to D15 are the specification. Anything they do not settle returns to the planner; it is not decided in place.
- "The checkers" means `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` (each `node K/bin/<name>.mjs`) and `node K/bin/trace.mjs check`. Each group ends with all of them reporting no failure, then one commit.
- Record each result in `<C>/evidence.md` under the number of its Automated Evidence or Live item ([`proposal.md`](proposal.md)).
- The effect envelope is [`design.md`](design.md), "Effect envelope". Write only under K and `<C>`. Commit no transcript, session file or raw run record; they stay in R.
- A changed sentence of F is traced in the same commit (D15). Behaviour the owner does not want is restored from the reference copies or the conversion ledgers, not rewritten.
- New helpers use Node built-ins only and K's refusal format (`<code> (<class>): <text>`), as the existing helpers do.

## 1. OpenSpec preflight runs in K (G7, G9)

Design D3 is the specification.

- [x] 1.1 Write `K/bin/lib/openspec.mjs` (the pinned version constant `1.14.1`, the CLI as `OSGK_OPENSPEC_CLI` or `openspec`, `status`, `list` and `instructions apply` wrappers that return data or the exact failure) and `K/bin/openspec-preflight.mjs` with `--bootstrap --change <name>` and `--change <name>` and `--json`. Add it to `K/install-manifest.txt` and to `COMMANDS` in `K/bin/osgk.mjs`. Proof: new cases in `check-actions` with a fake CLI script: a wrong version refuses naming both versions; bootstrap with an existing change folder refuses; ordinary returns `schemaName`, `artifactPaths` and `isPlanningComplete`; nothing is written in either mode (`git status --porcelain` unchanged). Depends on: none.
- [x] 1.2 `K/bin/worktree.mjs` `create` runs the bootstrap preflight before it prints `openspec new change <name>`, and does not print that line on failure (G7). `change.propose`'s `meaning written` route runs the ordinary preflight before its commit 1 and refuses `preflight-failed` with OpenSpec's lines kept (G9). Proof: `check-actions` cases for both, with the fake CLI; the existing `meaning written` cases still pass. Depends on: 1.1.
- [x] 1.3 Run the checkers. Commit this group.

## 2. Plan readiness and its rehearsal (open item 33)

Design D4 is the specification.

- [x] 2.1 Write `K/bin/lib/readiness.mjs` and `K/bin/plan-readiness.mjs <name> [--json]` with D4's checks 1 to 5, reading the approval commit through `approvalCommit` and the idea's done items through the idea ledger's `became` lineage on `ideas`. Add `Owner observes: <done item n>` to `K/templates/change/tasks.md` beside `Level:` and `Isolated:`. Add `plan-readiness` to `K/install-manifest.txt` and `COMMANDS`. Proof: `check-actions` cases on a scratch change: each failing check gives its one exact line and not ready; a complete plan is ready. Depends on: 1.1.
- [x] 2.2 Add D4's check 6, the archive rehearsal in a temporary copy of `openspec/` with `drafts/` excluded (validate `--strict`, archive `--yes`, scenario-name comparison for each `MODIFIED` requirement, copy removed afterwards; a setup failure is a failure; no deltas records "no deltas"). Proof (Automated Evidence 3): a scratch change with one `MODIFIED` delta that drops a scenario fails; one that repeats a scenario name fails; `skip_specs` with no deltas passes; a malformed Markdown file under `<change>/drafts/` gives the same result as without it; no temporary copy is left. Depends on: 2.1.
- [x] 2.3 Run the checkers. Commit this group.

## 3. `change.write` starts, with the lineage and the label (G4, G8)

Design D1 is the specification.

- [x] 3.1 Add `lineageOf(repo, target)` to `K/bin/lib/action-admission.mjs`. Make `labelCheck` accept either name of the lineage, and `plannerLookup` and `claimPlanner` look up and lock under the idea's name. Proof (Automated Evidence 7): `check-session`'s 50-start group gains the pairing of a change target with its idea's planner session (5 rounds by default; once with `OSGK_RACE_ROUNDS=50`, recorded): one winner each round, no lock left. The existing groups still pass. Depends on: none.
- [x] 3.2 Generalize `start` and `route()` in `K/bin/action.mjs` from an idea slug to a target (`idea <slug>` or `change <name>`), and make `prepare`, `admit`, `recordsRequire`, `openItems` and `factSlots` read a change target's records as D1 "The route side" says (the open items from the change ledger's dispositions addressing the action). Add `change.write` to `ACTIONS`, let `admit` accept the worktree of `change/<name>` for it, and write D1's admission in its order (`no-change`, `no-approval`, `preflight-failed`, `status-unreadable`, `wrong-checkout` naming the worktree). Admission rewrites the label to `target: change <name>`, `action: change.write`, keeping profile and stored state, and prints both labels. Proof: a `check-actions` case for each refusal, for the label move, and for a route run under a change label that commits the change's drafts; the existing idea-target cases still pass. Depends on: 1.1, 3.1.
- [x] 3.3 The start's run block prints the chain at the tip (`chainRead`), the schema artifact paths, `project.context` and, when tasks exist, `plan.progress`; the open items name a proposal or design newer than the tasks. Remove `change.write`'s list of what to read from its step `read-approved-meaning` (mark 1), keeping its judgment sentences, and from F's command entry the sentence that it commits "meaning written" (G4). No other sentence of `change.write` leaves its card. Proof: `check-actions` checks the printed block; `trace.mjs owner` no longer lists `change.write` `read-approved-meaning` 1. Depends on: 3.2.
- [x] 3.4 Run the checkers. Commit this group.

## 4. The route `plan written` checks readiness before the commit

Design D2 is the specification.

- [x] 4.1 Add the `beforeCommit` hook to `route()` in `K/bin/action.mjs`, run after the drafts are prepared and before any write. For `plan written`, refuse `meaning-edited` when the proposal or design is in the change set, run `plan-readiness`, refuse `plan-not-ready (retry-safe)` with each failure and "go back to write-plan", and on success commit with `Osgk-Readiness: ready; openspec <version>; <n> delta files rehearsed`. Keep every sentence of `write-plan` on the card; close the mark `write-plan 8–14` in `K/trace/table/actions.md` as satisfied by this refusal (D2). Proof (Automated Evidence 2): `check-actions` gives each readiness failure refused with nothing committed (HEAD and the index unchanged), and a ready plan committed with the trailer; a copy with the hook removed commits an unready plan, so the case fails. Depends on: 2.2, 3.2.
- [x] 4.2 Run the checkers. Commit this group.

## 5. The reviewer session and `reviewer-dispatch`

Design D6 and D7 are the specification.

- [x] 5.1 `session start --profile reviewer`: stop refusing it in `K/bin/session.mjs`; map the profile to provider `pi-reviewer` in one table in `K/bin/lib/session-adapter.mjs`; `verify` accepts `pi-reviewer` for this profile only; refuse `reviewer-provider-missing` from `paseo provider ls --json`; start with the packet as the first prompt (`--task-file`, no holding prompt) and write no request (`startEffects` skips `storeFor`); keep profile, target and starting session in Paseo's label copy; `session read` reports a reviewer from them and says so. Proof: `check-session` cases with the fake harness: the `run` call carries `--provider pi-reviewer` and the packet as its prompt; no request file exists; every other profile keeps `pi`; `verify` refuses `pi-reviewer` for a planner; a missing provider refuses with no start. Depends on: none.
- [x] 5.2 Write `K/bin/reviewer-dispatch.mjs <name>` (library in `K/bin/lib/`): the isolation decision from the drafted first line and the change ledger; the guards (coverage, round of at most three, one open dispatch per change and baseline in `dispatch.json` under the request root); the packet from structured fields only, in D6's six parts with the result markers, refusing a start without each part; the snapshot of D6 step 3. Add `reviewer-dispatch` to `K/install-manifest.txt` and `COMMANDS`. Proof (Automated Evidence 5): `check-session`'s new dispatch group: isolated, in context and `isolation-undecidable` each shown; round four refused; a second dispatch for the same baseline refused `reviewer-exists`; a failed attempt does not count; the packet holds no text outside its six parts. Depends on: 5.1.
- [x] 5.3 Add waiting (Paseo's status, the stall rule, the 60-minute limit, `--poll`), saving (the whole text log, the text between the markers), the post-check, the guarded-path flag and the close in D6's order, the validation of the result and the failure modes. Proof: the dispatch group: the fake harness's call log shows `result.md` written before the close call; a fake log with thinking text outside the markers and a result over 40 lines is collected whole and only between the markers; a log with no growth ends `review-stalled`; a moved HEAD, any ref, the index, status, the worktree list or local config gives inadmissible; no result, missing markers, blank and oversized give a technical failure with its class; a result with missing steps prints the usable-or-unusable decision; a tool call naming `~/.config/` is flagged; the containment limit is printed with every result. A copy that closes before saving fails the order case. Depends on: 5.2.
- [x] 5.4 Add `review.worker` to `ACTIONS`; `osgk review.worker` run by hand refuses `reviewer-only (stop)` naming `reviewer-dispatch`; the dispatch takes its `return` route on collection. Proof: `check-actions` case for the refusal; the dispatch group shows the `return` route taken. Depends on: 5.3.
- [x] 5.5 Run the checkers. Commit this group.

## 6. `review.planning`, its routes and the acceptance preview

Design D5, D8 and D9 are the specification.

- [x] 6.1 `osgk review.planning <name>`: D5's admission (no plan commit, `no-readiness`, `plan-moved`, `dirty-worktree` with this action's drafted review entry allowed) and run block (the chain at the plan commit, the readiness trailer, the earlier review and disposition entries, `review.coverage`, `idea.summary`). Remove the step's list of what to read (marks `read-plan` 1 and `idea.summary` 1.4). Keep `read-plan` sentences 3 to 5 on the card, rewording 4 (the readiness trailer) and 5 (the dispatch puts the aligned ideas into the packet) as D5 says. Proof (Automated Evidence 4): `check-actions` refusal cases, a second start with the drafted first line admitted, and the printed block; `trace.mjs owner` no longer lists these marks. Depends on: 4.1, 5.2.
- [x] 6.2 The routes `plan passed` and `hold`: refuse `lines-open`; read the change ledger's origin entry at the approval commit (its `authority` header and planning-only line); write `Osgk-Authority`; refuse `no-approval` when the approval commit or the origin entry is missing; print the acceptance preview from `tasks.md` at the reviewed commit (each task's number, result, `Proof:`, `Level:`, `Isolated:`; the `Owner observes:` items with their done items; the group shape). `plan passed` then stops `not-built` naming C5; `hold` ends "held until the owner starts it". Keep `execute-now-or-hold`'s line naming the three rules unchanged (F8). Proof: `check-actions` cases for both routes, the trailer and the preview's lines. Depends on: 6.1.
- [x] 6.3 The handoffs of D8: `meaning written` continues into `change.write` in this session (kind 1; the label moves; the start runs with the change's worktree as its place and prints "run the next commands from <worktree>"); `plan written` continues into `review.planning`; findings and blocked commit then stop `not-built` at `review.dispose`. A planner session elsewhere for the lineage takes the return route. Proof: one `check-actions` case per row of D8's table. Depends on: 3.2, 4.1, 6.2.
- [x] 6.4 Run the checkers. Commit this group.

## 7. The text, the examples and the trace

Design D10, D11 (the example), D14 and D15 are the specification.

- [x] 7.1 F: `change.write`, `review.planning`, `review.worker` Notes (D7), `change.propose` `write-meaning` (G11's rule), the `session` entry and the `reviewer` profile (D6), and the command entries `change.write`, `plan-readiness`, `openspec-preflight`, `openspec-archive-rehearsal`, `openspec-apply-instructions`, `reviewer-dispatch` (with D6's post-check and the empty allowlist) and `worktree` (no "Not built yet"; what K's helper does and does not do). Every changed sentence traced in `K/trace/table/`. Proof: `check-framework` and `trace.mjs check` pass; `trace.mjs owner` lists nothing under C4. Depends on: 6.3.
- [x] 7.2 S §6a (the built actions), HA's Paseo rows for the reviewer (`pi-reviewer`, no label store, the containment limit), TE's per-change approvals (this change's Paseo list and budget), and `K/README.md`'s file table. Revise a card's limit in `K/docs/card-weight.md` by that document's method only if a card passes it, recording the reason. Proof: each read against its decision, recorded in `<C>/evidence.md`; `check-framework` passes. Depends on: 7.1.
- [x] 7.3 F5: remove the four review entries of removed steps from `K/templates/examples/idea-ledger-run.md`, `idea-ledger/review.md` and `timeline.md`, renumber the run across the five files that cite it, and update `check-records`' section 9 expectations. Proof: `check-records` passes; `grep` finds none of M3's removed step names in `K/templates/examples/`. Depends on: none.
- [x] 7.4 Write `K/templates/examples/correction-run.md` (D11): the delivered `export-footnotes` change, its objective corrected, every entry each action writes on the way back down with its header, and one paragraph naming each B2 scenario. Proof: `check-records` parses every entry in it; the six scenario names of task 8.1 each appear once. Depends on: 7.3.
- [x] 7.5 Record in `<C>/evidence.md` the gaps' results of D10: G4, G7, G8, G9 and G11 settled with their commits; G10 and G14 returned to C6, G15 to R2a, and M3's F8 to C5, by name, for Change Complete's roadmap reconciliation. Proof: each row names its commit or destination. Depends on: 7.1.
- [x] 7.6 Run the checkers. Run `git diff 1d08bc0d9..HEAD --stat` and confirm it names only paths under K and `<C>` (Automated Evidence 8). Commit this group.

## 8. The B2 scenarios with no model

Design D11 and D13 are the specification.

- [x] 8.1 Add to `check-actions` the six scenarios `B2 change.propose case 1–3` and `B2 change.write case 1–3` on scratch repositories, staging case 2's disposition entries from `K/templates/change-ledger/review-disposition.md` (with `source: staged by the C4 test driver`) and case 3's newer record. Each checks what the start pastes (the open items, `overtaken` included, and the newer record named) and that a route touching only the pasted surfaces leaves every other record byte-identical. Proof (Automated Evidence 6): the six pass; a copy that drops the newer-record check fails case 3 on `change.write`. Depends on: 6.3.
- [x] 8.2 Run the checkers. Commit this group.

## 9. The live proof

Design D11 and D12 are the specification. Every test session uses the live-check pair, at most 24 in all.

- [x] 9.1 Write the driver and the briefs in `<C>/live-check/apparatus/` and `<C>/live-check/briefs/`: run (a)'s idea (needing no research hand-on), run (b)'s "plan only" idea, and run (c)'s staging (the two dispositions and the research report). The driver follows D12's run table: the save and restore of T's branches, the new planner session per run, the stop point (`paseo stop` once the named commit lands), the time limits, and the stop of the batch on a guarded-path flag. It runs only `osgk` commands in T and `paseo ls`, `inspect`, `logs` and `stop`, plays the owner from each brief's scripted replies, and records each row, the session count and each run's compaction observation in R. Proof: the no-model rehearsal on a scratch copy with Sb's fake harness passes every row, and a copy with the readiness hook removed fails the readiness row. Depends on: 8.1.
- [x] 9.2 First, the pinned CLI for sessions (D3, Execute escalation 1): in the `paseo run` call of `K/bin/lib/session-adapter.mjs`, pass `--env OSGK_OPENSPEC_CLI=<value>` when the caller has it set, and no `--env` otherwise; F's `session` entry says so. Proof: `check-session` cases with the fake harness for set and unset; all checkers pass; commit before the rebuild. Then readiness: with `OSGK_OPENSPEC_CLI` set to the runtime store's 1.14.1 copy in the driver's environment, rebuild T from K at the tip (`node K/bin/test-env.mjs build --replace`) with this change's overlay; `test-env check` passes, the guard included; `paseo provider ls` lists `pi` and `pi-reviewer` as available; the live-check pair resolves under both; T has no remote; the session count starts at zero; and the reviewer setup check: `reviewer-dispatch` in T on a fixed small packet returns the whole result between the markers, saved before the close, with the post-check passing and no flag (one session, counted). A failure here is a setup defect, fixed before any counted run. Also check, without a counted session where the reviewer setup check's session allows, that a planner session started in T answers 1.14.1 from `OSGK_OPENSPEC_CLI`. Proof: each item recorded in `<C>/evidence.md`. Depends on: 9.1.
- [x] 9.3 Live 1, run (a); save T's branches as D12 says; then Live 2, run (b), after a rebuild. Record each row of D12. Proof: the rows in `<C>/evidence.md`, with the commits and session references. Depends on: 9.2.
- [x] 9.4 Live 3, run (c): runs c1, c2 and c3 of D12's table, each after a restore (case 1's cells come from run (a)). Judge each cell by the roadmap's pass and fail criteria and record its compaction observation. Proof: the six cells in `<C>/evidence.md`. Depends on: 9.3.
- [ ] 9.5 Act on the results as the proposal's "What follows a result" says. A B2 failure in the re-entry handling returns to the planner for Change Update; any other failed row returns to the planner, unrepeated. Proof: every failure is either fixed through that route with its new run recorded, or returned by name. Depends on: 9.4.

## 10. The record for review and acceptance

- [ ] 10.1 Write the run record in `<C>/evidence.md`: the tip; T's commits; the commands; the pair asked for and observed for every session; the session count against 24; where R holds the raw records. Proof: each Live row has its session references and commits. Depends on: 9.5.
- [ ] 10.2 Write the summary for the owner at the head of `<C>/evidence.md`, in plain words: each Automated Evidence and Live result, and what to look at in T's Paseo session list (Human Acceptance 1). Proof: read against the proposal's Evidence and Acceptance Plan. Depends on: 10.1.
- [ ] 10.3 Run the checkers and `node .openspec-kit/bin/openspec-native.mjs validate change-write-and-planning-review --strict`; confirm the scope diff again. Commit. Proof: all pass, recorded. Depends on: 10.2.

## Documentation

Each documentation action of [`design.md`](design.md)'s Documentation Plan is a task above: F in 3.3, 4.1, 6.1, 6.2 and 7.1; S, HA, TE, `K/README.md` and `card-weight.md` in 7.2; the tasks template in 2.1; the examples in 7.3 and 7.4. No draft is applied from `drafts/`; each edit is bounded by its decision.
