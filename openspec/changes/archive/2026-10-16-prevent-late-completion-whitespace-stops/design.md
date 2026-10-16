# Design

## Context

See [proposal](proposal.md) for the approved outcome, source incident, standalone
relationship, authority and planned evidence. The current helper performs the
pinned archive and strict spec validation in a disposable copy, then builds a
quarantined Git tree from HEAD, synchronized specs and an optional prepared
roadmap file. It removes the active change but does not insert its archived
payload. `checkTree` restricts whitespace checking to HEAD-to-specs. Both limits
hide the reported inherited JSON case.

## Goals / Non-Goals

**Goals:** detect whitespace across the actual projected integration; distinguish
clean, blocked and verified-preserved findings; keep rehearsal read-only; avoid
new owner work for qualified routine formatting.

**Non-goals:** arbitrary source formatting, a generic normalizer, a second
archive transaction implementation, a new recovery route, rewriting captured
outputs, default-branch integration automation or guarantees against later
unseen edits. No Windows or live consumer execution is required.

## Decisions

### 1. Project the full archive, then compare against T

Extend the existing helper, not OpenSpec. Keep the pinned `archive --json --yes`
and `validate --specs --strict --json` calls unchanged. Use the reported archive
path rather than computing a second archive destination. In its quarantined
index, start with HEAD; replace specs from the copy; remove the selected active
change; insert every regular file of the selected archived change. Preserve
tracked modes when moving files and hash content with repository attributes,
as the current helper does for specs. Reject symlinks, unsupported entries,
unsafe paths, collisions and missing archive contents rather than omitting them.
Do not include unrelated working dirt, active changes or archives from the
working checkout. Keep the qualified optional roadmap overlay and its existing
validation unchanged.

Perform `merge-tree --write-tree` with T, retain conflict behavior, and run
`git diff --check T <projected-merge-tree>` without a path restriction. Also
retain a HEAD-to-projected-spec check: synchronization can introduce a defect
that is already present on T and therefore invisible in the T-relative diff.
All tree/index/merge objects remain quarantined, cleaned up in `finally`.
No ref, real index, working file or object-store mutation is permitted.

The projection covers the pinned archive plus known qualified overlays. Later
link rewrites and newly appended completion records are additional completion
effects: inspect their planned changes before archive, check their actual bytes
before C/integration, and never claim the earlier projection proves future
writes. Re-run the final complete-tree check after those edits or any T change.
Do not add a general overlay/patch engine merely to predict evidence text.

### 2. Name preserved evidence and prove its bytes are unchanged

Add repeatable optional CLI `--preserved-evidence <source-path>` to rehearsal,
with the equivalent optional options argument to `rehearse`; existing positional
callers keep working. A source must be repository-relative beneath
`openspec/changes/<selected-change>/evidence/`, identify one regular file at the
trusted source checkpoint (HEAD during rehearsal), and be explicitly qualified
by the calling workflow from the reviewed evidence's role as immutable captured
output. A filename, extension or directory alone is not that qualification.
Scripts, editable fixtures and planning documents do not gain this exception.
Unqualified paths, traversal, duplicate/ambiguous mappings, missing sources and
nonregular entries fail closed. No glob, repository-wide exclusion or persistent
allowlist is introduced.

Derive the one destination from the actual archive result, preserving the
source suffix. Compare its exact blob bytes with the trusted source, including
line endings; do not rely on Git rename similarity or whitespace-insensitive
comparison. If attributes transform bytes, equality must still be demonstrated
for the preserved artifact, not assumed from a clean filtered diff. A claimed
mapping with changed bytes blocks even when Git emits no whitespace diagnostic.
Record source checkpoint, source/destination paths and blob identities. For a
final prepared tree, reuse the same verifier against accepted checkpoint A and
the actual archived destination, never the mutable working file as its own
baseline. This is an integrity check, not evidence that the capture was correct.

Only findings on a successfully qualified byte-identical destination become
`preserved-evidence` non-blocking. Keep all raw Git output and raw exit status.
Unknown/unparsed diagnostics remain blocking. Handle ordinary paths safely;
quoted or unusual diagnostic paths must be decoded correctly or left blocking,
never silently dropped. Invalid evidence qualification is a setup/integrity
failure, not a clean empty result.

