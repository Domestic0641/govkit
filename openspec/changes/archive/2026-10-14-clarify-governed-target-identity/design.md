## Context

`runConfirmFrame` (`governance/command.mjs`) collects `target.selected` before
it qualifies the target. `selectedTargetEvidence` throws `frame-target-invalid`
for a non-slug identity, and `collectBaseSources` (`facts.mjs:175`) wraps that
as `fact-supplier-failed`. The agent receives no usable correction path.
Earlier, `interfaces.mjs` and `contracts.mjs` already refuse empty, whitespace
and structurally invalid input with their own codes. The Establish and
Continue actions request only `git.branch`. The target catalog recognizes a
change by a safe `.openspec.yaml` marker (`targets.mjs`, `sourceRows`), not by
directory presence.

## Goals / Non-Goals

**Goals:** tell the agent the bare target for the current change branch;
state the exact identity format; make a wrong identity fail with its real code
and the owner-approved recovery text.

**Non-Goals:** fuzzy matching, suggestions, prefix normalization, new error
codes, target schema or footer changes, catalog scans during ordinary
confirmation.

## Decisions

### 1. `git.branch-target` is a separate cheap fact

`branchTarget(root, branch)` in `targets.mjs` inspects only the current
checkout. It returns `{kind: 'change', identity}` for an exact
`change/<identity>` branch when the identity matches `SLUG`, is not
`archive`, and `openspec/changes/<identity>/.openspec.yaml` is a regular,
non-symlink file beneath real, non-symlink parent directories. It uses
bounded `lstat` checks on those named paths only: no catalog scan, marker
parsing, other-worktree search or authority inference. Missing or
nonqualifying paths return `null`. An observation error is not converted to
`null`; it uses the fact's `unknown` failure treatment.

The collector obtains `git.branch` through the invocation's existing source
cache, also when `git.branch-target` is requested alone, and records the
branch dependency without a second Git query. No generic dependency engine is
added.

The fact uses `every-confirmation` freshness, failure `unknown`, and limitation
"Evidence only; it does not select the target." Its presenter lives in
`template.mjs` (`factPresenters`) and renders
`Current branch target: change <name> (use --target <name>)` or
`No branch target`. The `git.branch` value and presenter contracts are
unchanged.

Why a separate fact: a renderer-only alternative would need a hidden
filesystem observation or an expanded `git.branch` value contract, and a
command-specific append would bypass the fact presentation and provenance
path.

### 2. Check identity syntax after schema validation, before collection

After the existing typed-input and schema validation succeeds, and before
collecting `target.selected`, `runConfirmFrame` checks the GOVERNED target
identity against `SLUG` (exported from `targets.mjs`) and rejects a non-slug
identity with `frame-target-invalid`. The collector check stays as defense in
depth. Earlier parser and schema diagnostics, and unrelated source, archive,
consistency and entry failures, are unchanged. The command never infers the
intended identity from the branch or catalog.

A valid but unintended slug cannot always be detected: Initiate legitimately
accepts an absent name, and a different existing name may be compatible.
Owner meaning remains the safeguard there.

### 3. Recovery fix text

`frame-target-invalid` and `target-entry-incompatible` set `error.fix` from
one function, producing exactly:

```text
[Current branch target: change <name> (use --target <name>)]
List valid targets with ./osgk actions facts --fact target.catalog.
Correct the identity and resubmit once; this counts as new evidence.
```

The first line appears only when `branchTarget` returns a target; brackets are
not rendered. It reports the current branch's qualified target, not a match
for the submitted identity. The real code stays in the existing error
envelope. No owner-resolution sentence or identity-rule text is prepended;
existing Governance rules still require clarification when owner intent or
entry authority is genuinely unresolved, and the fix grants no authority to
change the target or entry.

If the branch hint cannot be observed safely, omit its line and keep the
original code, catalog instruction, resubmit sentence and effect information.
Branch guidance never replaces the original error.

### 4. Exact identity rule

Add to `governed-routing.md#submission`, after the `--target` line:
"`<identity>` is the exact bare name: for an existing target, its catalog
name; for an owner-authorized new target, its exact proposed name through the
compatible creation entry. Never add a kind, `change/` prefix or path. The
footer's `change / <name>` is display format only." Catalog absence alone is
not an error. Regenerate the AGENTS block.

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
- The extra fact adds one line to every Establish and Continue render.
