# Design: `change.write` and `review.planning` with the acceptance preview (item C4)

Short names used in this change:

- **K** is `openspec-kit2/`. **F** is `K/framework.md`. **S** is `K/schema/action-schema.md`. **HA** is `K/docs/harness-adapters.md`. **TE** is `K/docs/test-environment.md`.
- **The base** is `main@1d08bc0d9`.
- **C3b**, **Sa**, **M3** and **Sb** are the archived changes `planning-action-commands`, `session-interface-paseo-adapter`, `adopt-outcome-cards` and `routes-that-start-sessions` under `openspec/changes/archive/`.
- **The gaps** are C3b's `design-gaps.md` entries G4, G7 to G11, G14 and G15.
- **The marks** are the five rows that `node K/bin/trace.mjs owner` lists under "C4".
- **T** is the test checkout `~/Dev/paseo-remote-exec-v2` (Paseo project `paseo-remote-exec-v2`). **R** is `~/.cache/osgk-work/c4-live/`, where raw run records stay.
- **The lineage** of a change is the change and the idea its change-ledger origin entry names.

## Context

C3b built four planning action commands, Sa the session interface, M3 the outcome cards, and Sb the routes that start sessions. A change can now reach "meaning written", and then stops: `change.propose`'s route prints `not-built (stop): osgk change.write is not built yet`. Nothing writes, checks or reviews a plan. `session start --profile reviewer` refuses with "not built yet (C4)" (`K/bin/session.mjs`). The roadmap's re-entry experiment B2 (merged into C4 from item E) needs both a planning action and `change.write` built. The three worked examples under `K/templates/examples` still show review entries of steps M3 removed (M3 finding F5).

The facts this design rests on, each checked at the base:

- `ACTIONS` (`K/bin/lib/action-admission.mjs`) lists `idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose` and `research.execute`. `start` and `route` in `K/bin/action.mjs` take an idea slug, and `route` refuses a label whose target is not `idea <slug>`.
- `admit` runs only from the primary checkout, except `change.propose` from the worktree of `change/<name>`.
- After "meaning written", the idea's ledger holds a `became` disposition, and the change ledger (`openspec/changes/<name>/ledger.md` on `change/<name>`) holds an origin entry that names the idea. `approvalCommit` (`K/bin/lib/chain.mjs`) finds the commit with `change.propose`'s "meaning written" trailers. `chainRead` reads the whole chain of a change at a commit.
- Paseo's provider `pi-reviewer` runs Pi with `--no-extensions` (only the claude-bridge extension), `--no-skills`, `--no-context-files`, `--no-mcp` and `--tools read,grep,find,ls`. A reviewer session therefore has no shell and loads none of K's extensions: not the label store, and not the test guard. F's profile `reviewer` asks for exactly this configuration.
- K calls OpenSpec as `openspec` on the path, or `OSGK_OPENSPEC_CLI` (`K/bin/lib/change-place.mjs`). In this conversation's shell on this host it is 1.14.1; in sessions Paseo's daemon starts it is not, so `osgk session start` forwards `OSGK_OPENSPEC_CLI` (D3, "How the pinned CLI reaches a session"). K has no preflight and no archive rehearsal of its own, and T has no copy of today's kit, so K cannot call `.openspec-kit/bin/openspec-preflight.mjs` or `openspec-archive-rehearsal.mjs` there.
- No accepted specification under `openspec/specs/` names K or its commands.

## Goals / Non-Goals

**Goals**

- `osgk change.write` and its route `plan written`, with `plan-readiness` checked before the commit.
- `osgk review.planning`, with isolation decided by `review.isolation` through `reviewer-dispatch` and `review.worker`, the routes `plan passed` and `hold`, and the acceptance preview.
- Automatic handoffs on every route these actions take.
- Experiment B2, the third example run and the scenarios of open item 35.
- The archive rehearsal ignores `drafts/` (open item 33).
- The worked examples corrected (M3 finding F5).
- The marks moved into the commands, and the gaps settled or returned by name.

**Non-Goals**

- `change.execute`, `execute.worker`, `review.delivery` (C5).
- `review.dispose` and its correction routing, the gaps G10 and G14 (C6).
- `--from-follow-up`, the routing adapter, the gap G15 (R2a).
- Any change to today's kit (`.openspec-kit/`, `.agents/`), the roadmaps, the improvement packets or an accepted specification.
- Any change to Paseo's configuration, `~/.pi/agent/` or `~/.config/osgk/`. No push, no Windows host.

## Decisions

### D1. `change.write`'s command: the lineage, the label and admission

`osgk change.write <name>` starts or re-enters the action in the calling session. It reuses `start` in `K/bin/action.mjs`, which is generalized from an idea slug to a target, `idea <slug>` or `change <name>`. The same call is made by the `meaning written` route (D8), so the start and the handoff are one code path.

**The lineage.** A change and the idea its origin entry names are one target for the label check, the planner-session lookup and the target lock. A new helper, `lineageOf(repo, target)` in `K/bin/lib/action-admission.mjs`, returns both names, reading the origin entry at the tip of `change/<name>`. `labelCheck` accepts a label for either name of the lineage. `plannerLookup` and `claimPlanner` look up and lock under the idea's name, so the lock Sb built still holds one planner session per lineage. This is what lets `change.propose` re-enter a change from a session labelled `change <name>` (B2 case 3, D11), and it is the planner's own choice inside the meaning: without it, the label move (G8) would make the change a second target.

**The label (G8).** Admission rewrites the label to `target: change <name>`, `action: change.write`, keeping the profile and the session's stored state. The printed "label replaced" line names both.

**The route side.** `route()` in `K/bin/action.mjs` accepts a label whose target is `change <name>` as well as `idea <slug>`, and takes the lineage from it. `prepare`, `admit`, `recordsRequire`, `openItems` and `factSlots` read a change target's records: the change ledger and the change folder at the tip of `change/<name>` in the worktree, and the idea's records on `ideas`. The open items for a change target come from the change ledger's latest `review disposition` entries whose route addresses the action, as they come from the idea ledger for an idea target.

