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
- **Fresh Reader limitation:** The restricted packet did not confirm live repository identity, remote availability, or procedures outside the supplied journey.

## Human Acceptance 1: Owner can follow the complete intake journey

- **Status:** pending independent Change Review and owner observation.
- **Planned observation:** Walk through a new Kit proposal, an enhancement with one matching draft PR, and one unavailable, conflicting, or misroute-correction case.
- **Expected result:** Repository, head/base branch, draft-PR state, maintainer-edit setting, separate authorities, and residual stop outcomes are clear without hidden context.

## Human Acceptance 2: Owner accepts the safety boundary

- **Status:** pending independent Change Review and owner decision.
- **Planned decision:** Decide whether the route prevents competing active Kit packets and local-main backlog while preserving explicit control over each remote and cleanup effect.
- **Expected result:** Explicit satisfaction or an honest non-pass disposition; acceptance is not inferred.

## Delivery limitation

The change governs an agent procedure through accepted requirements, canonical guidance, a consuming skill, owner documentation, and focused structural evidence. It intentionally adds no executable GitHub integration. Public GitHub documentation supports branch, fork, and draft-PR feasibility but does not prove local behavior or supply Governance authority.