Keep existing status tokens and exit semantics: `passed` means the policy permits
continuation, not necessarily that raw Git returned zero. Add a `whitespace`
result object when checked, carrying compared source/target/tree identities,
raw checks/diagnostics and per-finding blocking or preserved disposition with
proof. Keep existing `paths` and `detail` useful for failures. A `passed` result
with preserved findings must print them in ordinary CLI output as well as JSON;
never print only “Archive rehearsal passed” while hiding a raw failure.
Update help to explain this distinction. This is an explicit policy result, not a waiver.

### 3. Correct supported formatting in completion, not during read-only rehearsal

The helper remains read-only and returns diagnostics. Operations owns the
bounded correction rule; Completion invokes it before real archive and after
precomputed post-archive effects. No generic trim is allowed. Initially support
only removal of surplus terminal blank lines in synchronized Markdown specs
when inspection proves they are outside fenced/indented code and not a hard
break, and trailing JSON whitespace outside a valid top-level JSON value in
editable, non-evidence completion-owned JSON. Preserve all preceding bytes,
line-ending style and the ordinary final newline. Parse JSON before and after;
record the byte diff and semantic equality. A Markdown case without an
unambiguous boundary is unsupported and stops. These are the narrow known
cases, not permission to alter arbitrary accepted implementation files.

For a pre-archive synchronized-spec candidate, qualify the exact predicted
edit in the temporary output, rerun strict validation and tree checks there,
and record the intended identical post-sync formatting edit before running the
real archive. Add the optional rehearsal flag `--normalize-spec-eof`, default off, for this
narrow spec-output correction, so
raw first findings remain observable and the second projection faithfully
matches the recorded completion effect. It may change only the disposable
spec copy; it never changes the real accepted specs. The accepted A remains
immutable. After upstream synchronization, apply only that prequalified edit
to the exact generated output, compare the remaining bytes, then rerun strict
validation and full-tree checks. Output drift voids the projection and stops.
Do not alter a delta to conceal a synchronized-output issue.

JSON normalization, when applicable to an already authorized editable
completion-owned output, is a direct format-aware action followed by the same
check; it is not a new JSON rewrite command. Preserved evidence is always
ineligible. Substantive corrections route to their existing lifecycle owner.
Record original failure, correction, exact path and proof; no repeated owner
formatting decision is required within this approved rule.

### 4. Use the same policy at the final integration check

Factor the minimal whitespace/integrity assessment within the existing helper
so `checkTree` can assess an arbitrary prepared commit/tree with explicit trusted
source checkpoint, selected change and actual archive destination. Keep its
existing positional API usable; extend it with one optional options object.
The Completion agent can invoke this exported checker from a short Node call
for the actual C/prospective merge; no new front-door integration command or
persistent report is needed. All merge-tree object writes still use a
quarantined environment, including this final-check entry path.

Operations' canonical procedure must distinguish raw Git failure from a policy
block only at these qualified completion checks. A broad raw `git diff --check`
may still return 2 for preserved evidence; record that fact and its verified
non-blocking classification instead of treating it as a new veto or claiming
it passed. Ordinary workflow-owned edit checks remain unchanged. Anything
outside the exact qualified evidence paths must pass or be corrected under the
bounded rule. Never use `--ignore-space-*`, disable whitespace checks globally,
set broad `.gitattributes` exclusions or waive failures by default.

Plan Review invokes the helper with qualified evidence arguments when relevant,
records raw and policy results, and routes actual unresolved defects normally.
It does not make completion edits or normalize the real tree. Its existing
conflict-report-only and setup-failure stops remain unchanged.

### 5. Smallest complete implementation and proof

The outcome baseline is full early detection plus bounded handling. Detection
alone is incomplete because it asks the same owner decision earlier; evidence
trimming is smaller mechanically but violates integrity. A manual per-incident
waiver preserves bytes but defeats the approved reduction in owner burden.

The plan baseline extends the existing helper and guidance, then tests one
full-tree inherited-evidence path with negative integrity and formatting cases.
The explicit source-path option is retained because automatic directory
exemptions cannot prove artifact role; the optional disposable spec correction
is retained because rehearsal must match the exact permitted real output edit.
A general formatting framework, overlay engine, recovery workflow, new runtime,
registry and separate test harness are removed as unnecessary. Existing real
archive composition stays upstream; no archive-writer fork is proposed.

