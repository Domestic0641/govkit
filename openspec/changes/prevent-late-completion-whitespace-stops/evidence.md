# Delivery evidence

## Automated Evidence 1 — full projection (task 1.1)

`node --test tests/openspec-archive-rehearsal.test.mjs`: 12/12 passed.
The real CLI regression introduces captured JSON with a terminal blank line
and ordinary source trailing whitespace after T. Both archived JSON and source
are reported as blocking. Snapshot assertions preserve specs, active change,
refs, index and object inventory. Existing warning, strict-validation, conflict
and roadmap cases remain passing. This proves early detection, not yet evidence
qualification or final-check quarantine.

The first run exposed the runtime's absolute archive destination. Converting
that reported destination relative to the disposable root fixed the projection;
unsafe destinations still fail closed. No archive name is independently guessed.

Implementation comparison: extending the existing index with the selected
archive payload and adding one unrestricted T-relative diff is the smallest
complete detection change; no overlay engine or archive implementation was added.

Writing reconciliation: shortened the proof to command, observed behavior and
limitation; retained the distinction between detection and later integrity proof.

## Automated Evidence 1–2 — explicit preservation (task 1.2)

Focused integration command: 14/14 passed. Real CLI runs retain raw status 2
and the terminal-blank-line diagnostic while returning policy `passed` only
with a qualified exact-blob match. Ordinary output includes the diagnostic and
proof, not a bare success sentence. Wrong, missing, traversal, duplicate,
changed-byte and nonregular claims fail closed. Changed bytes are rejected even
when the edited output has no whitespace defect. Snapshot checks show no real
repository changes during rehearsal.

The verifier compares regular-file blob identities, not rename similarity.
Quoted diagnostic paths remain conservatively blocking. Final-entry quarantine
and attribute-transform cases remain task 2.2 work. Kept this verification in
the existing helper rather than introducing a second policy module.

Writing reconciliation: retained the exact raw/policy distinction and refusal
conditions; replaced a general success claim with the observed CLI behavior.

## Automated Evidence 3 — test guidance (task 1.3)

Updated the existing `docs/testing.md` family row for maintainers: full-tree and
integrity risks, actual-runtime cost, triggers and later-edit limitation. The
executable inventory still owns integration-tier membership; no inventory or
family was added. Source inspection confirmed the same test path remains there.
Writing reconciliation: replaced generic “whitespace checks” with the specific
risk and separated the runtime cost from the final-tree limitation.

## Automated Evidence 2 — disposable EOF correction (task 2.1)

Focused EOF cases: 5/5 passed. The eligible untouched-spec case requires a
nonempty correction and proves every preceding byte unchanged. Hard breaks,
indented code and fenced-code boundaries receive no correction. All snapshot
comparisons pass. Strict specs validation runs again after temporary edits.
The fixture initially targeted a synchronized spec that upstream already
canonicalized; moving it to an unaffected accepted spec exercises the actual
correction rather than accepting a vacuous pass. Original terminal-byte content
is retained in the result alongside the correction. No real spec is edited.

The implementation deliberately refuses any code-bearing Markdown candidate;
this conservative subset avoids a Markdown parser or generic trim framework.
Writing reconciliation: preserved the fixture limitation and actual byte claim;
removed the earlier implication that a successful invocation alone proves an edit.

## Automated Evidence 1–2 — final-tree integrity (task 2.2)

Focused standalone/attribute cases: 2/2 passed. The final checker uses accepted
source checkpoint and actual destination explicitly, retains raw status 2 for
identical captures, rejects a later changed capture, and leaves the snapshot
unchanged. A CRLF source with archive-side LF attributes is rejected on blob
inequality. Standalone merge objects are quarantined and removed in `finally`;
rehearsal reuses its existing quarantine. No new command or persistent state.
Writing reconciliation: named the actual attribute mismatch and later-edit
checks rather than claiming arbitrary transformation or future-edit coverage.

