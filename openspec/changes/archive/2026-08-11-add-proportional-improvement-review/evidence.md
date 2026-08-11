# Delivery evidence

## Automated Evidence 1: Review depth is proportional and always context-integrated

- **Command:** `node --test tests/first-usable-release.test.mjs`
- **Observation:** All 19 focused tests passed. The structural checks locate one
  shared material-assessment owner and its Roadmap, Plan, Change, and
  Improvement Capture consumers. The representative flow selects concise
  verification for a narrow documentation defect and fuller challenge for a
  consequential option-rich proposal. It records `isolated: false` for every
  route.
- **Result:** `passed`.
- **Paths:** `.agents/skills/osgk-improvement-capture/SKILL.md`,
  `.openspec-kit/standards/review-and-response.md`,
  `.openspec-kit/standards/change-boundaries.md`, and
  `tests/first-usable-release.test.mjs`.
- **Limitation:** The structural test proves the distributed contract and the
  deterministic representative decisions, not universal agent compliance.

## Automated Evidence 2: Review preserves the capture and authority boundaries

- **Command:** `node --test tests/first-usable-release.test.mjs`.
- **Observation:** Disposable in-memory representative flows covered a narrow
  approved capture, fuller consequential challenge, supported correction,
  unresolved owner choice, missing local approval, approved write, induced
  post-write mismatch, exact residual-state reporting, repair under existing
  authority, new-decision routing, and remote-effect refusal. An automation-
  heavy recommendation with insufficient incremental value selected
  `safe-stop-and-report` as the simpler complete result. Bounded review
  remediation additionally proves that authorized reconciliation repeats the
  fidelity check while later and remote effects remain stopped.
- **Result:** `passed`.
- **Paths:** `tests/first-usable-release.test.mjs`.
- **Limitation:** The skill is an agent instruction rather than an executable
  capture engine, so the closest safe representative is a deterministic route
  model plus structural inspection of the actual instruction.

## Automated Evidence 3: Distributed contracts remain coherent

- **Commands:**
  - `node --test tests/*.test.mjs`
  - `openspec validate add-proportional-improvement-review --strict`
  - `openspec validate --all --strict`
  - `git diff --check`
- **Observation:** The complete source suite exited successfully, including link,
  documentation, distribution, runtime, transaction, and structure checks.
  Strict validation passed for the change and all 18 repository items. The
  diff whitespace check passed. The proposal, evidence, and support-brief
  templates were unchanged, as was the separate exact Governance Kit draft-PR
  authorization route.
- **Result:** `passed`.
- **Paths:** changed implementation and documentation surfaces, focused test,
  and the repository OpenSpec tree.
- **Limitation:** Validation establishes repository coherence at the recorded
  working tree; it does not supply Human Acceptance.

## Automated Evidence 4: A fresh reader can apply the review interaction

- **Reader packet:** The changed Improvement Capture skill, owner guide, Kit
  README summary, shared review assessment, roadmap summary, owner constraints,
  documentation rubric, and one compatible plus one incompatible request. No
  proposal content or planning artifact was supplied.
- **Intended reader:** Agents operating Improvement Capture and owners deciding
  whether to approve capture.
- **Profile and harness:** `fresh-reader`; Codex internal subagent.
- **Producer:** recovered by
  `node .openspec-kit/bin/codex-current-config.mjs` as `gpt-5.6-sol`, low
  reasoning.
- **Selected/requested/actual:** `gpt-5.6-terra`, low reasoning /
  `gpt-5.6-terra`, low reasoning / `gpt-5.6-terra`, low reasoning.
- **Observation:** The reader reconstructed investigate → develop → same-
  context review → correct-or-stop → exact confirmation → write → fidelity
  check, classified the narrow link request as eligible for concise review but
  still awaiting capture approval, and stopped the independent-review/write/
  push request at all three prohibited effects. It identified no missing
  authority, privacy, non-promotion, or no-dispatch boundary.
- **Finding and disposition:** The reader noted that the shared assessment
  opened with lifecycle-only nouns before naming Improvement Capture. Accepted
  as an in-scope clarity correction: the opening now includes advisory
  proposals and distinguishes the shared assessment from lifecycle Stage 1.
  Suggestions to harmonize approval adjectives and add a standalone roadmap
  lead-in were rejected as unnecessary for this complete bounded result; the
  existing exact-effect list and surrounding roadmap heading supply the needed
  meaning.
- **Result:** `passed` after the accepted wording correction.
- **Limitation:** The reader inspected only the restricted documentation
  packet and did not assess repository-wide factual accuracy or proposal
  quality.

## Human Acceptance 1: The built-in review improves proposal quality without process excess

- **Result:** `passed`.
- **Required observation:** After independent Change Review and any authorized
  remediation, the owner inspects the narrow and consequential evidence and
  decides whether the interaction remains proportional, makes costs and
  benefits visible, and preserves the approval and authority boundaries.
