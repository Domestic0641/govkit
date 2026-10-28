# Proposal

## Why

Kit tools give different results for the same governed file depending on
whether its lines end with LF or CR LF. Mixed endings have already broken
accepted-spec validation during a completion. Each module handles CR LF in
its own way, and filesystem managed-file recognition reports drift for a
checkout that Git converted to CR LF (finding W2). The owner reports that
these problems "come up time and time again".

## Origin and roadmap trace

- **Owner direction:** "Please initiate the change for the line ending bug
  proposal … the line ending issue recently impacted another completion
  session". The owner confirmed the planning meaning: "Approve all that.
  Please go".
- **Roadmap relationship:** standalone owner objective. No roadmap item
  covers line endings. The owner approved the standalone route after being
  told this. The [action framework runtime roadmap](../../../roadmaps/action-framework/roadmap.md)
  items C1 and C2 add new readers that should later use this change's shared
  helper. This change writes no roadmap files.
- **Incident note:** the owner reported that line endings affected the
  `bootstrap-openspec-kit2` completion. Inspection found that the recorded
  stop was trailing whitespace in byte-identical moved files, with no CR
  bytes. The owner accepted the recommendation to treat that whitespace gap
  as a separate improvement, not part of this change.
- **Improvement packet scan** (all active packets under `improvements/`):
  - **Used, partly:** [`cross-platform-line-endings`](../../../improvements/features/cross-platform-line-endings/improvement.md).
    This change takes on options B (shared tolerant reader) and C (mixed-ending
    check), the W2 working-tree recognition limitation, and the renormalization
    of the one CRLF file in this repository. Option A (an installed-project
    `.gitattributes` policy and renormalization) stays in the active packet,
    which is reconciled in this planning checkpoint with a `Taken on
    elsewhere` section.
  - **Rejected options from the packet:** changing global Git settings (D)
    and documentation only (E).
  - **Unrelated:** every other active packet. None concerns line endings or
    text comparison.

## What Changes

- Add one shared text helper in `.openspec-kit/lib/` that converts CR LF to LF,
  splits text into lines, and detects mixed endings. Add one shared test that
  feeds it LF, CRLF and mixed input.
- Replace the separate CR LF handling with the helper in the eight modules that
  normalize or split text: `osgk-updater.mjs`, `generate-agent-action-catalog.mjs`,
  `pi-bundled-source.mjs`, and the agent-action-runtime modules `routes.mjs`,
  `targets.mjs`, `yaml.mjs`, `template.mjs` and `facts.mjs`. The CR/LF
  rejection guards in `openspec-preflight.mjs` and `governed-workspace.mjs` are
  safety checks, not normalization. They stay unchanged.
- Filesystem managed-file recognition treats a managed file or managed
  `AGENTS.md` block that differs only in line endings as recognized. Any other
  difference is still reported as drift. Recognition from the exact committed
  base keeps comparing exact bytes.
- Ordinary existing-change preflight fails, with the exact files and the fix,
  when accepted specifications or the change's artifacts contain mixed line
  endings. Preflight runs before validation, archive and completion.
- Renormalize `improvements/archive/2026-08-17-documentation-architecture-management/support-brief.md`
  to LF.

## Non-goals

- An installed-project `.gitattributes` policy or a project-wide renormalize
  (option A, deferred in the packet).
- Changing any machine or global Git setting.
- Trailing-whitespace handling in moved files (separate improvement).
- Changing the CR/LF rejection guards for command paths, or the byte-faithful
  ending handling in `openspec-archive-rehearsal.mjs`.
- Changing release-manifest hashes or how installation writes files.

## Capabilities

### New Capabilities

- `line-ending-tolerance`: Kit text readers give the same result for LF and CR LF input. Filesystem managed-file recognition treats ending-only differences as equivalent. Mixed line endings in governed OpenSpec files are reported before validation, archive and completion.

### Modified Capabilities

None. `toolkit-upgrade` recognition at the exact committed base keeps its
exact-digest contract unchanged. `openspec-runtime-integration` preflight
gains one admission check, which is owned by the new capability.

## Impact

- Code: the new helper, the eight modules above, `osgk-updater.mjs`
  (`recognizeCurrentState` filesystem path) and `openspec-preflight.mjs`
  (mixed-ending check).
- Tests: a new shared helper test, plus focused cases in
  `tests/osgk-updater.test.mjs`, `tests/openspec-preflight.test.mjs`,
  `tests/pi-extension.test.mjs` and `tests/agent-action-runtime.test.mjs`.
- Distribution: the new helper lives under `.openspec-kit/lib/`, which is
  already in the release payload.
- Windows: one approved focused run on `rdp` (see the Evidence and Acceptance
  Plan).

## Evidence and Acceptance Plan

- **E1 Shared helper:** a new `tests/line-endings.test.mjs` checks conversion,
  line splitting and mixed detection for LF, CRLF and mixed input.
- **E2 Every reader:** each migrated reader is tested with LF and CRLF input
  and gives identical results. Existing tests cover the LF baseline; each
  module gains one CRLF case.
- **E3 W2 reproduction:** on Linux, the command in the packet passes, run with
  command-local `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf
  GIT_CONFIG_VALUE_0=true`. A new test shows that a genuine content change in a
  CRLF checkout is still reported as `managed-drift`.
- **E4 Mixed-ending check:** preflight tests show a pass for all-LF and all-CRLF
  files, and a `mixed_line_endings` failure that names each file and the fix.
- **E5 Renormalization:** `git ls-files --eol` reports no `i/crlf` or
  `i/mixed` entries outside paths whose `.gitattributes` rules require CRLF.
- **E6 Windows (approved, `rdp` only):** stage the affected test files through
  `~/.cache/paseo-windows/rdp/in`, run `node --test` for those tests, collect
  the log through `/out`, and finish with `windows_cleanup`. No other Windows
  action is approved.
- **E7 Full suite:** `./osgk-test`, `./osgk-test --integration`, `openspec validate cross-platform-line-endings --strict`, and
  `git diff --check` pass.

Agent-behaviour surfaces: none change. No instruction or skill text is
modified, so no live behaviour check is needed.
