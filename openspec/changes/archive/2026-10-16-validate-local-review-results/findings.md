# Change Review

## Preflight

- Entry: automatic handoff from completed Change Execute. Owner selected local Claude Opus 5.5 / low for this review.
- Reviewed delivery: `e2488dd93747703d60fb8aa0169aea5cae68cc0c`; immutable plan base `e63606cb9ab70508b2aebe086b5c250c2a9f3faf`. Canonical Git and actual-session placement passed; worktree was clean.
- Coverage: **new** (first completed-delivery review). Scope is the nine paths in the Execute scope packet. Risk is loss of reviewer text or weakening a safety refusal; complexity is a small parser/result change plus guidance; uncertainty is bounded by deterministic adapter coverage. Reversal is a local revert. No prior delivery claim is invalidated. A regex-only fix would not preserve unmarked text or provide the required fallback. Direct proof uses the existing adapter tests and source comparison. Focused rigor; automatic first delivery requires isolated Stage 1.
- The approved plan has no controlling reviewer choice. Current owner Direction supplies local `claude-bridge/claude-opus-5-5`, reasoning `low`, verified in the installed `pi-reviewer` inventory. No producer or earlier review choice was inherited.

## Isolated Stage 1

- Label: `paseo-session: contained (pi-reviewer)`.
- Session: `8c5f1290-d798-45ba-aab8-3fb7fa0a45d9`.
- Selected/requested/observed: `pi-reviewer`, `claude-bridge/claude-opus-5-5`, `low`; observed identity matched.
- Result: `completed` / `review-collected`; markers and limitations found, 3168 bytes within 262144-byte limit, no validation problems. No flagged-result decision was necessary.
- Post-check: completed; cleanup: true. The post-check cannot detect pushes, external writes or changes to other branches, worktrees or stash; configured containment is not an OS sandbox.

### Returned advisory

# Change Review Stage 1: validate-local-review-results @ e2488dd

## Material findings

None.

I compared the delivery with design Decision 1 (design.md:35–52) and with tasks 1.1–3.1. What I checked:

- **Collection (`review.mjs`).** `validateReviewResult` follows Decision 1. It refuses with `review-result-unlocated` when the packet tail is missing and never falls back to the whole log. It refuses empty or oversized text. It uses the three Limitations patterns exactly as the design specifies. It returns `validation` with `bytes`, `limit` and `problems`. `review-result-malformed` is removed.
- **Fallback on warnings.** `review-collected-with-warnings` carries the frozen external handoff (`manualHandoff`, `externalReviewer`, `stage1ContractIncluded`, `askBeforePublication`). It gets this through the minimal `index.mjs` change and the matching `startReview` condition. Safety and collection refusals still go through `finish`. Mutation still wins over a format problem (the `malformed+mutation` case).
- **Identity and intake.** The identity sentence (Decision 2) is present; this packet shows it. The flagged intake prefix (Decision 3) is passed `problems.length > 0`.
- **Tests.** The tests cover task 1.4 items (a) through (h). The oversized fixture's change to distinct output bytes is explained in evidence.md and is reasonable.
- **Guidance.** Both standards and both skills change only the result-shape, refusal and usability-decision text. The two numbered decision branches (Usable / Unusable) are owned by `isolated-agent-profiles.md`. `review-and-response.md` and the skills only link to it and say when the decision is made, so there is no duplication. Retry, follow-up and model substitution stay forbidden.
- **Scope and records.** The changed paths match the declared scope. No accepted specs, roadmap or configuration changed. evidence.md honestly records the first integration failure and the owner-approved worktree-local dependency install that resolved it. It does not claim Human Acceptance.

## Non-material observation

If the reviewer writes the opening marker but no closing marker, `text` becomes the whole post-tail output, opening marker included, flagged `missing-markers`. This matches the design and the presiding agent's usability decision handles it. I note it only as a reading aid.

## Limitations

- I did not run any tests, `openspec validate`, `./osgk-test`, `git diff --check` or the `rg` inventory. The pass counts in evidence.md (24/24, 76/76, 277 passed / 2 skipped integration) are unverified by this review.
- I read only the delivery diff and grepped design.md. I did not read proposal.md, plan-review.md or the spec delta in full, so I did not check whether the delivery covers every accepted requirement scenario.
- I did not check whether the link anchor `isolated-agent-profiles.md#local-reviewer-profile` exists. The evidence says it is covered by `./osgk-test` link checks.
- I did not inspect the accepted `governed-review` lines evidence.md cites (671, 2082, 2196, 2212), or the 53 `rg` hits.
- I did no live Paseo or pi-reviewer run, so I cannot judge real-world reviewer output shapes or containment.

## Stage 2 disposition

