## Context

`runConfirmFrame` (`governance/command.mjs`) collects `target.selected` before
it qualifies the target. `selectedTargetEvidence` throws `frame-target-invalid`
for a non-slug identity, and `collectBaseSources` (`facts.mjs:175`) wraps that
as `fact-supplier-failed`. The command then fails as
`selected-target-source-unavailable` or the generic supplier failure, with a
fix that gives no correction path. The Establish and Continue procedures
deliver only `git.branch`.

## Goals / Non-Goals

**Goals:** tell the agent the bare target for the current change branch;
state the exact identity format; make a wrong identity fail with its real code
and a short recovery path.

**Non-Goals:** fuzzy matching, suggestions, prefix normalization, new error
codes, target schema or footer changes.

## Decisions

### 1. `git.branch-target` is a separate cheap fact

A helper `branchTarget(root, branch)` in `targets.mjs` returns
`{ kind: 'change', identity }` only when `branch` is `change/<identity>`,
`identity` matches `SLUG`, and `openspec/changes/<identity>` is a real
directory (not a symlink, not under `archive`). Otherwise it returns `null`.
It never reads the full catalog. The fact depends on `git.branch`, uses
`every-confirmation` freshness, failure `unknown`, and limitation "Evidence
only; it does not select the target." A separate fact keeps the `git.branch`
value contract unchanged. Presenter text:
`Current branch target: change <name> (use --target <name>)` or
`No branch target`.

Alternative rejected: adding the line to the `git.branch` presenter, which
mixes two value contracts.

### 2. Check identity syntax before collecting target evidence

In `runConfirmFrame`, before `observations.ensure(['target.selected'])`, check
the submitted identity against `SLUG` (exported from `targets.mjs`) and fail
with `frame-target-invalid`. The collector's own check stays as defense in
depth. This preserves the real code without changing the generic
`fact-supplier-failed` wrapper for other facts.

### 3. Recovery fix text

`frame-target-invalid` and `target-entry-incompatible` failures set
`error.fix` from one function:

```
The target identity is the exact bare catalog name, with no kind, change/ prefix or path.
[Current branch target: change <name> (use --target <name>)]
List valid targets with ./osgk actions facts --fact target.catalog.
Correct the identity and resubmit once; this counts as new evidence.
```

The bracketed line appears only when `branchTarget` returns a target. The
`target-entry-incompatible` fix keeps its existing first sentence ("Resolve
the compatible target and authorized workflow with the owner.") before this
text, because an incompatible entry may need an owner decision.

### 4. Exact identity rule

Add to `governed-routing.md#submission`, after the `--target` line:
"`<identity>` is the exact bare catalog name, such as `my-change`; never add a
kind, `change/` prefix or path. The footer's `change / <name>` is display
format only." Regenerate the AGENTS block.

### 5. Overlap with `retain-qualified-frames-within-workflows`

That unmerged change moves the stable policy owner from
`.openspec-kit/standards/governed-routing.md` to
`.openspec-kit/templates/agents-block.md` and edits the Continue procedure.
On `main` the old owner applies, so this change edits `governed-routing.md`.
Whichever change merges second moves Decision 4's sentence and the Continue
fact line into the post-merge owner and regenerates the block before its own
completion. Code changes do not overlap.

## Risks / Trade-offs

- Agents may still mistype a name with no branch target; the catalog
  instruction covers that at the cost of one extra command.
- The extra fact adds a few lines to every Establish and Continue render.