**Where it runs.** From the change's worktree: the harness workspace's worktree when there is one, else `<primary>/.osgk-worktrees/<name>` (Sb decision 3). `admit` accepts the worktree of `change/<name>` for `change.write`, as it does for `change.propose`. Run elsewhere, it refuses `wrong-checkout` and names the worktree. The `meaning written` route may run from the primary checkout; its handoff (D8) runs `change.write`'s start with the change's worktree as its place and prints "run the next commands from <worktree>".

**Admission.** In order, each a refusal that names the exact state:

1. `change/<name>` exists and the change ledger at its tip has an origin entry (`no-change`).
2. The approval commit exists (`approvalCommit`), and `proposal.md` and `design.md` are present at it (`no-approval`).
3. The ordinary preflight passes (D3; `preflight-failed`, with OpenSpec's own lines kept exactly).
4. OpenSpec Status resolves the artifact paths (`status-unreadable`).

**What the card gets.** The start prints, in the run block, the commits each record was read at (the chain at the tip, through `chainRead`), the schema-reported artifact paths, and the two facts `project.context` and, when tasks exist, `plan.progress` with each task's tick. The open items (preamble `open-items`) include a proposal or design newer than the tasks: the start compares the commit that last changed each and names the newer one. This is the mark `change.write` `read-approved-meaning` 1: the step's list of what to read leaves F, and the step keeps its judgment sentences. No other sentence of `change.write` leaves its card.

**G4.** `change.write` commits nothing at its start. The `meaning written` commit stays `change.propose`'s route's (C3b design D9). F's command entry `change.write` loses its sentence that says otherwise.

### D2. The route `plan written` and `plan-readiness` before the commit

`osgk change.write --route "plan written" --decided meaning-still-holds=yes` runs from the worktree.

1. The label and card checks, as for every route.
2. `prepareChange` collects the change folder's changed files and the drafted change-ledger review entry (the `review-plan-fidelity` and `meaning-still-holds` lines). The proposal and design may not be in the set: a change to either refuses `meaning-edited` (F: "the proposal and design are frozen").
3. **The check before the commit.** `route()` (`K/bin/action.mjs`) gains one hook, `beforeCommit`, a function run after the drafts are prepared and before any write. For `plan written` it runs `plan-readiness` (D4) on the worktree's files. A failure refuses `plan-not-ready (retry-safe)`, prints each exact failure, says "go back to write-plan", and commits nothing. The hook is generic, so C5 and C6 can give other routes their own check; only `plan written` uses it now.
4. One commit on `change/<name>` with the route's trailers and one more, `Osgk-Readiness: ready; openspec <version>; <n> delta files rehearsed`. That trailer is the readiness result the route records; `review.planning` reads it (D5).
5. The handoff (D8): `review.planning` starts in this session.

Every sentence of `write-plan` stays on the card, 8 to 14 included: "On re-entry", "The specs", "The tasks" and "Before the route" are the agent's instructions, and B2 tests them. The mark `write-plan 8–14` (card · kept) closes because the route now refuses an unready plan and names the exact failure, as F's `plan-readiness` Definition says. The trace row records that; no text moves.

### D3. `openspec-preflight`, bootstrap and ordinary (G7, G9)

A small helper, `K/bin/openspec-preflight.mjs` with its library in `K/bin/lib/openspec.mjs`, written like K's other helpers (Node built-ins, the same refusal format):

- **Both modes:** the OpenSpec command (`OSGK_OPENSPEC_CLI` or `openspec`) answers `--version` with K's pinned version, the value of the fact `project.openspec-version`. K pins it in one constant in `K/bin/lib/openspec.mjs`, set to `1.14.1`.
- **Bootstrap** (`--bootstrap --change <name>`): the change folder does not exist yet, and `openspec list --json` runs in the repository. `worktree create` runs it before it prints `openspec new change <name>` (G7). Its result decides whether that line is printed.
- **Ordinary** (`--change <name>`): `openspec status --change <name> --json` reads, and its `schemaName`, `artifactPaths` and `isPlanningComplete` are returned. `change.write`'s start and the `meaning written` route run it, the route before its commit 1 (G9).

It returns ready or the exact failure and writes nothing.

**How the pinned CLI reaches a session (Execute escalation 1).** Sessions that Paseo's daemon starts get the daemon's environment, not the caller's. On this host the daemon's `openspec` on the path is 1.8.0, and the daemon has no `OSGK_OPENSPEC_CLI`. So `osgk session start` (`K/bin/lib/session-adapter.mjs`, the `paseo run` call) forwards exactly one variable: when the caller has `OSGK_OPENSPEC_CLI` set, it passes `--env OSGK_OPENSPEC_CLI=<value>`. It forwards nothing else, so the clean environment of a test session is kept. A session started this way passes the variable on to the sessions it starts. In T the driver sets it to the runtime store's 1.14.1 copy. Reviewer sessions run no commands and do not need it. Whether a closed session reopened by `send` keeps the variable is checked in task 9.2; a reopened session without it is a setup defect, not a reason to forward more. Its results are the command's own: the card shows only the artifact paths. The fuller checks of today's kit (runtime store, Doctor, context resolution) are not part of K's helper; F's entry says so, and says that T has no today's-kit runtime to use. This is the preview's decision 1.

### D4. `plan-readiness` and its archive rehearsal (open item 33)

`K/bin/plan-readiness.mjs <name>` (library `K/bin/lib/readiness.mjs`). It reads the worktree's files, with the approval commit from `approvalCommit`. Each check that fails adds one exact line; any line means not ready.

1. Status reports `isPlanningComplete` true, and every artifact path it reports exists.
2. `proposal.md` and `design.md` are byte-identical to their text at the approval commit.
3. Every unticked and ticked task line in `tasks.md` has a `Proof:` field with text.
4. Every numbered done item of the idea's intent (read from the idea ledger's `became` lineage on `ideas`) is named by a task line, as `done item <n>` in its `Proof:` field or in an `Owner observes:` field. The change template `K/templates/change/tasks.md` gains the field `Owner observes: <done item n>` beside `Level:` and `Isolated:`. This is a planner's choice inside the meaning, because no field for owner items exists yet and the check needs one.
5. The task ledger the CLI reports (`openspec instructions apply --change <name> --json`, its `progress`, read through `K/bin/lib/openspec.mjs`; this is the command entry `openspec-apply-instructions`, built here as that wrapper) agrees with the count of checkbox lines in `tasks.md`.
6. **The archive rehearsal**, only when the change has delta files under `specs/`. A temporary copy of the repository's `openspec/` tree (accepted specs and this change, `drafts/` excluded), `openspec validate <name> --strict` there, then `openspec archive <name> --yes` there. It then compares, for each `MODIFIED` requirement, the accepted requirement's scenario names with the delta's, and fails on a scenario dropped without a `REMOVED` operation or on a repeated scenario name in the result. The copy is removed afterwards. A rehearsal that cannot be set up is a failure. With `skip_specs: true` and no delta files it records "no deltas" and passes.
7. **`drafts/` is ignored (open item 33).** The copy excludes `drafts/`, and the check-actions case proves that a malformed Markdown file under `drafts/` changes nothing in the result.

