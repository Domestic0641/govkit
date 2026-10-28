# Design

## Context

See [proposal.md](proposal.md#why) for motivation. Current state at
`55ff76c3`:

- CR LF handling is scattered. `replaceAll('\r\n', '\n')` appears in
  `generate-agent-action-catalog.mjs` and `pi-bundled-source.mjs`;
  `replace(/\r\n/gu, '\n')` in `routes.mjs` and `template.mjs`; and
  `split(/\r?\n/u)` or `replace(/\r?\n$/u, '')` in `osgk-updater.mjs`,
  `targets.mjs`, `yaml.mjs` and `facts.mjs`.
- `openspec-preflight.mjs:189` and `governed-workspace.mjs:176` reject CR or
  LF inside a command value. These are safety guards.
- `recognizeCurrentState` in `osgk-updater.mjs` compares `sha256` of exact
  bytes for each managed file and for the `AGENTS.md` block. Its default
  readers read the working tree; `committedTreeReader` reads exact blobs.
  `pi-bundled-source.mjs` uses the default readers, so a CR LF checkout
  reports `bundled-managed-drift`.
- `openspec-archive-rehearsal.mjs` deliberately keeps each file's own ending
  when it rewrites text. It is out of scope.

## Goals / Non-Goals

**Goals:** one rule and one test for line endings; working-tree recognition
that tolerates ending-only conversion while still detecting real drift; an
early, exact report of mixed endings.

**Non-Goals:** see [proposal.md](proposal.md#non-goals). The design also
does not change how any file is written.

## Decisions

### D1. One small shared helper

Add `.openspec-kit/lib/line-endings.mjs` with three exports:

- `toLf(text)`: replace every `\r\n` with `\n`. A lone `\r` is left as it is.
- `splitLines(text)`: `toLf(text).split('\n')`. Callers that drop a final
  empty line keep doing that themselves.
- `lineEndingKind(text)`: returns `'none'`, `'lf'`, `'crlf'` or `'mixed'`.

Alternatives: a text-reading wrapper around `readFile` (rejected: several
callers read Git output, not files); normalizing lone `\r` (rejected: not
observed, and it would hide genuine content).

### D2. Migrate the eight readers, keep the two guards

Replace each site listed in Context with `toLf` or `splitLines` without
changing its result for LF input. `template.mjs:47` turns `\r` and `\n` into
spaces inside one escaped value. It stays as it is, because it escapes a value
rather than reading lines. The two command guards stay unchanged and are
named in a code comment as deliberate.

### D3. Ending-tolerant filesystem recognition

In `recognizeCurrentState`, when a managed file's exact digest does not
match, and the default filesystem reader produced the bytes, compute the
digest again on the LF form, and also on the CR LF form of that LF text.
Accept the file if either digest matches the recorded one. Do this only for
bytes that decode as UTF-8 and contain no NUL byte. Read `AGENTS.md` through
`toLf` before splitting out the managed block. The recorded block digest is
taken from LF template text.

The CR LF form covers files recorded with CR LF bytes, such as `osgk.cmd`,
that a checkout delivers as LF. The committed-tree reader is marked as exact
and skips the fallback, so the `toolkit-upgrade` exact-digest contract is
unchanged. Mode, type, missing-file and inventory checks are unchanged.

The decision is passed by an `exactBytes: true` property on the
`committedTreeReader` readers object. The default readers omit it.

Alternatives: always hash the LF form (rejected: it weakens committed-base
integrity and changes recorded digests); record a second digest in the
manifest (rejected: it changes the release format for a recognition-only
problem).

### D4. Mixed-ending check in ordinary preflight

After the existing change-dependent checks pass in `existing-change` mode,
read every `*.md` file under `openspec/specs/`, and every `*.md`, `*.yaml`
and `*.yml` file under `openspec/changes/<change>/`. Collect each file whose
`lineEndingKind` is `'mixed'`. If any exist, call
`fail('mixed_line_endings', { files, fix })`. `files` lists sorted
repository-relative paths. `fix` says: "Convert each listed file to LF line
endings (this repository's .gitattributes uses eol=lf), then rerun
preflight." Bootstrap mode skips the check because no change exists yet.

Ordinary preflight is the existing admission before validation, archive
and completion, so one check point covers all three. A separate archive or
completion check would duplicate it.

### D5. Renormalize the one CRLF file

Convert `improvements/archive/2026-08-17-documentation-architecture-management/support-brief.md`
to LF, with no other byte change. Confirm the result with `git ls-files --eol`.

## Effect envelope

- Writes: the helper, the eight modules, `osgk-updater.mjs`,
  `openspec-preflight.mjs`, the listed tests, `scripts/test-inventory.mjs`
  (to register the new test), any release-bundle fixture file list that
  must include the new library file, and the renormalized support brief.
- Windows: only the `rdp` run in Evidence E6: stage the tests in, run
  `node --test`, collect the log, then `windows_cleanup`.
- No roadmap, packet (beyond this planning checkpoint), global Git setting
  or publication effects.

## Risks / Trade-offs

- [The CR LF fallback could hide a real change made only to line endings] →
  This is intended: line endings are not governed content. Tests show that any
  other change still drifts.
- [Upgrade writes an LF managed block into a CR LF `AGENTS.md`, creating mixed
  endings] → No writer changes. Upgrade reads the committed base, where the
  repository policy applies. The deferred option A addresses project policy.
- [The new preflight failure blocks a session that already has mixed files] →
  The message names each file and gives the fix. This is the intended early
  stop.
- [The new library file is missing from a release-bundle fixture] → Task 2.4
  runs the release-bundle test.

## Documentation Plan

No user documentation changes. The helper carries a short header comment
stating the rule. The packet reconciliation in this planning checkpoint
records what this change takes on. No standard or skill text changes, so no
live behaviour check applies.
