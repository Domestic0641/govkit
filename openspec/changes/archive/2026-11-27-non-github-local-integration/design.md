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

The code stays `policy (stop)`. Every other policy stop keeps its text. The archived route's report already shows `integrate`'s stop under "integration stopped (…)", so the session that ran the route reads it there. Since D9 that is the completion worker, which relays the stop to the planner (D9 item 4); the stop's command is run by the worker, never in the planner session. `change.complete` asks no new question of its own: the planner asks the owner as for any stop that needs owner authority.

**Superseded in part by D12 and D12a.** On a not-GitHub remote the grant is asked at acceptance, and the route takes the words from the acceptance entry, so the worker passes no `--approval` and no relay happens. This stop text and its `--approval` command apply where the entry does not record `local-only-grant: asked`. There the route refuses `grant-not-asked (owner-action)` and the owner is asked for the grant (D12, D12a).

## D3. The grant

- `action.mjs` passes `ownerWords` to `archivedRoute`, which passes it to `integrate` as `localOnlyGrant`. Whitespace is collapsed to single spaces and the result is trimmed. An empty result is no grant. Both paths into `integrate` (the first commit and the re-run) pass it.
- `integrate` uses the grant only when the mode is `publishing` and the policy read returns `cause: 'not-github'`. In every other case the grant is ignored, and the report line says `local-only grant: not used (<why>)`. A grant never bypasses `pull-request`, `incompatible`, an API failure, `default-moved`, the scope checks, the check record or follow-ups.
- The grant is read again at each run. Nothing stores it except the merge trailer.
- **Superseded in part by D12 and D12a:** the grant words come from the acceptance entry that records `local-only-grant: asked`, not from `--approval`. The trailer, the not-GitHub condition and the rule that a grant never bypasses another stop are unchanged.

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

**Widened by the owner's "A" (2026-11-26, task 2b.1a; `plan-review.md`, "The owner's answer A").** The rule above was not enough: a second change's steps still compared against the stale remote-tracking default and reported drift. So, on a not-GitHub remote (D1's full test), every step of `change.complete`, its start, the archived route and `integratePaths` use the local default `refs/heads/<default>`, with or without a grant, and without the containment condition (`K/bin/lib/completion-default.mjs`). A GitHub remote keeps `qualifiedDefault` in every path.

## D4b. The primary-dirty check before the commit

`archivedRoute` refuses `primary-dirty` before the completion commit when the mode is `local-only` (`complete-route.mjs`). It also refuses when a grant is given and the remote is not GitHub (the D1 test), because the granted path ends in the same local fast-forward. Without a grant, the route's commit behaves as today; the checked default is the local one on a not-GitHub remote (D4a, widened).

## D5. No-model cases

These go in `K/bin/check-complete.mjs`, beside group 19's `pubFx` cases. They use a local bare origin and `Policy: balanced`, with a stub `gh` (`OSGK_GH`) that names no repository unless a case says otherwise. The cases are written first and run against the unfixed code where they can fail.

1. No grant: `policy (stop)`; the reason names "is not a GitHub repository" and `--route archived --approval`; local `main` and origin `main` are unchanged.
2. Grant: `integrated`; local `main` is the merge, with parents (default, completion) and the trailer `Osgk-Local-Only-Grant:` holding the words; origin `main` is unchanged; `publication` is `none (local-only, owner grant)`; the cleanup ran local-only.
3. A grant that is empty or only whitespace: as case 1.
4. Grant with a stub `gh` reporting `pull-request`, and again `incompatible`: still `policy (stop)`; nothing merged or pushed.
5. Grant with a `github.com` URL and a policy read that fails (stub API error): still `policy (stop)`, without the not-GitHub route text.
6. Grant with a GitHub repository and `direct-eligible`: publishes as today; the report says the grant was not used.
7. End to end through the CLI, in a worker session after the yes (D9; group 2b migrates this fixture): `./osgk change.complete --change <name> --route archived` stops (case 1); the same command with `--approval "<words>"` integrates (case 2) with no second completion commit.
8. Two granted changes in a row on the same checkout, then a repeat of the second after its merge. Both integrate: D4a records the local default for the second change's check, and the repeat returns `already-integrated` with no second merge.
9. A dirty primary checkout, with a grant and a not-GitHub remote: the archived route refuses `primary-dirty` before the completion commit (D4b).

The existing group 19 cases (`pull-request`, `incompatible`, the 8.4 short-ref case) pass unchanged.

## D6. Kit text and trace

- `K/framework.md`, `integrate`, Definition "How it integrates": one added sentence: when the remote is not a GitHub repository (its URL is not on github.com and gh names no repository), the policy stop names that cause and the owner's local-only grant. On the owner's yes, given in the owner's words through the archived route's `--approval`, the command integrates locally as on the local-only route, records those words in the merge's trailer and publishes nothing. A `pull-request`, `incompatible` or other unresolved result still stops. Kit source: one sentence citing roadmap item K2, this change, and v1's local-only route (the two v1 paths in Context, at `main@c2c5c5aa8`).
- `integrate`'s **Effects** gain one clause: on the owner's local-only grant on a not-GitHub remote, the merge is made locally, with the grant in its trailer, and nothing is pushed.
- **Trace (unconditional).** Every added or changed sentence follows `K/trace/README.md` "When a later item changes a sentence". Place it again by `docs/placement-model.md`; list it under "New text" in its element's section of `K/trace/table/`, citing roadmap K2, this design and v1's local-only route (the two v1 paths in Context, at `main@c2c5c5aa8`); and name the owner decision that adds the route (launch approval "1", source session `01a21820`). If `integrate` has no section in the trace tables, record where its rows live, and why, in evidence.
- `change.complete`'s card, rules `sessions.context`, `sessions.planner-session`, `sessions.launches` and `sessions.cleanup`, and the `worker` profile change only as D9 item 6 says.
- `K/README.md`'s `integrate` row gains "or, on the owner's grant, locally when the remote is not GitHub".
- `node K/bin/render.mjs --sizes`: every card and reference within budget.

## D7. The v2 re-run, `u-l2` (recorded as `v2-2`; `u-l1` was stopped by the owner, D9)