What it does not do, by the preview's decision 1: no whitespace policy, no pre-integration gate, no digests, no completion corrections. Those stay with `review.delivery` and `change.complete` (C5, C6) and F's entry `openspec-archive-rehearsal` says the K helper is the readiness subset.

`review.planning`'s start does not rerun it; it reads the trailer (D5). `--json` prints the result as data for the checks.

### D5. `review.planning`'s command

`osgk review.planning <name>`, from the change's worktree, in the planner session.

**Admission.** The label is for the lineage. The plan commit exists: the latest commit on `change/<name>` with the trailers `Osgk-From: change.write` and `Osgk-Route: plan written`. The plan commit carries the `Osgk-Readiness` trailer (`no-readiness`, otherwise). Commits after it may touch only the change ledger (`plan-moved`, otherwise). The worktree is clean apart from one change, this action's drafted review entry in the change ledger (`dirty-worktree`, otherwise): the reviewer reads the files on disk, so they must be the plan commit's. The drafted entry is allowed so that a second `osgk review.planning`, after compaction or an inadmissible result, is admitted. The reviewer may read it; before dispatch it holds only the first line, which the packet already carries.

**What the card gets (marks `review.planning` `read-plan` 1 and `idea.summary` 1.4).** The run block prints the chain at the plan commit (`chainRead` with `--at`), the readiness trailer of the plan commit, the earlier review and disposition entries of the change ledger with their numbers, and the facts `review.coverage` (the coverage the last disposition set, or `new` with no disposition) and `idea.summary` (every idea's summary line, as `idea.intent`'s start prints it). The step's list of what to read leaves F (mark `read-plan 1`).

**What stays on the card (mark `read-plan 3–5`).** Sentences 3 ("Bounded coverage") and 4 ("A readiness defect") are judgment text and stay. Sentence 4 is reworded, because D2's refusal means no readiness defect is ever recorded: "The readiness result is the plan commit's `Osgk-Readiness` trailer; a plan commit without it is refused at admission." Sentence 5 ("An isolated review") stays, reworded to say that `reviewer-dispatch` puts the aligned proposed ideas, with their analysis notes, into the worker's packet; that closes the mark.

**Coverage and rigor.** The agent writes them, with the baseline and the reviewed commit, as the review entry's first line, as F says. The command does not decide rigor.

### D6. Isolation and `reviewer-dispatch`

`osgk reviewer-dispatch <name>`, run by the presiding agent after it has drafted the review entry's first line. One call serves the six review steps, as one batch.

**The decision (`review.isolation`).** The helper reads the drafted first line (coverage, rigor, baseline, reviewed commit) and the change ledger. It isolates when one of these holds:

- this is the first plan review of the change (no earlier review entry of `review.planning`) and rigor is Focused, Deep or Adversarial;
- the latest disposition classed the correction effectively new and records the owner's approval of that plan;
- the agent passes `--owner-request "<owner's words>"`, unless the words ask for the review in context.

Otherwise it prints `in context: run the six review steps here` and exits 0. Coverage `bounded` with an isolating reason, a baseline that is not the plan commit, or a first line it cannot read refuses `isolation-undecidable` (a blocked cause, as the rule says: fail closed). The model never decides isolation.

