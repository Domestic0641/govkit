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
  exact bare name, with no kind, `change/` prefix or path: the catalog name for
  an existing target, or the exact proposed name for an owner-authorized new
  target. The footer's `change / <name>` is display format only.
- **Recoverable target errors.** A structurally valid submission with a
  non-slug identity fails as `frame-target-invalid` instead of
  `fact-supplier-failed:target.selected`; earlier input refusals keep their
  codes. The `frame-target-invalid` and `target-entry-incompatible` fix is
  exactly: the branch target line when one exists, an instruction to run
  `./osgk actions facts --fact target.catalog`, and "Correct the identity and
  resubmit once; this counts as new evidence."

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

- `.openspec-kit/lib/agent-action-runtime/facts.mjs`, `targets.mjs`,
  `template.mjs`
- `.openspec-kit/config/agent-actions/facts.yaml`,
  `governance/establish-frame.yaml`, `governance/continue-frame.yaml`,
  `governance/command.mjs`
- `.openspec-kit/standards/governed-routing.md` (Submission) and the
  regenerated AGENTS managed block and generated fact/review docs
- `tests/governance-fact-catalog.test.mjs`, `tests/agent-action-runtime.test.mjs`,
  and `tests/frame-cli-mode.test.mjs` only for a missing parser case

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

Cases in `tests/governance-fact-catalog.test.mjs`: an active change branch with
a `.openspec.yaml` marker renders the line with the bare name; the default
branch, detached HEAD, `change/archive`, an archived-only change, a markerless
directory and an unsafe (symlinked) path yield no branch target; one assertion
shows `git.branch` is collected once when both facts are requested.

### Automated Evidence 2: Recoverable target errors

Cases in `tests/agent-action-runtime.test.mjs`, reusing its command fixtures:
`--target change/<name>` fails with `frame-target-invalid`, not
`fact-supplier-failed`; the fix contains the branch target line only on a
matching change branch and always contains the catalog instruction and the
resubmit sentence; `target-entry-incompatible` uses the same fix; an injected
branch-hint observation failure keeps the original code and omits only the
branch line. Existing empty/whitespace refusal coverage is reused; a case is
added to `tests/frame-cli-mode.test.mjs` only if missing.

### Automated Evidence 3: Rendering and generated sources

Establish and Continue renders include the branch target fact; generated
references match their sources (`generate-agent-action-catalog.mjs --check`)
and the AGENTS block is regenerated. Run the affected fact-catalog,
runtime/command and any changed parser tests, generated-source consistency,
affected documentation-link checks, strict change validation and
`git diff --check`. Run broader groups only for a named affected shared risk.

### Limits

These tests prove deterministic routing and delivered output, not that a real
agent recovers. The optional live Pi check stays outside this plan and needs
separate owner approval.

### Proof Method Gate

Ordinary unit and command tests are sufficient; no experiment.

## Documentation Plan

- **Audience and placement:** agents read identity syntax at Submission and
  current branch evidence in Establish and Continue; maintainers read the
  generated fact and command references.
- `.openspec-kit/standards/governed-routing.md#submission`: add the exact
  identity sentence (design Decision 4); regenerate the AGENTS managed block.
  This is the canonical owner at this checkpoint; the second-merging change
  reconciles ownership with `.openspec-kit/templates/agents-block.md`.
- Update `command.failures` descriptions in `governance/command.mjs`, then
  regenerate `command.review.md`, the generated fact reference and affected
  action-family renders with `node .openspec-kit/bin/generate-agent-action-catalog.mjs`.
  Do not hand-edit generated files.
- Inspect actual Establish/Continue renders and actual error output for the
  conditional branch line, the recovery text and unchanged authority boundaries.
- `docs/testing.md` and `scripts/test-inventory.mjs` change only if a test
  group's purpose or membership changes.