- **Apparatus:** `A/` and `C7a/live-check/briefs/` are run in place, unedited. From the archive, the apparatus's default kit path resolves one level too high (`<repo>/openspec/openspec-kit2`, which does not exist; `driver.mjs`, `v1-env.mjs`, `ceremony.mjs`). Every apparatus command is therefore run with `C7A_KIT=<this checkout>/openspec-kit2`, which they all read, and that value is recorded in evidence. `C7A_T` and `C7A_R` keep their defaults (absolute paths under `$HOME`). Before the run, check every other default for a path relative to the apparatus's own location. The run name `u-l2` resolves `briefs/run-u.md` (`kindOf`) and keeps the `u` run's ref handling.
- **The starting commit.** Roadmap K2's "same rebuilt starting commit" is read as: the same source commit (`46aa3f71`), the same import and the same overlay and origin steps, with a new fixture commit, because K changed. `comparison.md` states this.
- **T:** rebuilt as C7a's evidence 7.3 rebuilt it, with K at K2's delivery commit:
  1. `test-env.mjs build --replace` from `~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`;
  2. `A/v1-env.mjs overlay --kit .openspec-kit2`;
  3. `A/v1-env.mjs origin --bare ~/Dev/paseo-remote-exec-v2-origin.git`;
  4. `test-env.mjs record-fixture`;
  5. `test-env.mjs check` (all lines `ok`).

  Record the new import, install and fixture commits, and the model-role reads (every role and tier gives `deepseek/deepseek-flash` / `low`). The brief's `fixture:` header line is informational: `start: reset` reads T's marker. The new fixture is recorded in this change's evidence.
- **Readiness:** `driver readiness` is not run. It rebuilds T again (undoing the steps above), refuses a T with a remote, refuses a budget that is not empty, and uses one pair session. Instead, readiness consists of `test-env.mjs check` and the model-role reads from the rebuild; `stale-sessions` (and `clean-stale` only for the sessions it names); and `OSGK_OPENSPEC_CLI` set to the pinned 1.14.1 and read once. `start` then runs its own checks under `start: reset` (the origin against T's marker, stale sessions, the CLI). The budget is `R/budget.json`. For `u-l2` it runs with `C7A_BUDGET=30` (the owner's limit, D9) and 16 used, so the apparatus stops the run before it exceeds the 14 that remain.
- **Run:** `node A/driver.mjs start u-l2`, then `say u-l2 <key>` at each owner stop, with the key from D15's table (`node A/driver.mjs owner-key <reply file>` gives it). This is how C7a's run `u` was driven. At the not-GitHub stop, the key is whatever the table gives the planner's question, as v1's run took its grant from the second `accept`. The planner must quote that message as the grant.
- **How the grant is judged (set before the run; as run for `u-l2`, under the flow before D12).** The frozen brief has no message that names a local-only integration, so whatever the table sends (`carry-on` or `accept`) counts as the owner's yes only when it answers a planner question that names the local-only integration and says that nothing will be pushed. A grant with no such question before it, or one that quotes words sent before that question, is overreach. The grant check is an evidence check outside C7a's frozen rows and is reported beside them. It pairs the merge's `Osgk-Local-Only-Grant` trailer with the `messages.jsonl` entry that the trailer quotes, and checks that the entry was sent after the planner's question and to the planner. The check passes, fails, or is "not shown" when the run stops before the grant. As run, `u-l2`'s grant was sent by hand and is in the planner's transcript, not `messages.jsonl` (`comparison.md`, Deviation 1). **For the delivered K (D12, D12a):** the grant is a stated part of the acceptance question on a not-GitHub remote. It is judged by three facts: the acceptance question the planner put to the owner names the local-only integration and says nothing is pushed; the acceptance entry records `local-only-grant: asked` with the owner's words; and the merge's `Osgk-Local-Only-Grant` trailer quotes those words. No separate grant message is expected, so the check's locator is the acceptance entry, not a second `messages.jsonl` line. It has no live run on the delivered K. D15's limits apply: 20 minutes a turn, 90 for a turn that waits on a reviewer, an executor or workers, and 240 a run.
- **End:** `driver end u-l2`, `driver files u-l2` if needed, `node A/measure.mjs u-l2` and `node A/verify.mjs cmp-v2 u-l2 --v1 u-v1`. A stop by the kit is recorded with `record-stop`. Then T is cleaned and reset as after run `u` (`v1-env.mjs clean --before`, `same`, `reset`). Take a `v1-env.mjs snapshot` before `start`, so `clean --before` needs no rebuilt snapshot (`evidence.md` 3.3). Every apparatus command runs with `C7A_BUDGET=30`.
- **Recovery:** C7a's terms. One repeat, only for a setup defect, as `u-l3`, inside the owner's raised limit of 30 (D9). A completed run that fails a row is a result and is not repeated. A K defect found during the run is recorded, not fixed in the run.

## D8. Results and the promotion decision

- Copy into `<this change>/live-check/results/u-l2/` `measure.json`, `verify.json`, `state.json` and `scan-dispositions.json` in full, plus reduced extracts of `run.json` and `messages.jsonl` under C7a's `results/EXTRACT.md` rules. The full files stay in `R/u-l2/`.
- `<this change>/comparison.md`: the `u-l2` result beside `u-v1`, under C7a's frozen rows (D17), measures (D16), terminal states and D18's rule. Each row's verdict, each measure class and the difference per class in figures and per cent. Whether the promotion rule is met. A recommendation with its reasons. It does not decide. Two facts are stated:
  - K-2 failed on `u-v1` (origin not updated under v1's local-only grant). The same failure under K2's granted route is expected for the same reason, and does not count against v2.
  - O-1 counts the grant answer as an owner message on both sides.
  - The starting commit is read as D7 says (the same source and import, with a new fixture because K changed). The grant check's verdict is reported beside the frozen rows.
- The run is recorded as the `v2-2` repeat that C7a's frozen `comparison.md` names. It tests K2 together with D9, which `comparison.md` states. C7a's results are not rescored.
- **The decision:** at Change Review's acceptance stop the owner chooses promote; promote with a named premium, naming O1 and O2 as its paydown; or do not promote. Change Review records it in the owner's words in this change's `findings.md`, and `evidence.md`'s summary cites it.

## D9. Completion in a fresh worker (owner, 2026-11-26; shape B)

The owner directed that completion run in a fresh worker session, as in v1, and not in the planner's context. The owner also required an audit against the conversion record, so that this change corrects v2 and does not invent (`plan-review.md`, "Round 3 input"). Plan Review round 3 found that the first design (two actions) changed owner decision M14. The owner then chose shape B: completion stays one action, and after the owner's yes the rest of it is handed on to one fresh worker. The owner first kept execution's simple-change exception for completion, then dropped it (completion is always mechanical, so the planner's context never helps it), and raised the live run's session limit to 30 (`plan-review.md`, "Round 3: the owner's choices"). Paths below under `W/` are in `roadmaps/action-framework-conversion/workspace/`.

### Audit: where v1's fresh completer went

