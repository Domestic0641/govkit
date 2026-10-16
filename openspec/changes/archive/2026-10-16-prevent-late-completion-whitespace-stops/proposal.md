# Proposal

## Why

Completion can stop after archival because rehearsal checks only synchronized
specs, while a later integration check also sees inherited evidence whitespace.
Check the full integration result before archive, and handle routine formatting
without repeated owner decisions or changes to historical evidence.

## What Changes

- Rehearse the complete archive tree, including moved change files and the
  qualified roadmap status overlay, against integration target **T**.
- Keep raw Git whitespace diagnostics. Treat only explicitly identified,
  byte-identical preserved evidence as non-blocking, with its integrity proof.
- Permit bounded, proven meaning-preserving formatting correction during
  completion; never trim arbitrary code, Markdown hard breaks or evidence.
- Apply the same policy before archive and at the final integration check.
  Unknown integrity, substantive changes, conflicts and other failed guards
  retain their stops. Plan Review uses the same helper and honest distinctions.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-completion`: full prospective whitespace coverage, bounded correction,
  preserved-evidence treatment and consistent final checks.
- `plan-review`: consume full-tree rehearsal results without misclassifying
  verified preserved evidence as a plan defect.

This changes accepted behavior; `skip_specs` does not apply.

## Impact

Implementation: `.openspec-kit/bin/openspec-archive-rehearsal.mjs` and its existing
integration tests. Guidance: Completion and Plan Review skills, Operations,
helper help and `docs/testing.md`. No runtime/version change, remote host,
package installation, registry or new lifecycle workflow is required.

## Authority, origin and boundaries

Owner-approved standalone objective: prevent routine whitespace-only completion
interruptions while preserving historical evidence and substantive-change stops.
The source incident is the owner's report from `paseo-remote-exec` change
`agent-friendly-calls`: the narrow completion check passed, then the full merge
check reported an inherited terminal blank line in `evidence/live-packet.json:245`.
That report motivated discovery; it is not reproduced operational proof here.
The source session is Pi `01a141b6-6732-7098-9ff1-d4d2b5ac14b7` / Paseo
`4bb3fbc0-5b11-4f36-88fa-f388f93f94d5`. Local inspection at `db520a3` confirms
`checkTree` uses `HEAD..rehearsed` restricted to `openspec/specs` and the builder
omits archived change payloads. This is direct source evidence, not a live
completion result.

Published strategy was inspected at default `main` / `db520a3c89e2bb533895103492ef8ef64fd61723`.
The direct-integration roadmap owns integration commands, cleanup and later
migration of Completion onto that command; this bounded rehearsal fix is not
one of its items. The OpenSpec/governed-workflows and CLI-agent-actions roadmaps
own other outcomes. Owner explicitly approved independent delivery after
receiving the relationship and overlap disclosure. No sequencing, dependency,
roadmap status, pointer or link effect is included. Existing completion-rule
changes on `change/merge-approved-changes-without-pull-requests` did not differ
from this base in the helper, Completion skill or Operations at inspection;
recheck actual overlapping bytes if that work lands. No dependency on its new
command is introduced.

The archived `recover-completion-after-archive-whitespace-failure` improvement
is relevant historical advice, not adopted or reopened. This change does not
recover archived targets, rewrite that packet or resume either interrupted
consumer completion. Acceptance, archive transaction ownership, trusted Git
lineage, publication policy (`balanced`) and safety rules remain unchanged.

### Confirmed planning explanation and sequence

The owner first approved this outcome in the source conversation:
“Prevent routine whitespace-only issues from interrupting completion. Check the
full prospective integration before archival, provide bounded handling without
repeated owner approval, preserve historical evidence integrity, and retain
stops for substantive changes.” DIRECT was clarified as handoff-only.

The destination then presented these exact decision-bearing planning details:

1. “Whitespace handling: Check the full prospective integration diff before the
   real archive. Correct only demonstrably meaning-preserving whitespace in
   editable files. Preserve historical evidence byte-for-byte; report whitespace
   in verified unchanged evidence as a non-blocking finding—not a passed check
   or silent waiver. Uncertain integrity, substantive changes and conflicts
   still stop completion.”
2. “Standalone delivery: Proceed independently of the related direct-integration
   roadmap. This fix does not change its sequence or implement its integration
   command. Concurrent edits to completion rules must be reconciled; no roadmap
   files will change.”

The explained smallest complete approach extends the existing rehearsal and
completion rules, with regression tests; earlier checking alone merely moves
the interruption earlier. Acceptance covers inherited JSON evidence, editable
correction, unchanged evidence bytes and retained stops.

Disclosed scope was the first complete plan under this change's directory:
proposal, design, specification deltas, tasks and planning/review support.
Implementation, publication, roadmap writes, Windows work and resuming the
paused project completion were excluded. Requested sequence was qualification
and scaffold → write/validate → local `initiate:` checkpoint → automatic Plan
Review. The owner's reply “Appprove” confirms those details and writes.

The same reply adds: “and when you are done with integrated plan review pls
route to fresh sol 6.1 low executor . After that come back to sol 6.1 medium
chnage reviewer”. Preserve this exact later-boundary direction: after stable
Plan Review, launch fresh Pi `openai-codex/gpt-6.1-sol` / low into Change Execute;
after delivery, route to fresh same-model / medium Change Review. Receivers run
their own Governance and admission. This is not Human Acceptance, publication
or completion authority; the launch header itself covers only its named handoff.

## Evidence and Acceptance Plan

### Automated Evidence 1: Full prospective integration and evidence preservation

Extend `tests/openspec-archive-rehearsal.test.mjs` using its small temporary Git
repository and pinned actual OpenSpec runtime. Start at the real helper CLI
with a topic commit introducing raw JSON evidence containing an extra terminal
blank line, then rehearse archive against a target predating that commit.
Expected: the archive payload is present in the projected tree; the full
T-to-projected-merge check reports the finding; explicit evidence qualification
makes it non-blocking with source/destination/blob proof; bytes are unchanged.
Without that qualification the finding blocks. Repeat the same classifier on
the final prepared tree to show a raw broad check cannot undo the decision.
This is the early real-entry check, not proof of an agent's future judgment.

### Automated Evidence 2: Safe correction and refusal boundaries

Focused cases in the same family cover an eligible formatting correction with
non-formatting bytes preserved, changed/missing/wrong evidence mapping, a
non-spec source whitespace defect, divergent T, conflicts and unsupported
entries. Expected: only eligible formatting can be corrected under the bounded
rule; uncertain or substantive cases block before real archive. Existing
spec-validation, warning, roadmap restoration/overlay and repository-unchanged
checks remain passing. Use the actual helper; do not duplicate its logic in
fixture code.

### Automated Evidence 3: Coherent delivered instructions and qualified plan

Run the focused integration file, strict change validation, focused local
links and `git diff --check` on delivery-owned edits. Manually inspect the
Completion-to-Operations-to-helper and Plan-Review paths against the changed
specs and Documentation Plan. Expected: one whitespace policy, local action and
stop instructions at each consumer, and raw findings never relabeled clean.
No prose-string assertions substitute for this inspection. Use additional
existing tests only for a named changed shared risk.

### Human Acceptance 1: Completion no longer asks about verified routine whitespace

After independent Change Review and remediation, the owner reviews the
representative CLI transcript and evidence summary: preserved JSON bytes,
visible non-blocking finding, any bounded formatting correction, and retained
uncertain-integrity/substantive stops. Expected decision: this meets the
approved interruption-reduction and integrity boundary. No live consumer
completion, Windows action or additional owner cleanup is needed for this
acceptance; the owner may request detail or decline. Execution prepares the
summary but does not request or record formal acceptance.