Reuse the `openspec-archive-rehearsal` integration family and test inventory in
`scripts/test-inventory.mjs`. Its accepted claim is prevention before destructive
archive effects; recurring risk is an incomplete projected tree or inconsistent
late classification. The real pinned runtime and tiny Git repository are the
cheapest faithful level because file moves, attributes, target ancestry,
merge-tree and quarantine behavior affect this claim. Construction/diagnosis/
cleanup costs stay in the existing fixture, not a fake ecosystem. Trigger on
archive/rehearsal/Completion/Plan-Review changes; narrow or retire apparatus if
upstream provides a faithful dry run. Pure classifier cases may use smaller
existing Git fixtures rather than repeat full archives unnecessarily.

## Documentation Plan

### Canonical whitespace rule and completion consumer

Audience: agents completing accepted work and maintainers changing that path.
Add one focused Operations subsection near Git validation/checkpoint rules
owning explicit evidence qualification, format-aware correction, raw-versus-
policy results and final recheck. Amend existing generic check wording only to
reference this narrow exception; do not weaken ordinary edit checks.
Completion's skill retains its local ordering, exact helper invocation options,
evidence location, restoration and stop routes, linking the canonical rule.
Keep actionable prerequisites before archive. No wholesale skill rewrite.
Proof: walk the incident-shaped path and an uncertain-integrity refusal from
the skill through Operations to the actual CLI and final checker, recording
commands and findings rather than searching for prose strings.

### Plan Review and helper interface

Audience: reviewing agents and helper users. Update Plan Review's rehearsal
step to use the same full-tree check and record preserved findings without
marking raw checks clean; leave rigor, records and correction ownership alone.
Helper help owns option syntax and machine-result meaning, including visible
non-blocking diagnostics. Skills link to Operations rather than copying its
complete policy. Proof: real CLI positive/negative invocations and direct review
of these related passages against both delta owners.

### Test-maintainer guidance

Audience: source maintainers. Update the existing rehearsal row in
`docs/testing.md` for full-tree, inherited-evidence and bounded-correction
coverage, retained runtime fixture cost, trigger and limitation. Keep tier
membership in `scripts/test-inventory.mjs`; no new file/tier is planned. Proof:
focused test invocation plus inspection of row/inventory consistency.

### Unchanged entry points and durable records

`docs/README.md` already links testing and Operations; `NONE` because no new
starting document or location is introduced. Root AGENTS, generated OpenSpec
skills and roadmaps remain unchanged. No substantial documentation draft has
been accepted; this design specifies owning sections and relationships, not a
full replacement draft. Execution may simplify wording and local arrangement
without changing boundaries; changes to meaning or new consumer requirements
return through Plan Review/Change Update. Actual proof goes in `evidence.md`.

## Risks / Trade-offs

- Evidence designation could hide a real edit → explicit raw-output role,
  constrained source/destination mapping and exact trusted-byte comparison;
  reject changed or missing mappings, even with no raw finding.
- Some whitespace is meaningful → support only the narrow qualified cases;
  retain stops and existing correction routes elsewhere.
- An archive-only projection cannot predict future record/link text → inspect
  precomputations and repeat the same full-tree assessment after actual edits;
  report that limitation instead of inventing a general projection engine.
- T or outputs can move → requalify the actual final inputs; never reuse proof
  by timestamp alone. Conflicts and source/API drift retain existing routes.
- Source and destination attributes can differ → compare actual captured
  bytes and test a mismatched transformation; never use rename heuristics.
- Integration roadmap work can land first → reconcile the specific affected
  completion/Operations passages, not merge or rewrite roadmap strategy here.

## Migration Plan

Ship through ordinary kit source delivery; no owner migration step or new
configuration is needed. Old helper callers keep their arguments and failure
statuses, but full coverage can expose previously hidden blocking defects.
The explicit new evidence option is required only when the calling workflow
qualifies preserved captures. Removal/rollback is an ordinary authorized source
successor, preserving existing evidence; never change the runtime pin or global
Git settings to bypass a failure. No Windows, network, live consumer completion
or publication action is part of delivery verification.
