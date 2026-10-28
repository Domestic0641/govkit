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
  when it rewrites text. That behaviour is unchanged; D4 adds a read-only
  check to it.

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
- `stripFinalNewline(text)`: remove one final `\n` or `\r\n`, as
  `replace(/\r?\n$/u, '')` does today in `facts.mjs` and `targets.mjs`.
- `lineEndingKind(text)`: returns `'none'`, `'lf'`, `'crlf'` or `'mixed'`.

Alternatives: a text-reading wrapper around `readFile` (rejected: several
callers read Git output, not files); normalizing lone `\r` (rejected: not
observed, and it would hide genuine content).

### D2. Migrate the eight readers, keep the two guards

Replace each site listed in Context with `toLf`, `splitLines` or
`stripFinalNewline` without changing its result for LF input. These eight
modules, plus the `AGENTS.md` and bundled-entry reads in D3, are the readers
that the `line-ending-tolerance` requirement covers. Other Kit modules that
split on `\n` alone, which Plan Review round 1 found (`render.mjs`,
`template.mjs:134,150`, `governance-family.mjs`, `integrate.mjs`,
`branch-cleanup.mjs`, `session-handoff/snapshot.mjs`,
`github-repository-policy.mjs`), are outside the confirmed scope. They are
recorded in the improvement packet's remainder. `template.mjs:47` turns `\r` and `\n` into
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

### D4. Mixed-ending check in the archive rehearsal

`openspec-archive-rehearsal.mjs` has two practice-archive paths: the
ordinary copy at about line 280, and the `--source-ref` export at about line
225. In both paths, and using `lineEndingKind`:

1. Before running the practice archive, scan every `*.md`, `*.yaml` and
   `*.yml` file under the copied `openspec/changes/<change>/`. If any is
   `'mixed'`, return `archive-blocked`.
2. After the practice archive and before `validate --specs`, scan every
   `*.md` file under the copied `openspec/specs/`. If any is `'mixed'`,
   return `specs-invalid`.

Each result uses the existing `result(status, paths, detail)` shape:
`paths` holds the sorted repository-relative paths, and `detail` is
`{ reason: 'mixed-line-endings', fix }`. `fix` says: "Convert each listed
file to LF line endings (this repository's .gitattributes uses eol=lf), then
rerun the rehearsal."

Why here (Plan Review round 1, RF1 and RF3):

- The recorded incident's mixed files were produced by the spec merge itself,
  from a consistent CR LF delta and a consistent LF accepted spec. Only a check
  after the practice archive sees that result.
- Plan Review runs the rehearsal on every round, and Change Complete runs it
  before its real archive. Both already route `archive-blocked` and
  `specs-invalid`, so no skill or standard text changes.
- Ordinary preflight feeds the governance runtime and health facts
  (`governance-qualification/suppliers.mjs`, `agent-action-runtime/facts.mjs`).
  A failure there would block every action for an unrelated file and would
  appear as a runtime fault. The rehearsal is not a fact supplier.

The rehearsal's byte-faithful rewriting is unchanged; the new check only
reads.

Alternatives: a hard failure in ordinary preflight (rejected for the reasons
above); a new rehearsal status (rejected: every routing workflow's text would
need to change).

### D5. Renormalize the one CRLF file

Convert `improvements/archive/2026-08-17-documentation-architecture-management/support-brief.md`
to LF, with no other byte change. Confirm the result with `git ls-files --eol`.

## Effect envelope

- Writes: the helper; the eight modules; `osgk-updater.mjs`;
  `openspec-archive-rehearsal.mjs`; comment-only lines in
  `openspec-preflight.mjs` and `governed-workspace.mjs`; the listed tests;
  `scripts/test-inventory.mjs` (fast tier); the
  `tests/osgk-release-bundle.test.mjs` fixture list; the renormalized support
  brief; and this change's `evidence.md`.
- Windows: only the `rdp` run in Evidence E6. Stage a `git archive` of the
  tested checkpoint. In one run, extract it, print the `node` and `git`
  versions, and run the two self-contained tests. Collect the log, then run
  `windows_cleanup`. Install nothing. Ordinary reruns of that same command
  after a staging or setup slip are inside the envelope, up to two reruns.
- No roadmap, packet (beyond this planning checkpoint), global Git setting
  or publication effects.

## Risks / Trade-offs

- [The CR LF fallback could hide a real change made only to line endings] →
  This is intended: line endings are not governed content. Tests show that any
  other change still drifts.
- [Upgrade writes the LF managed block into the working-tree `AGENTS.md`
  (`osgk-updater.mjs:273-274`). In a CR LF checkout this produces a mixed file,
  and the D3 recognition then accepts it] → This is accepted for this change
  and recorded as left to option A. A project line-ending policy prevents the
  CR LF checkout, and a writer change would widen the confirmed scope. The
  improvement packet records it.
- [The new rehearsal result stops a Plan Review or completion that has mixed
  files] → The result names each file and gives the fix. This is the intended
  early stop.
- [The Windows run covers only two test files] → The other affected tests
  need the Pi SDK or the pinned OpenSpec runtime, which the approved run does
  not install. They run on Linux, and the limitation is recorded in
  `evidence.md`.

## Documentation Plan

No user documentation changes. The helper carries a short header comment
stating the rule. The packet reconciliation in this planning checkpoint
records what this change takes on. No standard or skill text changes, so no
live behaviour check applies.
