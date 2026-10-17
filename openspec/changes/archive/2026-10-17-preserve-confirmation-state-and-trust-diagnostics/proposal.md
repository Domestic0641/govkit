## Why

Two Governance confirmation failures cost owners time and lead to wrong fixes.

1. A correctly refused `governance.confirm-frame establish` discards the
   earlier qualified working state. The Pi extension records an
   `osgk-confirmation-attempt-unresolved` failure marker for a refusal the kit
   actually served. The next owner message then sees no state, and the owner
   must restate direction. In the observed session a later valid establish was
   also lost to an `osgk-context-binding-changed` failure.
2. When Pi has not trusted a worktree, Pi does not load the project's OSGK
   extension. Every confirmation then reports only "Use the project-trusted
   Pi/Paseo bash wrapper; native correlation is unavailable." Nothing names Pi
   trust as the cause. In the observed case the agent blamed the provider
   bridge instead.

## What Changes

- A target refusal (archived, invalid or incompatible target or entry, or a
  foreign worktree) no longer records a failure marker or history entry, and
  no longer invalidates the earlier qualified state and its reminder. Rejected
  argv already behaves this way. Every other failure still invalidates.
- A successful establish supersedes earlier failure markers and is retained
  for the next owner message. The cause of the follow-on
  `osgk-context-binding-changed` failure is reproduced and fixed.
- When native correlation is missing, the failure names its cause:
  - Pi session present, no saved trust decision covers the path: name the path
    and its parent folder, say to ask the owner to run Pi's `/trust`, then
    start a new session;
  - a saved decision declines the path: name it and ask the owner;
  - Pi trust covers the path (saved or global default): say the extension did
    not load or bind, and to restart the session;
  - no Pi session, or trust unreadable: keep the current message.
- `paseo-workspace.mjs --verify-session` runs the same read-only trust check
  at handoff. Change Execute admission receives the cause through the same
  confirmation output.
