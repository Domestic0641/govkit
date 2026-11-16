# Proposal: run-each-tree-once

## Why

Change Complete runs the project's full declared check twice: once on the
practice archive's merged tree before the real archive, and again at step 11
on the exact integrated tree. In the common case the two trees differ only in
this change's archived `evidence.md` and `evidence/` files, which Complete
writes between the two runs. The second run then repeats about the same work
and proves nothing new. Today Execute, the practice archive and the final gate
each run the full check.

## Origin and roadmap trace

- Roadmap: `roadmaps/test-suite-standards/roadmap.md`, Item 3a2 ("run each
  tree once"), last changed at `d22e704e9`; status Proposed. Dependency Item 3a
  (`fix-archive-integration-tests`) is archived on this branch's base
  `203b2f084`, so the rehearsal tests run again.
- Owner confirmation: "Appprve" (2026-11-16, planner session
  `01a1e457-f46b-70f4-bbcf-ebbc71b67204`) to the protected planning meaning
  below, and approval of the launch into workspace `wks_27a809276ee9446d`.
- Repository publication policy: `balanced` (recorded in root `AGENTS.md`).
- Improvement packet scan: `area-based-test-selection` was judged unrelated
  (it selects which tests run, not whether a tree's result is reused). No
  packet is used, written or dispositioned.

## Confirmed meaning

Change Complete's final gate reuses the practice archive's pass only when all
of these hold:

1. the practice run passed;
2. the integration target `T` is unchanged;
3. the declaration digests match; and
4. the integrated tree differs from the practice tree only under
   `openspec/changes/archive/<date>-<name>/evidence.md` and `evidence/`.

Otherwise the check runs again. The record says `reused from <practice tree
id>`, never `pass`. The practice rehearsal JSON keeps the checked tree's file
listing (path, mode, blob). The helper decides: `./osgk integration-check run
--ref <throwaway> --practice <saved-rehearsal-json>` either records `reused`
(with `reusedFrom` and `reason`) or runs the check and states why reuse did not
apply. A project opts out with the declaration key `reuse-practice-pass:
false`; reuse is on by default.

Baselines considered: the smallest outcome is the four conditions above; a
broader cache (reuse Execute's result, or any tree with equal content hashes)
was rejected because the archive move and spec sync change what is tested.
Retained complexity: the tree listing (the practice tree lives only in a
temporary object store, so it cannot be diffed later without it), and the
opt-out key (a project whose tests read change evidence needs it).

## What Changes

- `.openspec-kit/lib/integration-check.mjs`: optional declaration key
  `reuse-practice-pass` (boolean, default true); a reuse decision that reads a
  saved practice JSON; a new record status `reused` (exit 0) with `reusedFrom`
  and `reason`; when reuse does not apply, the normal run plus a `reuse`
  field saying why.
- `.openspec-kit/bin/integration-check.mjs`: `--practice <path>` option
  (requires `--ref`); prints `reused from <tree id>` for a reused record.
- `.openspec-kit/bin/openspec-archive-rehearsal.mjs`: `integrationCheck` gains
  `change` and `checkedTree` (the listing of the checked tree).
- `.openspec-kit/standards/testing-and-evidence.md` **Rerun** rule,
  `.openspec-kit/docs/pre-integration-check.md`, and Change Complete
  (`.agents/skills/osgk-change-complete/SKILL.md`) step 5 (save the JSON) and
  step 11 (pass `--practice`, record wording).
- Delta specs: `change-completion`, `project-integration-check`.
- Tests: `tests/integration-check.test.mjs` plus one new rehearsal file
  `tests/openspec-archive-rehearsal-reuse.test.mjs`, registered as `medium` in
  `scripts/test-inventory.mjs`, with its `docs/testing.md` row.

## Boundaries and non-goals

- Execute's run and every review fix round still run the full check.
- The practice archive's run is never replaced by Execute's result.
- A waiver never carries over; only a pass can be reused.
- No roadmap writes. Named direct effect: the action-framework-conversion
  roadmap workspace quotes the "never reused" rule (see design Risks);
  Change Complete reports it as input for that roadmap, writing nothing. The runner timeout defect at `scripts/test-rules.mjs:187`
  is out of scope.
- Missed acceptance criteria are defects, not waivable notes.

## Impact

Next usable state: a change without fix rounds runs the full check twice
(Execute and practice archive) instead of three: one full run saved per
change. (The roadmap item says "not four times"; the fourth run it counts is
not in today's workflow text, so this plan states the saving as one run.) Risk: a wrong reuse
would let an untested tree integrate; the four conditions, the strict path
pattern and the opt-out bound it, and every fallback states its reason.
