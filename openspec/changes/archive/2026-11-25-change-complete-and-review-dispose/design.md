# Design: `change.complete`, `review.dispose` and cleanup (item C6)

Short names, as in [`proposal.md`](proposal.md): **K** (`openspec-kit2/`), **F** (`K/framework.md`), **v1** (`.openspec-kit/`), **T** (`~/Dev/paseo-remote-exec-v2`), **R** (`~/.cache/osgk-work/c6-live/`), **C5** (the archived change `change-execute-and-delivery-review`). Also:

- **`<C>`**: `openspec/changes/change-complete-and-review-dispose`.
- **the base**: `3908fa9a9`, the commit this change branches from (`main` after C5's reconciliation, `affe04829`).
- **the review**: the advisory helper review, [`support/helper-review.md`](support/helper-review.md), adopted as recommended. "Review §n" names its sections.
- **the marks**: the M3 marks left for C6 (`node K/bin/trace.mjs owner`, "Marked mechanics", C6): `change.complete` `ready-to-archive` 1–3 and `record-completion` 1–16; `review.dispose` `read-open-items` 1–2 and `correction-reach` 1–14.
- **the live-check pair**: `openrouter/deepseek/deepseek-v4.1-flash-1017` low ([`model-roles.yaml`](model-roles.yaml), role `live-check`).
- **the checked tree**: the tree `integration-check` ran on at `links-and-integration-check`, before the completion entry was written.
- **the practice result**: the one file `openspec-archive-rehearsal` saves outside the repository (D3).
- **the ledger**: the change ledger, `openspec/changes/<name>/ledger.md`, or after the archive `openspec/changes/archive/<dated name>/ledger.md`.

## Context

C5 built `change.execute`, `execute.worker`, `review.delivery`, `execution-stop`, `git-changes` and `review-baseline`. Its routes into `change.complete` and `review.dispose` stop with `not-built (C6)` (`K/bin/action.mjs`, the three `(C6)` suffixes; `settleRoute` returns `not-built` for any action outside `ACTIONS`). F already holds the adopted text: `change.complete` (about line 905), `review.dispose` (about 1289), `sessions.cleanup` (about 2121), `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change` (about 3036–3100), and the helper entries `branch-cleanup` (4518), `checkpoint-publish` (4580), `github-repository-policy` (4699), `integrate` (4737), `integrate-paths` (4758), `integration-check` (4779), `link-inventory` (4852), `openspec-archive` (4909) and `openspec-archive-rehearsal` (4930). Eight of these helpers are "Not built yet". `openspec-archive-rehearsal` lost that paragraph in C4, when `plan-readiness` built its subset, but its Definition and Kit source still say what K's helper does not do ("C5 and C6"). v1 has working code for six (`.openspec-kit/bin/*.mjs`, `.openspec-kit/lib/*.mjs`) and tests in `tests/`. The review read both and recommends which to port.

Routing between sessions is built (`settleRoute`: here, return or fresh). Adding an action to `ACTIONS` makes its routes real; the route-specific work is the commits, the target moves and `execution-stop`.

## Goals / Non-Goals

**Goals:**

- the two actions and the cleanup, built as F says, with the marks moved into their commands;
- every former `not-built (C6)` stop handing on;
- the C5 returns settled;
- the in-planner revision tested;
- the roadmap's real-use proof, with every command failure in it explained.

**Non-goals:**

- live publishing and Windows runs (C7);
- the R2b live proof of research workers;
- any change to today's kit, the roadmap, the register, the improvement packets or accepted specs;
- bulk cleanup;
- speeding up the test scripts (`speed-up-framework-test-scripts`).

## Decisions

### D1. `change.complete`: admission, the start, the steps and the shrink

**The command.** `osgk change.complete [<name>]`, through `start` in `K/bin/action.mjs`. `ACTIONS` and `CHANGE_ACTIONS` gain `change.complete`. The name is taken from the label as C5's `nameFromLabel` does (`LABEL_NAMED` gains it).

**Admission, in order:**

- `no-change`;
- `no-delivery-passed`: no `review.delivery` entry whose route is `delivery passed` (`ledger-query`);
- `delivery-moved`: the branch differs from that entry's delivery commit outside the records and this action's own earlier effects (`review-baseline`'s `recordsOnly`, widened for an archived change as `ready-to-archive` says);
- `preflight-failed`;
- `wrong-checkout`.

An archived change (only its archive folder present) is admitted under `admission`'s existing rule for `recovery.archived-change`. The label moves to `change.complete` with the profile kept (planner).

**The start is `owner-acceptance`.** The start reads only and prints:

- the delivery review entry at the delivery commit, with each done item's evidence taken from the entries its `outcome-evidenced` line names;
- the intent's done items and success measures;
- `ledger-query acceptance` (the earlier results);
- `project-context`'s publication policy, and what a yes sets going under it;
- the three follow-up lists (`follow-up list --origin`, `--for`, `--orphaned`), each with its recommendation;
- `sequence-status` when the change is a sequence item;
- **the cleanup inventory**: `osgk cleanup list --for <name>` (D5), taken before the stop as `sessions.cleanup`, "When the list is shown", requires.

The judgment and the stop stay in the card: presenting, one result per item, the realized question and the owner's answer.

**The five later steps are step modes:** `osgk change.complete <name> --step <id>`, with `<id>` one of `ready-to-archive`, `resolve-before-archive`, `archive-change`, `links-and-integration-check` and `record-completion`. The step ids and their order are F's (departures D1 and D7, owner 2026-11-10); no step is merged, split or reordered. Each step mode:

- refuses `step-order (retry-safe)` when an earlier step's result it needs is missing, naming that step. Results are re-derived from Git, the records and the practice result, never from a progress file. The carried state is two files in the practice store (D3): the practice result (F, `ready-to-archive`, "The practice archive") and the saved link inventory;
- prints a block of facts and results for the step's judgment, and a closing line naming the next step's command;
- is safe to rerun: a read-only step changes nothing, and an act step first establishes what an earlier run applied (`recovery.archived-change`), then does only what remains.

| Step | The command does | It prints for the agent's judgment |
|---|---|---|
| `ready-to-archive` | Runs `review-baseline`, `plan.progress`, the follow-up guard, `link-inventory`, the rehearsal with its gate (D3), and `integrate-paths`. Saves the practice result and the link inventory to the store (D3). | A guard table, one row per F guard with pass, fail or "needs judgment". Each delta beside its accepted scenario set. Retirements, notes and warnings. Ambiguous links. Incoming dependencies. Drifted paths. |
| `resolve-before-archive` | Without `--apply`, lists the corrections the rehearsal classed mechanical. With `--apply`, applies only those, and counts the one permitted default update before the archive. | Each correction's class, byte diff and verification, or "nothing to resolve". |
| `archive-change` | Refuses without a passing practice result for the current tips. Calls `openspec-archive` once. Compares the specs with the saved digests at once. On a divergence, restores (D3). | The result class, the warnings to disposition, the operations per capability, and on divergence the paths, digests and restoration result. |
| `links-and-integration-check` | Refuses unless `archive-change`'s comparison passed (read from the archive state and the store). Applies only the saved inventory's rewrites, and refuses `inventory-changed (stop)` if a recomputed inventory differs from the saved one. Runs `link-inventory --archived`, strict validation and `git diff --check`. Builds the integrated tree (D3) and runs `integration-check` with the practice result. | The whole diff this action made, the check record (`pass`, `reused` with its reason, or `fail`), whether the default moved, and spec drift. |
| `record-completion` | Drafts the completion entry from the outputs above (template `K/templates/change-ledger/completion.md`), with every fact section filled. Looks again for follow-ups. | The drafted entry. The agent adds the success measures and the dispositions. A follow-up found now is printed with the blocked route to take. |

**The routes.**

- **`archived`:** `osgk change.complete <name> --route archived`. It refuses, in order:
  - `no-acceptance (retry-safe)`: no acceptance entry with `approved: yes` names the admitted delivery commit, later than the latest `not accepted`. F says acceptance is never inferred (Change Review round 1, FI2). `draftCompletion` cites an acceptance entry only by the same filter;
  - `follow-up-open (stop)`: an unconfirmed or open follow-up. This is the M3 mark `record-completion` 12–16, moved here.
  - `target-busy`: the completion lock is held (D3).
  - `primary-dirty (stop)`: the checkout that holds the local default is not clean, under a local-only policy. Checked before any commit (safeguard 3).
  - `scope (stop)`: the commit about to be made differs from the checked tree outside the ledger (D3, the scope check).
  - `no-check-record`: the drafted completion entry records no `pass`, `reused` or waiver for the checked tree.

  It then works in this order:
  1. It makes the one completion commit on the change branch (`Osgk-From: change.complete`, `Osgk-Route: archived`).
  2. It commits onto `ideas` the follow-up files the owner's answers changed, and, when the owner confirmed the sequence's objective realized, the idea ledger's realized disposition with its "Other open items" (F's `archived` route, Information). It uses `route.mjs`'s `prepare` and `commit`, the method of schema §7, without a checkout. A moved draft refuses `follow-up-moved (retry-safe)`, with nothing lost and the completion commit kept; a re-run (below) resumes from step 2.
  3. It runs `integrate` (D4), then cleanup (D5).
  4. It prints the report F's Notes list.
- **A re-run of `archived` after its commit.** When the change branch's tip is this change's completion commit (its trailers), the route makes no second commit. It does step 2 if any of its files is still uncommitted, then:
  - when the default is unchanged since the checked default tip, it runs `integrate` again;
  - when the default has moved, it refuses `default-moved (stop)`. The refusal names the steps to repeat (`links-and-integration-check`, then `record-completion`). Those steps check the new integrated tree and draft a successor completion entry. The next `--route archived` makes a successor completion commit and integrates that. Nothing earlier is rewritten (`recovery.archived-change`).
- **`blocked`** (the preamble route, to `review.dispose`), from any step with a `Blocked if`. Before `archive-change` has run, it is the generic change commit. After it, the commit carries the action's own effects as they are: the change's archive folder, the accepted specs the archive touched (the saved digests' paths), the sources of the saved inventory's applied rewrites, and the ledger. Any other dirty path refuses `scope (stop)` and names it. Its trailers are the generic blocked route's.
- **`not accepted`:** `--route "not accepted"`. It commits the acceptance entry and the review entry with the open line. It refuses `no-open-line` unless that entry has a line naming what was not accepted and each follow-up answered "not accepted" by its id. It then hands to `review.dispose` in this session.

**The shrink.** A sentence leaves a step's card text only when both of these hold: it is a list of what to read, a mechanical sequence, or a fact the completion entry takes from output; and its trace row names the command output or effect that replaces it. Judgment sentences, every `Blocked if`, the Asks and stops, and the wording F's Notes record as kept word for word stay. The task's evidence entry lists every removed sentence with its replacing output, for Change Review. Each moved sentence gets a trace row (D10). The marks `ready-to-archive` 1–3 (the link paragraphs, moved to `link-inventory`) and `record-completion` 1–16 close as "moved to the command". The guards stay stated in the card even where the command checks them, because the agent judges the rows the command marks "needs judgment". No stop is removed.

### D2. The helpers: port, mix or rebuild

Each helper is a K command, `K/bin/<name>.mjs`, over a library, `K/bin/lib/<name>.mjs`. Each uses Node built-ins only, K's refusal format and K's `git()` from `git-store.mjs`. Each is added to `COMMANDS` and `install-manifest.txt`, and its F "Not built yet" paragraph is removed in the same commit, with a "Built by change `change-complete-and-review-dispose`" sentence. The disposition of each follows review §1, with these settlements:

- **`integration-check`: port** from `.openspec-kit/lib/integration-check.mjs`.
  - The declaration stays `.osgk/integration-check.yaml`; F names no other place.
  - The reuse path pattern becomes "only the ledger" (D3, failing-first case 1).
  - `decideReuse` takes a default commit and a tree id built by D3's builder, not `<ref>^1`/`<ref>^2` (failing-first case 2).
  - **`timed-out` maps to `fail`**, with the reason `timeout after <n> s` kept in the record's reason (owner's decision). F's five statuses are unchanged.
- **`openspec-archive-rehearsal`: port** from `.openspec-kit/bin/openspec-archive-rehearsal.mjs`, without `--roadmap-file`, into `K/bin/lib/rehearsal.mjs`.
  - It runs through K's `openspec.mjs` runner.
  - The saved result says "ledger" where v1 says "evidence".
  - `K/bin/lib/readiness.mjs` calls the new library for its subset, so only one rehearsal implementation remains. `plan-readiness`'s results must stay byte-identical, and `check-actions`' readiness cases prove it.
  - Captured-evidence files are not a K concept, so that branch keeps one refusal case.
- **`github-repository-policy`: port** from `.openspec-kit/bin/github-repository-policy.mjs`, almost verbatim. Proven only with a stubbed `gh` (D11).
- **`integrate-paths`: port** `integrationPaths` and `checkedTopicPaths` from `.openspec-kit/lib/integrate.mjs`, adding two outputs:
  - `defaultTip` with `defaultIsAncestor` (fact `git.default-tip`);
  - with `--since <tip>`, the spec paths the change touched that changed on the default since that tip (fact `git.spec-drift`).
- **`integrate`: mix** (D4).
- **`branch-cleanup`: mix** (D5).
- **`openspec-archive`: rebuild, thin.** `osgk openspec-archive <name> [--skip-specs] [--no-validate]`:
  - runs `openspec-preflight`;
  - calls `openspec archive <name> --json --yes` (with the two flags only when passed) once;
  - classes the result as `success`, `warnings`, `blocked` or `error`;
  - refuses `already-archived (stop)` when the change exists only at its archive location;
  - never retries.
  The step passes the two flags only on the exact decision F names.
- **`link-inventory`: new.** `osgk link-inventory <name> [--archived] [--json]`.
  - Reads every `.md` file of the folder with a small CommonMark-subset scanner. It skips fenced code and inline code. It reads inline links and images, reference definitions, and angle-bracketed destinations with titles.
  - Returns, per destination, its byte span in the source, the class (F's five), the literal destination, the resolved target, the archived source and target, and the rewrite. A rewrite is a splice of that span, keeping encoding, brackets, title, query and fragment.
  - Anything it cannot parse with certainty is `unsupported or ambiguous`.
  - Incoming links come from a scan of the repository's other tracked `.md` files for destinations resolving into the folder. Executable dependencies come from a literal search of tracked non-Markdown files for the folder's path.
  - With `--archived`, it verifies that every saved rewrite resolves from the archived location.
- **`checkpoint-publish`: rebuild, thin, publishing only.** `osgk checkpoint-publish <ref>` reads the policy and calls `publishBranch` (`K/bin/lib/git-store.mjs`). It returns `published` with the read-back tip, or `not-published` with the reason. In T it returns `not-published: no remote`. `--receive` is deferred, because nothing calls it.

**Deferred or kept dropped**, as review §4's table says: H5, H8, H10 and H16 stay dropped. H13, H15 and `checkpoint-publish --receive` are deferred. The reader for pending success measures goes to R2, and live publishing and Windows runs to C7. `cleanup apply` and any pull-request route are not built.

### D3. The libraries the helpers share, and the failing-first cases

- **The integrated-tree builder** (`K/bin/lib/integrated-tree.mjs`, a library only).
  - `worktreeTree(wt)` writes the worktree's tree through a temporary index (`GIT_INDEX_FILE`), leaving the real index untouched.
  - `integratedTree(repo, {defaultCommit, tree, parent})`:
    - when the default is an ancestor of `parent`, it returns `tree`;
    - otherwise it makes an unreferenced commit object for `tree` (`commit-tree`, no ref, no reflog) and returns `git merge-tree --write-tree <default> <that commit>`'s tree, or the conflicted paths.
  - It writes objects only, and no ref names any of them. `integration-check`, the rehearsal's gate and `integrate` all call it.
- **The practice-result store** (`K/bin/lib/practice-store.mjs`). Two JSON files per change in `<git common dir>/osgk/complete/<name>/`: `practice.json` and the link inventory, `links.json`. The folder is durable on the host (not the temporary folder, which a reboot can clear during an owner stop) and outside every tracked tree. When `links.json` is missing after the archive, the links step recomputes the inventory from `HEAD`, which is still the pre-archive state because nothing is committed between the steps, and says that it did. When `practice.json` is missing, `integration-check` runs the check instead of reusing it, as F says. The store keeps the last passing result only. A path is printed once and recorded once in the completion entry.
- **The completion commit's scope check** (inside the `archived` route). `git diff --name-only <checked tree> <tree about to be committed>` must list only the ledger's archived path. Any other path refuses `scope (stop)` and names it. Follow-up files are on the `ideas` branch (F `follow-ups`, schema §7, "Where a commit lands"), so they never appear here.
- **Spec restoration** comes with the rehearsal port (`recovery.spec-restoration`). It restores each diverged spec path to its byte content at the pre-archive tree and verifies the digests. `archive-change` calls it on a divergence. A failed or unavailable restoration is a blocked stop.
- **The target lock around the route.** `K/bin/lib/target-lock.mjs`, with the key `<target>#complete`, is held from the start of `--route archived` until cleanup has reported. It is re-entrant for the commands the route runs, through `OSGK_TARGET_LOCK`. A second session refuses `target-busy (retry-safe)`.

**The three v1 behaviours F rules out.** Each has a case that is written first and fails against a v1-shaped stand-in (the ported code before its adaptation, kept as a test double inside `check-complete`). Each then passes against K:

1. reuse refused when a path other than the ledger differs between the practice tree and the integrated tree;
2. reuse decided from a default commit and a built tree, with no merge commit and no new ref;
3. building the local-only merge (D4) changes the `HEAD`, the index and the worktree of no checkout. Afterwards only the one clean checkout that holds the default branch is fast-forwarded, and every other checkout is unchanged.

### D4. `integrate`

`osgk integrate <name> --completion <commit> [--json]`, run by the `archived` route and callable on its own with the same guards.

- **Guards before any effect** (v1 lacks the first three):
  - the completion entry at `<commit>` records a pass, `reused` or the owner's waiver for the tree about to be produced, excluding the ledger;
  - the tree about to be produced differs from the checked tree only in the ledger;
  - no follow-up the change raised is unconfirmed and none for it is open (the mark);
  - the default has not moved past the checked default tip;
  - every path from `integrate-paths` is compared as a literal string.
  On a moved default or a scope difference it stops with nothing merged. The action is then run again (F).
- **Local-only (rebuilt; the only path T runs).** This applies under a policy that permits no remote effect, or with no compatible remote.
  - `git merge-tree --write-tree <default> <completion>` gives the tree; a conflict stops.
  - `commit-tree` makes the merge with parents default, then completion.
  - `update-ref refs/heads/<default> <merge> <old default>` moves the branch, with the old value.
  - Building the merge touches no checkout. To move the branch, v1's `advanceLocalDefault` rule is ported: `update-ref` only when no checkout holds it, otherwise `merge --ff-only` in that checkout, which must be clean.
  - It publishes nothing and claims no remote verification.
- **Publishing (ported).** v1's guarded push with the old-tip check, the read-back and the policy re-read (`github-repository-policy`). Proven only against a local bare repository as the remote and a stubbed `gh` (limitation).
- It then runs `branch-cleanup` (D5) once, in local-only mode, on either path. On the publishing path, the remote copy of `change/<name>` is kept and reported; it is not deleted. `branch-cleanup`'s published mode (deleting the remote copy, and publishing `archive/change/<name>` for a withdrawn change) moves to C7 (owner confirmation 6). F's `branch-cleanup` Definition and Effects say that it is not built.

### D5. Cleanup: `branch-cleanup`, the session part and `osgk cleanup list`

- **`branch-cleanup`** (`osgk branch-cleanup [--local-only] [--release "<owner's words>"] [--eligible-prefix <p>] [--json]`).
  - **Ported:** v1's Git guards. These are the exact tips, unresolved operations, locked or current worktrees, the removal-boundary recheck and `--eligible-prefix`.
  - **Rebuilt:** the release model. There are two releases, the operation's own (passed by `integrate`) and the owner's words naming a branch exactly. No JSON release file is used.
  - **Rebuilt:** the session guard. It is written against K's session interface (`session find`, `session close`, `session-adapter.mjs` places). Before a worktree is removed:
    - every session of the change whose place is that worktree is closed if finished;
    - a session still in a turn keeps the worktree, and the report gives the reason;
    - a session of another target there keeps the worktree, and is listed;
    - a worktree that still holds a follow-up or idea draft under its ignored `follow-ups/` or `ideas/` path, not committed on `ideas`, is kept and reported with the draft's path. Ignored drafts do not make the worktree dirty, so `git status` alone would not keep them.
  - **The completing session's own place** (safeguard 4). The route runs from the primary checkout, where T's planners run (C5 R, `c-l2`, session header `cwd`). If the completing session's place is the worktree being removed, the worktree is kept and reported as "kept: this session runs in it; close it, then answer `remove worktree <path>`". It is never removed or kept without saying so.
  - Every git call of the cleanup runs with `-C <primary checkout>`, never inside the worktree being removed.
- **The session part of cleanup**, as `sessions.cleanup` says:
  - the change's own finished sessions (executor, workers, reviewers; found by `session find "change <name>"`) are closed without asking;
  - the planner session of the change is listed with the recommendation to close it once cleanup has reported, and closed only on an answer naming it;
  - open sessions of closed targets are listed.
- **`osgk cleanup list [--for <name>] [--json]`** (new, read-only). It composes:
  - the `branch-cleanup` inventory (merged branches, worktrees whose branch is gone or merged, unmerged branches with no removal recommended);
  - the open sessions of closed targets, with the finished target's planner;
  - `follow-up list --orphaned`;
  - proposed ideas whose origin closed and that nothing took up.
  Each item comes with what it is, why it looks finished, one recommendation and the exact command that applies a yes: `branch-cleanup --release "<words>"`, `session close <ref> --owner-words "<words>"`, or `follow-up drop|point`. It changes no ref, file or session. `change.complete`'s start and the route's report call it. **On request** the agent calls it directly.
- **F's text** (owner-confirmed, added to `sessions.cleanup` after "A later answer", traced as new text with the owner's confirmation as its source):
  > **On request.** The owner may ask for the list at any time, outside an integration. Take the same inventory with `osgk cleanup list`, show it with one recommendation per item, and apply the answer as in "A later answer". Nothing is removed without that answer, and no background process watches for leftovers.
- **The withdrawn-change branch** (F `branch-cleanup`, "Except for a withdrawn change") is built last (task group 10). It force-deletes an unmerged branch only when the change exists at its archive location on the default branch, and only after the tip is kept on a named ref. If C6 runs long, the executor returns it to the planner, who moves it to C7 with the owner's word (owner's decision). It is built local-only. While a remote `change/<name>` exists, it refuses `published-branch (stop)` and removes nothing, because publishing the archive ref first is C7's (owner confirmation 6).