- **Owner decision:** On 2026-08-11, after the final bounded correction passed
  review, the owner directed `pass and complete`, explicitly accepting this
  observation and authorizing Change Complete.

## Change Review

- **Entry:** automatic from Change Execute at `b0a4330`.
- **Stage 1:** isolated, read-only, `new` coverage; returned Review Findings
  1–2. Presiding Stage 2 added Review Finding 3 from direct link inspection.
- **Disposition:** All three findings are accepted blocking local corrections
  within the stable plan and exact execution authority. They route as one
  bounded Change Execute correction and return to this review.
- **Acceptance status:** not ready; Human Acceptance remains pending until the
  bounded correction passes review.

### Bounded recheck result

- **Result:** `passed`; all three accepted review findings are corrected and
  their dependent proof has been rerun.
- **Checks:** 25 focused/link/documentation tests passed, the complete source
  suite exited successfully, strict change and repository validation passed,
  direct anchor inspection passed, and `git diff --check` passed.
- **Acceptance status:** `pending`. The delivery is ready for the owner's Human
  Acceptance 1 decision; review does not infer it.

## Owner-directed correction: shared output rule and thin consumer

- **Plan checkpoint:** `db7b7ca`; the corrected delta retains all existing
  scenarios, keeps risk/reward in the shared assessment, and removes only its
  factor-specific output exception and duplicated consumer factors.
- **Implementation paths:**
  `.openspec-kit/standards/review-and-response.md`,
  `.agents/skills/osgk-improvement-capture/SKILL.md`, and
  `tests/first-usable-release.test.mjs`.
- **Preserved evidence:** review order, proportional depth, context-integrated
  execution, correction/decision routing, capture approval, fidelity recovery,
  privacy, non-promotion, and remote-effect boundaries are unchanged.
- **Invalidated evidence:** the prior structural claim that the skill itself
  names risk/reward and generic calibration factors is intentionally replaced
  by proof that those factors have one shared owner.
- **Commands:** `node --test tests/first-usable-release.test.mjs`,
  `node --test tests/*.test.mjs`,
  `openspec validate add-proportional-improvement-review --strict`,
  `openspec validate --all --strict`, and `git diff --check`.
- **Observation:** all 25 focused tests passed; the complete source suite
  passed; strict change and repository validation passed; and the whitespace
  check passed. Structural assertions now reject the removed special output
  sentence, illustrative minimum-sufficiency restatement, and duplicated
  generic consumer factors.
- **Result:** `passed`.
- **Acceptance status:** Human Acceptance 1 remains pending and is not inferred.

## Owner-directed correction: remove correction commentary

- **Plan checkpoint:** `82ad1f3`.
- **Changed behavior:** none beyond removing redundant normative explanation.
  The shared risk/reward assessment, general material-findings output rule, and
  Improvement Capture-specific review behavior are preserved.
- **Implementation paths:**
  `.openspec-kit/standards/review-and-response.md`,
  `.agents/skills/osgk-improvement-capture/SKILL.md`, and
  `tests/first-usable-release.test.mjs`.
- **Commands:** `node --test tests/first-usable-release.test.mjs`,
  `node --test tests/*.test.mjs`,
  `openspec validate add-proportional-improvement-review --strict`,
  `openspec validate --all --strict`, and `git diff --check`.
- **Observation:** all 24 focused tests passed; the complete source suite,
  strict validations, and whitespace check passed. Tests retain positive proof
  of the shared owner and capture-specific consumer behavior without requiring
  replacement prose.
- **Result:** `passed`.
- **Acceptance status:** `passed` by explicit owner decision after this bounded
  correction passed review.

## Final acceptance

- **Human Acceptance 1:** `passed` by the owner's 2026-08-11 `pass and
  complete` direction after the final bounded review.
- **Completion authority:** exact for specification synchronization, archive,
  completion evidence, validation, and the local `complete:` checkpoint; no
  roadmap, push, publication, deployment, or successor effect is authorized.

## Completion

- **Archive command:** `openspec archive add-proportional-improvement-review
  --json --yes` under OpenSpec 1.8.0.
- **Transaction result:** `passed`; the accepted `improvement-reporting` spec
  received one added and one modified requirement, with no removals, renames,
  or warnings.
- **Archive path:**
  `openspec/changes/archive/2026-08-11-add-proportional-improvement-review/`.
- **Active state:** no active copy remains.
- **Roadmap effect:** `not applicable`; the change is standalone.
- **Link effect:** `not applicable`; the archived change contains no Markdown
  link or image destination requiring relocation.
- **Validation:** all 24 focused tests passed; all 17 current OpenSpec items
  passed strict validation; accepted-spec content and archive placement were
  verified; `git diff --check` passed after normalizing the merged spec EOF.
- **Limitations:** no push, publication, deployment, release, or successor
  action was authorized or performed.
