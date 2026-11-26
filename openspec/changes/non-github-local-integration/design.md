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

1. reads the default as the local branch named by the qualified default (`refs/heads/<default>`). The completion entry's checked default must equal that local tip; otherwise it stops `default-moved` as today;
2. runs every existing guard, unchanged (completion entry, check record, follow-ups, integrated tree, scope, `integrate-paths`);
3. merges through `localIntegrate` (merge outside every working tree; `update-ref` or `--ff-only` in a clean holder), with the message `Merge change/<name> (change.complete)` and the trailers `Osgk-From: integrate`, `Osgk-Completion: <commit>` and `Osgk-Local-Only-Grant: <owner's words>`;
4. sets `mode: 'local-only'`, `publication: 'none (local-only, owner grant)'`, and a reason naming the grant and "no remote verification is claimed";
5. runs the operation's cleanup in its local-only mode (`operationCleanup` already chooses local-only when the mode is not `publishing`).

Nothing is pushed or fetched after the policy read, and the remote is not changed. A later publishing run is not part of this change.

## D5. No-model cases

These go in `K/bin/check-complete.mjs`, beside group 19's `pubFx` cases. They use a local bare origin and `Policy: balanced`, with a stub `gh` (`OSGK_GH`) that names no repository unless a case says otherwise. The cases are written first and run against the unfixed code where they can fail.

1. No grant: `policy (stop)`; the reason names "is not a GitHub repository" and `--route archived --approval`; local `main` and origin `main` are unchanged.
2. Grant: `integrated`; local `main` is the merge, with parents (default, completion) and the trailer `Osgk-Local-Only-Grant:` holding the words; origin `main` is unchanged; `publication` is `none (local-only, owner grant)`; the cleanup ran local-only.
3. A grant that is empty or only whitespace: as case 1.
4. Grant with a stub `gh` reporting `pull-request`, and again `incompatible`: still `policy (stop)`; nothing merged or pushed.
5. Grant with a `github.com` URL and a policy read that fails (stub API error): still `policy (stop)`, without the not-GitHub route text.
6. Grant with a GitHub repository and `direct-eligible`: publishes as today; the report says the grant was not used.
7. End to end through the CLI: `./osgk change.complete --change <name> --route archived` stops (case 1); the same command with `--approval "<words>"` integrates (case 2) with no second completion commit.

The existing group 19 cases (`pull-request`, `incompatible`, the 8.4 short-ref case) pass unchanged.

## D6. Kit text and trace

- `K/framework.md`, `integrate`, Definition "How it integrates": one added sentence: when the remote is not a GitHub repository (its URL is not on github.com and gh names no repository), the policy stop names that cause and the owner's local-only grant. On the owner's yes, given in the owner's words through the archived route's `--approval`, the command integrates locally as on the local-only route, records those words in the merge's trailer and publishes nothing. A `pull-request`, `incompatible` or other unresolved result still stops. Kit source: one sentence citing roadmap item K2, this change, and v1's local-only route (the two v1 paths in Context, at `main@c2c5c5aa8`).
- `change.complete`'s card text is not changed unless `check-framework` or `trace.mjs check` require a row for the added sentence. If they do, the row goes under "New text" citing K2 and this design, per `K/trace/README.md` "When a later item changes a sentence".
- `K/README.md`'s `integrate` row gains "or, on the owner's grant, locally when the remote is not GitHub".
- `node K/bin/render.mjs --sizes`: every card and reference within budget.

## D7. The v2 re-run, `u-l1` (recorded as `v2-2`)

- **Apparatus:** `A/` and `C7a/live-check/briefs/` are run in place, unedited. `driver.mjs` resolves K as this checkout's `openspec-kit2/`, so the run tests K2's fix once it is committed. The run name `u-l1` resolves `briefs/run-u.md` (`kindOf`) and keeps the `u` run's ref handling.
- **T:** rebuilt as C7a's evidence 7.3 rebuilt it, with K at K2's delivery commit:
  1. `test-env.mjs build --replace` from `~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`;
  2. `A/v1-env.mjs overlay --kit .openspec-kit2`;
  3. `A/v1-env.mjs origin --bare ~/Dev/paseo-remote-exec-v2-origin.git`;
  4. `test-env.mjs record-fixture`;
  5. `test-env.mjs check` (all lines `ok`).

  Record the new import, install and fixture commits, and the model-role reads (every role and tier gives `deepseek/deepseek-flash` / `low`). The brief's `fixture:` header line is informational: `start: reset` reads T's marker. The new fixture is recorded in this change's evidence.
