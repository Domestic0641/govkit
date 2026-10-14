## Why

In session `01a13ac4-4f56-73b0-89bf-613a3261911b` an agent submitted
`--target 'change/retain-qualified-frames-within-workflows'`. `targets.mjs`
rejected it as `frame-target-invalid`, but the rejection happened inside the
`target.selected` fact collector, and `facts.mjs:175` replaced it with
`fact-supplier-failed:target.selected`. The agent saw neither the cause nor a
way to correct it. Nothing in the Governance context tells the agent the exact
bare identity to submit: the branch reads `change/<name>` and the footer reads
`change / <name>`, and both look like plausible input.

## What Changes

- **Branch target fact.** A new fact, `git.branch-target`, is delivered beside
  `git.branch` in Establish and Continue. When the current branch is
  `change/<name>` and `openspec/changes/<name>` is an active change in this
  checkout, it renders `Current branch target: change <name> (use --target
  <name>)`; otherwise `No branch target`. It is evidence only and never selects
  a target.
- **Exact identity rule.** The Submission rule states that `<identity>` is the
  exact bare catalog name, with no kind, `change/` prefix or path, and that the
  footer's `change / <name>` is display format only.
- **Recoverable target errors.** A syntactically invalid identity fails as
  `frame-target-invalid` instead of `fact-supplier-failed:target.selected`.
  `frame-target-invalid` and `target-entry-incompatible` fixes include the
  branch target line when one exists, tell the agent to run
  `./osgk actions facts --fact target.catalog`, and say: "Correct the identity
  and resubmit once; this counts as new evidence."

Out of scope: target schema changes, accepting or normalizing prefixed names,
fuzzy matching or suggestions, a `frame-target-unknown` code, footer format,
and roadmap writes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-action-runtime`: adds the `git.branch-target` fact.
- `governance-action-qualification`: exact identity rule and recoverable
  target errors.

## Impact

- `.openspec-kit/lib/agent-action-runtime/facts.mjs`, `targets.mjs`
- `.openspec-kit/config/agent-actions/facts.yaml`,
  `governance/establish-frame.yaml`, `governance/continue-frame.yaml`,
  `governance/command.mjs`
- `.openspec-kit/standards/governed-routing.md` (Submission) and the
  regenerated AGENTS managed block and generated fact/review docs
- `tests/governance-fact-catalog.test.mjs`, `tests/confirm-frame-eval.test.mjs`

## Confirmed planning authority

- **Origin:** owner direction to "draft a change to address this by: clearly
  indicating the name of the current change branch target where applicable,
  ensuring the agent gives the exact name of the target, and when it makes a
  mistake allowing it to recover by listing the targets"; owner chose to begin
  in parallel with `retain-qualified-frames-within-workflows` (option B).
- **Revisions confirmed in conversation:** the owner rejected matching and
  suggestions as too complex and directed that recovery output the active
  change branch target and an instruction to run the target catalog. A
  `frame-target-unknown` code is not added: an unknown change name is a valid
  new change for Initiate and already fails as `target-entry-incompatible`
  for other entries.
- **Roadmap relationship:** standalone, approved by the owner. No roadmap item
  covers it; it corrects behavior delivered by `cli-agent-actions` Item 1
  (archived `confirm-governed-frame`). No roadmap status, link or sequencing
  effect.
- **Approval:** the owner approved the revised plan and the standalone route
  ("approve."). Planning approval grants no implementation authority. No push,
  publication or live run without separate owner approval.

## Evidence and Acceptance Plan

### Automated Evidence 1: Branch target fact

Unit cases in `tests/governance-fact-catalog.test.mjs`: active change branch
renders the line with the bare name; default branch, detached HEAD, archived
change and `change/<name>` with no active change render `No branch target`.

### Automated Evidence 2: Recoverable target errors

CLI cases in `tests/confirm-frame-eval.test.mjs`: `--target change/<name>`
fails with code `frame-target-invalid` (not `fact-supplier-failed`); the fix
contains the branch target line when on a matching change branch, omits it
otherwise, always contains the catalog command and the resubmit sentence; a
`target-entry-incompatible` failure carries the same guidance.

### Automated Evidence 3: Rendering and generated sources

Establish and Continue renders include the branch target fact; the regenerated
AGENTS block and generated docs match their sources; the full test suite,
`openspec validate --strict` and `git diff --check` pass.

### Optional live check

A live Pi session submitting a prefixed target. Not part of this plan; it
requires separate owner approval.

### Proof Method Gate

Ordinary unit and CLI tests are sufficient; no experiment.

## Documentation Plan

- `.openspec-kit/standards/governed-routing.md#submission`: add the exact
  identity sentence; regenerate the AGENTS managed block.
- Regenerate `.openspec-kit/docs/generated/agent-action-facts.md` and the
  affected `.openspec-kit/docs/action-families/` review renders.
- `.openspec-kit/docs/action-families/governance.confirm-frame/command.review.md`
  failure table: add `frame-target-invalid` and revise
  `target-entry-incompatible`.
