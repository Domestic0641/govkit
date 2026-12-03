## Context

Sequence item 18 of idea `action-framework` (sequence version 19), "Retire the conversion trace system". The trace was built by the conversion (roadmap items M1 to M3) to prove that no instruction was lost. What exists at the default branch's commit e214ba479:

- `.openspec-kit/trace/` (516 KB: the README, four placement tables, item M1's table, the tool's modules) and `.openspec-kit/reference/` (964 KB: `framework-before-m3.md`, `rules-before-m1.md`, `templates-before-m3/`), with `bin/trace.mjs`.
- Checks: `check-all.mjs` starts a `trace` checker (`trace.mjs check`, limit `trace: 5` in `check-limits.json`); `check-framework.mjs` imports `trace/lib/check.mjs` and `trace/lib/known-answers.mjs`, checks the placement tables and the reference copies, and lists `trace/` and `reference/` in the install-list check's maintenance pattern and its test; `check-execute.mjs` runs `trace.mjs owner` in two assertions; `check-map.json` maps `bin/trace.mjs`.
- Text: 13 "**Original and placement.**" paragraphs in action Notes; 60 Kit source notes reading "The text before it: `reference/rules-before-m1.md`, section …"; mentions in the kit README (file table rows; the note on old paths, which links to the trace page), `docs/card-weight.md` (2), `schema/action-schema.md` (1), `docs/placement-model.md` (2), `docs/README.md` (1), `docs/documentation-map.md` (1).
- None of it is installed (research entry 44) and no session reads it: the renderer prints neither Notes nor Kit source.

Measured: the last full check run's timings give the `trace` group 0.7 s and the `framework` group 2.9 s, of about 1,460 s across all groups.

## Goals / Non-Goals

Goals:
- No trace, reference copy, trace tool or test of them remains in the repository; git history keeps them.
- A rewrite of a kit sentence needs no trace row and no walk back to a reference copy.
- One history note says where the material last existed.

