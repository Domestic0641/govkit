## 1. Rule update

- [x] 1.1 Confirm the plan base is current.
  - Verification: `git log --oneline 8cff3d59..origin/main -- openspec/specs/governed-work/spec.md .openspec-kit/standards/harness-workspaces.md .openspec-kit/templates/agents-block.md AGENTS.md`.
  - Expected result: no upstream edits to these files. Otherwise, integrate before editing and stop through Change Update if the targeted requirement changed.
- [x] 1.2 Update the standard.
  - Target: `.openspec-kit/standards/harness-workspaces.md` › *Owner-approved session launch*, replacing the "Never start or message…" paragraph and the "Owner-requested exception" paragraph.
  - Source: [design.md › Standard wording](design.md#standard-wording). Keep every element; only wording and wrapping may change.
  - Verification: read against the `governed-work` delta.
  - Expected result: no remaining text requires the owner to ask first or to approve an exact command.
- [x] 1.3 Update the managed block and regenerate.
  - Target: the third shared-workflow bullet in `.openspec-kit/templates/agents-block.md`, from [design.md › Managed-block wording](design.md#managed-block-wording). Then run `node .openspec-kit/bin/generate-agent-action-catalog.mjs`.
  - Do not edit `AGENTS.md` by hand.
  - Expected result: the `AGENTS.md` block equals the template. Any other regenerated output is limited to derived copies of this text.

## 2. Evidence

- [x] 2.1 Run Automated Evidence 1 from `proposal.md` and record the results in `evidence.md`.
  - Commands: `openspec validate offer-direct-paseo-session-launch --strict`, `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`, `node --test tests/agent-action-runtime.test.mjs` and `git diff --check`, plus the three-surface consistency read.
  - Expected result: all pass, and all three surfaces agree.
- [x] 2.2 Prepare Human Acceptance 1.
  - Record the pending owner observation in `evidence.md`, stating what the owner should look for.
  - Expected result: acceptance is marked pending, not passed, until the owner reports a real session.