- Material findings: none. The non-material observation about an unmatched opening marker matches Decision 1: return post-packet text with `missing-markers`; the presiding usability decision remains mandatory. No correction is needed.
- Reviewer limitations were retained, not treated as independent proof. Presiding verification below covers the complete proposal, reviewed plan, delta, task ledger, delivered code/guidance, focused tests, structural checks and archive applicability. No live-output generality or OS containment claim is made.
- **Completeness:** 9/9 CLI-tracked tasks complete; all seven ADDED/MODIFIED requirements mapped to helper behavior or the presiding review procedure.
- **Correctness:** collection, size and location refusals, validation fields, warning fallback, identity, flagged intake and safety precedence agree with the delta and tests. Profile guidance implements the human/agent decision scenarios; static tests do not claim to prove judgment.
- **Coherence:** Decisions 1–5 followed; existing result/finish boundaries reused without new state, retries, dependencies or coordination. Both skills invoke the shared decision owner. Documentation Plan targets are delivered; testing guidance remains accurate because the deterministic group purpose and setup are unchanged.
- `skip_specs` remains unset: accepted behavior changes and the delta is required. No direct accepted-spec edit occurred.
- Archive applicability: OpenSpec 1.14.1 Show identifies five MODIFIED and two ADDED requirements. Compared the complete accepted counterparts with each MODIFIED block: existing scenario sets (4, 3, 1, 18 and 2) remain, each with one reviewed added scenario. Unaffected scenario bodies remain unchanged; intended format-refusal scenarios are explicitly replaced. Strict validation and archive rehearsal against `main` passed.
- Result: **stable; ready for owner acceptance**. No outstanding finding, correction, execution task or proof blocker. Plan Review requires no separate manual observation, but Human Acceptance and authority to complete/archive are not inferred.

## Checkpoint action

Automatic review of Execute-owned delivery; predecessor prefix/message is `execute: validate and preserve local review results`. The isolated review substantively relied on `e2488dd9`, so preserve it. Required durability is a local terminal review record. Select one linked terminal record successor, retaining the Execute prefix/message and changing only `findings.md` and `evidence.md`. No amendment, push, publication or completion effect is authorized here.

## Supplemental evidence request (CR-L1)

After the stable initial review, the owner requested a live malformed-output test
and approved the bounded receiving-agent addition with GPT-6.1 Sol / low.
Disposition: accepted evidence-plan extension, not an implementation defect.
The initial deterministic and isolated-review claims remain valid; acceptance
readiness now awaits the supplemental observation. Change Update revises only
the live-proof non-goal, local impact, Decision 6 and task 4.1, then returns to
Plan Review before Execute performs the check and returns here. No requirement,
safety refusal, implementation, roadmap, host or publication change is approved.

## CR-L1 bounded return and disposition

- Automatic return from supplemental Execute checkpoint
  `91b8c0edc75a3d984503c5c034a0aa0e7fb610d9`, reviewed against Round 5's
  stable plan and the initial delivery review. Coverage **bounded**;
  context-integrated Stage 1. Only task/evidence records and fixed captures
  changed. Risk is overstating one seeded observation; no production code,
  requirements, dispatch logic or guide changed. Direct inspection of prompt,
  input, helper JSON, response and observed runtime resolves this claim without
  another reviewer or live run. Reversal is local, and prior implementation
  proof remains applicable.
- Confirmed the helper JSON retains the source text and flags both missing
  shape elements. The actual receiving response records **usable**, names both
  format defects as limitations, and does not reject or request another review
  for formatting. Its checkpoint caveat and withheld acceptance are appropriate,
  not a test failure. The frozen Decision 6 claim is supported within tested
  conditions. CR-L1 is resolved; no corrective work is required.
- Observed provider/model/reasoning and canonical cwd match the approved
  configuration. Git status/HEAD remained unchanged; cleanup completed. The
  prompt explicitly requested advisory handling and was owner-approved. This
  proves one instructed, seeded-input receiving behavior, not uncoached
  reliability, live malformed reviewer generation, full collection containment
  or the unusable branch. Captures and counts in evidence.md preserve those
  distinctions.
- CLI progress is 10/10 complete. Strict OpenSpec validation, whitespace and
  structural/link checks passed. Existing 24-case helper and 277-pass/2-skip
  integration proof is reused because implementation, tests, dependency basis
  and accepted-spec delta are unchanged. No archive-applicability claim changed.
- Review result: stable, ready for owner acceptance. No remaining execution
  task, finding or blocker. Human Acceptance and Change Complete remain owner
  decisions; no acceptance, publication or archive effect is inferred.
- Checkpoint action: preserve substantively reviewed `91b8c0ed`; source owner
  Execute, prefix/message `execute: prove live malformed advisory intake`.
  Create one local terminal record successor with that prefix/message, changing
  only findings.md and evidence.md. No amendment or publication.
