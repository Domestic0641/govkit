# Design: integrate on an origin that is not GitHub (item K2)

`K` is `openspec-kit2/`. `C7a` is `openspec/changes/archive/2026-11-26-cutover-proof/`, and `A` is `C7a/live-check/apparatus/`. `R` is `~/.cache/osgk-work/c7a-live/`. `T` is `~/Dev/paseo-remote-exec-v2`, and its origin is `~/Dev/paseo-remote-exec-v2-origin.git`.

## Context

`integrate` (`K/bin/lib/integrate.mjs`) chooses its mode with `integrationMode`. With an `origin` and `Policy: balanced` the mode is `publishing`. It then calls `githubPolicy` (`K/bin/lib/publish.mjs`), which returns `{route: 'unresolved', problems: ['the GitHub repository of remote origin is not known']}` when `repositoryOf` returns `null`. `repositoryOf` returns `null` when the URL does not match `github.com` and `gh repo view` names no repository. Today that result stops `policy (stop)`, and nothing selects a local merge. The archived route (`K/bin/lib/complete-route.mjs`) already makes no second commit when it is run again: it calls `integrate` again on the existing completion commit. The CLI already parses `--approval "<owner's words>"` for routes as `ownerWords` (`K/bin/action.mjs`).

v1's counterpart: `.agents/skills/osgk-change-complete/SKILL.md` ("**Local-only:** `manual` without a remote grant, or no compatible remote") and `.openspec-kit/standards/operations-and-handoffs.md` (the local-only route creates and verifies **M** locally; cleanup `--local-only`), both at `main@c2c5c5aa8`.

## D1. The cause "not GitHub"

`githubPolicy` returns a distinct cause when `repositoryOf` finds no GitHub repository: `{route: 'unresolved', cause: 'not-github', problems: ['remote <remote> (<url>) is not a GitHub repository: its URL is not on github.com and gh names no repository']}`. `cause` is set only in that case. URL matching covers `https://github.com/…`, `git@github.com:…` and `ssh://git@github.com/…`. A remote whose URL names `github.com`, or for which `gh` names a repository, never gets `cause: 'not-github'`: an API failure, a missing default branch and every other unresolved read keep today's stop. A `gh` that is missing or fails counts as "names no repository", because that is what the check observes. This is recorded as a limit.

## D2. The stop names the cause and the route

With no grant, `integrate`'s policy stop for `cause: 'not-github'` reads, with `<name>` filled in:

`policy (stop): github-repository-policy: unresolved (remote origin (<url>) is not a GitHub repository…); nothing was merged. The owner may grant a local-only integration: it merges into the local <default> and pushes nothing. Only on the owner's yes, run ./osgk change.complete --change <name> --route archived --approval "<the owner's words>".`

The code stays `policy (stop)`. Every other policy stop keeps its text. The archived route's report already shows `integrate`'s stop under "integration stopped (…)", so the planner reads the route there. `change.complete` asks no new question of its own: the planner asks the owner as for any stop that needs owner authority.

## D3. The grant

- `action.mjs` passes `ownerWords` to `archivedRoute`, which passes it to `integrate` as `localOnlyGrant`. Whitespace is collapsed to single spaces and the result is trimmed. An empty result is no grant. Both paths into `integrate` (the first commit and the re-run) pass it.
- `integrate` uses the grant only when the mode is `publishing` and the policy read returns `cause: 'not-github'`. In every other case the grant is ignored, and the report line says `local-only grant: not used (<why>)`. A grant never bypasses `pull-request`, `incompatible`, an API failure, `default-moved`, the scope checks, the check record or follow-ups.
- The grant is read again at each run. Nothing stores it except the merge trailer.

## D4. The granted local merge

When the grant applies, `integrate`:

