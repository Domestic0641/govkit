# Diagnose untrusted-worktree native correlation failures

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, release, publication, or other lifecycle authority.

- **Title:** Diagnose untrusted-worktree native correlation failures
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Priority:** medium
- **Status:** `active`

## Observation and desired outcome

When Pi has not trusted a hosted project's worktree, Pi does not load the
project's `.pi/extensions/osgk.ts`. The OSGK bash wrapper then never sets
`OSGK_PI_ACTION_CONTEXT` or `OSGK_PI_CONFIRMATION_TRANSPORT`, and every
`./osgk governance.confirm-frame` call reports only:

> History recorded: false. Use the project-trusted Pi/Paseo bash wrapper;
> native correlation is unavailable.

Change Execute admission then blocks correctly. Nothing tells the agent or the
owner that Pi trust is the cause, so the failure is easy to misdiagnose. In
the observed case the agent first blamed the provider bridge.

New Paseo worktrees are the usual trigger. A worktree is only covered when
`~/.pi/agent/trust.json` trusts its own path or a parent folder, and new
workspace roots often aren't covered.

Desired outcome:

- The failure names its actual cause and gives the fix.
- The problem shows up when a workspace is created or handed off, not after a
  governed session has started.
- The agent never grants Pi trust on its own.

## Current understanding and evidence

Inspected at canonical `main` `e2f6f0be` on 2026-10-16. Full findings are in
[evidence.md](evidence.md).

- `lib/agent-action-runtime/session.mjs` (`nativeContext`, line 11) returns the
  same message whenever `OSGK_PI_ACTION_CONTEXT` is missing, whatever the
  reason.
- No kit code in `lib/`, `bin/` or `pi/` reads Pi's `trust.json`.
- In a hosted dagster-etl project, sessions in untrusted worktrees under one
  Paseo workspace root failed under both the claude-bridge and openai-codex
  providers. Sessions in trusted locations succeeded under both providers.
- Kit worktrees were unaffected because their Paseo workspace root was
  trusted as a parent folder.

## Recommendation

1. **Name the cause in the failure.** When `OSGK_PI_ACTION_CONTEXT` is
   missing, distinguish:
   - **Pi session present, path not trusted.** `PI_SESSION_ID` is set and
     neither the worktree path nor a parent folder is trusted in `trust.json`.
     Name the path, say to trust it or its parent folder, then start a new
     session.
   - **Pi session present, path trusted.** The extension didn't load or bind.
     Say to restart the session.
   - **No Pi session.** Keep the existing wrapper message.

   Run the same read-only check in `paseo-workspace.mjs --verify-session` and
   Change Execute admission so it happens at handoff.
2. **Check trust at workspace creation.** In `lib/governed-workspace.mjs` and
   `paseo-workspace-admission.mjs`, check whether a trusted entry covers the
   new worktree path. If none does, ask the owner once to trust the parent
   folder, so later worktrees under it are covered. Never write `trust.json`
   without explicit owner approval.

Value: correlation failures diagnose themselves, misdiagnosis stops, and the
problem surfaces before governed work stalls.

## Alternatives considered

- **Auto-trust new worktrees.** Rejected. Pi's trust gate decides whether
  project code runs without owner consent, and an agent granting trust to
  itself bypasses that gate.
- **Documentation note only.** Rejected. The failure would stay silent at the
  point where it happens.
- **Improve the message only.** Smaller, but the failure would still appear
  only after a session has started. The creation and handoff check is what
  catches it early. Both parts are kept to read-only lookups plus one owner
  prompt, with no new settings.

## Boundaries and unresolved points

- Covers Pi's `trust.json` exact-path and parent-folder entries as observed.
  Other or future trust formats need confirmation during planning.
- Whether to offer an opt-in setting that extends an already-approved parent
  trust automatically is left open, and is out of scope here.
- Interim workaround already applied in the observing host: the owner trusted
  the affected Paseo workspace root as a parent folder.
- Roadmap relationship: none required. The bug is narrow and stands alone.

## Revisit when

- Pi changes its trust model or exposes trust status to extensions or the
  environment.
- The kit adds another harness integration with a similar load gate.
