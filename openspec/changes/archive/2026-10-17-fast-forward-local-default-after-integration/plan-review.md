# Plan Review

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the same session.
- **Baseline:** `change/fast-forward-local-default-after-integration@6d6963d949b21b507613ef20fc4ed5e0c6b5cf1e`,
  based on `95b0d6ef`. The worktree was clean.
- **Default drift:** `main`/`origin/main` advanced to `bd39e943`. That commit
  only adds one improvement packet, so it doesn't overlap this plan.
- **Readiness:** `openspec validate --strict` passed, `isPlanningComplete: true`,
  and ordinary preflight was ready.
- **Archive rehearsal:** `--target-ref refs/heads/main` returned `passed`, with
  no paths and no whitespace findings.
- **Coverage / rigor:** `new` / Focused. Because the entry was automatic, Stage 1
  ran isolated.
- **Reviewer:** `pi-reviewer`, `claude-bridge/claude-opus-5-5`, medium thinking
  (role `plan-reviewer`, default tier, `ask-on-escalation`). Session
  `4f3df0a9-c669-4de7-9f9c-5a4e3808eaa3`. The requested pair matched what was
  observed, validation reported no problems, and the result is usable.

### Stage 2 dispositions

| Finding | Disposition | Class | Route |
| --- | --- | --- | --- |
| 1. A fast-forward can overwrite ignored files or be refused by untracked files, and the refusal is misreported as `partial` | Accepted | Correction inside the confirmed meaning: it carries out the stated "never touch untracked/ignored files" boundary | Change Update |
| 2. The reconciliation leaves out spec line 195 ("Caller/primary paths SHALL remain protected") and the Purpose | Accepted | Wording reconciliation. The ADDED requirement should say that primary protection from removal is unchanged and that the clean fast-forward is the only primary effect. The proposal reconciliation should list line 195 | Change Update |
| 3. The Documentation Plan misses Operations lines 335–337 and step 1, and task 2.1 forbids fixing them | Accepted | Documentation-plan correction | Change Update |
| 4. The primary checkout may be in use by another session | **Owner accepted the trade-off** ("Agree with both. Please continue.") | The main checkout `/home/ubuntu/Dev/openspec-governance-kit` is a registered Paseo workspace (`paseo workspace ls`). Reviewer option (a), retaining when Paseo-held, would therefore always retain and defeat the core requirement. Option (b), an accepted trade-off, needs an informed owner decision | Pending the owner |

The lower-severity observations are accepted into the same Change Update:

- set `localDefault` to `not-applicable` before local-only validation, or scope the scenario;
- compare realpaths;
- disclose hooks in the Operations text;
- add proof steps for local-only, default-moved and uncertain→partial (by an injected failure or by moving the ref between check and update).

The Stage 1 limitations are noted. Change Complete's local M route is confirmed by `branch-cleanup.mjs:127-131` to require the local default to equal M, so `localDefault` reports `not-applicable` there and publication-route cleanup does the advancing.

### Owner direction during Stage 2

The owner directed that a failed fast-forward must not block the agent. The
recommendation was to report it and carry on, and the owner agreed in the same
answer. This replaces the planned "uncertain → partial" behaviour with a
reported, never-blocking `localDefault`. It narrows effects and is folded into
the same Change Update.

### Result

Not stable in round 1. One Change Update covers Findings 1–4, the observations
and the non-blocking direction, then the plan re-enters Plan Review Preflight.

## Round 2

### Preflight

- **Entry:** automatic, after Change Update `d8a1c51e` (prior reviewed
  checkpoints `6d6963d9` and `b0ee17a2` preserved).
- **Readiness:** strict validation passed and `isPlanningComplete: true`.
- **Archive rehearsal:** `passed` (no paths, no whitespace findings).
- **Coverage / rigor:** `bounded` to the round 1 corrections / Verification,
  context-integrated.

### Stage 1 and Stage 2

- Findings 1–4, the observations and the non-blocking direction were each
  checked against `spec.md`, design Decisions 1 and 4, the Documentation Plan,
  Risks, tasks 1.1/1.2/2.1 and the proposal reconciliation. All are realised
  with decision-bearing detail available to Execute.
- **Newly exposed defect R2-1:** design Decision 1's opening paragraph said
  early stops report `null`, which contradicted "Not-applicable modes"
  (local-only early stop → `not-applicable`). Accepted as an immaterial wording
  repair that restores already-confirmed meaning. It was corrected in the
  opening paragraph and task 1.1 within this round's one allowed batch.
- **Minimum sufficiency:** the corrections add safeguards (ignored-file
  protection, path canonicalisation), owner-directed non-blocking reporting and
  documentation accuracy. They add no new component, flag or mode. The
  baseline, a single cleanup step, is unchanged.
- **Proof:** one fixture test extending the existing harness, plus the existing
  `default-branch-integration` suite. This is proportional, and no guide update
  is needed.
- **`skip_specs`:** absent, correctly, because the deltas add two requirements.

### Acceptance preview

- **Automated evidence:** task 1.2's test steps map one-to-one to the spec
  scenarios. Task 3.1 runs the focused suites, `./osgk-test`, strict validation
  and `git diff --check`, recorded in `evidence.md`.
- **Human acceptance:** none planned. After delivery, the owner can confirm it
  on the next real OSGK publication: the local `main` either matches
  `origin/main` or a `local default: retained — …` note appears.

### Result

**Stable.** Plan stability grants no execution authority.

## Round 3

### Preflight

- **Entry:** automatic, after Change Update for owner-approved proof additions
  (prior reviewed checkpoints are preserved).
- **Coverage / rigor:** `bounded` to design Decision 4 ("Integrate route"),
  the new Decision 5 and tasks 1.3 and 3.2 / Verification, context-integrated.

### Stage 1 and Stage 2

- **Integrate route:** it uses the real `./osgk integrate`, with the primary on
  `main` and a separate caller worktree. This matches the production shape
  `integrate.mjs:153/175` with `protectedPaths:[caller]`. The existing tests are
  unaffected because they make no local-`main` assertion (checked
  `tests/default-branch-integration.test.mjs`).
- **Live check:** it follows the Testing and Evidence bounded real-use smoke
  method, with no controlled scored experiment. The pass conditions are fixed in
  advance and judged from Git state. Recovery has a finite allowance and a stop,
  and the claim limit is stated. It needs no external effects or installation.
- **Owner direction:** Execute model `openai-codex/gpt-6.1-sol`, low thinking.
- No new defects were found.

### Acceptance preview (updated)

- **Automated evidence:** tasks 1.2 and 1.3, plus task 3.1's suites.
- **Manual Check 1 (live):** task 3.2, design Decision 5.
- **Human acceptance:** none planned. The owner can observe the result on the
  next real publication.

### Result

**Stable.** Execution was owner-directed with GPT 6.1 low.
