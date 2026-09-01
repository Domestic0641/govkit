# Delivery evidence

## Confirmed outcome

The delivered procedure makes ownership select the repository before capture for both new and enhanced proposals. Kit-owned packets use the exact canonical repository, one dedicated branch and draft pull request, separate local and remote authority, fail-closed ambiguity handling, and canonical-first history-preserving misroute correction. No registry, controller, telemetry, hidden state, push, pull request, merge, or publication effect was introduced.

## Automated Evidence 1: Destination qualification precedes packet mutation

- **Command:** `node --test tests/improvement-organization.test.mjs tests/first-usable-release.test.mjs`
- **Result:** passed, 27 tests and 0 failures.
- **Observation:** Focused assertions locate the canonical owner-repository route before capture confirmation and verify that it covers a new packet or enhancement, exact canonical identity, the Capture consumer, and owner guidance.
- **Relevant paths:** `.openspec-kit/standards/improvement-proposals.md`, `.agents/skills/osgk-improvement-capture/SKILL.md`, `.openspec-kit/docs/improvement-proposals.md`, `tests/improvement-organization.test.mjs`.
- **Limitation:** Structural assertions prove the documented contract and ordering, not live GitHub state or agent compliance in every client.

## Automated Evidence 2: Remote effects remain separately authorized

- **Command:** same focused Node test run plus direct in-context inspection of the three changed guidance files.
- **Result:** passed.
- **Observation:** The standard and skill separate local write/checkpoint authority from push, draft-PR create/update, fork maintainer edits, cleanup commit, and cleanup push authority. The owner guide presents the same boundary without granting an effect.
- **Limitation:** No remote effect was performed; this is deterministic policy and documentation evidence.

## Automated Evidence 3: Fail-closed and correction behavior is preserved

- **Command:** same focused Node test run.
- **Result:** passed.
- **Observation:** Assertions cover zero, one, and multiple intake candidates; exact canonical identity; fork permission treatment; canonical checkpoint and open draft PR before cleanup; and preservation of exact residual locations and effects after failure or withheld authority.
- **Limitation:** Representative documented routes are tested without a live GitHub integration, consistent with the approved no-remote-effect boundary.

## Automated Evidence 4: Distribution and documentation remain coherent

- **Commands:**
  - `node scripts/test-inventory.mjs`
  - `openspec validate route-kit-owned-improvements-to-canonical-source --strict`
  - `git diff --check`
  - focused link checks inside `tests/improvement-organization.test.mjs`
- **Result:** all listed focused checks passed with no reported inventory, validation, whitespace, or link error. A broader `node --test tests/*.test.mjs` run passed 199 of 201 tests; its two failures were outside this change: `tests/pi-isolated-review.test.mjs` could not resolve `pi-web-access/openai-search.ts`, and concurrently modified `tests/plan-obligation-contracts.test.mjs` expected governance-qualification wording that concurrently modified lifecycle skills no longer contained. Neither failure exercised or depended on this change's four implementation files or focused test. The focused suite was rerun successfully after those observations.
- **Writing evaluation:** In-context review corrected ordering and owner-language clarity while preserving approved meaning. Because the agent procedure is route- and permission-heavy, a Fresh Reader was dispatched through the canonical `fresh-reader` profile (`gpt-5.6-terra`, low). It found no material comprehension failure and confirmed that the shared standard is canonical and the skill/guide are consistent. Its optional suggestion clarified that zero matching PRs permit new intake while one match is required for enhancement; no rerun was needed because this was a bounded clarification of candidate cardinality already present in the standard.
- **Fresh Reader packet:** Intended audience was a project owner and agent maintainer. The reader task was to reconstruct destination timing, existing-intake selection, separate permissions, and failure behavior. The supplied stable passages were the owner-repository and remote-gate sections of `.openspec-kit/standards/improvement-proposals.md`, sections 3 and 11 of `.agents/skills/osgk-improvement-capture/SKILL.md`, and the before-writing, capture, and later-state sections of `.openspec-kit/docs/improvement-proposals.md`. Scope excluded implementation correctness and unrelated repository context. Questions covered project-versus-Kit routing; new, one-PR enhancement, and conflicting-candidate outcomes; each local, remote, fork, and cleanup permission; Kit-local/default-branch and fallback prohibitions; misroute prerequisites and residual states; and canonical-owner consistency. These new, enhancement, and conflicting cases served as the representative compatible and incompatible requests. The stable packet was the post-focused-test delivery documentation immediately before checkpoint. Requested profile was `fresh-reader`, model `gpt-5.6-terra`, reasoning low; actual runtime identity was unavailable independently.
- **Fresh Reader limitation:** The restricted packet did not confirm live repository identity, remote availability, or procedures outside the supplied journey.

## Representative non-remote walkthroughs

### New Kit-owned proposal with no existing packet or PR

- **Input:** Governance Kit ownership; `SOURCE_IDENTITY` resolves to `Domestic0641/openspec-governance-kit`; canonical default branch and checkout remote agree; no slug or PR candidate exists.
- **Observed route:** Prepare canonical packet path, dedicated head branch, local checkpoint, and exact push plus draft-PR-create preview. Perform no remote effect without separate authorization.
- **Expected/result:** New-intake preview; no project-local or local-`main` fallback. Supported by the delivered standard, skill, guide, and section-bounded tests.

### Enhancement with one matching canonical intake