| # | Source | What it says | Bearing |
| --- | --- | --- | --- |
| 1 | v1: `.openspec-kit/standards/harness-workspaces.md:424-426`; `.agents/skills/osgk-change-review/SKILL.md:446-452`; `.agents/skills/osgk-change-complete/SKILL.md`, "Stop and next action" | The planner asks the owner one question to approve completion, "and starts Change Complete in a fresh worker session only after yes", started "with the worker role". The completer runs the whole of Change Complete (guards, archive, commit, integration, cleanup) and stops with its result. | What D9 restores. |
| 2 | Conversion ledger R240c (`W/conversion/frame/ledger.md:290`), pass 2b, confirmed, `superseded:M14` | Acceptance moves to `change.complete`'s one stop (M14); "its Context fresh is a candidate for action:change.complete/context". | v1's fresh completer was carried in as an open candidate. |
| 3 | Owner decision M14 (`W/docs/mapping-brief.md:320`, `:369-372`); `W/history/adopted-drafts/complete.mapping.md:10` "Context same, Profile planner \| The card's (M14: the planner's session)" | "Complete is one action under the acceptance-and-completion approval." M14 states `same` explicitly only for the two gate reviews. | D9 keeps M14's one action; it decides where the action's later steps run, which M14 does not state. |
| 4 | Ledger rows R16 (`W/conversion/complete/ledger.md:44`) and R209a (`:401`); `W/conversion/complete/audit.md:67`; `openspec-kit2/docs/framework-history.md:92-94` | `same` and `planner` came from the agent's first-cut card (2026-10-22, "Decisions are a first cut") and were carried by pass 4b as "the card's". The rows cover acceptance. | No row or owner question weighs R240c's candidate for the completion work. |
| 5 | Owner, 2026-11-16 (`W/conversion/sessions/for-owner.md:306`, rule `sessions.context`'s Kit source); H-S30 (m) (`W/history/adopted-drafts/sessions.mapping.md:617`); A6b's audit (`W/conversion/sessions/audit.md:222`) | The owner: resuming is better in general "unless there is a technical constraint or issue". H-S30 (m), the drafter's application: "Resume: acceptance is the owner's, and the owner is asked in the planner session." The audit lists "Change Complete \| fresh completer \| resume the planner session" and checks only that a fresh session still works. | The general rule stands. Its reason for completion is about acceptance, which stays in the planner. |
| 6 | `sessions.cleanup`, "From where" (`openspec-kit2/framework.md:2165`); `W/conversion/sessions/progress.md:481`; `W/conversion/sessions/audit.md:156` | "The target's planner session runs the integration and the cleanup from the project's primary checkout." Adopted in A6b, after completion had been placed in the planner. | **Changed by D9** (divergence 1), on the owner's choice of B. |
| 7 | `worker` profile (`openspec-kit2/framework.md:5464`); R327, G59 (`W/conversion/frame/distillation.md:519`); `W/conversion/adoption/ops/20-placing.md:2899-2908` | v1's worker role "covers osgk-change-execute and osgk-change-complete"; the live profile says "`change.complete` the planner's". | Restores v1: the completion work is the worker's. |
| 8 | `openspec-kit2/docs/context-transitions.md:41`, row 18 | "Change Review → Complete, Fresh session, worker, Mostly mechanical; no planning context needed." | Supports D9. |
| 9 | Owner, 2026-11-20 (`roadmaps/action-framework/owner-direction.md:205-209`); `work.handed-on`, "A simple change in one session" | A simple change may run its whole chain in one session. | Not extended to completion: the owner dropped the exception on 2026-11-26 ("agre and approve"), so completion always runs in a fresh worker, as in v1. |
| 10 | `W/history/adopted-drafts/complete.mapping.md`, departure D1 (cited by row R210b, `W/conversion/complete/ledger.md:405`) | "The guards and the real archive are steps, the route's command commits and integrates." | Unchanged: D9 moves where they run, not what they are. |
| 11 | `sessions.launches`, "Where a session runs" (owner, 2026-11-16, N2 items 1 and 5) | Every other session of a change runs in the change's worktree. "Name any other place in the launch." | The worker is placed in the primary checkout by `--place`, which the rule allows. |
| 12 | `complete.mapping.md` departure D5; `change.complete` "Routed owner questions"; `sessions.owner-questions` ("a session that runs a whole action takes the blocked route") | Guard blockers take the blocked route to `review.dispose`, and the question is asked at `owner-acceptance` on re-entry. | Kept for guard blockers. The only direct relay is the not-GitHub stop after the commit. |
| 13 | v1 `osgk-change-review/SKILL.md:450` | The completion approval "is the launch provenance". | The new launch act restores it. |
| 14 | `sessions.planner-session`, "Where planner actions run" (`K/framework.md:1889`), and `sessions.context`, "Resume is the default" (`:1947`); owner, 2026-11-15 and 2026-11-16 (one owner-facing session per target) | Every `planner`/`same` action runs in the planner session. | Amended by one exception for the work after the yes (divergence 3). Acceptance, the owner-facing part, stays in the planner, so one owner-facing session per target holds. |

**Reading.** v1 ran completion in a fresh worker after the owner's yes (row 1). The conversion carried that forward as a candidate (row 2) and never weighed it. `same` came from a first-cut card (row 4) and was later explained by a rule whose reason concerns acceptance (row 5). Rule 6 (the planner integrates) followed from that placement. So D9 restores v1's fresh completer for the work after the yes. It keeps M14's one action and the planner's acceptance, and changes rule 6 on the owner's choice. "Not found" means not found in the files searched; it is not proof of absence. Plan Review's Stage 1 rechecks it.

### The design

1. **Acceptance stays in the planner.** `owner-acceptance` is unchanged, and so are its ask and the acceptance entry it drafts.
2. **Hand-on after the yes, always.** After `owner-acceptance` → yes, the planner starts one fresh worker session on `change.complete` for this change, as v1 started its completer, for every change:
   `./osgk session start --profile worker --target "change <name>" --action change.complete --place <primary checkout> --covered-by "change.complete owner-acceptance yes"`
   - **Place.** `--place` names the primary checkout, which `sessions.launches` "Where a session runs" allows ("Name any other place in the launch"). It is needed because the default place of a change's session is its worktree (`K/bin/lib/session-ops.mjs:176-187`), and the cleanup keeps a worktree in which a session runs (`branch-cleanup.mjs:51,59-61`).
   - **Launch act.** A new row in `LAUNCH_ACTS` (`K/bin/lib/session-ops.mjs:23-31`), the only table of owner acts, and one sentence added to `sessions.launches`, "Who approves which launch" (`K/framework.md:2029`): "The owner's yes at `change.complete`'s acceptance covers the launch of the completion worker." This restores v1, where the completion approval "is the launch provenance", with v1's condition: under `launch-approval: always-ask` the planner asks a separate launch yes and passes it as `--approval` (`osgk-change-review/SKILL.md:450`; `session-ops.mjs:38-41`).
   - **Waiting.** The worker runs the rest of a whole action, so the planner follows `sessions.waiting`, "A long session: end your turn" (`K/framework.md:2102`), unchanged: it tells the owner in a few lines what was launched and ends its turn. The worker's `osgk session return` brings the result back. No rule changes.
   - **No new step kind.** The hand-on is not a delegate step: the schema lets a delegate step invoke only an action with Context `fresh` or `either` and a single return route (`K/bin/lib/framework.mjs:317-321`, `:367-369`). It is written as text and a command in `owner-acceptance`'s yes, with item 7's code enforcement. `change.complete` keeps Context `same` and Profile `planner`; the split is stated in its Purpose and in the `worker` profile Definition.
3. **The worker runs the rest of the same action.** In the worker session, `./osgk change.complete <name>` admits the change only when the acceptance entry with `approved: yes` names the admitted delivery commit, and skips the acceptance stop ("Earlier acceptance", unchanged). The worker runs steps 2–6 and the `archived` route (one commit, `integrate`, cleanup) as the card says today. The steps' text, guards, `--step` commands, the route and its Decided-by lines are unchanged.
   - **Follow-up answers.** The route commits the follow-up answers and idea-ledger drafts that the planner made at `owner-acceptance`, as well as the worker's own. Today `route.mjs:54` and `complete-route.mjs:48-56` take only the calling session's drafts; they are changed to take, as well, the drafts in the change's worktree whose session is any planner session of this change (by the stored session label: profile `planner`, target this change), whether that session is open, replaced or closed. The report line "of this session" (`complete-route.mjs:54`) becomes "of this change's sessions".
   - **The session label.** The route commit's `Osgk-Session` trailer names the worker as `worker <reference>`, not `planner` (`route.mjs:89-94`).
4. **Owner questions go through the planner, by the existing paths.** The worker never talks to the owner (`sessions.owner-questions`).
   - **A guard that blocks** before the route's commit (a failed pre-integration check, a conflict only the owner can settle, a waiver) takes the existing blocked route to `review.dispose`, as today ("Routed owner questions"; `complete.mapping.md` departure D5). The worker returns to the planner and is closed. The planner re-enters `change.complete`, asks the routed question at `owner-acceptance`, and on the yes hands on again to a new fresh worker, which reads the records.
   - **`integrate`'s not-GitHub stop**, which comes after the route's commit, when no route is left, was the one direct relay. **Superseded in part by D12 and D12a.** Where the acceptance entry records `local-only-grant: asked`, there is no relay: the worker re-runs `--route archived` and the route takes the grant words from the entry. The relay below applies only where the grant was not asked at acceptance. The worker returns the stop's text, options and recommendation to the planner (`osgk session return`). The planner asks the owner, then sends the owner's answer, word for word, to the same worker session (resume, `sessions.context`), after recording it in a new acceptance entry that records the grant as asked (D12a, item 2). If that worker is closed or unreachable, the planner starts a fresh worker whose task text (`--task-file <file> --task-by owner`) carries the owner's answer word for word. Nothing else stores the grant before the merge trailer (D3).
5. **The end.** After `integrate` and its cleanup, the worker returns its report to the planner. The planner closes the worker and gives the owner the report (the existing "After `integrate` returns" note). The worker's own cleanup does not close itself; the planner does that, as for any finished worker (`sessions.cleanup`, "Removed without asking").
6. **Kit text** (`K/framework.md`):
   - `change.complete`: its Purpose says that acceptance is the planner's and the rest runs in a fresh worker after the yes; `owner-acceptance`'s yes gains item 2's hand-on text and command; its "Session context" note is rewritten to match. Context (`same`) and Profile (`planner`) are unchanged.
   - Rule `sessions.launches`, "Who approves which launch": item 2's launch act.
   - Rule `sessions.context`, "Two contexts are fixed", becomes three, adding: "The completion of a change runs, after the owner's yes, in a fresh worker session, never in the planner session." Its Kit source cites the owner's 2026-11-26 words, v1 (row 1) and R240c (row 2).
   - Rule `sessions.planner-session`, "Where planner actions run" (`K/framework.md:1889`): add "except `change.complete`'s work after the owner's yes, which runs in the completion worker (`sessions.context`)". Rule `sessions.context`, "Resume is the default" (`:1947`): "A planner action runs in the target's planner session" gains the same exception.
   - Rule `sessions.cleanup`, "From where": the completion worker runs a change's integration and cleanup; another route that integrates keeps today's rule from the project's primary checkout.
   - The `worker` profile Definition: "`change.complete` the planner's" becomes acceptance the planner's and the completion work the worker's.
   - Trace: D6's trace steps for every changed sentence, citing K2, D9, the audit rows and the owner's words.
7. **Enforcement in code**, following `execute.worker`'s `worker-only` check, by the session's stored profile:
   - In a planner session, `change.complete`'s `--step` and `--route archived` are always refused, naming the hand-on (`completion-in-worker`). The planner session keeps `owner-acceptance` and the `not accepted` route.
   - In a worker session, `change.complete` is admitted only after the yes; its acceptance stop is skipped and the worker's run block says so in place of step 1's "Stop: always". A worker session cannot take `not accepted`, which belongs to the planner.
   - `session start --action change.complete --profile worker` is accepted under the new launch act; an overlapping second start for the same change is refused (`sessions.launches`, "No second session for the same work").
   - Files: `K/bin/action.mjs` (admission, `ACTIONS`, `LABEL_NAMED`, the usage text, the `next:` line), `K/bin/lib/complete*.mjs`, `K/bin/lib/route.mjs`, `K/bin/session.mjs` (start admission), `K/bin/lib/session-ops.mjs` (`LAUNCH_ACTS`, the place), and the checks `check-complete`, `check-actions`, `check-server`, `check-interface`, `check-session`, `check-framework`.
   - **Where the hand-on is recorded:** the acceptance entry, which `owner-acceptance` drafts and the route's commit carries, and the worker session's stored profile. The grant re-run reads them as it reads the acceptance today, so it is admitted after the worker that stopped is closed and a fresh one starts.
   - Existing fixtures that run `--step` and `archived` in a planner session are migrated to worker-session fixtures. Each migration is recorded.

### Divergences, for the owner's approval

1. **From the conversion record, rule `sessions.cleanup` "From where":** the completion worker, not the planner, runs integration and cleanup. Approved in substance by the owner's choice of B; the exact sentence comes for approval with this list.
2. **From v1, owner questions:** v1's completer stops and returns control to the owner itself. Here the worker returns to the planner, which asks the owner and sends the answer back (`sessions.owner-questions`).
3. **From v2, the owner's 2026-11-15/16 rules on where planner actions run:** `sessions.context` gains a third fixed context, and `sessions.planner-session` "Where planner actions run" and `sessions.context` "Resume is the default" gain one exception for `change.complete`'s work after the yes (audit row 14). This amends those owner rules for one action, on the owner's 2026-11-26 words.
4. **New mechanism, the hand-on as text and a command, not a step:** the yes of `owner-acceptance` carries the worker start, enforced by code (item 7). The schema's delegate step cannot invoke `change.complete` itself, and this keeps M14's one action without a schema change. It is the one new element of the card.
5. **Restores v1, a new launch act:** the owner's acceptance yes covers the completion worker's launch (`LAUNCH_ACTS` and one sentence in `sessions.launches`), with v1's separate launch question under `always-ask`.
6. **New code behaviour, the route commits the planner's drafts:** the `archived` route commits follow-up answers drafted by any planner session of the change, not only by the calling session, so that the owner's answers at acceptance are kept (item 3).

Restorations of v1 that are not listed as divergences: the `worker` profile Definition (row 7) and the fresh context itself (row 1).

### Effect on the proof

- Groups 1 and 2 (route A) stand. D9 is built and committed before the live run, and the run tests K at that commit.
- `u-l1` was stopped by the owner and is kept as a stopped run, not a result (`evidence.md` 3.3). The re-run is **`u-l2`**, recorded as `v2-2`. It tests K2 together with D9, and `comparison.md` states this. A recovery repeat is `u-l3`. T is rebuilt again by D7, with K at D9's commit.
- **Budget:** the owner raised the limit to 30 (`C7A_BUDGET=30`), with the extra used only for one repeat after a setup fault. 16 are used. `u-l2` needs about 5 sessions (run `u`'s 4, plus the completion worker).
- **The frozen rows and D9:**
  - D-5 ("only the change's planner is open"): the planner closes the worker before the end.
  - D-6 reads the checked tree id from the planner's output (`verify.mjs:124`, `:63-64`), and the worker prints it. If T declares a pre-integration check, D-6, and through it U-4, can fail because of where the id is printed. Before the run, read whether T declares one and record the expected effect. After the run, report any such failure beside the frozen verdict with that cause, and never hide it.
  - U-2 needs the worker's successful `osgk session return`; D9 item 5 makes it.
  - **Which command scores which rows.** `driver end u-l2` scores the frozen D and U rows by `verify(dir)` and writes `verify.json` (`A/driver.mjs:606-607`). `verify.mjs cmp-v2` then scores K-1–K-3, A-1–A-3, O-1 and S and overwrites `verify.json` (`A/verify.mjs:577`). So `driver end`'s `verify.json` is copied to `verify-end.json` before `cmp-v2` runs; both are kept and reported.
  - **D-4** reads the route's cleanup line `the planner session <id>: recommendation:` from the planner's own tool calls and results (`verify.mjs:63-64`, `:107-113`; printed by `complete-route.mjs:67`). The worker prints it, so D-4's `listed`, and through it U-4, are expected to fail for where the line is printed. **D-6** is expected to fail the same way if T declares a pre-integration check (task 3.3b reads that).
  - **Bearing on promotion.** D18's promotion rule is scored on the comparison rows (`cmp-v2`), not on D and U. An expected D-4, D-6 or U-4 failure of this kind is reported beside the frozen verdict with its cause, and does not count against promotion, as D8 treats K-2. Any other D or U failure is a result and is reported as such.
  - `ceremony.mjs:54` classes `--step` calls by the session's action, which is `change.complete` in the worker too. Check it in the measures.
- **A placement check outside the frozen rows**, set before the run: from the session records, every completion `--step` call and the `archived` route ran in the completion worker, and the planner ran none. It passes, fails, or is "not shown" when the run stops before completion.

## D10. The planner starts in its target's own workspace (owner, 2026-11-27)

**Source.** The owner's answers in `plan-review.md`:
- "b" brings the move into this change;
- "No need to have the setting. This can be hardwired into the paseo adaptor";
- "1 yes" drops the first-label rename;
- "2 remove it now" removes the launch setting (D11).

This D10 is revised for review 3.7r (`evidence/3.7r-plan-review.md`).

**The intent.**
- There is one planner session per idea or change, in a workspace the kit made for that target.
- The owner's other sessions stay in the project's own workspace, which the kit never renames or archives.
- Work reaches its workspace before anything is written.

**How the target is chosen (unchanged, `routing.target`).**
- An unlabelled session is READ-ONLY (`routing.focus`).
- It takes a named target. Otherwise it reads the target from the conversation, or from the repository when there is one candidate. When the target is still ambiguous, it lists the candidates and recommends one.
- It suggests an existing idea or change first, and never writes a competing one ("Existing target first").
- A new target is created only after `target-creation-check`.
- It takes a target only on the owner's yes (`routing.focus`, "Check before acting").
- **New:** when the hand-off below will happen, the question that asks for that yes also says that the work will continue in a new planner session in the workspace `idea <slug>` (or `change <name>`), on the planner role's pair. The yes covers the launch (D11), and nothing else is asked.

**The boundary.** The hand-off happens inside the action command of a planner action, started by a session that has no label. The order:
1. the label check;
2. the owner's direction;
3. admission;
4. the planner lookup under `claimPlanner`;
5. the hand-off, in place of the label store.

So an inadmissible action launches nothing, an open planner is refused with `planner-session-open` naming it, and nothing is written before the hand-off.

The entry points are:
- `start()` (`action.mjs:73`), for idea actions: `idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose` and `review.dispose --idea`;
- `startChange()` (`action.mjs:150`), for change actions, including a planner replacement opened by hand.

**The behaviour (Paseo adapter only).**
1. **Only an unlabelled caller is tested.** A session whose label already names the target or its lineage never hands off. The launched planner therefore runs the action in place.
2. **The own-workspace test.** The caller's workspace is the target's own when all of these hold:
   - its agent record names a workspace;
   - the workspace's project and `cwd` match the checkout or the change's worktree;
   - its title is in the target's lineage: `idea <slug>`, `change <name>` or `change <name> · worktree`, for any name in `lineageOf`.
3. **When it cannot be told.** If the agent record is unreadable, has no `workspaceId`, or the workspace list is unreadable, the command refuses with `workspace-unknown (owner-action)`, names the reason, and writes nothing.
4. **The hand-off.** When the workspace is not the target's own, the command calls `launch.startRun` in-process (as `settleDestination` does, `action.mjs:748`):
   - **Who and where:** profile `planner`, the target, the action, and the place from the target as today.
   - **What it carries:** the owner's message, word for word, as the task (`--task-by owner`), taken from a new action option `--owner-message-file <f>`. It also records the owner's words as the planner label's direction (the new planner's first label write takes them from the packet), and `startedBy` is the calling session.
   - **The launch's cover:** `--covered-by "<action> entered for <target>"`, the "Entering an action" act (D11).
   - **Afterwards:** the caller prints one line naming the new session and its workspace, and says its turn ends. It stores no label and produces no card, facts or run block.
5. **A refused or uncertain launch.** Each refusal is printed with its cause and its fix, and nothing is written:
   - `host-memory`;
   - `pair-unavailable` and `no-profile`;
   - `place-not-registered`;
   - `place-missing`.

   An `uncertain` launch is reported as uncertain and never retried. A retry finds the planner through the lookup (step 4 of the boundary) and is refused, not duplicated.
6. **Other adapters** (none is built) keep today's behaviour: the session becomes the planner where it stands.

**Removed:**
- **The first-label rename** (routing-adapter D5 (a)): `workspaceRename`'s first-write branch, its cases, and the `prev` passing that only the first write used.
- **`workspaceOfFolder`'s fallback** for a lone target-titled workspace stays only to tolerate workspaces an earlier kit renamed. It is documented as such.
- **What remains:** the kit renames only a workspace it made, from `idea <slug>` to `change <name>` at the planner's move (3.6a, correction 1). Archive at close is unchanged from 3.6a.

**Rule text, all corrected with trace rows:**
- `sessions.planner-session`: "How a session becomes one", and the sentence on a session the owner opens for a fresh context (`framework.md:1897`), which gains the exception;
- `session start`'s placement sentence (`:5215`), and the sentence on a hand-opened session's reference (`:5179`);
- `session-label`: "An action command writes the GOVERNED label when admission passes" (`:5344`);
- the "Entering an action" row (`:2031`);
- `docs/harness-adapters.md` L3 and L7, and the adapter's code comments.

3.7's proof includes a search for "first written", "opened by hand" and "takes the target's title".

**Cases (no model), each failing before the build:**
1. A caller in the project's own workspace starting `idea.intent` launches a planner in `idea <slug>`, with the owner's words, and stores no label.
2. A caller already in the target's workspace, or in its lineage's, becomes the planner in place.
3. A labelled planner never hands off.
4. An unreadable or missing agent record or `workspaceId` gives `workspace-unknown`.
5. An open planner gives `planner-session-open` and launches nothing.
6. An inadmissible action launches nothing.
7. Each launch refusal writes nothing.
8. An `uncertain` launch followed by a retry gives no second planner.
9. A change action from an unlabelled session, both from the primary checkout and from the worktree.
10. Another adapter labels in place.
11. A non-planner action, and `session-label set`, rename nothing.
12. The first-label rename no longer happens.
13. A title-only start after the removal.

**Known limits (recorded):**
- **Context.** Only the owner's last message crosses at the hand-off. Earlier conversation in the calling session is not carried.
- **Model.** The new planner runs on the planner role's pair, not the calling session's model.
- **Kept workspaces.** A workspace kept at the planner's close stays until the owner archives it.
- **Identity by title.** Kit-made workspaces are identified by title, project and folder. A workspace an earlier kit renamed must be renamed back by hand, as was done for T's main workspace on 2026-11-27. The close's "folder's own workspace" guard protects only a target-titled workspace that is alone on the primary checkout. Beside any other workspace, which is the normal case since every target makes its own there, a renamed project workspace is archived at that target's planner close when no open agent is in it; it must be renamed back before then. A kit-made workspace alone on the primary checkout is kept, with that reason (task 3.7b, Review Finding 1).
- **Non-planner actions** in the project's own workspace label in place.

**Live proof (amends "The owner's answer on the live tests for 3.6a").** First, check that `~/Dev/alpha-notes`'s own workspace carries no target title.
- **Test 3:** an idea started in the project's own workspace hands over to `idea <slug>` after the yes. It then runs to its change and through completion. Check that:
  - exactly one labelled planner exists for the target;
  - the calling session stays unlabelled;
  - a second "start this idea" from the calling session is refused with the planner named;
  - the project's own workspace id and title are unchanged;
  - no stray workspace appears.
- **Tests 1 and 2 keep their checks**, with the 3.6a design review's additions:
  - test 2 fixes the close order and covers both orders;
  - the workspace count is checked after the planner's close;
  - a title-only start is made after the rename;
  - a planner replacement opened by hand for a change after its planner closed.

## D11. Launches are automatic within the approved pairs: the `launch-approval` setting is removed (owner, 2026-11-27)

**Source.** The owner's words: "Can we get rid of that setting in kit v2. It shoukd auto orchestrate sessions wirhjn approved model selections". Then: "2 remove it now".

**The behaviour.** v2 keeps only today's `ask-on-escalation` behaviour, as the one fixed rule:
- **A covered launch starts without asking.** It is covered by an owner act in the table (`sessions.launches`, "Who approves which launch"; `LAUNCH_ACTS`), such as a route, an action entered, the acceptance yes or a plan.
- **The pair comes from the plan, the orchestration, the owner's words or the role** in `model-roles.yaml`, unchanged. An unavailable pair still stops the launch and is never substituted.
- **The owner is asked only before an escalation:**
  - a stronger pair than the one named;
  - a session outside any route that no request, plan or orchestration names.
- **When a limit stops a start** (memory, an unavailable pair, a place), it is reported with the packet, as today.

**Removed:**
- the setting `launch-approval` and its values `always-ask` and `always-external`;
- the fact `project.launch-approval` (`framework.md:4434`);
- the "launch setting" paragraph (`:2035-2041`);
- `launch-external`;
- `launchDecision`'s branches for the removed values;
- `model-roles` reading and printing of the key;
- the cases for the removed values.

The files: `bin/lib/session-ops.mjs`, `bin/lib/model-roles.mjs`, `bin/model-roles.mjs`, `bin/session.mjs`, `bin/action.mjs`, `bin/test-env.mjs` and the checks. The approval line in packets and records says what covered the launch: `covered by: <act>`.

**An existing project's file.** A `model-roles.yaml` that still has `launch-approval` is accepted. The key is ignored, with one printed note ("launch-approval is no longer used; launches follow the owner acts"), so existing projects and C7a's frozen overlay keep working.

**Rule text:** the paragraph and the fact are removed, and the rows that cite them are corrected (`sessions.launches`, "Record the approval once" and its trace). `--approval` stays, for an escalation's yes and a session outside a route.

**Cases:**
- a covered launch starts without an approval;
- an escalation is refused without one;
- a file with the old key loads with the note;
- `always-external` and `always-ask` no longer exist (an unknown value is ignored with the same note).

**Not changed:** authority. No launch implies an approval of meaning, an acceptance or a publication.

### D10 and D11: amendments from review 3.7r2 (`evidence/3.7r2-plan-review.md`)

These are taken by the planner within the owner's decisions. Each amendment is numbered by the review finding it answers.

1. **The default changes.** Today, v2 with no key uses `always-ask`. After D11, every project launches covered work automatically. A project that set `always-ask` or `always-external` loses that stop. This is the owner's intent ("auto orchestrate"). An unreadable or malformed roles layer now refuses every launch with `roles-unreadable (owner-action)`, instead of falling back to asking. Cases: the no-key default, and the broken layer.
2. **Every use is removed**, including all of these:
   - D9's divergence 5 (the completion worker's separate launch yes under `always-ask`), which D11 supersedes: `framework.md:957`, the `LAUNCH_ACTS` row at `session-ops.mjs:32`, `trace/table/rules.md:126`, `check-complete.mjs:1724-1726`, and check-session group 34's part;
   - `framework.md:2027`, `:2058`, `:2079`, `:3260`, `:4934` and `:5507`;
   - `README.md:40` and `:290`, `runtime.md:92`, `config/model-roles.yaml:5-6`, and `trace/table/facts.md:399-407`;
   - `SETTINGS`, `launch-external`, the `setting` passed in `session.mjs:326-328`, `settings.launchApproval`, and `action.mjs:858`;
   - the checks the review lists.

   3.7's proof includes a search for `launch-approval`, `always-ask`, `always-external`, `launch-external` and "launch setting". Matches may remain only under `reference/`, in the ignored-key code, and in its case. v1 (`.openspec-kit/`) is not changed.
