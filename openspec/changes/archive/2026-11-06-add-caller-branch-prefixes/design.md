# Design: Add caller branch prefixes

## Context

See proposal.md (Why) for the motivation. Today the branch families are
fixed in four places:

- `.openspec-kit/bin/paseo-workspace.mjs:15` defaults `--branch` to
  `change/${change}`. Line 33 requires `--title` to equal the branch.
- `.openspec-kit/lib/governed-workspace.mjs` `prepareCanonicalBranch`
  (lines 88–90) and `inspectPaseoCreationState` (line 112) refuse any branch
  other than `change/${change}`.
- `.openspec-kit/lib/branch-cleanup.mjs` `eligibleBranch` (line 16) holds the
  family regex. It is used in `qualify` (line 88) and in the sweep candidate
  filter (line 177). `parseCleanupArgs` (lines 17–27) refuses any repeated
  option.
- `.openspec-kit/lib/integrate.mjs` `parseIntegrationArgs` (lines 47–67)
  accepts a fixed option list. It calls `cleanupBranches` in two places: for
  an already-integrated tip (line 189) and after verified publication (line
  211).

## Goals / Non-Goals

**Goals:** callers can name their own branch family for a single run of each
helper. Defaults and every existing guard stay as they are.

**Non-Goals:** see proposal.md (Non-goals). In addition, the helpers do not
record or remember a caller's prefixes.

## Decisions

### D1. `--branch-prefix` is one validated segment, threaded as a parameter

- `paseo-workspace.mjs` reads `--branch-prefix` (default `change`) and
  validates it before resolving the launcher and before any Git or Paseo
  effect. The read-only module-load `inspectGitCheckout` stays where it is.
- It derives the default branch as `${prefix}/${change}`. The `--title` rule
  and the slug default stay as they are.
- `prepareCanonicalBranch` and `inspectPaseoCreationState` take
  `branchPrefix = 'change'`. They compare against `${branchPrefix}/${change}`,
  and their mismatch errors name that expected branch.
- `--verify-session` takes only its default `--branch` from the prefix, so its
  placement check binds to `job/<change>` when the prefix is `job`. It gains
  no new mismatch check; an explicit `--branch` behaves as today.