- After Paseo workspace creation, `paseo-workspace.mjs --apply` reports
  whether a saved Pi trust decision covers the new worktree, with the suggested
  parent folder. When none does, the initiating agent tells the owner once to
  choose "Trust parent folder" when the destination session starts. The kit
  never writes `trust.json`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-action-runtime`: served refusals preserve qualified state; successful
  establish survives earlier markers; missing native correlation names its cause.
- `change-initiation`: Paseo provisioning and destination verification report
  Pi trust coverage, with one owner prompt when it is missing.

## Impact

- Runtime: `.openspec-kit/pi/package/extensions/index.ts`,
  `.openspec-kit/lib/agent-action-runtime/session.mjs`,
  `.openspec-kit/lib/agent-action-runtime/interfaces.mjs` (refusal code set), a new small read-only
  module `.openspec-kit/lib/pi-trust.mjs`, `.openspec-kit/bin/paseo-workspace.mjs`.
- Guidance: `.openspec-kit/standards/harness-workspaces.md` (Paseo workspace
  provisioning), `.openspec-kit/docs/governance-confirmation.md`.
- Tests: existing `tests/pi-extension.test.mjs`,
  `tests/agent-action-runtime.test.mjs`, `tests/governed-workspace.test.mjs`;
  new `tests/pi-trust.test.mjs`.
- No new setting, dependency, roadmap, Windows-host or remote effect.

## Confirmed outcome and authority

**Outcome.** Confirmation failures stop silently losing working state, and
they name their real cause, including at workspace creation and handoff.

**Authority.** In session 4f08663 (2026-10-16) the owner chose to implement
the active bug proposals as parallel GOVERNED changes ("Please launch them as
parallel sessions."). In Pi session `01a1464d-f394-70f7-b364-e59eae8afe1f` the
planning agent presented the protected meaning, a standalone disclosure and a
recommendation to defer packet 2's workspace-creation check. The owner
answered "standalone." and "include packet 2 ." — approving the standalone
route and including packet 2 in full. The owner then approved this planning
session ("approve opus 5.5 low for planning + opus 5.5 medium for review.").
Planning confirmation grants no implementation authority.

**Roadmap relationship.** Standalone by owner decision. The three active
roadmaps do not cover either bug; the change has no sequencing, status or link
effect on them. Its only competition with roadmap work is review attention.

**Sibling work.** Two parallel sessions plan `harden-release-command` and
`resume-completion-after-unrehearsed-archive`. Their packets are untouched.
Branches that touched these files earlier are already merged into `main`.

**Publication.** Root policy is `balanced`. Planning and review checkpoints
stay local.

## Origin and packet scan

Adopted intact (both fully used):

- [preserve-working-state-after-refused-confirmation](../../../../improvements/archive/2026-10-16-preserve-working-state-after-refused-confirmation/improvement.md)
  — all three recommendations.
- [untrusted-worktree-correlation-diagnostics](../../../../improvements/archive/2026-10-16-untrusted-worktree-correlation-diagnostics/improvement.md)
  — both recommendations. Its named `paseo-workspace-admission.mjs` does not
  exist; the creation check lives in `bin/paseo-workspace.mjs --apply` and
  `lib/governed-workspace.mjs` callers instead.

Unrelated or owned by sibling sessions, left unchanged: all other active
packets, including the `harden-release-command` and
`resume-completion-after-unrehearsed-archive` sources.

**Simplicity comparison.** Smallest-complete outcome: items 1 and 2 above.
The owner explicitly included the creation-time check, so it is retained; its
reason is to surface the problem before a governed session stalls. It is kept
to one read-only lookup and one owner prompt with no setting. Removed: auto
trust, an opt-in auto-extend setting, and fixes for shell confirmation without
Pi correlation.

## Evidence and Acceptance Plan

### Automated Evidence 1: Refusal keeps state; establish survives

In `tests/pi-extension.test.mjs`, using the existing native SessionManager
fixture: establish a valid state; submit an establish the kit refuses (for
example an archived target); next owner message retains the prior state and
reminder with no `osgk.cgf-failed` entry. Then refuse, establish validly, and
show the new state survives the next owner message. First reproduce both
failures against unchanged code and record the observed cause of
`osgk-context-binding-changed` in `evidence.md`. Controls: other failure codes
and interrupted, mismatched, unrecorded or too-large attempts still disable reuse.

### Automated Evidence 2: Correlation failure names its cause

New `tests/pi-trust.test.mjs` covers trust lookup over a temporary
`trust.json`: exact path, parent folder, closest decision wins, explicit
`false`, skipped `null`, no entry, missing file as empty, global
`defaultProjectTrust`, malformed files and canonical path resolution.
`tests/agent-action-runtime.test.mjs` covers the three `nativeContext`
messages with injected environment and trust file.

### Automated Evidence 3: Handoff and creation report trust

`tests/governed-workspace.test.mjs` covers the `piTrust` field in
`--verify-session` and `--apply` results for covered, uncovered and unknown
cases, and shows no write to the trust or settings file. A documentation
walkthrough checks that the owner instruction can be followed.

### Automated Evidence 4: Suites, documentation and validation

Full affected suites, `openspec validate --strict`, local links and
`git diff --check` pass. The operator guide and harness standard match the
behavior.

### Limitations

Fixtures prove records and messages, not model compliance or Pi's live trust
prompt. Trust detection covers saved decisions and the global default; trust
from `--approve`, extensions or session-only choices leaves no record and is
reported as "no saved decision", never as untrusted.

### Human Acceptance 1

After Change Review, the owner judges whether the fixtures and messages
sufficiently show retained state and correct cause naming.

## Documentation Plan

- `.openspec-kit/docs/governance-confirmation.md`: refusal no longer clears
  state; the three correlation diagnostics and their fixes.
- `.openspec-kit/standards/harness-workspaces.md#paseo-workspace-provisioning`:
  the `piTrust` result and the single owner prompt; never write `trust.json`.
- `docs/testing.md`: add `tests/pi-trust.test.mjs` only if the testing guide
  lists suites by purpose.

## Plan Review corrections

Plan Review Round 1 accepted five Stage 1 findings without changing the
confirmed outcome; see [plan-review.md](plan-review.md).
