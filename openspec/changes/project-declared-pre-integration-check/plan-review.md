# Plan Review

## Round 1 — 2026-10-30

- **Entry provenance:** human. Owner asked "Send to opus 5.5 low for plan review"; the isolated dispatch was refused (`review-cleanup-failed`, no session started), and the owner then directed "run a plan review in this session."
- **Baseline:** `5076aa98` on `change/project-declared-pre-integration-check`, clean; trusted base `413becd2` (= `main`).
- **Coverage / rigor / mode:** `new`, round 1 of the current count; Focused (skill and standard edits plus a helper that runs project commands); context-integrated Stage 1 at the owner's direction (no isolated reviewer).
- **Readiness:** `isPlanningComplete` true; all four schema artifacts present; `openspec validate --strict` valid with six long-requirement warnings.
- **Archive rehearsal:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change project-declared-pre-integration-check --target-ref main --json` → `specs-invalid`. Paths: `openspec/specs/{change-completion,change-execution,change-review,project-integration-check}/spec.md`. Detail: 27 items, 4 failed, each on "Requirement text is very long (>500 characters)" for the six ADDED requirements.

### Findings

- **PR1-1 (blocking, archive):** the rehearsal fails strict validation of the merged specs because six ADDED requirements exceed 500 characters. Remedy: split each into single-behaviour requirements and move detail into scenarios. Affects all four delta specs.
- **PR1-2 (blocking, design/spec):** Execute's recorded tree id cannot match the delivery checkpoint. Execute runs the helper on the staged tree, then writes the result into `evidence.md`, which changes the tree it commits. Review must confirm the result "for the delivery checkpoint" but has no defined way to match. Remedy: state that the recorded tree is the staged delivery before the evidence record, and that Review accepts it when the only difference from the checkpoint tree is the change's own `evidence.md` (or an equivalent defined rule). Affects the Execute and Review deltas, D3/D6 and tasks 3.3 and 3.5, plus an AE case.
- **PR1-3 (blocking, contract):** D4 and task 1.2 add `--declaration-from <commit>`, but the proposal and the `project-integration-check` spec define the helper with only `--ref`, and the spec says the declaration is read in the `--ref` tree. Remedy: add the option and its behaviour to the spec (requirement plus scenario) and the proposal.
- **PR1-4 (minor, spec wording):** "read from committed content, never from an untracked file" conflicts with the no-`--ref` mode, which reads a staged, uncommitted declaration. Remedy: say the declaration comes from the checked tree (the index without `--ref`, the commit with it).
- **PR1-5 (nonblocking):** D1 names `profiles.mjs`; the actual file is `.openspec-kit/lib/session-handoff/profiles.mjs`. Task 1.1 already allows a fallback. Correct the path when updating.

### Checked without finding

Outcome fit with the confirmed meaning (one file, helper, Execute record, Complete gate on `T` and `C` declarations, Review record check, waiver, no-declaration line); minimality (one option beyond the confirmed shape, justified by D4); Complete anchor facts (judged-stop, Resume after the real archive, steps 5/11/12); testing-standard anchor "Run broader checks only when needed"; `docs/testing.md` exists; effect envelope and LE-1 recovery (one retry, then return); payload boundary; roadmap trace (standalone, A1c note); `skip_specs` not set and deltas present.

### Stage 2 disposition

- PR1-1 to PR1-4: accept; correction within confirmed protected meaning (no outcome, boundary, acceptance or envelope change). Route: Change Update in this session, expected coverage `bounded`, then back to Plan Review Preflight.
- PR1-5: accept as a nonblocking wording fix in the same update.
- **Plan stability:** not stable. Acceptance preview deferred until the corrected plan returns.
- **Next:** owner approval to run the bounded Change Update in this session.

### Change Update (owner approved: "yes")

Bounded correction in this session, within confirmed protected meaning. Delta specs split into single-behaviour requirements (PR1-1); Execute records the staged tree before adding the evidence record and Review matches with an `evidence.md`-only difference rule, with AE-7 and `matchesCheckpoint` (PR1-2); `--declaration-from` added to proposal and spec (PR1-3); the declaration is read from the checked tree (PR1-4); profiles path corrected (PR1-5). Strict validation passes with no warnings; archive rehearsal `passed`.

## Round 2 — 2026-10-30

- **Entry:** automatic return from the bounded Change Update. Coverage `bounded`, round 2 of the current count, context-integrated, Focused.
- **Archive rehearsal:** `passed`. Strict validation: valid, no warnings.
- **Stage 1:** the correction resolves PR1-1 to PR1-5 and adds no new behaviour beyond the confirmed shape; outcome, boundaries, effect envelope and acceptance are unchanged. No new findings.
- **Acceptance preview:** AE-1 to AE-7, LE-1/LE-2 and DE-1 each map to a requirement or claim; no Human Acceptance labels; no owner acceptance is inferred.
- **Result:** stable. Execution authority: the owner's confirmation of the planning meaning covers delivery; Change Execute starts in a fresh session.