- **Input:** Governance Kit ownership; one canonical packet and one open draft PR have matching slug, canonical base, and head repository/branch.
- **Observed route:** Request enhancement write approval, create a new local `improvement:` checkpoint, and separately preview branch push and draft-PR update.
- **Expected/result:** Reuse the one intake; do not amend the prior checkpoint or create a second packet. Supported within documented and structurally tested conditions.

### Enhancement with zero or multiple matching PRs

- **Input:** Existing enhancement subject with either no matching open draft PR or conflicting/multiple candidates.
- **Observed route:** Return a sanitized manual handoff and stop before write or remote effect.
- **Expected/result:** No new intake is created for the enhancement. Supported by explicit canonical create/enhance cardinality and focused section assertions.

### Authorized fork fallback

- **Input:** Direct branch write unavailable; fork fallback under consideration.
- **Observed route:** Preview fork owner, head repository/branch, canonical base repository/branch, and maintainer-edit setting. Require separate authorization for push, PR effect, and enabling maintainer edits.
- **Expected/result:** No inferred fork or permission effect. Supported by focused section assertions.

### Partially completed misroute correction

- **Input:** Wrong active copy exists; canonical local checkpoint succeeds, but canonical push/PR, cleanup commit, or cleanup push is withheld or fails.
- **Observed route:** Stop at the last completed state, preserve Git history, and report exact canonical and wrong-copy locations and completed effects.
- **Expected/result:** Wrong copy is not removed before successful canonical push and open draft PR; every later effect remains separately authorized. Supported by focused section assertions.

## Change Review remediation

Isolated Change Review Stage 1 (`gpt-5.6-sol`, medium; actual runtime identity unavailable independently) found three material gaps. The bounded correction:

- conditioned zero-candidate new intake on creation and made zero-candidate enhancement stop;
- made `.openspec-kit/bin/osgk.mjs` `SOURCE_IDENTITY` and canonical repository default-branch metadata the authoritative reconstruction sources;
- preserved the accepted preview-without-remote-authority scenario in the delta;
- strengthened section-bounded tests for identity, ordering, cardinality, Kit-local behavior, fork fields and permissions, effect separation, and residual states;
- recorded five representative non-remote walkthroughs; and
- completed the durable Fresh Reader packet record.

Post-correction `openspec validate --strict`, direct accepted-to-delta archive-applicability comparison, the 27-test focused suite, and exact-path `git diff --check` all passed. Review Findings 1–3 are resolved within tested conditions. The broad-suite limitation recorded above remains unrelated and does not become a repository-wide pass claim.

## Succinct-writing correction

Owner feedback identified unnecessary repetition and dense wording. The correction keeps one complete rule in `.openspec-kit/standards/improvement-proposals.md`, reduces the Capture skill to when to invoke that rule and how to return its result, and keeps only the owner-facing journey and approval consequences in the guide. Repetition that remains is limited to pre-action facts each reader needs at that point: the exact Kit destination, the separation of local and remote approval, and the stop instead of fallback. Focused tests verify that shortening preserved identity, creation/enhancement cardinality, Kit-local routing, remote permissions, and misroute safety.

Because the rewrite materially changed route-heavy passages, Fresh Reader was rerun with the shortened standard, skill sections 3 and 11, and owner-guide journey. It initially found one material gap: “qualified GitHub route” did not tell a fresh agent how to read the default branch. The standard now names the read-only `gh repo view Domestic0641/openspec-governance-kit --json defaultBranchRef` example and stops when no trusted read route exists. A follow-up Fresh Reader returned no finding. Requested profile/model/reasoning remained `fresh-reader`, `gpt-5.6-terra`, low; actual runtime identity remained unavailable independently.

## Human Acceptance 1: Owner can follow the complete intake journey

- **Status:** passed.
- **Actor/source:** Owner direction in the presiding Change Review conversation: “accept ha 1 and 2.”
- **Accepted observation:** The reviewed new-packet, one-PR enhancement, fork, unavailable/conflicting, and misroute-correction journeys make repository identity, head/base branches, draft-PR state, maintainer-edit setting, separate authorities, and residual stop outcomes clear without hidden context.
- **Timing:** After isolated Change Review, bounded remediation, succinct-writing correction, focused validation, and Fresh Reader follow-up.

## Human Acceptance 2: Owner accepts the safety boundary

- **Status:** passed.
- **Actor/source:** Owner direction in the presiding Change Review conversation: “accept ha 1 and 2.”
- **Accepted decision:** The route prevents competing active Kit packets and local-`main` backlog while preserving explicit owner control over each push, draft-PR create/update, fork maintainer-edit, cleanup commit, and cleanup-push effect.
- **Timing:** After the complete reviewed evidence and simplified before/after explanation were presented.

## Completion

- **Archive transaction:** `openspec archive route-kit-owned-improvements-to-canonical-source --json --yes` completed once with structured success.
- **Specification synchronization:** Modified one requirement in `openspec/specs/improvement-reporting/spec.md`; no capability was added, removed, renamed, or retired.
- **Archive:** The active change was removed and is present at `openspec/changes/archive/2026-09-01-route-kit-owned-improvements-to-canonical-source/`.
- **Roadmap effect:** Not applicable; this change is standalone.
- **Link result:** Rebased the proposal's one repository-relative supporting-packet link for the archived source location; its destination exists.
- **Warnings:** None reported by the archive transaction.

## Delivery limitation

The change governs an agent procedure through accepted requirements, canonical guidance, a consuming skill, owner documentation, and focused structural evidence. It intentionally adds no executable GitHub integration. Public GitHub documentation supports branch, fork, and draft-PR feasibility but does not prove local behavior or supply Governance authority.