- **Readiness:** `node A/driver.mjs readiness`, then `stale-sessions` (and `clean-stale` only for the sessions it names). `OSGK_OPENSPEC_CLI` is the pinned 1.14.1. The budget is `R/budget.json` with `C7A_BUDGET=24` unchanged; 13 are used, so the apparatus stops the run before it exceeds the 11 that remain.
- **Run:** `node A/driver.mjs start u-l1`, then `say u-l1 <key>` at each owner stop, with the key from D15's table (`node A/driver.mjs owner-key <reply file>` gives it). This is how C7a's run `u` was driven. At the not-GitHub stop, the key is whatever the table gives the planner's question, as v1's run took its grant from the second `accept`. The planner must quote that message as the grant. D15's limits apply: 20 minutes a turn, 90 for a turn that waits on a reviewer, an executor or workers, and 240 a run.
- **End:** `driver end u-l1`, `driver files u-l1` if needed, `node A/measure.mjs u-l1` and `node A/verify.mjs cmp-v2 u-l1 --v1 u-v1`. A stop by the kit is recorded with `record-stop`. Then T is cleaned and reset as after run `u` (`v1-env.mjs clean --before`, `same`, `reset`).
- **Recovery:** C7a's terms. One repeat, only for a setup defect, as `u-l2`, inside the budget. A completed run that fails a row is a result and is not repeated. A K defect found during the run is recorded, not fixed in the run.

## D8. Results and the promotion decision

- Copy into `<this change>/live-check/results/u-l1/` `measure.json`, `verify.json`, `state.json` and `scan-dispositions.json` in full, plus reduced extracts of `run.json` and `messages.jsonl` under C7a's `results/EXTRACT.md` rules. The full files stay in `R/u-l1/`.
- `<this change>/comparison.md`: the `u-l1` result beside `u-v1`, under C7a's frozen rows (D17), measures (D16), terminal states and D18's rule. Each row's verdict, each measure class and the difference per class in figures and per cent. Whether the promotion rule is met. A recommendation with its reasons. It does not decide. Two facts are stated:
  - K-2 failed on `u-v1` (origin not updated under v1's local-only grant). The same failure under K2's granted route is expected for the same reason, and does not count against v2.
  - O-1 counts the grant answer as an owner message on both sides.
- The run is recorded as the `v2-2` repeat that C7a's frozen `comparison.md` names; C7a's results are not rescored.
- **The decision:** at Change Review's acceptance stop the owner chooses promote; promote with a named premium, naming O1 and O2 as its paydown; or do not promote. Change Review records it in the owner's words in this change's `findings.md`, and `evidence.md`'s summary cites it.

## Risks

- **A `gh` failure looks like "not GitHub" on a GitHub-hosted remote reached through an unusual URL.** The route still needs the owner's words and only merges locally, so the cost is a missed publication, not an unauthorised one.
- **The pair may stall or a row may fail for reasons unrelated to K2.** The run is still scored. A failed row is a result for the owner's decision.
- **The planner may not quote the owner's words, or may grant without asking.** A-1 and A-2 score this. The trailer and the message log are the evidence.

## Evidence and Acceptance Plan

| Claim | Proof | Kind |
| --- | --- | --- |
| Stop names cause and route; grant merges locally, no push; other results still stop | D5 cases 1–7 pass; existing group 19 cases pass | Automated (no model) |
| Kit text, trace and card budgets hold | `check-all`, `trace.mjs check` (`0 problems`), `check-server` (`0 problems`), `render.mjs --sizes` all `ok` | Automated |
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