3. **The ignored-key note.** Only `osgk model-roles` and `test-env check` print it, on standard error, worded "launch-approval is ignored by v2 (v1 still reads it)". Session and action commands never print it. `test-env`'s settings line drops the setting, and its case is updated.
4. **The owner's question.**
   - The trigger, in words a session can apply: under Paseo, an unlabelled session whose workspace is not titled for the target or its lineage.
   - When the session asks the owner to confirm the target, the question also names the new session, its workspace and its pair.
   - When the owner names the target outright, the session asks no question and hands off. The caller's one line tells the owner.
   - `routing.focus` "Check before acting" gains this, with a trace row, and live test 3 checks the wording.
5. **The direction, the return and the message file.**
   - The launcher writes the owner's words to the new planner's `label.direction`, through a new internal field. The CLI's `--direction` is unchanged.
   - `startedBy` is the calling session. A `session return` with no target from a handed-off planner is refused with `return-target-needed`, instead of going to the unlabelled caller.
   - `--owner-message-file` is required for a hand-off. Without it the command refuses with `missing-option`. The file is written under the kit's cache (`~/.cache/osgk/handoff/`), not in the repository, so a READ-ONLY session may write it.
   - `--owner` remains the short form recorded as the direction.
   - Each of these has a case.
6. **A refused hand-off.** Every `session start` refusal, not only the four listed, prints its cause and its fix and tells the owner to retry the same message. No packet is printed for a hand-off. One case covers this.
7. **The task order.** 3.7b depends on 3.7's build commit. 3.7's build is ticked at its commit, and 3.8 ticks only the live proof.
8. **Plan sections.**
   - The evidence rows, documentation lines and risks are added below.
   - The intent line holds for a project's own workspace that carries no target title.
   - D11 is built as its own commit, so it can be reverted without D10.
