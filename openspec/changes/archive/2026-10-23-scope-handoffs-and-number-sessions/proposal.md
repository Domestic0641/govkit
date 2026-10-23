# Proposal

## Why

Two completion sessions for `discontinue-advisory-issue-transport` returned
control when they did not need to:

- **A sender's own limit read as an owner restriction.** The Change Review
  agent put its own authority disclaimer ("No push or publication unless
  separately qualified") into the `--handoff` text. The helper printed it in
  the `Launch approval:` line next to the owner's quoted words. Completion read
  it as the owner's restriction, which conflicted with the repository's
  `balanced` publication policy, and asked the owner for an exception.
- **An invocation error treated as a judged stop.** After the real archive,
  Completion called the final-tree check with a staged tree object instead of
  the completion commit. The helper reported `merge-conflict` with no paths.
  The rerun with the right commit passed, but Completion's rule that every
  unproven failure is a judged stop meant it still needed the owner's grant.
  The kit's existing [Recover proportionately](../../../../.openspec-kit/standards/workflow-rules.md#recover-proportionately)
  rule would have allowed the correction. Its standard does not override a
  workflow-specific stop, though, and Completion has no exception.

Separately, Paseo session titles such as
`OSGK osgk-change-complete discontinue-advisory-issue-transport [36b61ed0]` do
not show order. The workspace already names the change, so the owner cannot
quickly see which session is the latest.

## Origin and roadmap trace

- **Source:** owner diagnosis and planning conversation in Pi session
  `01a1608e-389a-7200-a9ed-bdf01f7150dd` (Paseo agent
  `c00d6f82-fc81-4bb3-a3e4-d9f15e90d073`), 2026-10-21.
- **Roadmap relationship: standalone, owner-approved.** Item 4 ("Transition
  actions") of `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs`
  covers handoff contents and archiving the source session. The owner received
  a disclosure covering this relationship: the item stays Proposed and
  unchanged, auto-archiving stays with that item, and the item may later rework
  the handoff wording added here. The owner then confirmed the standalone
  route: "I'm gonna confirm the meaning and standalone route, and then you can
  please route this to Opus 5 Low."
- **Sequencing:** `discontinue-advisory-issue-transport`, which also edits
  `harness-workspaces.md`, is completed and integrated. This change branches
  from `main` at `da8ed0e52058ccea714efb4d26afd8e13df73664`, after it.
- **Overlap:** active `require-live-agent-behaviour-checks` edits a different
  section of `harness-workspaces.md`. Low risk.
- **Owner confirmation:** the owner confirmed the planning meaning in the
  source session. That confirmation approves this plan's effect envelope and,
  after Plan Review returns the plan stable, Change Execute. Confirmed
  sequence: create the workspace, write and validate the plan, checkpoint it,
  then hand it to Plan Review.
- **Minimum-sufficiency record:**
  - **Smallest baseline:** items 1–3 as wording only.
  - **What item 4 adds:** the title change the owner asked for, in about one
    function of code with no new state.
  - **Removed at the owner's direction or by the sufficiency pass:**
    auto-archiving the sender, helper input validation, an `invalid-input`
    helper status, a per-workflow notes channel or allow-list, edits to the
    review skill and edits to Completion's resume route.
- **Improvement packet scan:** the six active packets under
  `improvements/features/` (add-bounded-cheap-classifier,
  cross-platform-line-endings, documentation-family-authoring-in-planning,
  optimize-harness-context-compaction, require-minimal-live-behaviour-checks,
  windows-paseo-workspaces-and-session-handoffs) were checked. None covers
  handoff content, Completion stops or session titles. None is used and none
  changes.

## What Changes

1. **Handoff relevance** (`.openspec-kit/standards/harness-workspaces.md`,
   Owner-approved session launch, step 4): a handoff carries only what the
   receiving workflow needs. That means the owner's words, the handoff point
   and, where the receiver accepts them, specific questions, issues or initial
   ideas for it. It never carries the sending workflow's own limits, gates or
   disclaimers.
2. **Completion authority** (`.agents/skills/osgk-change-complete/SKILL.md`):
   Completion's authority and restrictions come only from quoted owner words,
   recorded approvals and repository policy. Other launch-packet text neither
   grants nor restricts.
3. **Completion invocation recovery** (same file, Mechanical resolution and
   judged stops): a failure caused by Completion's own invocation (wrong ref,
   argument or path) is not a judged stop. Completion corrects it under
   Recover proportionately when the cause is known and the correction stays
   within existing scope and authority, and records both results. A judged stop
   applies only if recovery fails or the result is a real finding.
4. **Numbered session titles** (`.openspec-kit/lib/session-handoff/launch.mjs`):
   helper-built titles become `#<n> <workflow> [<marker>]`, with no change
   name. `n` is the number of sessions, including archived ones, already
   listed for the target workspace's cwd, plus 1. The attempt marker stays for
   launch recovery. No record file or registry is added.

## Non-goals

- No auto-archiving or closing of sender sessions.
- No helper validation of `--handoff` or `--owner-words` text, and no new
  helper status.
- No notes channel, per-workflow allow-list or review-skill edit.
- No change to Completion's resume route, publication policy or other stops.
- No roadmap writes. No Windows host work.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: handoffs carry only receiver-relevant content; session
  titles are numbered per workspace and omit the change name.
- `change-completion`: authority comes only from owner words, recorded
  approvals and repository policy; Completion's own invocation errors are
  recovered rather than treated as judged stops.

## Impact

- Kit standard: `.openspec-kit/standards/harness-workspaces.md` (launch step 4
  and Bounded launch recovery).
- Skill: `.agents/skills/osgk-change-complete/SKILL.md`.
- Code: `.openspec-kit/lib/session-handoff/launch.mjs`.
- Tests: `tests/session-handoff.test.mjs`.
- Specs: `openspec/specs/governed-work`, `openspec/specs/change-completion`
  (applied at archive).
- Installed projects receive these changes through the normal kit upgrade.

## Evidence and Acceptance Plan

- **Automated Evidence 1: Titles are numbered and omit the change.**
  Tests in `tests/session-handoff.test.mjs` show that:
  - with two listed sessions for the workspace cwd (one archived) and one for
    another cwd, the title is `#3 <workflow> [<marker>]`;
  - the title never contains the change name or handoff text, and stays within
    the limit;
  - when the session listing fails or is unreadable, the launch still proceeds
    with the unnumbered `<workflow> [<marker>]` title;
  - the existing marker-based recovery and title-rejection retry tests still
    pass.
- **Automated Evidence 2: The wording is in place.** Running
  `grep -n` for each sentence's key phrase finds the relevance rule in
  `harness-workspaces.md` step 4, and finds the authority rule and the
  invocation-recovery rule in `osgk-change-complete/SKILL.md`. The recovery
  rule links to `workflow-rules.md#recover-proportionately`.
- **Automated Evidence 3: The kit stays valid.**
  `openspec validate scope-handoffs-and-number-sessions --strict`, the full
  `node --test tests/` suite, `node --test tests/documentation-target-review.test.mjs`
  (anchor resolution) and `git diff --check` all pass.
- **Automated Evidence 4: A real handoff shows a numbered title.** The Change
  Execute session for this change launches Change Review with the helper from
  this worktree. `paseo ls --all --json` then shows that session named
  `#<n> change-review [<marker>]`, or `#<n> review <kind> [<marker>]`
  for an isolated review, with `n` one more than the earlier sessions for the
  workspace. The observed name is recorded in `evidence.md`.
- **Human Acceptance 1: Session order is visible.** At Change Review the owner
  opens Paseo on this change's workspace and confirms whether the latest
  session is identifiable at a glance. The agent records the owner's answer
  and does not infer it.
