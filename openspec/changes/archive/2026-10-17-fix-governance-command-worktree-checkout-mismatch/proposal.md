# Proposal

## Why

Governance commands (`./osgk governance.confirm-frame`) accept a Pi session
only when they run from the checkout the session started in
(`.openspec-kit/lib/agent-action-runtime/session.mjs:26`). Roadmap Develop and
the isolated roadmap lane deliberately have the session do its work in a
separate worktree "by command working directory". Nothing tells the agent that
governance commands are the exception, and the managed AGENTS block says only
"run repository-root `./osgk`", which a worktree's own root satisfies.

When an agent runs the command from the worktree, it fails with
`osgk-confirmation-transport-unqualified`. `nativeContext` has worked out a
more specific reason, but `beginConfirmationAttempt`
(`.openspec-kit/lib/agent-action-runtime/interfaces.mjs:17-19`) discards it,
and even that reason ("Unverified native identity or worktree") names neither
directory. On 2026-10-16 this led an agent to misdiagnose the failure and
propose moving the session into the roadmap worktree, against the workflow's
design.

The directory check itself is sound: Pi stores the confirmed frame in the
session's history, and later reminders check facts in the session's starting
checkout. Accepting another checkout would let a frame be validated against
evidence the session never checks.

## What Changes

- `session.mjs` reports a checkout mismatch as its own reason, naming the
  session's checkout and the command's checkout, and telling the agent to
  re-run governance commands from the session's checkout.
- `interfaces.mjs` carries that reason and a matching `fix` on the
  `osgk-confirmation-transport-unqualified` error instead of discarding it.
- The managed AGENTS block (template and this repository's copy), the shared
  workflow rules, the Roadmap Develop skill and Harness Workspaces' isolated
  roadmap section state the rule: governance commands run from the session's
  checkout; other work in a worktree still runs there by command working
  directory.
- One focused test proves the new reason and fix.
- The establish and continue governance instructions also show the existing
  `worktree.identity` fact ("Canonical worktree"). It is computed in the
  checkout where the session started. Step 2 of each instruction tells the
  agent to run `./osgk governance.confirm-frame` from that path. A live check
  in a real Pi session proves both the refusal and the injected path before
  Human Acceptance. (Added at Change Review by owner direction, CR-2.)

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-action-runtime`: adds a requirement that a checkout mismatch is
  diagnosed by name, with its directories and a re-run instruction.

## Impact

- Code: `.openspec-kit/lib/agent-action-runtime/session.mjs`,
  `.openspec-kit/lib/agent-action-runtime/interfaces.mjs`.
- Tests: `tests/agent-action-runtime.test.mjs`.
- Action configuration: `.openspec-kit/config/agent-actions/governance/establish-frame.yaml`,
  `continue-frame.yaml`, `procedures/establish-frame.md`,
  `procedures/continue-or-modify-frame.md`.
- Documentation: `.openspec-kit/templates/agents-block.md` (root `AGENTS.md`
  managed block and generated catalog pages are regenerated), `.openspec-kit/standards/workflow-rules.md`,
  `.agents/skills/osgk-roadmap-develop/SKILL.md`,
  `.openspec-kit/standards/harness-workspaces.md`.
- No Windows host, remote, install or Paseo configuration action.

## Authority, origin and boundaries

- **Owner objective:** after a READ-ONLY diagnosis of the roadmap setup
  failure, the owner directed "ok route this directly to a change initiate fix."
- **Confirmation:** the owner answered "ok i approve the plan as a standalone
  change." to the protected-meaning preview, which proposed this outcome, the
  five-part plan, the exclusions below, the standalone route and leaving the
  `bugs/untrusted-worktree-correlation-diagnostics` packet unchanged. The owner
  then said "yes" to launching this continuation session. Source session: Pi
  `01a14686-6370-70d8-a11f-69bf137a2698` (Paseo agent
  `d84b94a7-e95b-4618-bd39-1cde22cb42ec`). Planning confirmation grants no
  implementation authority.
- **Review correction (CR-2):** at Change Review the owner directed folding the
  "fact version" into this change. After it was confirmed that facts are
  produced from the session's starting checkout, the owner answered "If so, I
  agree" to reusing `worktree.identity`, adding a live check and fixing the
  CR-1 comma. Human Acceptance waits for that live proof.
- **Roadmap relationship:** standalone, by informed owner decision. None of the
  four active roadmaps plans this. `cli-agent-actions` owns the delivered
  runtime, but this is a narrow defect in it, not strategy. No sequencing,
  dependency or roadmap write.
- **Improvement packets:** scanned. `bugs/untrusted-worktree-correlation-diagnostics`
  is in the same family (an unclear native-correlation failure) but has a
  different cause (Pi trust; the context variable is absent). It stays
  unchanged and unused. No other packet applies.
- **Base:** `main` at `7b83bbb507916341a63657fdecc6095c12d1d073`.
- **Non-goals:** accepting linked worktrees or redirecting automatically, which
  would weaken the session-to-checkout binding; changing the other causes of
  the same error (wrong transport directory, pre-model origin).