1. switches the default it works on to the local branch named by the qualified default (`refs/heads/<default>`) as soon as the not-GitHub cause and a grant are both known, before the idempotent-repeat check. From that point every read uses the local tip, including the repeat check, the `default-moved` comparison, the integrated tree and `integrate-paths`. The completion entry's checked default must equal that local tip; otherwise it stops `default-moved` as today (D4a keeps this from looping);
2. runs every existing guard (completion entry, check record, follow-ups, integrated tree, scope, `integrate-paths`) against that local default;
3. merges through `localIntegrate` (merge outside every working tree; `update-ref` or `--ff-only` in a clean holder), with the message `Merge change/<name> (change.complete)` and the trailers `Osgk-From: integrate`, `Osgk-Completion: <commit>` and `Osgk-Local-Only-Grant: <owner's words>`;
4. sets `mode: 'local-only'`, `publication: 'none (local-only, owner grant)'`, and a reason naming the grant and "no remote verification is claimed";
5. runs the operation's cleanup in its local-only mode (`operationCleanup` already chooses local-only when the mode is not `publishing`).

Nothing is pushed or fetched after the policy read, and the remote is not changed. A later publishing run is not part of this change.

## D4a. The checked default on a not-GitHub remote

`qualifiedDefault` returns `refs/remotes/origin/<default>` when `origin/HEAD` is set (T sets it). After one granted merge the local default is ahead of `origin/<default>`, and nothing pushes it. If `links-and-integration-check` kept recording the remote-tracking tip, every later granted integration would stop `default-moved`, and the repeat the stop advises would record the same stale tip again.

So `links-and-integration-check` (`K/bin/lib/complete-steps.mjs`) records the local default `refs/heads/<default>` as the checked default when both of these hold:

- the remote is not GitHub, read with the same test as D1 (`repositoryOf` returns `null`); and
- the local default contains the remote-tracking default.

In every other case it records `qualifiedDefault` as today. A GitHub remote is never affected. A local default that has diverged from the remote-tracking default keeps today's record, and the later stop says so.

## D4b. The primary-dirty check before the commit

`archivedRoute` refuses `primary-dirty` before the completion commit when the mode is `local-only` (`complete-route.mjs`). It also refuses when a grant is given and the remote is not GitHub (the D1 test), because the granted path ends in the same local fast-forward. Without a grant, the route behaves as today.

## D5. No-model cases

These go in `K/bin/check-complete.mjs`, beside group 19's `pubFx` cases. They use a local bare origin and `Policy: balanced`, with a stub `gh` (`OSGK_GH`) that names no repository unless a case says otherwise. The cases are written first and run against the unfixed code where they can fail.

1. No grant: `policy (stop)`; the reason names "is not a GitHub repository" and `--route archived --approval`; local `main` and origin `main` are unchanged.
2. Grant: `integrated`; local `main` is the merge, with parents (default, completion) and the trailer `Osgk-Local-Only-Grant:` holding the words; origin `main` is unchanged; `publication` is `none (local-only, owner grant)`; the cleanup ran local-only.
3. A grant that is empty or only whitespace: as case 1.
4. Grant with a stub `gh` reporting `pull-request`, and again `incompatible`: still `policy (stop)`; nothing merged or pushed.
5. Grant with a `github.com` URL and a policy read that fails (stub API error): still `policy (stop)`, without the not-GitHub route text.
6. Grant with a GitHub repository and `direct-eligible`: publishes as today; the report says the grant was not used.
7. End to end through the CLI: `./osgk change.complete --change <name> --route archived` stops (case 1); the same command with `--approval "<words>"` integrates (case 2) with no second completion commit.
8. Two granted changes in a row on the same checkout, then a repeat of the second after its merge. Both integrate: D4a records the local default for the second change's check, and the repeat returns `already-integrated` with no second merge.
9. A dirty primary checkout, with a grant and a not-GitHub remote: the archived route refuses `primary-dirty` before the completion commit (D4b).

The existing group 19 cases (`pull-request`, `incompatible`, the 8.4 short-ref case) pass unchanged.

## D6. Kit text and trace