- Validation lives in one exported function, `validateBranchPrefix`, in
  `governed-workspace.mjs`. It refuses:
  - an empty value;
  - `/`, `..`, `@{`, whitespace and control characters (`[\x00-\x20]`);
  - any of `~^:?*[]\`;
  - a leading `-` or `.`;
  - a trailing `.lock` or `.`.

  This is the same set `integrate` already refuses for a branch component
  (`integrate.mjs:63`). The proposal, spec and test table use this exact set.
- *Alternative rejected:* an allowed-prefix list. One call provisions one
  branch, so a list adds nothing.

### D2. `--eligible-prefix` adds families; it never removes guards

- `eligibleBranch(branch, extraPrefixes = [])` returns the existing regex
  result, or true when the branch starts with a declared prefix and has a
  non-empty remainder. `qualify` and the sweep filter pass
  `options.eligiblePrefixes`.
- The default-branch check at line 88 stays ahead of eligibility. Every later
  check (worktree ownership, containment, release evidence, Paseo-held,
  current or primary checkout, unsafe state) runs unchanged.
- `parseCleanupArgs` allows `--eligible-prefix` to repeat; every other key
  stays single-use. Repeated identical values are de-duplicated.
- One exported `validateEligiblePrefix` in `branch-cleanup.mjs` refuses a
  value unless it ends in exactly one `/`. The part before the slash must be
  non-empty and must pass the existing `--branch` unsafe-character check. Its
  first segment must not be `archive`, so `archive/` and `archive/x/` are both
  refused. Multi-segment values such as `team/job/` are allowed when each
  segment is safe. As a second guard, `eligibleBranch` never returns true for
  a branch under `archive/`, whatever prefixes are declared.
- `CLEANUP_HELP` adds the option to Usage and a line saying declared prefixes
  only add eligibility.
- *Alternative rejected:* letting the prefix also waive release evidence for
  that family. The request asked to keep the existing checks.

### D3. `integrate --eligible-prefix` is a pass-through only

- `parseIntegrationArgs` accepts repeatable `--eligible-prefix` values,
  validates each with `validateEligiblePrefix` imported from
  `branch-cleanup.mjs`, and stores them in `options.eligiblePrefixes`.
- Both `cleanupBranches` calls (lines 189 and 211) add
  `eligiblePrefixes: options.eligiblePrefixes`. No other code reads it.
- `INTEGRATE_HELP` documents the option.
- This departs from the request's "no change" for integrate. The reason is
  in proposal.md (What Changes). Integrate's status logic is unchanged: an
  excluded branch leaves cleanup `assessed`, so integrate reports
  `integrated` with or without the option.

### D4. Tests extend the existing files

- `tests/governed-workspace.test.mjs`:
  - library cases for both functions with `branchPrefix: 'job'`, accepted and
    mismatched;
  - a default case that keeps today's `change/` error text;
  - a `validateBranchPrefix` table of the unsafe values;
  - one CLI case where `--verify-session --branch-prefix job` in a `job/x`
    checkout reports `ready-for-scaffold`. Reuse the file's existing
    temporary-repository helpers.
- `tests/branch-cleanup.test.mjs`:
  - extend "cleanup bounds selectors, families and local-only mode" with
    `eligibleBranch` extra-prefix cases, repeat parsing and unsafe or
    `archive/` refusals;
  - in the production fixture, add a contained `job/x` and `project/y`. Show
    that `job/x` is retained without the option, and removed with
    `--eligible-prefix job/` under both `--branch` and `--sweep`, while
    `project/y` stays excluded. Also show that an unmerged `job/z` is still
    retained. Reuse the fixture's existing release-file and `PASEO_CLI` stub
    setup so that removal guards can pass.
- `tests/default-branch-integration.test.mjs`:
  - parse cases for the option (accepted, repeated, unsafe);
  - one fixture run modelled on "real root command integrates a scoped tip
    without disturbing caller checkout" with a `job/x` source, reusing its
    release and stub setup. Without the option, status is `integrated` and
    cleanup retains `job/x` as "excluded branch". With
    `--eligible-prefix job/`, status is `integrated` and `job/x` is removed.
    This may be two runs or one run per branch.
- No new test group, so `docs/testing.md` needs no change. Its
  `governed-workspace` group rationale already covers helper changes.

## Specification impact

- `default-branch-integration`: MODIFIED "Cleanup selects only approved
  branch families". The full accepted block, with all three scenarios, is
  copied unchanged. The family sentence gains the declared-prefix clause, and
  four scenarios are added. ADDED "Integrate passes declared prefixes to its
  cleanup".
- `governed-work`: ADDED "Paseo provisioning accepts a caller branch
  prefix".
- Accepted owners checked and left compatible without a delta:
  - "Governed branches use the default name and are reused across sessions"
    still makes `change/<change-name>` the default for governed changes. The
    option serves non-governed callers and never changes that default.
  - "Workspace title is the branch" still holds, because the title must
    equal the derived branch.
  - "Paseo provisioning creates one exact workspace with a qualified base"
    still holds, because "canonical branch" is now the derived branch with
    the same checks.
  - "Cleanup requires current safe local and remote state" and "Paseo
    workspaces remain human managed" are unchanged, and D2 preserves them.

## Effect envelope

Local delivery only. Tests create temporary Git repositories and bare remotes
under the OS temp directory and remove them. There are no network, Paseo
daemon, paid model or Windows effects.

## Documentation Plan

- `.openspec-kit/standards/operations-and-handoffs.md`:
  - In the `integrate` invocation block (around line 333), add
    `[--eligible-prefix <prefix/> ...]`, with one sentence saying it is
    passed only to post-publication cleanup.
  - In the `branch-cleanup` step (around line 410), add one sentence: a
    caller may declare extra families with repeatable
    `--eligible-prefix <prefix/>`; `archive` prefixes and default are refused,
    and every retention guard, including exact release evidence and
    Paseo-held retention, still applies.
- `.openspec-kit/standards/harness-workspaces.md`, in the Paseo workspace
  provisioning section (around lines 132–150): add one sentence saying a
  non-governed caller may pass `--branch-prefix <segment>` to provision
  `<segment>/<change>`, governed workflows never pass it, and `change/`
  remains the default.
- Help strings: `CLEANUP_HELP`, `INTEGRATE_HELP`, and the
  `paseo-workspace.mjs` usage error gain the new options.
- Agent-behaviour classification: these are reference additions for new
  optional arguments, and no workflow instruction changes. No behaviour
  change is expected, so no live check is needed.

## Risks / Trade-offs

- [A caller declares a broad prefix such as `feature/`] → It only adds
  eligibility. Removal still requires containment, release evidence and safe
  state, so unmerged or held work is retained.
- [A prefix collides with `archive/`] → Refused explicitly.
- [`--branch-prefix` used for a governed change] → Governed workflows never
  pass it, so their default stays `change/`. The spec states the default.
- [Later action-framework conversion drops the options] → Recorded in
  proposal.md (Origin) for that roadmap to carry over.
