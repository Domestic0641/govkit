# Proposal

## Why

Each time Change Execute escalates, or Change Review finds a possible plan
change, the session-handoff helper starts a fresh planner session. That
session must rediscover the plan, the owner's decisions and the reasoning
behind them, so planning context is lost on every round. The owner wants
planning work to go back to the session that made the plan.

Separately, the previous change (`scope-handoffs-and-number-sessions`)
renamed helper titles to `#<n> <workflow> [<marker>]`, but `isExecutorTitle`
in `.openspec-kit/lib/session-handoff/paseo.mjs` still expects
`OSGK osgk-change-execute <change> [<marker>]`. `close-source` therefore
refuses every real executor, idle executors are never closed, and they keep
using memory. The unit tests pass only because their fixtures use the old
title.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`,
  current sequence item **B. Return planning work to the change's planner**,
  read at `main` `74e199188af8b5742f9e0a2ed1d76c42c84b92ee` (roadmap file last
  changed in `d1eafaf7`). Item status there is a snapshot and is not changed
  by this change.
- **Dependencies:** item A (`session-memory-admission`) and
  `scope-handoffs-and-number-sessions` (the handoff-content rule and numbered
  titles) are archived on `main`. B has no remaining dependency.
- **Source:** owner planning conversation in Pi session
  `01a16a99-da8b-7016-a25b-812233d3bbdc` (Paseo agent
  `29dfeb69-611b-423b-ba87-5c345aad6609`), 2026-10-23, continued in this
  change's Initiate session.
- **Divergences from the roadmap item, all owner-decided:**
  - The planner is recorded with Paseo agent labels, not in the repository:
    "i dont htink the palnner id should be committed. if anything it should be
    tracked locally ideally not touching the repo".
  - There is no context-size fallback. The roadmap's "context is near the
    model's limit" fallback is replaced by documentation that context is
    managed by the host harness settings: "we do not need an override for the
    context limit. We can just add a documentation that says that context is
    managed via the host. Host harness settings."
  - A correction that Plan Review Stage 2 expects to be `effectively new`
    runs Change Update in a fresh planner, after the owner says yes, even when
    the agent believes protected meaning is unchanged: "We don't want to have
    an unattended change update which actually rewrites the entire plan even
    if the agent believes that the protected meaning is unchanged."
  - The executor-close fix is included: "please include that fix".
- **Owner confirmation:** "All right, please include that fix. 600K token
  context limit. I'm assuming that's for the live test. That's fine. I approve
  the scratch proof." The 600K part was later withdrawn by the context-limit
  direction above. The confirmation approves this plan's effect envelope and,
  after Plan Review returns the plan stable, Change Execute. Confirmed
  sequence: provision the Paseo workspace, scaffold, write and validate the
  plan, checkpoint it, then hand it to Plan Review.
- **Minimum-sufficiency record:**
  - **Outcome baseline:** escalations and Change Review plan findings reach
    the original planner, with a fresh planner only when that planner cannot
    take them; the latest planner and executor stay open, older ones close. This is the roadmap outcome.
  - **Plan baseline:** label the planner in Paseo; one return route in the
    helper; one close path for planner and executor; rule amendments only
    where the "fresh planner" and "never `paseo send`" rules live.
  - **Removed or routed:** a committed planner record (owner rejected); a
    context-limit check and its setting (owner rejected); separate
    Refine/Replan categories (replaced by the existing coverage terms);
    Pi-native session reuse (left for the `osgk-design` action framework).
  - **Retained complexity and reason:** the `effectively new` fresh-planner
    route (owner direction); one new `mark-planner` operation, because a
    hand-started Initiate session has no helper launch to label it; the
    executor-close fix (a live defect in the same function).
- **Improvement packet scan:** the five active packets under
  `improvements/features/` were checked. `optimize-harness-context-compaction`
  is related (session context size) but is on hold by owner direction; it is
  not used and does not change. `add-bounded-cheap-classifier`,
  `cross-platform-line-endings`, `documentation-family-authoring-in-planning`
  and `windows-paseo-workspaces-and-session-handoffs` are unrelated. No packet
  is used and none changes.
- **Overlap:** no other active change on `main`. Publication policy is
  `balanced` in root `AGENTS.md` and is reused.

## What Changes

1. **Planner and executor labels.** The helper labels every session it
   launches for a change role: `osgk-change=<change>` plus
   `osgk-role=planner` (Change Initiate, Plan Review, Change Update entries) or
   `osgk-role=executor` (Change Execute). `osgk-change-update` joins the
   planner role in the managed model-roles config. A new `mark-planner` operation lets
   the session that writes the first plan label itself when it was not
   launched by the helper. Labels live only in the local Paseo daemon; nothing
   is written to the repository, `.git` or a temporary file.
2. **Return route.** When this change's executor starts `--entry osgk-plan-review`
   or, after delivery, `--entry osgk-change-review` (item 8), the helper looks up the labelled
   planner. When exactly one live, idle planner of this change runs in this
   worktree under provider `pi`, it sends the composed packet to that session
   with `paseo send` and reports `returned`. It never retries the send.
   Otherwise, or with `--fresh-planner owner-request`, it launches a fresh
   labelled planner as today and reports why.
3. **Fresh planner for an effectively new correction.** When Plan Review
   Stage 2 expects a correction's coverage to be `effectively new`, it asks
   the owner (the protected-meaning approval serves when meaning changes),
   records the decision in `plan-review.md`, checkpoints, and starts
   `--entry osgk-change-update --fresh-planner effectively-new`. The fresh
   planner runs Change Update and the follow-up Plan Review.
4. **One previous planner at a time.** A launched planner's packet names any
   previous live planner of this change for closing, alongside the executor
   source when there is one.
5. **Close by label.** `close-source` closes an agent only when it carries this
   change's `osgk-role=executor` or `osgk-role=planner` label and runs in this
   worktree. Titles become display-only. This fixes executor closing.
   Change Complete closes no session (item 8).
6. **Rule amendments.** The "never `paseo send`" rule gains this one
   helper-only exception in the managed `AGENTS.md` block, its template,
   `harness-workspaces.md` and the `governed-work` spec. The Execute, Change
   Review, Plan Review, Change Update, Change Complete and Initiate skills get
   short routing lines. `harness-workspaces.md` states that planner context is
   managed by the host harness settings, not by the Kit.

7. **Tighter isolated-review criteria.** Returning work to the planner only
   helps if the planner is not constantly sending the plan to fresh isolated
   reviewers. Owner direction (this session): "Returning plan review to the
   planning context only works for me if we are Not constantly invoking
   isolated reviewers"; "if I ask for a review in the planning session, it
   should be isolated"; "I do agree with your recommendations." So:
   - an isolated reviewer runs automatically once per plan (the first
     complete plan, above Verification) and once per delivery (the first
     Change Review);
   - every later correction is `bounded` and reviewed in context; edit size,
     the number of requirements touched and owner-approved meaning changes do
     not make it `effectively new`;
   - the agent may only propose `effectively new`, with its reason; a second
     isolated review needs the owner's yes;
   - an owner's request for Plan or Change Review dispatches one isolated
     reviewer from the session where it was asked, unless the owner asks for
     an in-context review or supplies external work. Nobody is sent to open a
     fresh session for isolation. Roadmap Review is unchanged.

8. **Latest sessions stay open; Change Review in the planner** (owner direction, Plan Review Round 10: "planner
   should stay open…", "keep open the latest planner/executor at any given time", "change review RETURNS to the
   plannign session", "afters uccessful change review the planner has to ask for approval to complete", "please make
   thse chnages"). Older planners and executors close when a newer one starts; handoffs and Complete close nothing
   else. Execute hands every completed delivery to the planner, which runs Change Review (dispatching any isolated
   Stage 1 itself) and routes from Stage 2. After a ready review the planner asks the owner to approve completion.
   Owner approval is asked only for protected meaning, execution and completion, plus review issues that need it.

## Non-goals

- No context-size check, threshold or override.
- No committed or file-based planner record, registry, queue or daemon.
- Execute never receives planning context; isolated reviewers are still fresh contained sessions;
  a stable Plan Review still starts a fresh executor.
- No `paseo send` outside the helper's return route.
- No roadmap writes; no Windows host work; no Pi-native session reuse.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: planner and executor labels, the return route, the
  `effectively new` fresh-planner route, label-based closing, `mark-planner`,
  and the narrowed `paseo send` rule.
- `plan-review`: Execute escalations and Change Review findings reach the
  change's planner; an `effectively new` correction goes to a fresh planner
  after the owner's yes.
- `change-execution`: escalation and completed delivery go to the change's planner through the
  helper's return route.
- `change-review`: Change Review presides in the change's planner; completion approval.
- `change-completion`: Completion starts after the owner's approval and closes no session.

## Impact

- Code: `.openspec-kit/lib/session-handoff/paseo.mjs`, `launch.mjs`,
  `index.mjs`, `.openspec-kit/bin/session-handoff.mjs`.
- Config: `.openspec-kit/config/model-roles.yaml` (planner role workflows).
- Review rules: `.openspec-kit/standards/review-and-response.md` (Classify
  the review scope and choose Stage 1; Freeze a contained packet),
  `.openspec-kit/lib/session-handoff/review.mjs` and its CLI usage, and the
  Stage 1 selection text in the Plan Review and Change Review skills.
- Specs: `governed-review` joins the modified capabilities.
- Tests: `tests/session-handoff.test.mjs`.
- Kit standards: `.openspec-kit/standards/harness-workspaces.md` and the
  Change Review routing line in `.openspec-kit/standards/review-and-response.md`.
- Managed instructions: root `AGENTS.md` managed block and
  `.openspec-kit/templates/agents-block.md`; and the generated
  `.openspec-kit/docs/generated/governance-actions.html`, which embeds the
  managed block and is regenerated with
  `node .openspec-kit/bin/generate-agent-action-catalog.mjs`.
- Skills: `osgk-change-initiate`, `osgk-change-execute`,
  `osgk-change-review`, `osgk-plan-review`, `osgk-change-update`,
  `osgk-change-complete`.
- Specs (applied at archive): `governed-work`, `plan-review`,
  `change-execution`, `change-review`, `change-completion`.
- Installed projects receive these through the normal Kit upgrade.

## Evidence and Acceptance Plan

- **Automated Evidence 1: Helper routing.** Tests in
  `tests/session-handoff.test.mjs` with a fake Paseo CLI show that:
  - launches add the role and change labels (planner for Initiate, Plan
    Review and Change Update; executor for Execute; none for Change Review,
    Complete, work or review sessions);
  - an executor's `--entry osgk-plan-review` with one idle valid planner sends
    the packet to it with `paseo send --prompt-file`, starts no session, runs
    no admission check and reports `returned`;
  - each fallback starts a labelled fresh planner and reports its reason:
    `planner-not-found`, `planner-ambiguous`, `planner-busy`,
    `planner-wrong-worktree`, `planner-provider-mismatch`,
    `fresh-planner-owner-request`;
  - a return passes the checkpoint, worktree and workspace checks first;
    `always-external` never returns; `always-ask` returns only with
    `launch-statement-yes`;
  - a failed send reports `ambiguous`, is not retried, and returns the manual
    packet;
  - `--entry osgk-change-update` is refused without
    `--fresh-planner effectively-new`, and with it starts a planner whose
    packet names the calling planner for closing;
  - a non-executor source's `--entry osgk-plan-review` launches fresh as today.
- **Automated Evidence 2: Closing.** Tests show that `close-source` closes a
  labelled executor or planner of this change in this worktree whose title has
  the current `#<n> <workflow> [<marker>]` form, and refuses an unlabelled
  agent, another change's agent, another worktree, itself, and a busy agent;
  launch packets name only older idle planners or executors (D9);
  `mark-planner` labels only the calling agent in this
  worktree. Fixtures use the real title format.
- **Automated Evidence 3: The Kit stays valid.**
  `openspec validate return-planning-to-planner --strict`, the full
  `node --test tests/` suite, `node --test tests/documentation-target-review.test.mjs`
  and `git diff --check` pass.
- **Automated Evidence 4: Real-use scratch proof (live behaviour check).**
  The scenarios in design D7 run in a throwaway repository with the Kit from
  this worktree, using real Paseo sessions and real agents following the
  changed instructions. `paseo ls --all --label …` output, `inspect` output
  and packets for each scenario are recorded in `evidence.md`. This is the
  roadmap's primary real-use proof and the live check for the changed agent
  instructions.
- **Automated Evidence 5: Keep-latest and Change Review in the planner.** Unit tests for D9 (tasks 5.4) and the live
  check D9-L in design D9, recorded in `evidence.md`.
- **Human Acceptance 1: The planner keeps its context.** At Change Review the
  owner reads the scenario 2 record (and may open the scratch planner's
  session) and says whether the escalation returned to the original planner
  with its earlier context. The agent records the answer and does not infer
  it.