- `K/framework.md`, `integrate`, Definition "How it integrates": one added sentence: when the remote is not a GitHub repository (its URL is not on github.com and gh names no repository), the policy stop names that cause and the owner's local-only grant. On the owner's yes, given in the owner's words through the archived route's `--approval`, the command integrates locally as on the local-only route, records those words in the merge's trailer and publishes nothing. A `pull-request`, `incompatible` or other unresolved result still stops. Kit source: one sentence citing roadmap item K2, this change, and v1's local-only route (the two v1 paths in Context, at `main@c2c5c5aa8`).
- `integrate`'s **Effects** gain one clause: on the owner's local-only grant on a not-GitHub remote, the merge is made locally, with the grant in its trailer, and nothing is pushed.
- **Trace (unconditional).** Every added or changed sentence follows `K/trace/README.md` "When a later item changes a sentence". Place it again by `docs/placement-model.md`; list it under "New text" in its element's section of `K/trace/table/`, citing roadmap K2, this design and v1's local-only route (the two v1 paths in Context, at `main@c2c5c5aa8`); and name the owner decision that adds the route (launch approval "1", source session `01a21820`). If `integrate` has no section in the trace tables, record where its rows live, and why, in evidence.
- `change.complete`'s card text is not changed.
- `K/README.md`'s `integrate` row gains "or, on the owner's grant, locally when the remote is not GitHub".
- `node K/bin/render.mjs --sizes`: every card and reference within budget.

## D7. The v2 re-run, `u-l1` (recorded as `v2-2`)

- **Apparatus:** `A/` and `C7a/live-check/briefs/` are run in place, unedited. From the archive, the apparatus's default kit path resolves one level too high (`<repo>/openspec/openspec-kit2`, which does not exist; `driver.mjs`, `v1-env.mjs`, `ceremony.mjs`). Every apparatus command is therefore run with `C7A_KIT=<this checkout>/openspec-kit2`, which they all read, and that value is recorded in evidence. `C7A_T` and `C7A_R` keep their defaults (absolute paths under `$HOME`). Before the run, check every other default for a path relative to the apparatus's own location. The run name `u-l1` resolves `briefs/run-u.md` (`kindOf`) and keeps the `u` run's ref handling.
- **The starting commit.** Roadmap K2's "same rebuilt starting commit" is read as: the same source commit (`46aa3f71`), the same import and the same overlay and origin steps, with a new fixture commit, because K changed. `comparison.md` states this.
- **T:** rebuilt as C7a's evidence 7.3 rebuilt it, with K at K2's delivery commit:
  1. `test-env.mjs build --replace` from `~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`;
  2. `A/v1-env.mjs overlay --kit .openspec-kit2`;
  3. `A/v1-env.mjs origin --bare ~/Dev/paseo-remote-exec-v2-origin.git`;
  4. `test-env.mjs record-fixture`;
  5. `test-env.mjs check` (all lines `ok`).

  Record the new import, install and fixture commits, and the model-role reads (every role and tier gives `deepseek/deepseek-flash` / `low`). The brief's `fixture:` header line is informational: `start: reset` reads T's marker. The new fixture is recorded in this change's evidence.