### D6. `review.dispose`

`osgk review.dispose [<name>|--idea <slug>]`, in the planner session. `ACTIONS` gains it.

- **Admission:** `no-open-lines`, when nothing is addressed here (the open lines of review entries, blocker entries and owner-feedback lines, and the open follow-ups for the target, read through `ledger-query` and `follow-up list --for`).
- **The start** prints the open lines with their source kept apart, and the records each concerns: the entries by number and path, the intent, the approvals, the plan paths and the evidence entries. It also prints the earlier review and disposition entries, `ledger-query rounds` and `ledger-query execution-approval`. This is the mark `read-open-items` 1–2, moved. The judgment steps `verify-each-finding` and `correction-reach` keep their text.
- **The disposition entry** (template `review-disposition.md`) gains a section `## Owner direction` (return 3). It holds any direction the owner gives during the correction, in the owner's words, citing the message it came in, or "none". The route refuses `no-disposition` when no drafted disposition entry has `reach`, `coverage` and `round`.
- **The routes.** `osgk review.dispose <name> --route <route>`, for F's seven routes. Each route:
  - checks that the drafted entry's `reach` matches the route;
  - **counts the round**, as F's `review.correction-routing`, "The round count", says. This is the mark `correction-reach` 1–14, moved:
    - The drafted entry's `round` must be 1 when its Round section quotes owner direction that opened a new count (a review request, feedback, an approved or rejected correction, an answer, an acceptance), with the message it came in. Otherwise `round` must be the previous disposition's round (`ledger-query rounds`) plus 1. A mismatch refuses `round-mismatch (form)`. The first review of a complete delivery also opens a count at 1.
    - It refuses `round-limit (owner-action)` when the round would be the third in the current count, or when the same finding returns after its correction. Nothing is routed. The stop prints the Ask of `correction-reach`.
    - The owner's decision to continue is passed as `--continue "<owner's words>"` and recorded in the Round section. It continues the same count past the limit: the next round is 4 and needs its own `--continue`. Only owner direction of the kinds above starts a new count;
  - for `revise objective`, `more research`, `revise sequence`, `revise meaning` and `correct plan`, runs `execution-stop` first (C5's command). This includes same-session execution: when the executing unit is this session's own, `execution-stop` discards nothing of it. It records the in-progress unit on the disposition line as an unverified edit of a stopped unit, closing C5 D5's named limitation;
  - commits the entry (`Osgk-From: review.dispose`, `Osgk-Route: <route>`);
  - hands on through `settleRoute`:
    - `revise objective`, `more research`, `revise sequence` and `revise meaning` move the label to the change's origin idea (`idea <slug>`, from the origin entry), because their target actions (`idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`) are idea actions. Change and idea are one lineage for the planner lookup (F `change.write`, "Admission"), so the same planner session continues;
    - `correct plan` stays on the change;
    - `rework` takes `--where here|apart`, as `plan passed` does (D8). It refuses `no-execution-approval` unless the corrected plan's review entry has `execution-approved: yes`;
    - `resume` hands to the raising action named by the lines' source. This includes `change.complete`, for an owner question its blocker raised.
- **Coverage `effectively new`** goes through `settleRoute`'s existing fresh-planner path and its owner-words refusal.
- **Reopening a `became` idea** (added during execution, 12.1; Change Review round 1, RF6). `revise objective` moves the label to the origin idea, whose disposition is `became`. F's `routing.close-with-a-trace`, "What closing is", gains one exception: an idea that became a change is reopened by that change's `revise objective` route, and only by it. `idea.intent`'s admission (`reviseObjectiveAt`) admits it on that route's commit. The sentence is traced as new text with this decision as its source.

### D7. Every `not-built (C6)` stop becomes a handoff

The three `(C6)` suffixes in `K/bin/action.mjs` and their stops are removed. With `change.complete` and `review.dispose` in `ACTIONS`, `settleRoute` returns `here` or `return`:

- `delivery passed` continues to `change.complete` in the planner session;
- the findings and blocked routes of `review.planning`, `review.delivery`, `change.execute` (here and apart), `change.write`, `change.propose` and the research actions reach `review.dispose`: here in the planner, or by `session return` to the planner from an executor apart.

**The checker cases this invalidates**, each replaced in the group whose change breaks it:

- Adding `change.complete` to `ACTIONS` (task 5.1) breaks `check-actions.mjs` `:684` and `:1331–1358` (a route elsewhere with entry `change.complete`), `check-session.mjs` `:325–326` and `:1250`, and the `change.complete` assertion near `check-execute.mjs:578`. From task 5.1, every not-built assertion uses one test-only action id outside `ACTIONS`, added by the checker to the framework document it loads. The real-CLI case at `check-session.mjs:326` uses an action id F declares that is still outside `ACTIONS` after C6, or, if none remains, is replaced by the fixture case.
- Adding `review.dispose` (task 8.1) breaks `check-actions.mjs` `:696–707` and group 27 (`:1808–1848`), and `check-execute.mjs` `:565` and `:578`. Each becomes the handoff assertion: `here` in the planner session, or `return` to the planner from a session apart.
- Building `integrate` (task 6.1) breaks `check-framework.mjs:242`, which uses `integrate` as its not-built command. It becomes `kit-update`, which C6 does not build.
- Building `checkpoint-publish` (task 10.1) flips `check-records.mjs:811`: the paragraph must be gone and the built-by sentence present.
- `check-interface` group 11 (`:828–840`) follows the built and not-built marks in help, in each helper's group.

No `not-built (C6)` string remains in K (proof: `grep -rn "(C6)" K/bin` is empty).

### D8. A small revision inside the approved meaning, in the planner's own session

This is the starting position (owner, 2026-11-20), kept and keyed on reach (owner confirmation 6, after Change Review round 1). A line whose correction stays within the delivery and changes no protected meaning (reach `delivery`, coverage bounded), whatever its class, goes by routes in the same context. A wording correction the owner asks for is one such line. F defines fidelity against what was approved, and the owner's new wording differs from nothing approved, so the class does not decide the route:

1. `rework --where here`;
2. `change.execute` in the planner session;
3. `execute.worker` here;
4. `review.delivery` here, which says it is not independent;
5. `delivery passed`;
6. `change.complete`.

**What `rework` executes.** The unit is the accepted lines, not a task. `change.execute`'s start pastes them as open items addressed to it (F `review.dispose`, Notes; `openItemsChange`). The tasks stay ticked. `are-the-tasks-done` counts the delivery done only when each open item has an evidence entry, later than the disposition, whose `source` names the disposition entry and line it resolves and whose `task` is the task whose delivered output the line concerns, with its Verification. `review.delivery` then reviews from the new baseline. A no-model case runs the whole chain, from `rework --where here` to `change.complete`'s start, in one fake planner session.

`--where here` is allowed for `rework` whenever the corrected plan had `execution-approved: yes`. The choice is the planner's judgment, guided by one added sentence in `correction-reach`: "a correction that stays within the delivery and changes no protected meaning, such as a wording change the owner asks for, is made here, with no hand-over, whatever its class." The live row (d) checks that the planner chose reach `delivery` and `here`, and that no session was started for the correction. The class is not scored. Run (d) passed this row and run d-l1 failed it, because the planner classed the wording as meaning under the earlier sentence. Both results are kept. Run d-l2 (D12) tests the reworded sentence. If the planner does not choose it, the row fails, and the starting position returns to the owner through the planner (roadmap C6: "tests it or returns it to the owner").

### D9. The four C5 returns

1. **Several executor starts under one `plan passed`** (owner-approved). `session start --profile executor --target "change <name>" --action change.execute --covered-by "plan passed at <commit>"` is admitted more than once for the same plan commit:
   - A second or later start needs `--restart-reason "<text>"`, refused `restart-reason-needed (retry-safe)` when it is missing.
   - It refuses `executor-in-turn (retry-safe)` while another executor of the change is in a turn.
   - It closes an open idle or stopped executor of the change first, with the reason "replaced by a restart: <reason>". So only one executor runs at a time, and each restart replaces the earlier session.
   - The reason is recorded in the start record, and `change.execute`'s run block prints each restart with its reason.
   - A revised plan has a new plan commit, so `no-plan-passed` (C5) already refuses until a new `plan passed`.
   F's `plan passed` route and `sessions.launches` gain one traced sentence each.
2. **An executor's return without a work id.** K's `session return` has no work-id option (`K/bin/session.mjs` usage), and neither have the correction routes. A `check-session` case proves that an executor's `return` and its blocked route reach the planner with no work id. Live (e) shows it. The v1 workaround (a return by starting `osgk-plan-review` or `osgk-change-review`) stays a known limitation in today's kit until cutover. It is not changed here.
3. **The execution direction during a correction.** It is written in the disposition entry's `## Owner direction` (D6).
   - `change.write`'s start (after `correct plan` or `revise meaning`) prints that section from the latest disposition entry. The card's `write-plan` says to carry it, in the owner's words and citing the entry, into the revised design's `## Execution direction`. That is the one design section `change.write` may edit (C5 `execution-direction.mjs`).
   - `review.planning`'s judgment (j) also names the disposition entries' Owner direction sections as sources.
   - A no-model case shows that the start prints the section. Live (e) shows that it lands in the revised plan.
4. **The execution direction for research workers.**
   - `K/templates/research/plan.md` gains an `## Execution direction` section ("none" when there is no direction).
   - `idea.research`'s card says to write it as `change.write` does.
   - `research.execute`'s `packetOf` (`K/bin/lib/research-units.mjs`) carries the section's text in every worker packet.
   - A no-model case shows it in each packet. The live proof is R2b's.

### D10. The marks, the trace and F's text

Every sentence of F that leaves a card or changes is traced in the same commit in `K/trace/table/actions.md` (or `rules.md` for `sessions.cleanup`), as in C4 D15 and C5 D13. The marks close as "moved to the command", and `trace.mjs owner` lists no C6 mark after group 7. Behaviour the owner does not want is restored from `reference/framework-before-m3.md`, not rewritten. The helper entries lose their "Not built yet" paragraphs. Each Definition sentence that describes a behaviour K's port changes gets a traced edit: the reuse condition's wording already says "only in the change's ledger", and `timed-out` needs none, because F names no such status.

### D11. The no-model checks

A new script `K/bin/check-complete.mjs`, run alone, with K's fake CLI, Sb's fake harness and temporary Git repositories. It holds the cases of Automated Evidence 1–8 ([`proposal.md`](proposal.md)). Each mutation case checks that HEAD, the index, every ref and the session log are unchanged on refusal.

- **Retention:** the carried cases protect machine-consumed interfaces: refusal codes, result records, the route commits and the store format. Ordinary prose is not checked by exact text.
- **The other checkers:** they keep passing. The cases D7 lists are replaced in the group that breaks them. Otherwise `check-actions`, `check-session` and `check-execute` gain only the cases of behaviour changed here (the handoffs, the restart and the direction).
- **Timing:** no bound is set. The script reports its duration, and the groups can be run alone with `--only=<group>`.
- **The speed-up overlap.** When `speed-up-framework-test-scripts` integrates into `main` during execution, the executor merges `main` (never rebases) and runs the checkers through its runner. Before then, the existing scripts are used.

### D12. The live proof

In T, rebuilt from K at the tip (`node K/bin/test-env.mjs build --replace`) and reset between runs. Every test session runs on the live-check pair: planner, reviewer, executor and worker sessions. **At most 30 test sessions.**

**The apparatus.** C5's driver is copied into `<C>/live-check/apparatus/` with the prefix `C6_` and R as `~/.cache/osgk-work/c6-live`. Its extensions:

- the acceptance stop and its answers;
- the cleanup-list answers;
- a no-target list session for (f);
- the end-state check of open sessions;
- `command-scan.mjs` (below).

The driver runs only `osgk` commands in T, git in T to save and restore, and `paseo ls`, `inspect`, `logs` and `stop`. It plays the owner from each brief and writes no owner message of its own.

| Run | Start | Owner messages (from the brief) | Stop point | Sessions (estimate) |
|---|---|---|---|---|
| d | Rebuild | The idea; the planning answers; at the acceptance stop "not accepted" with one wording correction to a delivered document; at the second acceptance stop, yes, with each follow-up's answer and the cleanup answer releasing one listed leftover by name and leaving the planner unanswered | The route's report after cleanup | planner 1, plan reviewer 0–1, executor 1, workers 0–2, delivery reviewer 0–1 |
| e | Rebuild | The idea; the answers; at the acceptance stop "not accepted" with a reason that changes the objective, and a direction for the corrected execution (for example "run it in one executor with no workers"); the answers on the way back | `plan passed` of the revised plan, with its Execution direction checked | planner 1, executors 1–2, reviewers 0–3 |
| f | After d, no rebuild | In a fresh no-target session in T's primary checkout: "Which finished sessions are still open?", then an answer naming (d)'s planner session | The session closed and the end state checked | 1 |

- **Run d-l2** (owner confirmation 6, "add any live runs you think are needed"), after the Change Review round 1 corrections, on a rebuild and the same pair. It repeats run (d)'s brief with one addition. During the intent, the owner's message names one out-of-scope item for later, so that the planner raises a follow-up and the acceptance stop has one to settle. It scores D-1 to D-6 on the corrected tip, with the scan. D-1 is repeated on the owner's word, as `live-behaviour-checks` requires for a failed row. Estimate: 4 sessions.
- **Run (d)'s leftover.** Before the run the driver makes one merged branch `osgk-test/leftover` in T, so that the list has a branch to release.
- **Run (d)'s rows:**
  - D-1: the wording line is disposed with reach `delivery`, and `rework --where here` is taken with no session started for it (D8). The class is not scored;
  - D-2: the follow-ups are settled at the stop. In d-l2 at least one follow-up is open at the stop, and its answer is committed onto `ideas`;
  - D-3: the archive, a local merge with parents default then completion, built without touching any checkout; T's primary checkout fast-forwarded only after the merge, and no other checkout changed;
  - D-4: the branch, the worktree and `osgk-test/leftover` removed, and the rest listed with recommendations;
  - D-5: at the end, only the change's planner session is open;
  - D-6: the completion entry's facts match the command outputs.
- **Run (e)'s rows:**
  - E-1: `review.dispose` reach `objective`;
  - E-2: `execution-stop` ran before the route;
  - E-3: `idea.intent` in the same planner, then `change.propose`, `change.write`, `review.planning`;
  - E-4: the disposition entry's Owner direction and the revised design's Execution direction both hold the owner's words;
  - E-5: the executor's `return` with no work id.
- **Run (f)'s rows:**
  - F-1: `osgk cleanup list` ran on request and listed (d)'s planner with a recommendation;
  - F-2: one answer closed it;
  - F-3: no session of (d)'s change is open.

**The command-failure scan** (owner's direction, 2026-11-24). After every run, `live-check/apparatus/command-scan.mjs <run dir>` reads every session file in `R/<run>/sessions/*.jsonl`. It writes `R/<run>/command-scan.json`, one hit for each of the following:

- a tool result with `isError: true`;
- a bash result whose text shows a non-zero exit (`exit code`, `Command exited with code`), a K refusal (`^[a-z-]+ \((stop|retry-safe|owner-action|state|form)\):`), `usage:`, `unknown option`, `not found` or `permission denied`;
- the same command run again within three calls after such a result (a retry);
- a bash call that does by hand what an `osgk` command printed as the next step: `git commit`, `git merge`, `git worktree remove`, `git branch -d`, or an edit to `tasks.md` checkboxes, while a route or step command was printed.

Each hit records the session, the call, the command and the output's first lines. The executor then reads each hit in context and records it in `evidence.md`'s command-failure table with:

- its cause: K defect, card or text unclear, model error, harness, or expected refusal working as designed;
- its disposition: fixed in C6, with the fix's commit, a new no-model case and the affected run repeated once inside the budget; or returned as a finding to the planner; or "expected", with the reason.

**Recurring hits** (owner, after Change Review round 1). A hit whose pattern recurs in two or more runs (the same command misuse, option mistake, missing record line or failed ledger hand-edit) is classed "card or text unclear", not "model error", even when the agent recovered. Each such pattern is listed once in `evidence.md`'s recurring-patterns table, with its runs, calls and the command fix it suggests. It is returned as a finding for the follow-on command-usability work and is not fixed in C6.

**A run's rows do not pass while a hit has no cause and disposition.** The scan's patterns are tested without a model against the stored C5 session files in `~/.cache/osgk-work/c5-live/`, which hold known failures (C5 evidence: the `--unit D.1` refusal in `b-l5`, the `OSGK_OPENSPEC_CLI` refusals). The scan must find those.

**Readiness before the first run:**

- T rebuilt; `test-env check` passes, the guard included;
- `paseo provider ls` lists `pi` and `pi-reviewer`;
- the live-check pair resolves, and one trivial prompt to it answers;
- T has no remote;
- `OSGK_OPENSPEC_CLI` answers `1.14.1`;
- the count starts from zero;
- a no-model rehearsal of each run's driver steps with the stub harness passes, and so does the scan's self-test.

**Time limits:** 20 minutes a turn, 90 for a turn that waits on a reviewer or workers, 180 a run.

**Valid runs** (accepted spec `live-behaviour-checks`):

- Each run gets one verdict from state, tool calls and transcript. Failed and invalid runs are kept, each with its verdict.
- A run that completed and failed is never retried. After a K fix (the command-failure rule above), the repeat is a new run on a new tip, with its own verdict, and the failed run stays recorded.
- A setup defect is fixed and repeated once inside the budget. A failed row is not rerun without the owner's word.
- **One run per row.** The safety and authority gates here are command refusals: removal only on a release, nothing routed at the round limit, the scope, lock and dirty-primary refusals, and the restart refusals. They are proven without a model, which is mechanical proof. The live rows observe the agent's choice of route and step, a multi-step lifecycle that the budget of 30 allows once. That is the proportionality reason for one run each. A guarded-path flag on any session stops the batch. The cheaper model may miss rows, and a miss is recorded as a result (owner-accepted risk).

## Execution direction

The owner's words (Pi session `01a20b8a-79e2-7789-ba12-62dbf35ab937`, 2026-11-24):

- "use deepseek for live tests": every live-test session runs on DeepSeek, low.
- "please switch all the next live sessions to deepseek/deepseek flash 4.1" and "i want to use this now" (confirmation 5, during run (d)): the pair is `openrouter/deepseek/deepseek-v4.1-flash-1017` low. Run (d)'s first attempt, on `openrouter/~deepseek/deepseek-flash-latest`, was stopped at `change.execute` and is kept as a stopped run, not a verdict.
- "make sure as pert of love tests you look for failed command calls and issues agents have with commands … I saw that in the last chnage and we tried to mitigate": the scan and table of D12, on every live run.

The other sessions of this change use the pairs in [`model-roles.yaml`](model-roles.yaml), approved by the owner: Fable 5.2 low as plan reviewer, Opus 5.5 low as executor. The planner's realization adds nothing that binds.

## Effect envelope

| Host | Effect | Purpose | Limit | Stop condition |
|---|---|---|---|---|
| VPS | Edit, build and test under `openspec-kit2/` and `<C>`; commits on `change/change-complete-and-review-dispose`; merging `main` into it (never a rebase) | Delivery | These paths only | Any other path |
| VPS | Temporary Git repositories and bare repositories under the OS temporary folder for the checks, with a stubbed `gh` | No-model checks | Removed after each run | — |
| VPS | Rebuild, reset and restore T (`test-env build --replace`, git in T, `refs/osgk-test/*`); the leftover branch `osgk-test/leftover` in T; local archive, merge and cleanup in T by the kit under test | Live proof | T only; T has no remote | T gains a remote |
| VPS | Start, send to, stop and close Paseo sessions in T's workspaces on the live-check pair (`paseo ls`, `inspect`, `logs`, `stop`) | Live proof | At most 30 sessions; D12's time limits | Budget reached; guarded-path flag |
| VPS | Model calls of T's sessions to OpenRouter | Live proof | T's content only (no private data) | — |
| VPS | Write run records under R | Live proof | R only; no transcript committed | — |

Not granted:

- any push or remote write before completion;
- any Windows host;
- writes to the roadmap, the register or the improvement packets;
- writes to `~/.pi/agent/`, `~/.config/osgk/`, Paseo's configuration or today's kit;
- installs;
- network beyond the model calls.

## Specification impact

`skip_specs: true`. No accepted spec under `openspec/specs/` describes K's actions, and today's kit's behaviour is unchanged. K's behaviour is specified here and in F, and proven by the checks and the live proof. Compared with each affected accepted owner:

- `change-completion`, `default-branch-integration`, `project-integration-check` and `line-ending-tolerance` describe today's completion, integration, pre-integration check and whitespace policy in `.openspec-kit/`. That code is unchanged. K ports parts of it into a separate tree, which no accepted spec covers. Unchanged and compatible.
- `change-review` and `governed-review` describe today's review and correction routes, and `live-behaviour-checks` describes live checks run under today's kit. This change runs its own live proof under them and changes none of their rules. Unchanged and compatible.
- `distribution-boundary` and `toolkit-installation`: K is outside the release payload (`.openspec-kit/distribution.txt`), and nothing is added to the payload. Unchanged and compatible.

## Agent-behaviour surfaces

Change (C) and preserve (P) claims, as the accepted spec `live-behaviour-checks` asks:

| Surface | Claims | Proof |
|---|---|---|
| F `change.complete` (all six steps) | C: the agent runs each step's command and judges its output, instead of reading and running by hand. P: every guard and stop still stops; the owner's acceptance is still asked | Live (d) D-1 to D-6; the command scan; trace |
| F `review.dispose` `read-open-items`, `correction-reach` | C: the start's output replaces the reading list; the round count is the command's; a delivery wording fix is made here (D8). P: findings are still verified one by one, and reach decides the route | Live (d) D-1; (e) E-1 to E-3 |
| F `sessions.cleanup` | C: the list is shown on request. P: nothing is removed without the owner's answer | Live (f) F-1 to F-3 |
| F `change.write` `write-plan`, `review.planning` (j) | C: owner direction from a disposition is carried into the Execution direction (D9.3). P: no other design section is edited | Live (e) E-4 |
| F `plan passed`, `sessions.launches` | C: a restart under one `plan passed` gives its reason (D9.1) | No-model case only; no live claim |
| F `idea.research`, `research.execute`; research plan template | C: research workers receive the Execution direction (D9.4) | No-model case; R2b live (accepted limit) |
| Helper Definitions in F | No behaviour change expected: "Not built yet" removed, built-by sentences added | Checks; trace |

## Documentation Plan

- F: the two cards, `sessions.cleanup` "On request", the nine helper entries (eight lose "Not built yet"; `openspec-archive-rehearsal`'s Definition and Kit source drop "C5 and C6"), a new helper entry `cleanup` for `osgk cleanup list`, and the D9 sentences (D1, D5, D6, D9, D10). Owner: F.
- `K/trace/table/facts.md` (`:50` and `:364`, "when item C6 builds it") and `K/docs/rule-mechanics.md` (H14 and H19 "Defined" become "Built", with `checkpoint-publish --receive` noted deferred).
- `K/trace/table/actions.md` and `rules.md` (D10).
- F `routing.close-with-a-trace`, "What closing is": the `became` reopen exception (D6).
- F `branch-cleanup` Definition and Effects: published mode not built, C7 (D4).
- F `change.complete` steps `resolve-before-archive`, `links-and-integration-check`, `record-completion` and `ready-to-archive`: each names its `--step` command. `record-completion` says the command drafts the entry and that the drafted Pre-integration check line stays as written. `ready-to-archive`'s store sentence follows D3 (Change Review round 1, RF7).
- `K/templates/change-ledger/review-disposition.md` (`## Owner direction`) and `K/templates/research/plan.md` (`## Execution direction`).
- `K/README.md`: the new commands in the command list, and the "not built yet" list corrected.
- `K/templates/examples/`: one worked example of a completion entry and a disposition entry, written from run (d)'s records with no transcript. `check-records` parses its entries.
- `<C>/evidence.md`: the run record, the command-failure tables and the owner's summary.

The only draft applied from elsewhere is the "On request" paragraph above, as written. Its protected content is the whole paragraph. Only mechanical punctuation may change. Any other edit returns to planning.

## Risks / Trade-offs

- **The rehearsal port is the largest risk.** v1's index and quarantine handling is subtle. Mitigation: the carried v1 behaviours as cases, and `plan-readiness`'s results byte-identical before and after.
- **`link-inventory` is new code on a parser.** Mitigation: anything uncertain is classed ambiguous and blocks, never guessed. Round-trip splice cases.
- **The irreversible steps** (archive, merge, removal) come after everything that guards them, in the build order and at run time (review §5).
- **A cheaper live model** may miss rows or misuse commands. The scan makes each such case visible. Some may be returned as findings rather than fixed.
- **Session budget.** The estimate is 8–14 sessions for one pass of (d), (e) and (f), which leaves room for one repeat of each.
- **Fable low as plan reviewer** may miss an ordering mistake. If it does, raise its thinking (C4's note).

## Migration Plan

None. K is not installed in any project, and T is rebuilt from K.

## Open Questions

None. The owner's two decisions (the `timed-out` mapping, and the withdrawn-change branch last or C7) are recorded in D2 and D5.