## Automated Evidence 3 — canonical procedure (task 2.3)

Walked Operations from evidence-role qualification through the actual repeatable
CLI option, raw/policy result and final `checkTree` call. The real CLI positive
case and changed-byte refusal above exercise the documented arguments; the
standalone final case exercises accepted-source and actual-destination options.
The procedure keeps generic edit checks clean and limits corrections to exact
Markdown EOF/JSON trailing bytes, with original failure and final recheck.

Writing reconciliation: organized Operations into qualification, result,
correction, pre-archive and final-check steps. Retained exact integrity, drift,
JSON parsing and existing-stop conditions rather than duplicating lifecycle rules.

## Automated Evidence 3 — workflow consumers (task 2.4)

Inspected Completion → Operations → helper → final checker and Plan Review
against both delta specs. Completion retains roadmap restoration and all
archive/validation/conflict/setup stops, records exact disposable corrections
before archive and rechecks actual final effects. Plan Review qualifies captures
without editing the real tree and preserves report-only merge conflicts.
Focused integration suite: 21/21 passed. Strict change validation passed;
`git diff --check` passed for delivery-owned edits.
Writing reconciliation: replaced spec-only coverage wording with full projection,
linked the single policy, and kept lifecycle-specific ordering and stops local.

## Integrated delivery — task 3.1

Final focused integration run: 21 tests, 21 passed, zero failed.
Commands: `node --test tests/openspec-archive-rehearsal.test.mjs`;
`openspec validate prevent-late-completion-whitespace-stops --strict`;
`openspec show prevent-late-completion-whitespace-stops --json --deltas-only`;
`git diff --check`. Fresh compatibility preflight: OpenSpec 1.14.1, healthy.
Focused local-link resolution across both skills, Operations and testing guide:
zero missing targets. No broader suite selected: changed risk is confined to
this existing helper and its directly inspected workflow consumers.

Delta comparison: five operations retain the reviewed inventory. Completion's
modified rehearsal preserves seven scenarios with only the planned whitespace
THEN change; its three additions cover full-tree, integrity and correction.
Plan Review preserves four existing scenarios and adds qualification/refusal.
No accepted specification was edited. Documentation inspection confirms one
canonical policy and no change to roadmap restoration or review ownership.

Representative CLI result: without evidence qualification, inherited archived
`live-packet.json` reports `whitespace-failed`; with the exact qualified source,
policy status is `passed`, raw status is 2, disposition is `preserved-evidence`,
and source/destination blob identities match. Ordinary output retains the Git
terminal-blank-line diagnostic. Changed captures and attribute transformations
return `setup-failed`; later final-tree edits require a fresh assessment.
These observations are executable assertions in the delivered test file, not a
claim that the owner-reported live consumer incident was replayed.

### Prepared Human Acceptance 1 summary

After independent Change Review, the owner can assess whether visible preserved
findings, exact unchanged capture bytes, bounded disposable correction and
retained uncertain-integrity stops meet the interruption-reduction goal.
No formal acceptance is requested or recorded during execution. No Windows,
live consumer completion, publication, integration or real archive was performed.

### Frozen delivery scope for Change Review

Reviewed-plan base: `24107d555c241568a04454e7193df3e0d24992b0`.
Delivery changes the rehearsal helper, its existing integration test, Operations,
Completion and Plan Review skills, testing guide, task ledger and this evidence.
Automated Evidence 1–3 are supported above. Prior spec-only coverage is replaced
by full prospective coverage; strict-validation/conflict/roadmap guards remain.
Known limits: quoted diagnostic paths conservatively block; Markdown containing
code is conservatively ineligible; later writes and T movement require recheck.
Independent review and Human Acceptance remain pending.

Writing reconciliation: simplified the final summary around observed results,
limits and the later owner decision. Retained commands, evidence labels, exact
baseline and unperformed effects. No protected meaning or approval changed.