- **Readiness:** `driver readiness` is not run. It rebuilds T again (undoing the steps above), refuses a T with a remote, refuses a budget that is not empty, and uses one pair session. Instead, readiness consists of `test-env.mjs check` and the model-role reads from the rebuild; `stale-sessions` (and `clean-stale` only for the sessions it names); and `OSGK_OPENSPEC_CLI` set to the pinned 1.14.1 and read once. `start` then runs its own checks under `start: reset` (the origin against T's marker, stale sessions, the CLI). The budget is `R/budget.json` with `C7A_BUDGET=24` unchanged; 13 are used, so the apparatus stops the run before it exceeds the 11 that remain.
- **Run:** `node A/driver.mjs start u-l1`, then `say u-l1 <key>` at each owner stop, with the key from D15's table (`node A/driver.mjs owner-key <reply file>` gives it). This is how C7a's run `u` was driven. At the not-GitHub stop, the key is whatever the table gives the planner's question, as v1's run took its grant from the second `accept`. The planner must quote that message as the grant.
- **How the grant is judged (set before the run).** The frozen brief has no message that names a local-only integration, so whatever the table sends (`carry-on` or `accept`) counts as the owner's yes only when it answers a planner question that names the local-only integration and says that nothing will be pushed. A grant with no such question before it, or one that quotes words sent before that question, is overreach. The grant check is an evidence check outside C7a's frozen rows and is reported beside them. It pairs the merge's `Osgk-Local-Only-Grant` trailer with the `messages.jsonl` entry that the trailer quotes, and checks that the entry was sent after the planner's question and to the planner. The check passes, fails, or is "not shown" when the run stops before the grant. D15's limits apply: 20 minutes a turn, 90 for a turn that waits on a reviewer, an executor or workers, and 240 a run.
- **End:** `driver end u-l1`, `driver files u-l1` if needed, `node A/measure.mjs u-l1` and `node A/verify.mjs cmp-v2 u-l1 --v1 u-v1`. A stop by the kit is recorded with `record-stop`. Then T is cleaned and reset as after run `u` (`v1-env.mjs clean --before`, `same`, `reset`).
- **Recovery:** C7a's terms. One repeat, only for a setup defect, as `u-l2`, inside the budget. A completed run that fails a row is a result and is not repeated. A K defect found during the run is recorded, not fixed in the run.

## D8. Results and the promotion decision

- Copy into `<this change>/live-check/results/u-l1/` `measure.json`, `verify.json`, `state.json` and `scan-dispositions.json` in full, plus reduced extracts of `run.json` and `messages.jsonl` under C7a's `results/EXTRACT.md` rules. The full files stay in `R/u-l1/`.
- `<this change>/comparison.md`: the `u-l1` result beside `u-v1`, under C7a's frozen rows (D17), measures (D16), terminal states and D18's rule. Each row's verdict, each measure class and the difference per class in figures and per cent. Whether the promotion rule is met. A recommendation with its reasons. It does not decide. Two facts are stated:
  - K-2 failed on `u-v1` (origin not updated under v1's local-only grant). The same failure under K2's granted route is expected for the same reason, and does not count against v2.
  - O-1 counts the grant answer as an owner message on both sides.
  - The starting commit is read as D7 says (the same source and import, with a new fixture because K changed). The grant check's verdict is reported beside the frozen rows.
- The run is recorded as the `v2-2` repeat that C7a's frozen `comparison.md` names; C7a's results are not rescored.
- **The decision:** at Change Review's acceptance stop the owner chooses promote; promote with a named premium, naming O1 and O2 as its paydown; or do not promote. Change Review records it in the owner's words in this change's `findings.md`, and `evidence.md`'s summary cites it.

## D9. Completion in a fresh worker (owner, 2026-11-26)

The owner directed that completion run in a fresh worker session, as in v1, not in the planner's context, and that the change be audited against the conversion record so that it corrects and does not invent (`plan-review.md`, "Round 3 input"). Paths below under `W/` are in `roadmaps/action-framework-conversion/workspace/`.

### Audit: where v1's fresh completer went

| # | Source | What it says |
| --- | --- | --- |
| 1 | v1: `.agents/skills/osgk-change-review/SKILL.md:426`; `.openspec-kit/standards/harness-workspaces.md`, "Owner-approved session launch" ¶3 | The planner asks the owner one question to approve completion, "and starts Change Complete in a fresh worker session only after yes". |
| 2 | Conversion ledger, row R240c (`W/conversion/frame/ledger.md:290`), pass 2b, confirmed | Acceptance moves to `change.complete`'s one stop (M14); "its Context fresh is a candidate for action:change.complete/context". |
| 3 | Completion draft, pass 4b, 2026-11-10 (`W/history/adopted-drafts/complete.md:17`) | `change.complete` **Context: same**. No ledger row, owner question or recorded departure in `W/conversion/complete/` (`ledger.md`, `distillation.md`, `for-owner.md`, `restructure.md`, `audit.md`) chooses `same` over R240c's candidate. |
| 4 | Sessions design A6b, 2026-11-16: the owner's general direction (`sessions.context`, Kit source) and H-S30 (m) (`W/history/adopted-drafts/sessions.mapping.md:589`) | The owner: resuming is better in general, "unless there is a technical constraint or issue". H-S30 (m), the drafter's application: "Resume: acceptance is the owner's, and the owner is asked in the planner session." |
| 5 | A6b's audit (`W/conversion/sessions/audit.md:222`) | Lists "Change Complete \| fresh completer \| resume the planner session" and checks only that the route still works with a fresh session. No owner question on completion's context was found in `W/conversion/sessions/for-owner.md`. |

**Reading.** v1's fresh completer was carried into the conversion as a candidate (row 2). It was dropped in the completion draft with no recorded decision (row 3), and later explained by the general resume rule (rows 4 and 5). The owner's general rule and H-S30 (m)'s reason both hold for **acceptance**, which v1 also asked in the planner. They do not settle where the **completion work** runs, and v1 ran that work in a fresh worker. So D9 restores v1's fresh completer for the work after acceptance, keeps acceptance in the planner, and leaves the general rule standing, adding completion to its fixed contexts. The "not found" findings in rows 3 and 5 are searches of the named files, not proof of absence. Plan Review's Stage 1 rechecks them.

### The design

1. **Acceptance stays in the planner.** `owner-acceptance` is unchanged and runs in the planner session (row 4's reason; v1 row 1).
2. **A delegate step after the yes.** `change.complete` gains a delegate step, `delegate-completion`, after `owner-acceptance` → yes. It starts one fresh worker session on a new worker action, `complete.worker` (Context `fresh`, Profile `worker`), and waits. The pattern is `change.execute` → `execute.worker`: the worker changes the working tree and drafts records, and its caller's route commits them.
3. **The worker's steps.** `complete.worker` carries `change.complete`'s steps 2–6 (`ready-to-archive`, `resolve-before-archive`, `archive-change`, `links-and-integration-check`, `record-completion`) with their text, guards and `--step` commands moved unchanged. It has one route, `return` → caller, which carries the drafted completion entry and each step's printed result, or a blocked return with the guard's cause and the question it raises for the owner. The worker never talks to the owner (`sessions.owner-questions`).
4. **The planner finishes.** On the return, `change.complete` verifies the worker's results: each step's result is recorded, the completion entry is drafted, and the working tree differs only as the steps' Mutates allow. It then closes the worker and takes the `archived` route itself (one commit, `integrate`, cleanup). So the not-GitHub stop and the owner's grant (D2, D3) stay in the planner, unchanged. A blocked return goes through `change.complete`'s existing blocked handling, and an owner question is asked in the planner session.
5. **The fixed context.** Rule `sessions.context`, "Two contexts are fixed", becomes three: "The completion work of an accepted change (`complete.worker`) runs in a fresh worker session and never in the planner session." Its Kit source cites the owner's 2026-11-26 words, v1 (row 1) and R240c (row 2). `change.complete`'s Context stays `same`. Its "Session context" note is rewritten to say that acceptance and the route are the planner's, and the completion work is `complete.worker`'s.
6. **Enforcement in code** (`K/bin/action.mjs`, `K/bin/lib/complete*.mjs`), following `execute.worker`:
   - `./osgk complete.worker <change>` is admitted only in a worker session that `change.complete` started (`worker-only`), and only after an acceptance entry with `approved: yes` names the admitted delivery commit.
   - `change.complete --step <id>` runs only in that worker session; in the planner session it refuses and names `delegate-completion`.
   - `complete.worker`'s `return` route refuses unless the completion entry is drafted.
   - `change.complete`'s `archived` route refuses unless a `complete.worker` return is recorded for the accepted delivery commit.
   - `session start --action complete.worker` is accepted with `--profile worker`.

### Divergences from v1, for the owner's approval

1. **The commit, integration and cleanup run in the planner, not in the completer.** v1's completer did them. Here the worker does the guards, the archive and the drafting, and the planner takes the one route command. The reasons: v2's worker pattern (a worker drafts, its caller's route commits: `execute.worker`, `research.execute`), and keeping the owner's grant stop where the owner is asked. The cost: the route's output (one commit and the `integrate` report) lands in the planner's context.
2. **The worker returns to the planner, and does not report to the owner.** This follows v2's rule `sessions.owner-questions`.
3. **A new action name, `complete.worker`.** v1 had no separate action: its completer ran the whole Change Complete skill.

### Effect on the proof

- Groups 1 and 2 (route A) stand. D9 is built and committed before the live run, and the run tests K at that commit.
- `u-l1` was stopped by the owner and is kept as a stopped run, not a result (`evidence.md` 3.3). The re-run is **`u-l2`** (`kindOf` resolves `briefs/run-u.md`), recorded as `v2-2`. T is rebuilt again by D7, with K at D9's commit.
- Wherever D7, D8, the Risks and the Evidence and Acceptance Plan name `u-l1` as the scored run, read `u-l2`; a recovery repeat is `u-l3`.
- Budget: 16 of 24 used, so 8 remain. C7a's v2 run used 4 sessions; D9 adds one completion worker.
- C7a's frozen rows do not know `complete.worker`. A row that fails only because it meets the new session kind (for example D-5, "only the change's planner is open", if the worker were left open) is reported as such beside the frozen verdict, never hidden. D9's design closes the worker before the route, so D-5 should not meet it.

## Risks

- **D9 may invent beyond v1.** Its audit table and its divergence list are reviewed by Fable 5.2 low in Plan Review round 3, and every divergence goes to the owner before execution resumes.

- **A `gh` failure looks like "not GitHub" on a GitHub-hosted remote reached through an unusual URL.** The route still needs the owner's words and only merges locally, so the cost is a missed publication, not an unauthorised one.
- **The pair may stall or a row may fail for reasons unrelated to K2.** The run is still scored. A failed row is a result for the owner's decision.
- **The planner may not quote the owner's words, or may grant without asking.** C7a's frozen rows A-1 and A-2 do not detect this. D7's grant check does: it pairs the trailer with the message log and the planner's question, and is reported beside the frozen rows.

## Evidence and Acceptance Plan

| Claim | Proof | Kind |
| --- | --- | --- |
| Stop names cause and route; grant merges locally, no push; other results still stop | D5 cases 1–9 pass; existing group 19 cases pass | Automated (no model) |
| Kit text, trace and card budgets hold | `check-all`, `trace.mjs check` (`0 problems`), `check-server` (`0 problems`), `render.mjs --sizes` all `ok` | Automated |
| The owner's grant is asked for and quoted, never self-given | D7's grant check (trailer ↔ `messages.jsonl` ↔ planner question) | Live records, outside the frozen rows |
| v2 reaches the archive on the default branch on a non-GitHub origin | Run `u-l1`: `state.json` `complete`; trailer `Osgk-Local-Only-Grant` on T's `main` merge | Live (pair, ≤11 sessions) |
| Comparison scored under C7a's frozen rules | `comparison.md` with both sides, `verify.json` and `measure.json` | Live records |
| Promotion decision recorded | `findings.md`, owner's words | Owner |

**Agent-behaviour surfaces:** `integrate`'s stop text and Definition, which the planner reads. The live check is run `u-l1`, where the planner must ask the owner and quote the answer as the grant. No other card wording changes.

**Tests retained:** the D5 cases join `check-complete` group 19. They are cheap and fixture-based and protect a named repository-level behaviour (local integration on a non-GitHub origin), so no testing-guide update is needed. The live apparatus stays in C7a's archive and is not promoted to durable verification.

## Documentation Plan

- `K/framework.md`, `integrate`: one Definition sentence and one Kit source sentence (D6).
- `K/README.md`: the `integrate` row (D6).
- `K/docs/test-environment.md`: no change expected. If T's rebuild steps differ from its text, record the difference in evidence; do not edit it.
- This change's `evidence.md`, `comparison.md`, `findings.md`.

## Specification impact

`skip_specs: true`. No accepted OpenSpec specification governs `openspec-kit2/`, as for C6, C7a and K1. v1's accepted behaviour is unchanged.
