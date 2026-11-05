# Design: Allow bracket paths in integrate

## Context

`validateIntegrationPath` in `.openspec-kit/lib/integrate.mjs` is shared by
`integrationPaths` (every path in the checked lineage) and
`parseIntegrationArgs` (each `--path`). Its regex `/[\x00-\x1f*?\[\]]/u`
refuses brackets alongside glob and control characters. The evidence in the
proposal shows integrate never hands these paths to Git as pathspecs, so the
bracket refusal guards nothing.

## Decisions

### D1. Remove only `[` and `]` from the refused class

The regex becomes `/[\x00-\x1f*?]/u`. Every other check in the function stays
byte-for-byte. Because both commands call the same function,
`integrate-paths` and `integrate` stay consistent, which the existing
"Integration reports its checked paths read-only" requirement already needs.

Rejected: allowing `*` and `?` too. They are safe inside integrate today, but
Windows forbids them in filenames, no case needs them, and keeping them out
leaves room for a future pathspec-based caller. Owner confirmed.

Rejected: adding `--literal-pathspecs` or `:(literal)`. No pathspec is passed,
so it would add code without protecting anything.

### D2. State the literal-comparison guarantee in the spec

An ADDED requirement in `default-branch-integration` records that paths are
compared as strings and never passed to Git as pathspecs. A later edit that
starts using them as pathspecs must then revisit the bracket decision rather
than break it unnoticed.

### D3. Tests

In `tests/default-branch-integration.test.mjs`:

- extend the existing unit test: `parseIntegrationArgs` accepts
  `a/Table[Column].json` and still rejects `x/*` (already present), `x?y`,
  `x\\escape` (already present) and a path with `\n`;
- add one fixture test modelled on the existing completion fixture (a bare
  remote and clone in a temp dir): a change branch from **B** commits
  `jobs/Table[Column].json`; `integrate-paths --tip C --base B
  --expected-default B --json` returns `ok` with that exact path.

These are cheap tests in the existing file; no new testing guidance is
needed. The fixture protects the repository-level behaviour that actually
failed (a lineage path, not only an argument).

## Effect envelope

Writes: `.openspec-kit/lib/integrate.mjs`,
`tests/default-branch-integration.test.mjs`, this change's directory. Runs:
local Node tests, OpenSpec validation. No push, release, dagster-etl install
or Windows host action.

## Documentation Plan

No documentation change. `INTEGRATE_HELP` already says "Paths are literal
repository-relative files". No agent-facing instructions change, so no live
behaviour check applies.

## Evidence and Acceptance Plan

- `node --test tests/default-branch-integration.test.mjs` passes, including
  the new bracket cases (shows the fix and the kept refusals).
- Full suite (`npm test`) passes (no regression).
- `openspec validate allow-bracket-paths-in-integrate --strict` passes.
- Diff review shows the regex is the only code change.

## Specification impact

Behaviour changes (a refused input becomes accepted), so a delta is
required. Accepted owners checked: `default-branch-integration`
"Integration binds approved scope..." (literal approved paths: compatible,
unchanged) and "Integration reports its checked paths read-only" (same
function, still consistent: compatible, unchanged). The ADDED requirement
covers the new behaviour.

## Risks / Trade-offs

- A future caller passing paths to Git as pathspecs would treat brackets as
  a character class. Mitigated by D2's spec statement.