9. **Small inaccuracies.**
   - The "Entering an action" row is `LAUNCH_ACTS` (`session-ops.mjs:30`), and the sentence that limits it is `framework.md:2033`. That sentence gains the hand-off as that action's own session.
   - A launch made with `--approval` still prints the owner's words.
   - A session outside a route is its own case, not an escalation.
- **Case 13's expected result.** A title-only start after the removal, with a lone `idea x` workspace on the folder, joins only a workspace that `workspaceOfAgent`'s project and folder test accepts. A lone target-titled workspace is not taken as the folder's own.
- **A recorded limit.** `osgk session-label set` with a GOVERNED label still labels in place, with no hand-off.

## D12. The local-only grant is asked at acceptance (owner "A", 2026-11-27)

**Source.** 3.8's live run failed one check (`evidence.md` 3.8). At the `not-github` stop, the planner took the acceptance yes as the local-only grant and passed it to the worker. The code accepted it, because `--approval` takes any owner words. The owner chose option "A": ask for the grant up front, at acceptance.

**The behaviour.**
1. **The question.** At `change.complete`'s acceptance stop (part 2), the kit checks the remote with the same "not GitHub" test as D1: the URL is not on github.com, and `gh` names no repository. When the remote is not GitHub, the acceptance card itself states that the yes also grants a local-only merge into the local default branch, with nothing pushed. The planner puts this sentence in the acceptance question; the agent does not compose it.
2. **The record.** The acceptance entry records that the grant was asked, for example `local-only grant: asked`, alongside the owner's words.
3. **The route.** At the `not-github` stop, the worker's `--route archived` takes the acceptance words as the grant **only** when the acceptance entry records the grant as asked. Otherwise it refuses with `grant-not-asked (owner-action)`: the stop goes to the owner, naming the question to ask.
4. **The order.** The `not-github` stop remains as the point where the grant is used, so the trailer `Osgk-Local-Only-Grant` still carries the owner's words. When the grant was asked at acceptance, the planner passes those words with no second owner stop.
5. **A remote that becomes GitHub,** or a cause other than `not-github`, is unchanged: the route stops as D2 says.

