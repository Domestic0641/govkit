# Plan Review

## Round 1

- **Entry:** automatic, from Change Initiate in the same session.
- **Baseline:** `change/fix-governance-command-worktree-checkout-mismatch` at
  `1104f5db8726662f517cbd8d2108d2378c565a3b` (base `7b83bbb5`), clean, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/fix-governance-command-worktree-checkout-mismatch`.
- **Readiness:** `isPlanningComplete: true`; proposal, `specs/agent-action-runtime/spec.md`,
  design and tasks present; strict validation passed.
- **Practice archive:** `passed` against `main` `4bf8cfcc`; no paths, no whitespace findings.
- **Overlap:** `main` advanced by `update-default-model-roles`. It touches only
  the Model roles section of `harness-workspaces.md`, not the line 69 sentence
  this plan edits. No other planned path changed.
- **Coverage / rigor:** `new`; Verification. The change is narrow and
  reversible, keeps the session-to-checkout binding and the error code, and is
  directly supported by the cited code. Context-integrated Stage 1.
- **Spec classification:** behavior changes (new diagnostic); one ADDED
  requirement. Compatible with "Unverified identity disables reuse" (still
  unverified and refused) and "Native failure diagnostics preserve bounded
  observed causes" (the paths are the caller's own checkouts, returned to it;
  wrapper retention is unchanged).

### Findings

- **F1 — Generated AGENTS block.** `generate-agent-action-catalog.mjs:185`
  says the root block is an identical generated copy of
  `.openspec-kit/templates/agents-block.md`; edit the template and regenerate.
  Task 2.1 says to revise both. Included rule bodies may also put
  `workflow-rules.md` text into generated catalog pages. Remedy: edit only the
  template, run the generator once after all documentation edits, and add
  `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` to 3.1.
- **F2 — Reason propagates beyond the refusal.** `native.reason` also feeds
  `recording.reason` (`action.mjs:88`), which is rendered as
  "History recorded: false. <reason>", and the facts collector
  (`facts.mjs:187`). The mismatch message will therefore appear on any
  governance output from a mismatched checkout. Remedy: state this in design
  Decision 1 as intended, and have 1.3 assert it once on a rendered result.

### Stage 2

Both are `plan correction`. They restore the confirmed outcome ("the error says
so, names both directories") and its planned documentation method; no
protected meaning changes, so no owner briefing. Route: Change Update ->
Plan Review.

## Round 2

- **Entry:** automatic return from Change Update (`4991cd40`, predecessor
  `50fc68fe`). Changed paths: `proposal.md`, `design.md`, `tasks.md`; findings
  F1 and F2 implemented. No delta specification changed; `skip_specs` remains
  absent with one ADDED requirement.
- **Placement:** same branch and worktree, clean. Practice archive `passed`
  against `main` `4bf8cfcc`. Generator `--check` passes at the base, so 3.1 has
  a clean baseline.
- **Coverage / rigor:** `bounded` to the F1/F2 edits; Verification,
  context-integrated.
- **Result:** F1 and F2 are fully realized in design Decisions 1, 3 and 4, the
  Documentation Plan, and tasks 1.3, 2.1, 2.4 and 3.1. No new defect.
  Proposal, specification and unaffected decisions are unchanged.

### Acceptance preview

- **Automated Evidence:** task 1.3 tests (mismatch reason and
  `checkoutMismatch` fields, unchanged malformed-envelope reason, rendered
  "History recorded: false." reason, transport refusal with `fix` and no
  attempt written); strict validation; `git diff --check`; generator
  `--check`; full `./osgk-test`.
- **Human Acceptance:** the owner reads the delivered mismatch diagnostic and
  the revised AGENTS line and agrees they would have led the 2026-10-16 agent
  straight to the fix.

### Disposition

Stable. Plan stability grants no execution authority; Change Execute needs
separate owner authority.

## Round 3 (CR-2 correction from Change Review)

- **Entry:** automatic, from the Change Review Stage 2 correction CR-2 (owner-confirmed) through Change Update `ee1c480f`. Coverage is `bounded` to Decision 5, the new requirement, tasks 4.1–4.5 and the proposal and findings additions. Context-integrated, in the presiding review session.
- **PR3-1 (corrected in this round):** task 4.5 originally ran `./osgk` from "another existing checkout". `osgk.mjs` resolves its root from its own location, and `main` lacks the fix, so that run would show the old generic refusal and prove nothing. The plan now uses a temporary detached linked worktree of the delivered commit outside the repository, removed afterwards (design Decision 5 and task 4.5).
- **Checked:**
  - The injected context uses `ctx.cwd` (extension `index.ts`), so `worktree.identity` is the session checkout.
  - The fact exists with presenter `path` and failure class `blocker`.
  - No other fact, template or placeholder is needed.
  - The new requirement name is absent from the accepted spec, so archive applies as two ADDED requirements.
  - Strict validation passes.
  - Earlier delivery proof for Decisions 1–4 is unaffected and preserved.
- **Acceptance preview:** Automated Evidence 1–2 (rerun), the new render assertion (4.4) and live Automated Evidence 3 (4.5). HA-1: the owner reviews the live refusal and the injected Canonical worktree line and agrees the agent would now run governance commands from the right checkout.
- **Effect note:** task 4.5 creates and removes one temporary Git worktree, a local repository metadata effect. Execute authority must cover it.
- **Disposition:** Stable after PR3-1. Grants no execution authority.