Non-goals:
- Faster test runs (the trace check is under a second; the slow groups are idea `coding-and-testing-standards`').
- Removing the Kit source fields, splitting `framework.md` (follow-up `2026-12-03-framework-file-split`, item 11), or any card rewrite.
- The four Kit source notes that cite `conversion/` paths, which are not the trace.

## Decisions

1. **Remove the trace and the reference copies whole.** `trace/`, `reference/` and `bin/trace.mjs` are deleted; git history is the record (the item's decision).
2. **No test of them remains.** Removed: the `trace` checker and its limit; `check-framework`'s placement-tables check, its known-answer import and its two reference-copy checks; `check-execute`'s two `trace.mjs owner` assertions; the `check-map.json` entries for `bin/trace.mjs`; the `trace` and `reference` patterns of the install-list check's maintenance list and the two lines of its test that feed them. A manifest line naming a removed path is still refused, as a path that does not exist (owner, 2026-12-03).
3. **Keep the closing-disposition trace table.** `bin/lib/trace-table.mjs`, used by `record.mjs`, `action.mjs`, `check-records.mjs` and `check-actions.mjs`, checks the trace table that rule `routing.close-with-a-trace` asks of an idea that closes. It is not the conversion trace and stays, with its tests. The item's scope listed it by mistake.
4. **Kit source fields stay; their pointers are reworded.** The fields are maintainer notes the schema requires on rules, not read by sessions. The 60 that name `reference/rules-before-m1.md` say instead that the text before item M1 is that file at commit e214ba479, keeping the section name. This settles the item's first open question.
5. **The 13 "Original and placement" paragraphs are removed.** Each points only into the removed folders; the history note replaces them.
6. **One history note.** The kit README gets a short "History" paragraph: the conversion's trace and reference copies were removed by change `retire-conversion-trace`; they last exist at commit e214ba479, read with `git show e214ba479:.openspec-kit/trace/README.md`. Commit e214ba479 is the commit this change branched from; no tag is created, because a tag would need publishing. The README's note on old paths keeps its own content and drops its link to the trace page; the file-table rows for `reference/`, `trace/` and `bin/trace.mjs` are removed.
7. **Other documents.** `card-weight.md`, `action-schema.md` and `placement-model.md` name the commit instead of `reference/`, or drop the sentence where it only points to the trace; `docs/README.md` and `docs/documentation-map.md` drop their trace rows. The placement model's two trace lines are removed here; change `placement-guide` rewrites the file later and its approved wording already leaves them out.
8. **`docs/framework-history.md` does not exist**, so the item's second open question needs no answer.
9. **Specification.** The accepted requirement "Maintenance content stays outside the payload" of `distribution-boundary` names the trace and reference among the excluded content, and its scenario uses `trace/` and `reference/` as examples. A delta removes those names; the requirement's behaviour (maintenance content is never in the payload, and a maintenance path in the manifest fails the checks) is unchanged. The accepted requirement "The v1 kit stays readable at one tag" of `governance-framework`, scenario "Old source pointer", says the trace page tells the reader to read a v1 path at `v1-final`; the page is deleted, so a delta changes that THEN to "the kit README's note on the cutover tells them to read it at `v1-final`, where it exists", which the README already says. Behaviour unchanged. `test-suite-contract`'s "the change's trace" names change testing-standard's archived `evidence/trace.md`, which stays, so that spec is untouched (plan review, change ledger entries 3 and 4).

Specification impact: distribution-boundary, governance-framework

Files and state it may change:

- `.openspec-kit/trace/`, `.openspec-kit/reference/`, `.openspec-kit/bin/trace.mjs` (deleted);
- `.openspec-kit/bin/check-all.mjs`, `check-framework.mjs`, `check-execute.mjs`, `check-map.json`, `check-limits.json`;
- `.openspec-kit/framework.md` (Notes and Kit source only);
- `.openspec-kit/README.md`, `.openspec-kit/docs/card-weight.md`, `.openspec-kit/docs/placement-model.md`, `.openspec-kit/schema/action-schema.md`;
- `docs/README.md`, `docs/documentation-map.md`;
- `tests/osgk-release-bundle.test.mjs` (the `trace` and `reference` names in its maintenance pattern);
- `openspec/specs/distribution-boundary/spec.md` and `openspec/specs/governance-framework/spec.md` through the change's deltas;
- this change's folder.

Documentation result: the kit README holds the one history note; no document links into the removed folders.

## Tests

- The full check run (`check-all`) passes with no `trace` checker.
- A search of `.openspec-kit/`, `docs/`, `tests/` and `scripts/` finds no reference to `trace.mjs`, `trace/`, `trace/lib`, `reference/` or the reference copies' file names, except the history note and the reworded Kit source notes naming the commit.
- The history note's `git show` command prints the trace README.
- No new test: the change only removes checks.

## Execution direction

Owner's words: "Planning opus low, execution sonnet medium , review opus low" (change.propose, meaning correction after change ledger entry 4; recorded in Owner answers below).

Realisation: the planner session runs at Opus 5.5 low; the executor and both gate reviewers start on the pairs below.

Executor pair: claude-bridge/claude-sonnet-5-5 medium
Review pair: claude-bridge/claude-opus-5-5 low

## Effect envelope

- Editing, deleting the listed paths, running the kit's checks and recording, on this VPS, inside the paths above.
- One executor session and the plan and delivery reviews, through `claude-bridge` on the pairs in Execution direction (planning Opus 5.5 low, execution Sonnet 5.5 medium, review Opus 5.5 low): about $5 to $10 together, stopping at 1.5 times that.
- Not included: publication or release, tags, Windows host actions, production or private data, permission changes, deletion outside the listed paths, edits to any other repository.

## Risks / Trade-offs

- **The history is one step further away.** Reading the old text needs `git show` at a named commit; the note gives the command.
- **Overlap.** Active changes `decision-point-tests` and `kit-upgrade-and-release-bundle` edit `framework.md`, `check-framework.mjs` and the READMEs; whichever integrates second resolves the conflicts. An overlapping change that adds a trace row or a reference pointer is reconciled to this change at its integration.
- **No speed gain.** The removed checks take under a second; the proposal says so.

## Owner answers

approval: answered: "Approve"
name `retire-conversion-trace`, and execution starts once the plan passes review: answered: "Approve"
keep `bin/lib/trace-table.mjs`, the closing-disposition check: answered: "Approve"
Kit source fields stay, their 60 pointers reworded to the commit: answered: "Approve"
history note in the kit README naming commit e214ba479: answered: "Approve"
no test relating to the trace left, including the install-list patterns, with a delta to `distribution-boundary`: answered: "Approve"
follow-up `2026-12-02-retire-cutover-trace-tables` taken by this change: answered: "Approve"
other open follow-ups stay with the idea for their items: answered: "Approve"
done item 6, model defaults for this change: planning Opus 5.5 low, execution Sonnet 5.5 medium, review Opus 5.5 low: answered: "Planning opus low, execution sonnet medium , review opus low"
meaning correction after the plan review (change ledger entry 4): governance-framework delta, `tests/osgk-release-bundle.test.mjs` on the file list, no test-suite-contract delta: answered: "Yes"

## Self-check

Checked against what-solution's list:

- (a) Built on the item, follow-up `2026-12-02-retire-cutover-trace-tables`, research entry 44 and a fresh inventory of the repository at e214ba479.
- (b) Simpler: removing only the check and leaving the folders (rejected: the upkeep rule and the pointers stay). No work absorbed from items 11 or 14.
- (c) Overlap with two active changes named; change `placement-guide` builds after this one.
- (d) Done items 2 and 5 are this item's.
- (e) No proof machinery beyond the check run and a search.
- (f) One change.
- (g) Envelope complete; deletions are of listed paths only.
- (h) Plain language.

Uncertain: the exact count of Kit source pointers (60 at e214ba479) may change if an overlapping change lands first; the plan recounts.

Differs from the approval: nothing.

Correction after the plan review (change ledger entry 4), checked against the owner's "Yes" and model answer: decision 9, the specification impact, the file list, the envelope, Execution direction and Owner answers rewritten; nothing else changed. Differs: entry 4 accepted a test-suite-contract delta; on checking, that spec's "the change's trace" is testing-standard's archived `evidence/trace.md`, which stays, so no delta, as presented to and approved by the owner. The owner's review pair (Opus 5.5 low) differs from the intent's default (Fable 5.2 low); that is the owner's reconfirmation under done item 6.
