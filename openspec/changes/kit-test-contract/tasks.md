# Tasks

## 1. The Kit standard holds the contract

- [x] 1.1 In `.openspec-kit/standards/testing-and-evidence.md`, replace lines
  86-131, from `## Keep tests and verification proportionate over time` up to
  the blank line before `### Run the project's declared pre-integration check`,
  with the text in design.md "Draft section text", followed by one blank line.
  - The finished file stays below 681 lines.
  - Keep the heading unchanged (D1). Change nothing else in the file.
  - Only the edits that section permits are allowed. Return to planning
    before adding, dropping or weakening a contract part or a condensed rule,
    or adding a Kit number.
  - Proof: Automated Evidence 4.

## 2. The worked example matches the contract

- [x] 2.1 Make the six `docs/testing.md` alignment edits in design.md
  "Documentation Plan", in the document's existing style.
  - Before writing items 3 and 5, check them against `scripts/test-rules.mjs`,
    `openspec/changes/archive/2026-11-16-fix-archive-integration-tests/evidence/timings.md:47`
    and `.openspec-kit/README.md:26`.
  - Change no number, rule or group meaning beyond those items. If an item
    turns out to need an OSGK rule change, return to planning.
  - Proof: Automated Evidence 7.

## 3. Delivery checks pass

- [x] 3.1 Record these results in `evidence.md` (Automated Evidence 4-6):
  - `wc -l` of the standard, below 681;
  - `git diff --stat` and `git diff --name-only $(git merge-base HEAD main)`;
  - `./osgk-test` (fast tier, which includes `documentation-target-review`);
  - `openspec validate kit-test-contract --strict`.
- [x] 3.2 Run the declared pre-integration check on the staged delivery, as
  Change Execute requires, and record the result in `evidence.md` (Automated Evidence 6).

## 4. Agents apply the contract (live checks)

- [x] 4.1 Build the scratch copy of the delivered tip and the stubs, and run
  one SETUP-OK preflight, exactly as in design.md "Live check design", Setup.
- [x] 4.2 Run S1 (1 run), S2 (3 runs) and S3 (1 run) with the prompts and
  pass/fail rules in design.md "Live check design", within the effect
  envelope (Automated Evidence 1-3).
  - Record one compact per-run record per run in `evidence.md`: the prompt,
    the verdict, and the decisive state and tool-call observations.
  - Do not keep raw transcripts. Remove the scratch copies afterwards.
- [x] 4.3 If a run fails, record it and do not retry it. A failed change
  claim returns to planning with a proposed wording fix. It is not fixed in
  place.
- [ ] 4.4 Apply the corrected "Only down" bullet from design.md "Draft section
  text" to `.openspec-kit/standards/testing-and-evidence.md` (the file stays
  at 680 lines; rerun the AE4-6 checks and update their records in
  `evidence.md`). Then run the S2 recheck exactly as in design.md "Live check
  design" (corrected fixture, 1 preflight + 3 runs), record each run, and
  remove the scratch copy. A failed run is recorded and returns to the owner.