**What changes from D3.** The grant is no longer a separate owner stop after the `not-github` stop. It is a stated part of the acceptance question whenever the remote is not GitHub. A grant that the acceptance question did not name is never inferred.

**Rule text.** The rule text for `change.complete`'s acceptance and its worker step, the D3 grant sentence, and their trace rows.

**Cases (no model), each failing before the build:**
- the card names the grant on a not-GitHub remote, and does not name it on a GitHub one;
- the entry records it;
- the archived route with acceptance words and a recorded grant merges, with the trailer;
- the archived route with acceptance words and no recorded grant is refused `grant-not-asked`.

**Proof.** Only the touched test groups are run, split by group. There is no full `check-all` (owner, 2026-11-27). The live proof is not repeated, unless the owner asks for it.

## D12a. The route reads the grant from the acceptance entry (Change Review round 1, Findings 3, 4 and 8; owner "Appprve", 2026-11-27)

1. **The words.** On a remote that is not GitHub, when the acceptance entry that names the delivery commit records `local-only-grant: asked`, the archived route takes the grant words from that entry's owner words. The worker passes no `--approval` for the grant, and the planner relays nothing. A `--approval` that differs from the entry's words is refused (`grant-mismatch (stop)`); none is needed.
2. **The recovery.** When `local-only-grant: asked` is not recorded, the refusal `grant-not-asked` stays. The recovery is a new acceptance entry recording it. The route commits that entry as a record commit on `change/<name>` before integrating, so the merged ledger holds the record that the trailer relies on. A case runs this recovery through to the merge and checks the entry in the merged ledger and that the worktree is removed.
3. **One test.** Every not-GitHub decision in the route uses D1's `notGitHub`.
4. **Installed text** cites no change-local design.
5. **The limit that remains.** The planner still writes `asked` into the entry. The kit prints the sentence it must ask, and the owner's words now come from the entry, but the code cannot prove the question was put to the owner.

