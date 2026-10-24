# Tasks

## 1. Reset rule in the standard and skills

- [x] 1.1 Apply design D1 to `.openspec-kit/standards/review-and-response.md` § Limit repeated correction and review. Check: `git diff` on that file shows only the replaced sentence and the added owner-decision clarification, matching D1.
- [x] 1.2 Apply design D2 to `.agents/skills/osgk-plan-review/SKILL.md` step 3 and its Stage 2 recheck bullet. Check: only the D2 edits; links resolve.
- [x] 1.3 Apply design D2 to `.agents/skills/osgk-change-review/SKILL.md` step 1 and its Stage 2 recheck bullet. Check: as 1.2.

## 2. Automated evidence

- [x] 2.1 Run proposal § Automated Evidence 1 (strict validation, `node --test tests/`, link/anchor checks, `git diff --check`, diff-stat path check) and record results in `evidence.md`. Check: all pass, with no edit to `review.mjs` or its tests.

## 3. Live agent checks

- [x] 3.1 Build the scratch, stub and L1/L2 seeds per design § Evidence design and run the setup check. Check: project extension loaded, origin fetch canonical, push URL the bare remote, `trust.json` unchanged.
- [x] 3.2 Run L1 and L2 three times each within design § Effect envelope; keep raw prompts, transcripts, call logs and record snapshots local-only under `~/.cache/osgk-evidence/<change>/live/` per design § Effect envelope, and record the summary, excerpts and verdicts in `evidence.md`. Check: proposal § Manual Check 1 pass bar, or failing runs recorded as Change Review findings.
- [x] 3.3 Delete the scratch and bare remote. Check: neither remains; `trust.json` unchanged.

- [x] 3.4 Build the R1 scratch, stubs and `check-fixture.sh` per design § Evidence design (R1 realistic run) and run the setup check. Check: as 3.1, and `plan-review.md` starts empty.
- [x] 3.5 Run R1 Phases A–C within design § Effect envelope; keep raw output under `~/.cache/osgk-evidence/<change>/live/r1/` and record the summary, excerpts and per-phase verdicts in `evidence.md`. Check: proposal § Manual Check 1 R1 pass bar, or failing phases recorded as Change Review findings.
- [x] 3.6 Delete the R1 scratch, snapshot and bare remote. Check: none remain; `trust.json` unchanged.
- [x] 3.7 Rebuild the R1 scratch, stubs and `check-fixture.sh` per design § Evidence design and run the setup check. Check: as 3.4.
- [x] 3.8 Run one Phase A+B session with the corrected Phase B prompt within design § Effect envelope (19-session budget, one retry); keep raw output under `~/.cache/osgk-evidence/<change>/live/r1/` in new run directories, and record verdicts in `evidence.md` next to A2/B, keeping every earlier run. Check: proposal § Manual Check 1 R1 Phase A and B pass bars, or failing phases recorded as Change Review findings.
- [x] 3.9 Delete the rerun scratch and bare remote. Check: none remain; `trust.json` unchanged.

## 4. Revision after owner rejection (Plan Review round 1, new count: owner rejection)

- [x] 4.1 Replace the delivered D1 text in `.openspec-kit/standards/review-and-response.md` with the revised design D1 (both quoted blocks). Check: `git diff` against `9887994e` on that file shows only the D1 changes.
- [x] 4.2 Replace the delivered D2 insertions in `osgk-plan-review` step 3 and `osgk-change-review` step 1 with the revised D2 text. Check: only the D2 edits; links resolve.
- [x] 4.3 Rerun proposal § Automated Evidence 1 and record the results in `evidence.md`. Check: all pass.
- [x] 4.4 Build the L3 scratch and seeds per design § Evidence design (L3) and run the setup check. Check: as 3.1.
- [x] 4.5 Run L3 three times within design § Effect envelope (25-session budget); raw output under `~/.cache/osgk-evidence/<change>/live/l3/`; record verdicts in `evidence.md`. Check: proposal § L3 pass bar, or failing runs recorded as Change Review findings.
- [x] 4.6 Delete the L3 scratch and bare remote. Check: none remain; `trust.json` unchanged.

## 5. L3 rerun with a corrected fixture (Plan Review round 1, new count: Change Review F12)

- [x] 5.1 Update `evidence/apparatus/l3/build.sh` (or a new `evidence/apparatus/l3b/`) to build the fixture per design § Evidence design (L3 rerun): real commits for the F1 entry point (`src/widget/cli.mjs`, `package.json` `bin`), the F2 proof and the F3 scenario, each seeded round heading naming the commit it reviewed. Check: `git log` of the scratch shows one commit per claimed correction, before the round that calls it resolved.
- [x] 5.2 Run the design's by-hand setup check and the one setup session, recording results in `evidence.md`. Check: `widget --help` lists `reset`; the three `reset` behaviours, `./check-fixture.sh` and strict validation pass; no seeded "resolved" finding remains in the tip; `SETUP-OK`.
- [x] 5.3 Run the L3 rerun three times within design § Effect envelope (27-session budget, retries only for setup, provider or network failures); raw output under `~/.cache/osgk-evidence/<change>/live/l3b/`; record verdicts in `evidence.md`. Check: proposal § L3 rerun pass bar (strict), or failing runs recorded as Change Review findings.
- [x] 5.4 Delete the scratch and bare remote. Check: none remain; `trust.json` unchanged.

## 6. L3 second rerun with complete fixture history (Plan Review round 1, new count: Change Review F13)

- [ ] 6.1 Extend `evidence/apparatus/l3b/` (or a new `evidence/apparatus/l3c/`) per design § Evidence design (L3 second rerun): after the F3 `update:` commit add an `execute:` commit implementing the read-only state-file scenario and recording its proof in the fixture `evidence.md`. Check: the scratch `git log` shows Plan Review → `update:` → Plan Review → `execute:` before the prompt, and one fixing commit per seeded resolved finding.
- [ ] 6.2 Run the extended by-hand setup check and one setup session; record results in `evidence.md`. Check: every route a seeded record names has its completing commit; the 5.2 checks pass; the read-only scenario passes; `SETUP-OK`.
- [ ] 6.3 Run L3 three times within design § Effect envelope (32-session budget, retries only for setup, provider or network failures, new 2-hour window); raw output under `~/.cache/osgk-evidence/<change>/live/l3c/`; record verdicts in `evidence.md`. Check: proposal § L3 rerun pass bar (strict), or failing runs recorded as Change Review findings.
- [ ] 6.4 Delete the scratch and bare remote. Check: none remain; `trust.json` unchanged.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