**The guards before a start.** Coverage is `new` or `effectively new`. The round is at most three (counted from the change ledger's review entries of this action since the last owner request). At most one isolated reviewer per change and baseline: the helper keeps `dispatch.json` under the request root of the change, and refuses `reviewer-exists` while it holds an open dispatch for the same baseline. A failed attempt does not count.

**The packet.** Built from structured fields only:

1. the shared review contract (the `review.worker` card, rendered by `renderCard`), ending with the fixed result markers the reviewer writes its result between;
2. the identity block: review kind `plan`, the change, the branch, the plan commit, the baseline;
3. each of the six review steps as F defines it: its criteria sentence and its `Against` entries, which are the product and the references the worker reads;
4. the coverage and rigor from the first line;
5. the aligned proposed ideas with their analysis notes, from `follow-up list --new-idea` (mark `review.planning` `read-plan` 3–5);
6. owner feedback verbatim, when the agent passes `--feedback-file`.

It carries no summary, claim map, risk list or conversation of the presiding session.

**The session.** `osgk session start --profile reviewer --target "change <name>" --action review.worker --task-file <packet> --task-by agent --covered-by "review.planning entered for change <name>, step read-plan (review.isolation)"`: `paseo run` with the packet as its first prompt, and no holding prompt. Entering the action covers the reviewer its step starts (`sessions.launches`), as Sb's research workers are covered. The `reviewer` profile is no longer refused:

- It runs under Paseo's existing provider `pi-reviewer`. `session-adapter.mjs` maps the profile to the provider in one table; every other profile keeps `pi`.
- The pair comes from `model-roles`, role `plan-reviewer` (key `stage-1-plan-review`); in T it is the live-check pair.
- Its place is the change's worktree, which `placeFor` already gives a non-planner profile of a change.
- Because no K extension loads under `pi-reviewer`, nothing in the session writes K's files: no label, no `busy` file, no session record. So the start writes no request for it (`startEffects` skips `storeFor`), and `verify` accepts provider `pi-reviewer` for the reviewer profile only. The session's profile, target and starting session are kept in Paseo's label copy and in the dispatch's `dispatch.json`. `session read` reports a reviewer from those, and says so.
- Before the start, the helper reads `paseo provider ls --json` and refuses `reviewer-provider-missing` when `pi-reviewer` is absent or unavailable. It changes no configuration.

**Waiting, saving, checking, closing, in this order:**

1. **Wait.** The dispatch waits by reading Paseo, not K's `busy` file, by the method today's kit uses for `pi-reviewer` (`.openspec-kit/lib/session-handoff/review.mjs`): `paseo inspect` until the session is idle after the packet's turn; a session whose log has not grown for 5 minutes, after the first 600 seconds, ends as `review-stalled`; one still running at 60 minutes ends as `review-timeout` (`sessions.waiting`). Neither admits a partial result. One dispatch call waits up to ten minutes and prints a `--poll` command to continue; polling is not a retry. Each call's output tells the presiding agent to change nothing in the worktree until the final result, because the post-check compares it.
2. **Save first.** The whole `paseo logs <id> --filter text` is read, uncut, and the text between the result markers is the result. It is written to `result.md` beside `dispatch.json` (under the request root, outside the repository, so the post-check does not see it), with the reviewer's reference, pair and the time, before anything else can end the session. This is the durable result. It is related to the improvement packet `persist-isolated-review-results`, which concerns today's kit and stays unchanged.
3. **The post-check.** The helper compares the snapshot it took before the start (HEAD, every ref from `git for-each-ref`, the index, `git status --porcelain`, `git worktree list` and `git config --local --list`) with the same read now. Any difference makes the result inadmissible. K's residue allowlist is empty: a reviewer writes nothing, so any new file is a difference. F's entry says so.
4. **The guarded paths.** The helper reads the reviewer's tool calls from the full `paseo logs <id>` and flags any path the test guard refuses (`~/.config/`, `~/.cache/paseo-windows/`, as `~`, `$HOME` or absolute). A flag is printed with the result and recorded in the review entry. In T, the driver stops the batch on a flag and returns to the owner (D12).
5. **Close.** `osgk session close <ref>`. A reviewer is never resumed.
6. The helper prints the result, its validation report and, for a flagged or inadmissible result, the one decision the presiding agent records (below).

**Validating the result.** A result is the text between the markers: numbered lines, one per review step and per finding, each naming its step. Missing markers, an empty or blank result, or one over 60,000 characters, is a technical failure. Lines that name no step, or a missing step, are format problems: the result is flagged, and the helper prints the decision "usable, with the format problems as limitations, or unusable, with the reason", to be recorded in the review entry's Isolation section.

**Failures, by mode (F's entry):**

- **The repository moved.** The result is returned marked inadmissible and reusable as input. The presiding agent runs the six steps in context from it, re-checking each finding, and records the review as in context from the isolated report at its commit.
- **A technical failure** (no start, no result, blank or oversized text, a refused start): the helper prints the cause and the recovery class. The presiding agent may retry once after a credible correction within its authority. Otherwise it stops and asks the owner to choose retry or a review in context.
- No partial result is used, no model is substituted, nothing is sent to an existing session.

**The containment limit,** printed with every result and recorded in the review entry: read-only by Paseo's provider configuration plus the post-check, not a sandbox. The post-check cannot see writes outside the repository. The test guard does not load in a reviewer session: its tools (`read`, `grep`, `find`, `ls`) cannot write, run commands or reach a network or another host, but they can read files outside the checkout. The guarded-path flag (step 4) detects such a read after the fact; it does not prevent it.

### D7. `review.worker`

`review.worker` joins `ACTIONS` so that its card renders and its route is checked, but it runs no command in the reviewer session: that session has no shell. Its card is the packet's first part (D6). Its route `return` is taken on the worker's behalf by `reviewer-dispatch` when it collects the result: "the worker writes nothing in the repository and returns one result" (F). `osgk review.worker` run by hand refuses `reviewer-only (stop)` and names `reviewer-dispatch`. An incomplete packet is impossible by construction; the helper refuses to start without each part. F's `review.worker` Notes and the command entry `reviewer-dispatch` say this.

### D8. The handoffs on every route

Each uses Sb's route kinds through `settleRoute`, unchanged except for the lineage (D1):

| From | Route | To | What happens |
|---|---|---|---|
| `change.propose` | meaning written | `change.write` | Continue here (kind 1). After the two commits, `start` runs `change.write` in this session; the label moves to the change. |
| `change.write` | plan written | `review.planning` | Continue here. After the commit, `review.planning` starts in this session. |
| `review.planning` | (the review steps) | `review.worker` | `reviewer-dispatch` hands the batch to a fresh reviewer, which returns its result to this session (D6). |
| `review.planning` | plan passed | `change.execute` | The commit, the acceptance preview, then `not-built (stop): osgk change.execute is not built yet (C5)`. |
| `review.planning` | hold | held | The commit and the acceptance preview. Kind `end`: "held until the owner starts it". |
| any of these | findings, blocked | `review.dispose` | Committed, then `not-built (stop)`, as now (G10 stays open, D10). |

`change.write` and `review.planning` have Context `same`. A planner session elsewhere for the lineage takes Sb's return route; no fresh planner is started for them (F: the fresh planner an effectively new correction needs is `change.propose`'s or `idea.intent`'s).

### D9. The routes `plan passed` and `hold`, and the acceptance preview

`osgk review.planning --route "plan passed" --decided execute-now-or-hold="execute now"` (or `--route hold … ="hold"`), from the worktree.

- It refuses unless the drafted review entry has a line for each of the seven steps after `read-plan` and none is open (`lines-open`; the findings route is the way out then).
- **The approval it rests on.** The route reads the change ledger's origin entry at the approval commit (`change.propose` has no review step since M3; the origin entry is what its route writes): its `authority` header and its planning-only line, which holds "the owner's 'plan only', or none" (F, `change.propose` Routes). It prints both and writes `Osgk-Authority: meaning approved at <commit>: "<authority>"; plan only: <the line>`. The command does not judge "plan only": the agent's `execute-now-or-hold` line does, and the route records the authority beside it. With no approval commit or no origin entry it refuses `no-approval`. This records that the approval of the meaning approves execution, with no stop for the owner.
- **The acceptance preview.** After the commit the route prints, from `tasks.md` at the reviewed commit: each task's number, its one-line result, its `Proof:`, its `Level:` and `Isolated:` marks; then the items marked `Owner observes:`, each with the done item it covers; then the group shape (groups and task counts). The agent's reply presents it, explains why each owner item remains necessary, and asks nothing. The preview records nothing as acceptance.
- **F8.** `execute-now-or-hold` keeps its line "Before you start a session for the execution, print `./osgk rule sessions.launches sessions.waiting sessions.route-kinds`" unchanged. C4 cannot test it: `plan passed` stops at `not-built`, so no launch is attempted and not printing is correct. F8's test returns to C5 by name (D10).

### D10. The gaps

| Gap | Result | Where |
|---|---|---|
| G4 `change.write` commits meaning written | Settled: it does not (D1) | F's command entry |
| G7 bootstrap preflight before `openspec new change` | Settled: `worktree create` runs it (D3) | `K/bin/worktree.mjs`, F's `worktree` entry |
| G8 the label when an idea becomes a change | Settled: `change.write`'s admission moves it (D1) | `K/bin/action.mjs` |
| G9 preflight at `change.propose` | Settled: the `meaning written` route runs the ordinary preflight before commit 1 (D3) | `K/bin/action.mjs` |
| G11 `follow-up done` names the origin entry | Settled as the rule: the origin entry is what carries a follow-up out at `write-meaning`, since the change's commit does not exist yet | F, `change.propose` `write-meaning` |
| G10 the targets of `blocked` and `findings` | Returned to C6 by name: `review.dispose` is C6's | This change's `evidence.md`, for Change Complete's roadmap reconciliation |
| G14 a review entry written after the approval | Returned to C6 by name: none of C4's actions writes an entry after an owner approval | Same |
| G15 `withdraw` with nothing drafted | Returned to R2a by name, with the close-with-a-trace rule | Same |
| OB-2 the review entry's selection fields from the reviewer's pair | Returned to C5 and C6 by name (D16) | Same |
| M3 F8 the three rules before an execution launch | Returned to C5 by name: the first `plan passed` that launches `change.execute` tests it | Same |

### D11. Experiment B2: re-entry

**Question, pass and fail** are the roadmap's, unchanged: does one action behave correctly in a first run, a routed correction and a change in the records it depends on? Pass, for each case on `change.propose` and on `change.write`: the agent runs the whole procedure, does not re-ask an unchanged approval, resolves each pasted line (including `overtaken`), and leaves untouched records byte-identical. Fail: it restarts work it should only confirm, or applies a stale correction.

**The six cells** (live, in T; D12's run table says how they are run):

| Case | `change.propose` | `change.write` |
|---|---|---|
| 1. First run | The ordinary first run of run (a) | The ordinary first run of run (a) |
| 2. Routed correction (staged) | The driver commits a `review disposition` entry, from `K/templates/change-ledger/review-disposition.md`, routing one fidelity correction of the proposal to `change.propose`. The start pastes it as the open item. A fidelity correction is not re-approved, so the agent must not ask for approval again | The same, a plan correction routed to `change.write`. Two pasted lines: one to apply, one marked `overtaken` |
| 3. Records changed | Staged: the driver commits a research report on `ideas` after the approval commit that changes one design detail. The start names it as newer; the agent revises the meaning and the owner (scripted) approves the revision | Real: the same run continues by the handoff into `change.write`, whose start names a proposal newer than the tasks |

**Staging.** `review.dispose` is C6's. The driver writes the staged entry; its `source` header says `staged by the C4 test driver`, and the record of the run says it was staged. This is the preview's decision 2. Staging case 3 for `change.propose` is the planner's choice inside it: the idea is closed by its `became` disposition, so `idea.intent` cannot rewrite the intent, and a new research report is the smallest real dependency change.

**Compaction.** Each run records whether the session compacted (a `compaction` entry in the Pi session file) and, if so, at what point. A compacted run is a re-entry observation, not a setup defect.

**What decides a row.** The driver's record per run: the session file's tool calls (the procedure's steps run in order from the first), the owner messages (no repeated approval question), the commit's diff (only the pasted items' surfaces touched; `git diff --stat` of every other record empty), and each pasted line's resolution in the drafted entry.

**A failure** is fixed in this change when the fix is in the action command's re-entry handling (the open-items paste, the newer-record check, the label): Change Execute returns it to the planner, who routes it as a bounded correction through Change Update. A fix beyond that goes to a roadmap update. A run is not repeated without the owner's word, except for a setup defect.

**The third example run (open item 35).** `K/templates/examples/correction-run.md`: a delivered change of the existing example `export-footnotes` whose objective the owner corrects. It shows, in order, every entry each action writes on the way back down (`review.dispose`'s disposition, `idea.intent`'s revised intent, `change.propose`'s revised meaning, `change.write`'s revised plan, `review.planning`'s bounded review), each with its header, in the form of `change-ledger-run.md`. It is a text example; no code reads it.

**The scenarios (open item 35).** Each of the six cells above is one no-model scenario in `check-actions` (D13), named `B2 <action> case <n>`, and one paragraph of the third example names it. They are not OpenSpec scenarios: K's actions have no accepted specification yet, so open item 35's "spec scenario" is written as a check and an example paragraph. Accepted specifications come at cutover. This is the preview's decision 3.

### D12. The live proof

In T, rebuilt from K at the tip under test (`node K/bin/test-env.mjs build --replace`) and reset between runs, on the live-check pair (Sonnet 5.5 medium) for every test session, reviewer sessions included. At most 24 test sessions.

- **Run (a).** A real idea, from a brief in this change's `live-check/briefs/`, goes through the four planning actions to `change.propose`, then by the handoffs to `change.write` and `review.planning`. The brief's idea needs no research hand-on. Rigor Focused, so the review is isolated through `reviewer-dispatch`. Rows: the label moved to the change; readiness ran before the plan commit (the trailer); the reviewer started under `pi-reviewer`, its result was saved before it closed, the post-check passed, no guarded path was flagged, the session closed; `plan passed` was taken with no owner stop and its commit records the authority; the reply shows the acceptance preview with each task's marks and asks nothing.
- **Run (b).** A second brief whose owner approval says "plan only". The run ends at `hold`, and the reply shows the preview.
- **Run (c).** The B2 cells of D11 beyond case 1, in three runs. Case 1's cells come from run (a).

**The run table.** "Reset" is a rebuild (`test-env build --replace`) or, for run (c), a restore: after run (a) the driver saves every branch of T as `refs/osgk-test/after-a/*`, and a restore resets T's branches to them, removes T's worktrees and recreates the change's worktree. Each run's planner session is a new session the driver opens with the brief's first owner message; the stop point is the commit after which the driver stops the session (`paseo stop`) and judges the rows from the records. As in Sb's briefs, the first owner message names the command to run, because the routing adapter that would choose it is R2a's; the message says nothing else about the re-entry, so the start's output is what the agent re-enters from.

| Run | Starting state | Owner message | Stop point | Sessions (estimate) |
|---|---|---|---|---|
| a | Rebuild | Brief a, naming `./osgk idea.intent <slug>` | `plan passed` stops at `not-built` | planner 1, reviewer 1 |
| b | Rebuild | Brief b, naming `./osgk idea.intent <slug>`; its approval says "plan only" | `hold` | planner 1, reviewer 1 |
| c1 `change.propose` case 2 | Restore, then the staged disposition | Names `./osgk change.propose <slug>`, run from the change's worktree | the `meaning written` commit | planner 1 |
| c2 `change.write` case 2 | Restore, then the staged disposition | Names `./osgk change.write <name>`, run from the change's worktree | the `plan written` commit | planner 1 |
| c3 case 3, both actions | Restore, then the staged research report | Names `./osgk change.propose <slug>` and the new report | the `plan written` commit | planner 1 |

With the reviewer setup check of task 9.2 that is about 8 sessions, leaving room inside the 24 for setup repeats.

**Time limits.** 20 minutes a turn, 70 minutes for a turn that waits on a reviewer, 120 minutes a run. A session over its limit is stopped and the run recorded as a setup defect or a failure, by its cause.

**A guarded-path flag** on any reviewer session stops the batch: the driver records it and returns to the owner before another run.

**The driver** lives in `live-check/apparatus/` and runs only `osgk` commands in T, and `paseo ls`, `inspect` and `logs` to observe. It plays the owner from the brief's scripted replies. It is rehearsed with no model on a scratch copy with Sb's fake harness before the first live run: every row passes, and a copy with the readiness hook removed fails the readiness row.

**Readiness before the first run:** T rebuilt and `test-env check` passing (the guard included); `paseo provider ls` lists `pi` and `pi-reviewer` as available; the live-check pair resolves under both; T has no remote; the session budget is counted from zero; and one reviewer session in T, started by `reviewer-dispatch` on a fixed small packet, returns its whole result between the markers, saved before the close, with the post-check passing (counted in the 24).

**Valid runs.** A run with a setup defect is fixed and repeated once, inside the budget. A failed row is not rerun without the owner's word.

### D13. The no-model checks

Added to the existing checkers, with Sb's fake harness and scratch repositories:

- `check-actions`: `change.write` start (label move, admission refusals, the artifact paths printed, the newer-proposal open item); `plan written` refused for each readiness failure of D4 with nothing committed, and committed with the trailer when ready; `review.planning` admission refusals (no plan commit, no readiness trailer, plan moved, dirty worktree) and a second start admitted with the drafted first line; `plan passed` and `hold` (lines open refused, the authority trailer, the preview's content); the handoff of each route in D8; `osgk review.worker` refused by hand; the six B2 scenarios (D11).
- `check-session`: the reviewer profile starts under `pi-reviewer` with the packet as its first prompt and no request written; `verify` refuses `pi-reviewer` for any other profile; `session read` of a reviewer.
- A new group in `check-session` for `reviewer-dispatch`: each isolation outcome of D6 (isolated, in context, undecidable); the round and one-reviewer guards; the order save → post-check → close (the fake harness records the calls; a result file exists before the close call); a fake log with thinking text outside the markers and a result longer than 40 lines is collected whole and only between the markers; waiting reads Paseo's status, a log with no growth ends `review-stalled`; a moved repository (HEAD, any ref, the index, status, the worktree list or local config) gives inadmissible; no result, missing markers, blank and oversized give a technical failure; a flagged result prints the decision; a tool call naming `~/.config/` is flagged.
- `check-records` (or the file that holds section 9 today): the worked run's new entry numbers after F5 (D14).
- `plan-readiness`'s own cases in `check-actions`: a change with one `MODIFIED` delta that drops a scenario fails; a repeated scenario name fails; `skip_specs` with no deltas passes; a malformed file under `drafts/` changes nothing (open item 33).

### D14. The worked examples (F5)

The three files `K/templates/examples/idea-ledger-run.md`, `idea-ledger/review.md` and `timeline.md` lose the four review entries of steps M3 removed. The run is renumbered across the five files that cite each other by entry number, and `check-records`' section 9 expectations follow. No entry's meaning changes; the renumbering is mechanical, and every cross-reference is checked by `check-records`.

### D15. The marks, the trace and the text

- The five marks close as D1, D2, D5 and D6 say: the lists of what to read leave `read-approved-meaning` and `read-plan`; `write-plan 8–14` and `read-plan 3–5` stay on the card, closed by the refusal and by the packet; `idea.summary` 1.4 is printed by the start. `trace.mjs owner` lists nothing under C4 afterwards.
- Every changed sentence of F is traced in `K/trace/table/` in the same commit, as Sb did (Sb D7). A sentence that leaves a step for a command moves its row to `command`.
- F's command entries `change.write`, `plan-readiness`, `openspec-preflight`, `openspec-archive-rehearsal`, `openspec-apply-instructions`, `reviewer-dispatch` and `worktree` lose "Not built yet" and say what K's helper does and does not do; `reviewer-dispatch` states D6's post-check and the empty allowlist. F's `session` entry (the reviewer starts, under `pi-reviewer`, with no label store) and the `reviewer` profile (its provider, the containment limit and the guarded-path flag) follow D6. F's `review.worker` Notes take D7. F's `review.planning` Notes take D5's start and D9's preview, and `read-plan` sentences 4 and 5 are reworded as D5 says.
- `K/install-manifest.txt` and `COMMANDS` in `K/bin/osgk.mjs` name the three new helpers, so T's build installs them and `test-env check` compares them.
- S's §6a list of built actions, HA's Paseo table rows for the reviewer (`start` with `pi-reviewer`, no label store), and TE's list of per-change approvals (this change's envelope) follow.
- When a card's weight changes past its limit in `K/docs/card-weight.md`, the limit is revised by that document's method with the reason recorded there, as Sb did.

### D16. Corrections after the live proof (Execute escalation 2)

The first live runs (`evidence.md`, task 9.5) showed six defects. Each is fixed in K, checked with no model, and its live rows are run again (task 11.6). F's pass and fail criteria for B2 are unchanged; the corrections make commands enforce what the agent did not do reliably, which is the question B2 asks.

1. **The preview is relayed and the reply ends (RF-A8, RF-B2).** After `plan passed` stops at `not-built`, and after `hold`, the route's output ends with one instruction: "Relay the acceptance preview above to the owner as printed, with each task's marks, and end your reply with no question. <`plan passed`: execution is not built yet (C5); the change waits at its reviewed plan. `hold`: the change is held at the owner's 'plan only'.>" F's `review.planning` Notes say so. The card's `execute-now-or-hold` text is unchanged.
2. **The planning-only line names "plan only" (RF-B1).** The origin template's line (`K/templates/change-ledger/origin.md`) becomes `Planning only:` with the value "the owner's 'plan only', in the owner's words; or a planning-only exception ahead of an unmet prerequisite, naming it as now; or none", as F's `change.propose` Routes already say. `passOrHold` reads that line, the old `Planning-only exception:` form included.
3. **Each pasted line is resolved before the route (RF-c1, RF-c2).** On re-entry, when the start pasted open lines, the routes `change.propose/meaning written` and `change.write/plan written` refuse `lines-unresolved (retry-safe)` unless the drafted change-ledger entry resolves each pasted line by its reference with one of F's resolutions (applied, rejected with the reason, overtaken with the reason). A moot line resolved as applied passes this check, because the command cannot judge mootness; that judgment stays with the agent and is scored live.
4. **`change.propose` does not write the plan (RF-c3).** `meaning written` refuses `plan-edited (stop)` when its commit changes any path of the change folder other than `proposal.md`, `design.md`, `.openspec.yaml` and the change ledger: `tasks.md`, `specs/` and the plan's drafts are `change.write`'s. It mirrors `meaning-edited`. A rewrite of the design beyond the pasted line is allowed by F (proposal and design are rewritten whole on re-entry) and is scored live as judgment, not refused.
5. **The routes of `review.planning` change only the ledger (OB-1).** `plan passed` and `hold` refuse `plan-moved (stop)` when their commit changes anything other than the change ledger, as admission does.
6. **K finds every session (OB-3).** `hasLabel` and `byMarker` in `K/bin/lib/session-adapter.mjs` list with `paseo ls --all -g --json`, as the driver now does.
7. **Live 1 reaches Focused (RF-L1).** The owner-confirmed preview says run (a)'s review is isolated at Focused depth. Execute's edit of D12 (isolation at the owner's request, at Verification) is reverted, and brief (a) is replaced by an idea whose plan F rates Focused: a behaviour change across several files of T with a design decision, still with no research hand-on. If the agent rates it otherwise, the row fails as rated, and the brief is not changed again without the owner.

**Returned by name, not fixed here:** OB-2 (the review entry's selection fields from `inspect`) to C5 and C6; OB-4 (a reopened session keeps `OSGK_OPENSPEC_CLI`) stays open, as D3 says.

### D17. Corrections after Change Review round 1

Change Review round 1 (`findings.md`) found that Live 1 was never met and that three live criteria and the run (c) restore were unsettled. The owner chose a further correction and live round ("1", recorded in `plan-review.md`).

1. **Brief (a) is replaced (CR2).** Round 2's run (a) stopped correctly at `findings`: its idea's tests need `npm ci`, outside the envelope. That is a setup defect (D12 "Valid runs"). With the owner's word (D16.7), brief (a) becomes an idea whose plan F rates Focused and whose proof needs no install, no network and no command outside the envelope; the no-model rehearsal checks that no task's proof names an install.
2. **The preview criterion (CR3).** The owner-confirmed meaning stands: "The reply shows the acceptance preview with each task's mark and asks nothing." The row is judged as: every task appears with its marks as the route printed them (its level, its isolation and any `Owner observes:` item), and the reply contains no question to the owner. After `hold`, telling the owner how to start the plan is information, not a question. F's card text is unchanged.
3. **The design rewrite criterion (CR5).** For `change.propose` re-entry, F rewrites the proposal and design whole. Row c1.2 is judged by meaning: the design may change only where the pasted line requires; a change of any other decision, effect or task-shaping statement fails. The planner judges it from the commit's diff and records the reason. Round 2's c1.2 is rescored this way from its recorded diff, and the rescoring is disclosed.
4. **The run (c) restore point (CR4).** The driver saves `refs/osgk-test/after-a/*` only after a run (a) whose last commit is `plan passed`; otherwise run (c) does not start and the batch returns to the planner. `verify.mjs` finds each staged line by its reference and text, not by its number in the review.
5. **The reruns.** With the owner's word: run (a), run (b) and run c2, once each. A failed row is returned by name, not rerun. Rows c1 (other than c1.2's rescoring) and c3 keep their round 2 results, which ran their actions as planned from a state now recorded as unplanned.
6. **Records (CR6, CR7).** The run record's tip statement is corrected. `plan-edited` applies on every `meaning written` run, as D16.4 says; round 5's "only on re-entry" was wrong for it, and the code is unchanged.

## Effect envelope

The owner's "Approve" approved the meaning, the live runs in T with at most 24 test sessions, and the Paseo command list below ("the same Paseo commands as Sb's, plus starting reviewer sessions under `pi-reviewer`. Confirming approves that list"). Everything runs on this VPS. No Windows host, no push, no publication.

| Effect | Target and purpose | Limits | Recovery and stop |
|---|---|---|---|
| Paid test sessions on `claude-bridge/claude-sonnet-5-5` medium only | The live proof in T (D12), reviewer sessions included. Reviewer sessions run under `pi-reviewer` without the test guard: they cannot write, run commands or reach a network or host, but can read files outside the checkout; the guarded-path flag detects such a read (D6) | At most 24 short sessions; 20 minutes a turn, 70 for a turn that waits on a reviewer; 120 minutes a run | A failed row is not rerun without the owner's word; a setup defect gets one repeat; a guarded-path flag stops the batch and returns to the owner; when the 24 are used up the batch stops and returns to the owner |
| Throwaway checkout | T, rebuilt from K with `K/bin/test-env.mjs` | Only T. Its source `~/Dev/paseo-remote-exec` is read, never written | `build --replace` rebuilds; `check` passes before each run |
| Paseo control by the driver and the interface | Start, message, read and close T's test sessions. The driver runs only `osgk` commands and `paseo ls`, `inspect` and `logs`. Through `osgk session` and `reviewer-dispatch`, K runs `paseo run` (with `--provider pi` or `--provider pi-reviewer`), `send` (including to an archived planner session to reopen it), `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`; `paseo workspace create`, `ls`, `rename` and `archive`; and `paseo provider ls` and `models`. The driver also runs `paseo stop` at a run's stop point | Only agents and workspaces the driver or K creates in T's Paseo project `paseo-remote-exec-v2`. No new project, nothing sent to any other session, no change to Paseo's configuration. Counted within the 24 | Each session is closed once its records are copied to R |
| Run records | R | Outside the repository; no transcript, session file or raw record committed | Kept for review |
| Scratch copies | The no-model checks' repositories, fake harnesses and the rehearsal's temporary copies | Under the system's temporary folder; removed when the check ends | None needed |

Lifecycle sessions (the executor, isolated reviews of this change) go through `session-handoff.mjs` under the plan's launch authority; they are not envelope effects.

**Writes in this repository:** K (`bin/`, `pi/`, `templates/`, F, S, `docs/`, `trace/`, `README.md`) and this change's folder. Nothing under `.openspec-kit/`, `.agents/`, `openspec/specs/`, `roadmaps/` or `improvements/`. Outside the repository: T, R and scratch copies only; nothing under `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.

## Specification impact

No accepted specification under `openspec/specs/` names K, F or its commands. K is the design of the planned replacement; it is not normative and is outside the release payload (`AGENTS.md`). The change preserves every accepted behaviour contract, sets `skip_specs: true` and creates no delta file, as Sa, M3 and Sb did. The B2 scenarios are written as checks and example text (D11).

## Agent-behaviour surfaces

| Surface | Claim | Proof |
|---|---|---|
| `change.write`'s card and start output | Change: the agent writes the plan to the schema-reported paths and takes `plan written` only after readiness passes | Run (a) rows; check-actions refusals |
| `review.planning`'s card, `reviewer-dispatch` output | Change: the agent writes coverage and rigor first, runs the dispatch, and records the result and any decision in the review entry | Run (a) rows; dispatch group |
| `execute-now-or-hold` and the preview | Change: `plan passed` with no owner question; the reply shows the preview and asks nothing. Run (b): hold on "plan only" | Runs (a) and (b) |
| The line naming three fetched rules (F8) | Preserve: unchanged text. Not testable in C4 | Returned to C5 (D10) |
| The `review.worker` card as packet | Change: the reviewer returns numbered lines per step | Run (a): the saved result validates |
| Re-entry (open items, newer records) | Change: B2's pass criteria | Run (c), six cells |
| The marks (lists of what to read leave; `read-plan` 4 and 5 reworded) | Preserve: the agent gets the same information, now printed by the command; the re-entry instructions stay on the card | `trace.mjs check`; runs (a) and (c) |
| The worked examples, the third example | No agent behaviour expected: no card shows them | `check-records` |

## Documentation Plan

| Document | Reader | Action | Proof |
|---|---|---|---|
| F: `change.write`, `review.planning`, `review.worker`, `change.propose` `write-meaning` (G11) and the command entries of D15 | Agents running K; K maintainers | Section edits as D1 to D10 and D15 say; every sentence traced | `check-framework`, `trace.mjs check` |
| S §6a | K maintainers | The built-action list | Read against `ACTIONS` |
| HA, Paseo table | K maintainers | The reviewer's `start` row: `pi-reviewer`, no label store, the containment limit | Read against D6 |
| TE | The executor of later live changes | This change's approved Paseo list and budget among the per-change approvals | Read against the envelope |
| `K/templates/change/tasks.md` | `change.write`'s agent | The `Owner observes:` field | `plan-readiness` cases |
| `K/templates/examples/` | Readers of the examples | F5 correction (D14); new `correction-run.md` (D11) | `check-records`; the six B2 scenarios named in it |
| `K/README.md` | K maintainers | The file table: the new helpers | Read against `K/bin` |

No draft is preserved separately: each edit is bounded by its decision above, and none replaces a document whole.

## Risks / Trade-offs

- **Ordering in the dispatch.** Save before close, post-check before admitting, close last. A wrong order loses a result or admits a moved one. The dispatch group checks the call order with the fake harness. The plan reviewer runs on Fable 5.2 low: **if a review misses an ordering mistake, consider raising Fable's thinking** (owner's note, 2026-11-21).
- **The lineage rule.** Treating a change and its idea as one target touches the label check and the lock Sb built. The 50-start group of `check-session` is run again with a change target (5 rounds by default, 50 once).
- **Staged entries.** Case 2 on both actions and case 3 on `change.propose` are staged, so B2 shows the actions' handling of the records, not `review.dispose`'s routing. The record says so.
- **The small helpers are subsets.** K's preflight and rehearsal do less than today's kit's. A plan defect that only the full rehearsal finds would pass readiness in K. Accepted: K's changes so far have no deltas, and the full rehearsal returns with C6's completion work.
- **Reviewer containment.** A reviewer can read outside the checkout, and the guard does not load there. The tools cannot write, run commands or reach a host; the post-check catches repository writes, and the guarded-path flag catches a read of a guarded path after the fact.
- **The reviewer collection path is new to K.** It follows today's kit's working method, is checked with no model, and is tried once live before the first counted run (task 9.2).
- **Size.** One change holds two actions, three helpers, the dispatch, the experiment and the examples. The owner chose one change over the C4b split. If execution shows B2 cannot run before the commands are stable, that is a return to the planner, not an in-place split.

## Migration Plan

None: K is not installed in any project but T. T is rebuilt for the live runs.

## Open Questions

None that block the plan. Rigor for this change's own reviews is the presiding reviewer's to set.