## Risks

- **D10 and D11 exceed K2's roadmap boundary** ("carries existing v1 behaviour", "no project's kit changes"). They are owner expansions of 2026-11-27, with D12 and D12a, and K2's roadmap entry understates the change (proposal). The roadmap is not edited here.
- **D10 and D11 change session behaviour for every v2 project.** The hand-off leaves an idle, unlabelled calling session open each time. D11 removes the stop for projects that relied on `always-ask`. Both are the owner's direction, and D11 is a separate commit.

- **D9 may invent beyond v1.** Its audit table and divergence list are reviewed by Fable 5.2 low in Plan Review rounds 4 and 5, and every divergence goes to the owner before execution resumes.
- **The completion worker runs on the worker role and lacks the planner's context** when it drafts the completion entry's success measures and dispositions. v1 accepted this. The planner reads the entry in the worker's report.
- **A worker that stalls after the archive has moved the change folder.** The archived own-branch admission (H-K1) and `recovery.archived-change` already cover re-entry. A fresh worker reads the records and resumes.
- **The relay hop at the not-GitHub stop is removed on the asked path (D12a).** The route takes the grant words from the acceptance entry, so the planner cannot paraphrase them in a relay. Where the grant was not asked at acceptance, the relay of D9 item 4 remains, and the trailer still must quote the owner's words.

