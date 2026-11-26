# Proposal: cutover proof (item C7a)

Short names: **K** is `openspec-kit2/`, **F** is `K/framework.md`, **v1** is today's kit (`.openspec-kit/` and `.agents/skills/osgk-*/`), **T** is the v2 test checkout `~/Dev/paseo-remote-exec-v2`, **V** is the v1 test checkout this change builds, `~/Dev/paseo-remote-exec-v1b`, **R** is this change's run-record folder `~/.cache/osgk-work/c7a-live/`, **R2b** is the archived change `openspec/changes/archive/2026-11-25-pass-offs-proven-live/`, **C6** is `openspec/changes/archive/2026-11-25-change-complete-and-review-dispose/`, and **W1** is `openspec/changes/archive/2026-11-18-weight-design-catalogue/`. [`design.md`](design.md) defines the other short names.

## Why

Before v2 can replace v1 (item C7b), the owner needs evidence that v2 is no worse than v1 on the same real work. That evidence has to come from the kit that would ship. Today it cannot be gathered:

- **R2b left six correctness and authority gaps open** (R2b `findings.md`, round 2; `ceremony.md`, "The deferred list"). For example, `review.dispose --continue` accepts any non-empty words past the round limit (`K/bin/lib/dispose.mjs`), and a planner can close itself with no owner words (`K/bin/session.mjs`, `doClose`).
- **C6 left publishing unproven live.** `branch-cleanup`'s published mode is not built, and the publishing path and the GitHub policy have run only against a stubbed `gh` (C6 `proposal.md`, "Limits").
- **No v1 run has reached the archive.** Earlier v1 test checkouts had no `origin`, so v1 stopped at its handoff helper and left workspaces and a worktree outside the checkout (`K/docs/test-environment.md`, table row for runs `v-1` and `v-2`).
- **R2b's v2 run cannot be the v2 side.** Run u-2 recorded tool calls only, not tokens; it ran before R2b's last fixes, had its provider switched by hand, and failed row U-5 (roadmap C7a, "Why a fresh v2 run").

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **C7a**, "Cutover proof", as published on `main` at `042cc01b2` (merge of `c52ab054c`, which reviewed the C7 split stable). C7a's dependencies (C1 to C6, W1 to W3, M1 to M3, Sa, Sb, R2a, R2b and C9) are done. The roadmap item is the canonical outcome text; this change plans exactly that item.
- **Successor:** C7b, the governed cutover, starts only after the owner's promotion decision recorded here. This change does not start it.
- **Predecessor evidence used:**
  - R2b `findings.md` round 2 (rows 1.7, 1.13, 2.2a, 2.3, 2.4; Feedback Item 5), `ceremony.md` "The deferred list", `evidence.md` (the c-2 stale labels, P14), and R2b's live-check apparatus and run-u brief (`live-check/briefs/run-u.md`, pinned to source `46aa3f71` and its fixture);
  - C6 `design.md` D5 and its "Limits" (the published mode and the live publishing run moved to C7);
  - W1 `cutover-cost-recommendation.md` (the measure, class by class, and rule 2, which became roadmap C7a's promotion rule) and `K/docs/card-weight.md` "The budget";
  - `openspec/changes/archive/2026-11-20-card-delivery-design/evidence.md` 6a.1 (how V was last built with the updater's local-bundle route).
- **Improvement packets:** all nine active packets were scanned. None is used as planning input, and none is changed: `bugs/persist-isolated-review-results`, `features/add-bounded-cheap-classifier`, `features/area-based-test-selection`, `features/cross-platform-line-endings` (its Windows runs come after cutover), `features/domain-packs`, `features/guard-bulk-rewrite-commands`, `features/live-check-design-lessons` (the comparison follows the testing standard's experiment method instead, design D22), `features/optimize-harness-context-compaction` and `features/title-close-and-resume-job-workers`.

## Confirmed meaning

The owner confirmed the meaning below on 2026-11-25 in planner session `a5f5f621` (Pi `01a2147a-cd2e-74c3-b5c4-645ec9e98cd3`). The confirmations, in order:

1. "start c7a", after the C7 split was published on `main` at `042cc01b2`; earlier, "initiate c7 with opus medium."
2. The protected-meaning preview, with three decisions, answered: "plan review should go to fable low. but otherwise good." That approves all three decisions as recommended:
   - the name `cutover-proof`;
   - a throwaway private GitHub repository `Domestic0641/osgk-publish-check` for the live publishing run, deleted at the end;
   - `deepseek/deepseek-flash` at low reasoning for every role in both comparison runs, set through a project overlay in each test checkout, with at most 24 test sessions in all.
   It also sets plan review to Fable 5.2 low in place of the roadmap table's "Opus high".
3. At Plan Review round 1, after reviewing the history of card delivery (`plan-review.md`, "Finding 7: the history of card delivery"), the owner approved removing one-part card delivery from this change and keeping the `2>&1` wording fix: "approve." W3's decision stands: cards arrive in parts.

4. After the roadmap added item K1 and the principle "Track v1 until cutover" (`origin/main@26f6c0f43`; owner "Add it." and "Approve" for the roadmap), the owner approved this plan's update in planner session `2b11c179` ("Approve", 2026-11-26). The comparison waits for K1's acceptance. A final sweep of v1's changes runs before the freeze. Both sides carry through the sweep commit, and V's v1 is built from it (design D23).

This plan was written in planner session `2b11c179`, which the session helper started from planner session `a5f5f621` for Change Initiate. The owner's confirmations above are in `a5f5f621`; the round 1 answer is in `2b11c179`.

**Outcome, one change `cutover-proof`:** the fixes below land in K, then the comparison runs, and the change ends with the owner's promotion decision recorded at Change Review's acceptance stop. The decision is one of three: promote; promote with a named cost premium; or do not promote. v1 stays the kit in use, and no project changes.

1. **Group 1 fixes (correctness and authority).**
   - **Round limit:** `review.dispose --continue` is accepted only when its words match an owner message in the planner's session record that came after the `round-limit` refusal.
   - **Self-close:** a planner closing its own session is refused unless it quotes an owner yes naming that session.
   - **Authority line:** `review.dispose`'s `authority` line quotes the owner's words, and the card says so.
   - **Removed unit files:** a unit file removed by hand is detected.
   - **Findings route:** the `findings` route folds in research unit files.
   - **Driver start:** the live-check driver refuses to start fresh while labelled sessions from earlier runs exist.
2. **Group 2 savings (pulled forward from O1).**
   - **`record-header` knows the session:** in a labelled session its help shows only the session form, and a flag whose value matches the label is accepted.
   - **A plain `2>&1`:** the `output-cut` text says a plain `2>&1` is fine; pipes that cut output off stay refused. Cards keep arriving in parts, as W3 chose (owner, Plan Review round 1).
   - **Trailing whitespace** is stripped from change records when the plan or the tasks are written, and reported. No extra call.
   - **`change.execute --done <task> --body-file -`** writes the evidence entry and ticks the task in one call.
3. **From C6:** `branch-cleanup`'s published mode, and one live publishing run under the GitHub policy on the throwaway private repository.
4. **v1 test tooling:** it builds V from the same project commit as T; both checkouts get a local bare `origin`, so that v1 can hand off; before each run it lists the test project's Paseo workspaces and worktrees, and afterwards it removes only those the run created. A rehearsal without a model comes first.
5. **The comparison.**
   - **The wait and the sweep (design D23):** the comparison starts after K1 is accepted and merged. A final sweep lists every v1 change from K1's base to the sweep commit, each with K1's disposition. Anything v2 must carry goes to a bounded follow-up to K1 before the freeze, not into this change.
   - **Setup first:** the claim, the measures and the scoring rows are frozen before any scored run, with the sweep commit that both sides carry through.
   - **The runs:** one v1 run and one fresh v2 run of R2b's unbroken-run brief, both from the owner's request to the archive, on the same models.
   - **Measures:** W1's method, class by class: requests; input, output, cache-read and cache-write tokens; the largest request; compactions. Each figure names the session data it is read from.
   - **Scoring:** both runs use the same correctness and authority rows, and both get the command-failure scan.
6. **The migration rule,** drafted for C7b as a support document in this change. It covers each kind of work in flight: improvement packets, roadmaps, changes in flight and sessions still open. It is not normative and not applied here.

**Boundaries (confirmed):**

- Only K's commands, messages and card wording change, plus this change's apparatus. No action boundary, route, owner stop, review-isolation rule, or record or archive format changes.
- v1 is not changed, and no project's kit changes.
- No spec deltas (`skip_specs`, as in C6 and R2b).
- No Windows host.

**Models (owner):** planner Opus 5.5 medium; plan reviewer Fable 5.2 low (owner's override); executor Sonnet 5.5 medium; every test session of both comparison runs `deepseek/deepseek-flash` low under `pi`. The delivery review runs on the planner's model one level up (Opus 5.5 high), as the roadmap's "Delivery reviews" line says, unless the owner says otherwise. They are recorded in [`model-roles.yaml`](model-roles.yaml). The repository's `balanced` publication policy (root `AGENTS.md`) applies.

### Baselines and what was removed

- **Smallest complete outcome:** group 1, C6's two items, the v1 tooling, the two runs and the migration draft. Without group 1, authority would be judged with known gaps.
- **Kept beyond it:** group 2, because the owner chose it ("reasonably scoped post cutover fixes that can be safely bundled").
- **Removed at Plan Review round 1 (owner):** one-part card delivery. Under Pi's 50 KiB limit it needs the kit's Pi extension to restore cut output, which reopens W3's choice of parts without new evidence (`plan-review.md`, "Finding 7: the history of card delivery"). This departs from roadmap C7a's wording "a card arrives in one part"; Change Complete reconciles the roadmap item with this result.
- **Kept, with its reason:** the v1 tooling. Without it the v1 side cannot finish, as in every earlier v1 run.
- **Removed or routed:** R2b's 134-call bar (the promotion rule is the bar); Windows (after cutover); O1's other savings (after cutover).

### What confirming covered

- The meaning above, the name, one change, the models and the three decisions.
- Change Execute once Plan Review returns the plan stable. The confirmation starts nothing before then.
- The effect envelope in [`design.md`](design.md): test sessions in T and V only, at most 24; one throwaway private GitHub repository, created, pushed to, read and deleted; no push of this repository before completion; no Windows host; no roadmap writes; no change to v1; no installs.

### What the plan adds to the confirmed meaning

Each item realizes the confirmed meaning, for Plan Review to check:

- **"Matches an owner message"** (design D1) means: the `--continue` words, with whitespace collapsed, appear in an owner message of the caller's session record that comes after the tool result of the `review.dispose` route call for this change that printed the `round-limit` refusal. An owner message is a user message the kit did not send: not the launch hold message and not one beginning `[osgk session `. The same reader serves the self-close (D2) and the authority line (D3). Where no session record can be read, the quote is refused as unverifiable; nothing falls back to accepting the words.
- **The v1 open message** (D15) is run u's open message with the v2 command sentence replaced by a neutral request, so that v1's own Governance chooses the route.
- **The live publishing run uses a small synthetic project** (D12), not the real project's content, so that nothing of a real project goes to GitHub. Its withdrawn path uses a fixed release string as labelled test input, not owner words.
- **A run that does not reach the archive** (D18, D22) leaves cost not comparable and the promotion rule not shown.
- **The owner's promotion decision** is asked at Change Review's acceptance stop and recorded there (D18). The comparison states whether the promotion rule is met and, if not, the premium in figures; it recommends but does not decide.

## Compared with smaller and larger options

- **Chosen:** the confirmed outcome above, with R2b's apparatus reused and one no-model case per fix.
- **Proofs only, no group 2:** smaller, and the owner asked for group 2. Not chosen.
- **Reuse R2b's run u-2 as the v2 side:** cheapest, but it has no token figures and failed U-5. Not chosen (roadmap C7a).
- **Cards in one part through K's Pi extension:** proposed in the first plan and removed by the owner at Plan Review round 1, because W3 chose parts and nothing new has been found since (D8).

## What Changes

- **K's commands and text:** D1 to D11 (group 1, group 2 and the published mode). They touch `bin/lib/dispose.mjs`, `bin/session.mjs`, `bin/lib/session-adapter.mjs`, `bin/lib/execute.mjs`, `bin/lib/research-units.mjs`, `bin/lib/route.mjs`, `bin/record.mjs`, `bin/follow-up.mjs`, `bin/lib/output-check.mjs`, `bin/action.mjs`, `bin/lib/branch-cleanup.mjs` and the other files the design names; F; `trace/`; `README.md`; `docs/test-environment.md`; and the checkers that gain cases.
- **This change's `live-check/`:** R2b's apparatus copied and adapted, the v1 tooling, the measurer, the briefs, and the frozen comparison setup.
- **This change's records:** `evidence.md`, `comparison.md` (the frozen setup and the side-by-side results) and `migration-rule.md` (the draft for C7b).

## Capabilities

### New Capabilities

None as accepted OpenSpec specs. K's behaviour is specified by [`design.md`](design.md) and F and proven by K's no-model checks and the live runs.

### Modified Capabilities

None. No accepted spec under `openspec/specs/` changes, and v1 is unchanged.

## Boundaries and non-goals

- No action boundary, route, owner stop, review-isolation rule, or record or archive format changes. The new refusals guard existing rules; `--done` composes existing steps.
- No cutover: no skill retired, no spec rewritten, nothing of K made normative, no migration applied. That is C7b.
- No O1 savings beyond group 2, and no O2 or O3 work.
- No Windows host. No roadmap, register or improvement-packet writes. No change to v1. No push of this repository before completion. No installs. No writes to `~/.pi/agent/` settings, `~/.config/osgk/` or Paseo's configuration.

## Impact

- **K:** the files above. K is outside the release payload, so no installed project changes.
- **Test checkouts:** T is rebuilt with a bare `origin`; V is built new beside it with its own bare `origin`. Both stay on this host.
- **GitHub:** one private repository exists for the live publishing run only, and is deleted at its end.
- **Later items:** C7b takes the promotion decision, `migration-rule.md` and the comparison. O1 and O2 take any accepted cost premium as their paydown.

## Evidence and Acceptance Plan

Every result is recorded in `evidence.md` under its task number.

### Automated Evidence

The checkers run through `node K/bin/check-all.mjs` with `node K/bin/trace.mjs check`, and pass at every group's commit. Each case goes into the checker that owns its area (design D20).

1. **Round limit.** `review.dispose --route … --continue "<words>"` past `round-limit` is refused with `continue-unverified (owner-action)` when the words are in no user message after the refusal in the session record, when they appear only before it, and when no record can be read. It passes when they match such a message. Nothing is committed on refusal.
2. **Self-close.** `osgk session close` with no reference, from a planner session, is refused with `self-close-unverified (owner-action)` without `--owner-words`, and with words that are in no owner message or that name no session. It closes with words quoted from an owner message that names the session's reference or name. Other profiles' self-close is unchanged.
3. **Authority line.** A drafted review disposition whose Owner direction section quotes owner words is refused at the route with `authority-not-quoted (form)` when its `authority` line quotes none of them. The `review.dispose` card's disposition step says that the `authority` line quotes the owner's words.
4. **Removed unit files.** `tasks done` and `execution-stop` refuse with `unit-file-missing (stop)` when a unit handed `apart` to a started worker has neither its unit file in the worktree nor its entries in the committed ledger, including a committed unit file deleted in the worktree. Nothing is committed.
5. **Findings route.** The `findings` route taken while research unit files exist folds them into `research.md` in its commit, and no longer refuses `label-elsewhere` or `entry-elsewhere` for them.
6. **Driver start.** `A/driver.mjs start` refuses while the test project lists an open session with an `osgk-*` label that the current run did not start, naming each, and starts when none is listed (stub harness).
7. **`record-header` knows the session.** In a labelled session, `--help` prints only the session form and, for each `--kind`, the required level-2 body headings in order; an `--idea`, `--change` or `--action` value equal to the label's is accepted and ignored; a different value is still refused `header-from-label`.
8. **A plain `2>&1`.** A plain `2>&1` passes the output check, and a pipe to another reader is still refused. The `output-cut` text names the plain `2>&1` form as allowed. Cards still arrive in parts: the existing byte-for-byte parts test passes unchanged.
9. **Trailing whitespace.** The routes that commit the plan or the tasks strip trailing whitespace and extra blank lines at the end of the change's Markdown files they commit, report each file and count in their output, and leave other files untouched.
10. **`--done`.** `change.execute <change> --done <task> --body-file -` writes one evidence entry with outcome `done` and ticks the task in one call. A body that fails the template headings, or whose Verification does not begin with "pass", is refused with nothing written and nothing ticked.
11. **Published mode.** With a local bare remote: after an integration, `branch-cleanup` deletes the remote `change/<name>` once it is merged into the published default; for a withdrawn change it publishes `archive/change/<name>` at the tip, verifies it on the remote, then deletes the remote branch. With an unreachable remote it removes nothing remote and reports it.

### Live proof

- **The live publishing run** (D12): on `Domestic0641/osgk-publish-check`, a change's checkpoint is published and read back, its completion is integrated and published and read back, the GitHub policy is read, the published mode removes the remote change branch, and a withdrawn change's `archive/change/<name>` is published and read back, with its release taken from the plan's labelled test input. The repository is then deleted, and its absence is confirmed.
- **The comparison** (D13 to D17): the setup in `comparison.md` is committed before any scored run; V and T are built from source `46aa3f71` with the same overlay commit; the v1 run and the v2 run of R2b's run-u brief both run from the owner's request to the archive; each run's measures and rows are recorded side by side, with the command-failure scan on both; each run's Paseo workspaces and worktrees are listed before and after, and only those it created are removed.

### Proof Method Gate

The comparison is a controlled scored experiment, planned under the testing standard's [experiment method](../../../../.openspec-kit/standards/testing-and-evidence.md#prepare-a-worthwhile-experiment) (design D22).

- **Claim and method:** roadmap C7a's promotion rule, decided by one v1 run and one v2 run of the same brief on the same models, measured and scored the same way.
- **Cheaper faithful alternatives considered:** reusing R2b's run u-2 (no token figures, failed U-5, older kit); comparing v2 with W1's recorded baseline only (not the same work, so not like for like). Neither answers the rule, which asks about the same real work.
- **Proof-owned surfaces:** A (driver, v1 tooling, measurer, verifier), V and both bare origins, the frozen sections of `comparison.md`. All stay outside K's release payload and v1.
- **Prior evidence invalidated:** none is relied on as a result. R2b's u-2 files are used only to calibrate the measurer.
- **Stop or reframe:** if the measurer or verifier cannot pass its known-answer cases, or either side ends `invalid` twice, stop and return to the planner; the comparison is not reported. If either side ends `timed-out` or `budget-reached`, cost is reported as not comparable and the promotion rule as not shown (D18).

### What follows a result

- A failed row is a result: it is recorded and not rerun. A completed run that fails is never repeated.
- A setup defect allows one repeat of that side, inside the 24-session limit.
- A K defect found in a run is recorded with its effect on the comparison. It is not fixed inside the comparison, because a change to v2 after the setup is frozen would change what is compared; it returns to the planner.

### Human Acceptance

1. The owner reads `comparison.md`'s results and the summary at the head of `evidence.md`, and records the promotion decision (promote; promote with a named premium, naming O1 and O2 as its paydown; or do not promote) at Change Review's acceptance stop.

### Limits

- One run per side. The live model may vary between runs; the comparison reports, it does not average.
- A private repository on the owner's plan may offer no branch protection, so the live run reads the policy's no-protection answer; the required-pull-request stop stays proven only with a stubbed `gh` (C6).
- V installs v1 through the updater's local-bundle route, because the published releases are older than the base; the bundle and its checksum are recorded.