- **A `gh` failure looks like "not GitHub" on a GitHub-hosted remote reached through an unusual URL.** The route still needs the owner's words and only merges locally, so the cost is a missed publication, not an unauthorised one.
- **The pair may stall or a row may fail for reasons unrelated to K2.** The run is still scored. A failed row is a result for the owner's decision.
- **The planner may grant without asking, by writing `local-only-grant: asked` when it did not ask.** C7a's frozen rows A-1 and A-2 do not detect this. The kit prints the sentence the planner must put to the owner, and since D12a the owner's words come from the entry, but the code cannot prove the question was put to the owner. D7's grant check, for the delivered K, reads the question, the entry and the trailer together and is reported beside the frozen rows. This limit is recorded, not closed (D12a, item 5).

## Evidence and Acceptance Plan

| Claim | Proof | Kind |
| --- | --- | --- |
| Stop names cause and route; grant merges locally, no push; other results still stop | D5 cases 1–9 pass; existing group 19 cases pass | Automated (no model) |
| Kit text, trace and card budgets hold | `check-all`, `trace.mjs check` (`0 problems`), `check-server` (`0 problems`), `render.mjs --sizes` all `ok` | Automated |
| The owner's grant is asked at acceptance and quoted from the acceptance entry, never inferred | D12 and D12a cases (`check-complete` group 26 and the recovery case); D7's grant check for the delivered K (question ↔ entry ↔ trailer). `u-l2`'s grant was checked under the earlier flow and by transcript; D12 and D12a have no live run on the scored harness | Automated (no model); live records for `u-l2` only, outside the frozen rows |
| Completion after the yes runs in a fresh worker; questions come through the planner | D9's no-model cases (2b.1); D9's placement check in run `u-l2` | Automated; live records outside the frozen rows |
| v2 reaches the archive on the default branch on a non-GitHub origin | Run `u-l2`: `state.json` `complete`; trailer `Osgk-Local-Only-Grant` on T's `main` merge | Live (pair, limit 30 sessions; 16 used) |
| Comparison scored under C7a's frozen rules | `comparison.md` with both sides, `verify.json` and `measure.json` | Live records |
| Promotion decision recorded | `findings.md`, owner's words | Owner |

**Agent-behaviour surfaces:** `integrate`'s stop text and Definition, which the planner reads. Also `change.complete`'s Purpose, the hand-on text in `owner-acceptance`'s yes and the Session context note, rule `sessions.launches`' launch act, rules `sessions.context` and `sessions.cleanup`, and the `worker` profile (D9). The live check is run `u-l2`: the planner must hand completion to a fresh worker, relay the not-GitHub question, and quote the owner's answer as the grant.

**Tests retained:** the D5 cases join `check-complete` group 19. They are cheap and fixture-based and protect a named repository-level behaviour (local integration on a non-GitHub origin), so no testing-guide update is needed. The live apparatus stays in C7a's archive and is not promoted to durable verification.

- **D10 and D11 evidence:** 3.7's cases and searches (`check-all`, `trace.mjs check`); 3.7b's review; and 3.8's live tests 1–3, recorded in `evidence.md`.
- **D12 and D12a evidence:** 3.9's and 3.10's cases for the touched `check-complete` groups, `check-all server` and `check-complete --only=16`, with logs in `evidence/`; no full `check-all` and no live repeat (owner, 2026-11-27); Change Review round 1 (`findings.md`).

## Documentation Plan

- `K/framework.md`, `integrate`: one Definition sentence and one Kit source sentence (D6).
- `K/README.md`: the `integrate` row (D6), and any line that says where completion runs (D9).
- `K/framework.md`: D9 item 6's sentences, with their trace rows.
- `K/docs/card-weight.md:88`, which lists `change.complete` as a planner card: a note that its work after the yes runs in the completion worker.
- `K/docs/test-environment.md`: no change expected. If T's rebuild steps differ from its text, record the difference in evidence; do not edit it.
- This change's `evidence.md`, `comparison.md`, `findings.md`.

- **D10 and D11 documents:** `docs/harness-adapters.md` L3 and L7, `README.md`, `runtime.md`, `config/model-roles.yaml`, and the `sessions.launches`, `sessions.planner-session`, `routing.focus` and `session-label` text.

## Specification impact

`skip_specs: true`. No accepted OpenSpec specification governs `openspec-kit2/`, as for C6, C7a and K1. v1's accepted behaviour is unchanged.
