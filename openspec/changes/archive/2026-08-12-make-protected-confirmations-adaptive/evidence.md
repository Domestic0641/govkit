# Delivery Evidence

## Automated Evidence 1: Adaptive confirmation contracts preserve complete meaning without fixed presentation

- **Commands:** `node --test tests/adaptive-confirmations.test.mjs tests/first-usable-release.test.mjs tests/governed-review-selection.test.mjs tests/openspec-feature-policy.test.mjs`; later focused rerun after the fresh-reader clarification: `node --test tests/adaptive-confirmations.test.mjs tests/first-usable-release.test.mjs tests/openspec-documentation.test.mjs tests/distribution-boundary.test.mjs`.
- **Observable result:** The first corrected focused run passed 28/28 adaptive and first-release tests; the post-fresh-reader run passed 33/33 directly affected confirmation, documentation, distribution, and first-release tests. The adaptive fixtures distinguish concise simple initiation from a more detailed complex case, require complete semantic coverage, keep the five authorization concepts ordered, and do not assert whole messages, mandatory headings, or a universal length.
- **Paths:** `tests/adaptive-confirmations-fixtures.json`, `tests/adaptive-confirmations.test.mjs`, `.openspec-kit/standards/planning-and-exploration.md`, affected lifecycle skills, and `.openspec-kit/docs/improvement-proposals.md`.
- **Limitation:** Contract fixtures prove required semantics and presentation freedom, not that every future generated message will be natural or decision-ready.

## Automated Evidence 2: Review and Update have nonredundant confirmation ownership

- **Command:** `node --test tests/adaptive-confirmations.test.mjs`.
- **Observable result:** Fixtures passed for a concrete Review Stage 2 preview, complete inherited Update authority without re-briefing, incomplete review-origin authority returning without an Update briefing, and a direct Governance route that explicitly designates Update as presenter.
- **Paths:** `.openspec-kit/standards/review-and-response.md`, `.agents/skills/osgk-plan-review/SKILL.md`, `.agents/skills/osgk-change-review/SKILL.md`, `.agents/skills/osgk-change-update/SKILL.md`, and the adaptive test/fixture pair.
- **Limitation:** These are contract and routing fixtures rather than execution of a live correction workflow.

## Automated Evidence 3: Distributed guidance remains coherent

- **Commands:** `node .openspec-kit/bin/openspec-preflight.mjs --change make-protected-confirmations-adaptive --json`; `openspec validate make-protected-confirmations-adaptive --strict`; `openspec show make-protected-confirmations-adaptive --json --deltas-only`; `node --test tests/*.test.mjs`; `git diff --check`.
- **Observable result:** Compatibility preflight returned `ok: true`, OpenSpec 1.8.0, healthy Doctor, matching `spec-driven` schema/templates, and passing change-dependent checks. Strict validation passed. Delta Show completed successfully. The complete Node suite passed 101/101 tests, including managed-block, distribution, documentation/link, feature-policy, and OpenSpec integration coverage. `git diff --check` passed.
- **Paths:** all delivered standards, skills, guidance, fixtures, and change records.
- **Limitation:** The complete 101-test run preceded the final fresh-reader sequencing sentence. The focused post-clarification run repeated every directly affected confirmation, documentation, managed-distribution, and first-release claim; unaffected full-suite results remain reliable. Concurrent unrelated dirt at `openspec/changes/stabilize-release-architecture/plan-review.md` was excluded from this change and cannot affect these named claims.

## Documentation fresh-reader check

- **Passage and audience:** Changed confirmation passages and direct lifecycle consumers, for Governance Kit agents and owners reading Improvement Capture guidance.
- **Profile and harness:** `fresh-reader`; Codex internal subagent; Producer recovered as `gpt-5.6-sol` with low reasoning; selected/requested reader `gpt-5.6-terra` with low reasoning.
- **Actual configuration:** The host accepted the requested Terra/low configuration but returned no separate runtime identity report; no escalation or fallback was used.
- **Finding:** The reader reconstructed both representative routes correctly and found the declaration/footer separation and Review/Update ownership clear. One material editorial finding noted that confirmation, admission, declaration, mutation, and footer order had to be inferred.
- **Disposition and result:** Accepted. The canonical planning standard now states the full order explicitly. Nonblocking jargon observations were not expanded into new glossary work because the agent audience and linked lifecycle guidance already make the boundaries reconstructable.
- **Limitation:** The reader inspected only the restricted passages and direct links, not planning artifacts, tests, repository history, or unrelated documentation.

## Human Acceptance 1: Confirmations are easy to understand and decision-ready

Passed by owner on 2026-08-12 after independent Change Review. The owner reviewed
the representative samples below and stated, “HA passes for each.”

### Simple initiation sample

The account settings page currently makes people infer which timezone will be
used after they save. I recommend showing the already stored timezone beside
the save control. The accepted settings contract already exposes that value,
so this is a low-complexity presentation change with no credible competing
design. Storage, permissions, validation, rollback, and the API remain
unchanged. The plan will cover the UI behavior, its focused test, and the short
settings-guide note needed to keep the visible behavior documented.

- **Scope:** Plan the timezone display update and preserve the existing settings contract.
- **Authority:** Approval to write this change's planning artifacts.
- **Intended mutation surfaces:** `openspec/changes/show-account-timezone/proposal.md`, `design.md`, `tasks.md`, and `specs/account-settings/spec.md`.
- **Excluded authority:** No implementation, deployment, acceptance, or external effect.
- **Requested sequence:** Initiate the plan, run Plan Review, then return control.

### Complex initiation sample

Authentication lookups currently depend on one shared cache whose regional
failure tests show a 40-second recovery gap. I recommend replacing it with
region-local caches fed by the existing signed invalidation stream. Keeping the
shared cache would preserve operational simplicity but not remove the measured
single-region dependency; adding a second shared cache would reduce outage
frequency while retaining cross-region coupling. The recommended design adds
eviction and replay complexity, and the maximum safe replay lag remains an
assumption to verify before delivery.

The public authentication API, credential format, authorization decisions, and
permission ownership remain unchanged. The plan changes cache ownership,
invalidation flow, regional failure behavior, migration and rollback steps,
operational documentation, and evidence needed to prove bounded replay lag and
recovery. Acceptance will require failure-injection results plus an owner
observation that the rollback and alerting guidance are usable.

- **Scope:** Plan the reviewed authentication-cache replacement and migration boundary.
- **Authority:** Approval to write only the disclosed plan and evidence obligations.
- **Intended mutation surfaces:** `openspec/changes/regionalize-auth-cache/proposal.md`, `design.md`, `tasks.md`, `specs/auth-cache/spec.md`, and `plan-review.md`.
- **Excluded authority:** No implementation, credential access, migration, deployment, acceptance, or external effect.
- **Requested sequence:** Initiate, Plan Review, and return for separate execution authority.

### Improvement Capture sample

Three recent setup attempts reached the correct command but failed because the
guide describes the required runtime only in a troubleshooting note. The
available logs are sanitized and show the same missing-prerequisite error; they
do not establish how often successful readers noticed the requirement. I
recommend capturing a documentation improvement that moves the prerequisite
beside the first command and adds one failure-to-fix example. A new automated
installer is a larger alternative without evidence that automation is needed.
The likely owner is the Governance Kit because the reusable guide contains the
gap. The proposal is advisory, has no current roadmap fit, and should preserve
the limited evidence rather than claim reproducibility across every host.

- **Scope:** Capture the evidence-backed setup-guidance recommendation as an advisory proposal.
- **Authority:** Approval for one local proposal packet and checkpoint.
- **Intended mutation surfaces:** `improvements/2026-08-12-surface-setup-prerequisite/improvement.md` and one `improvement: surface setup prerequisite` commit.
- **Excluded authority:** No roadmap adoption, OpenSpec change, implementation, remote write, or external effect.
- **Requested sequence:** Write and verify the packet, create the disclosed local checkpoint, and return control.

### Review-correction sample

Review found that the approved retention plan says expired exports are deleted
immediately, while the design and tasks implement a seven-day recovery window.
Both behaviors are credible: immediate deletion minimizes retained data; a
recovery window protects against accidental operator action. The accepted
privacy boundary and proposal support immediate deletion, so I recommend
correcting the design and tasks to remove the recovery window rather than
changing retention policy. This preserves export format, access permissions,
audit logging, rollout order, and all unrelated acceptance criteria. It changes
the deletion requirement, cleanup task, rollback description, and proof needed
to show no expired payload remains recoverable.

- **Scope:** Correct the plan to implement immediate deletion while preserving the accepted privacy boundary.
- **Authority:** Approval for the exact protected-meaning correction described above.
- **Intended mutation surfaces:** `openspec/changes/expire-exports/design.md`, `tasks.md`, `specs/export-retention/spec.md`, and `plan-review.md`.
- **Excluded authority:** No implementation, roadmap change, acceptance, deployment, or external effect.
- **Requested sequence:** Change Update, bounded Plan Review, then return for separate execution authority.

## Human Acceptance 2: Metadata supports rather than dominates the decision

Passed by owner on 2026-08-12 after independent Change Review. In all four samples
above, the conversational body carries the applicable evidence, alternatives,
recommendation, uncertainty, changed and preserved meaning, and consequences.
The five-line footer provides only the predictable authorization boundary.
Human review should decide whether that balance is natural and sufficiently
informative; automated evidence does not record acceptance.

## Change Review

### Preflight

- **Entry provenance:** Automatic handoff from Change Execute.
- **Review baseline:** First delivered result; no prior independently reviewed delivery checkpoint.
- **Immutable reviewed-plan base:** `c8541285f4cb35a7827c9f078413371d587fca64`.
- **Initial delivery working commit:** `44bc116a73ea4fd6a0e6c68a027339964c37fbf5`.
- **Final delivery working commit:** `fd6fc28` after bounded remediation and review-record amendment.
- **Exact delivery delta:** The 14 run-owned paths in the final commit relative to its parent. Concurrent commits `aa2157c` and `079db78` affected separate release-planning and improvement-packet paths between the reviewed-plan base and delivery checkpoint; they were excluded from the delivery delta. Unstaged `openspec/changes/stabilize-release-architecture/plan-review.md` dirt remained unrelated and excluded.
- **Completed labels:** Tasks 1.1 through 4.3; OpenSpec reports 16/16 complete.
- **Coverage:** `new` for first delivery; `bounded` for the exact Human Acceptance sample remediation.
- **Risk and complexity:** Moderate cross-workflow documentation-contract change with bounded authority risk, high reversibility, and strong direct contract proof.
- **Stage 1 mode:** One isolated read-only reviewer for the automatic new-delivery pass; context-integrated bounded recheck after remediation.

### Isolated reviewer record

- **Profile:** `stage-1-reviewer`.
- **Producer:** Codex `gpt-5.6-sol`, low reasoning, recovered unambiguously by `codex-current-config.mjs` immediately before packet freeze.
- **Harness:** Codex internal subagent.
- **Selected/requested reviewer:** `gpt-5.6-sol`, medium reasoning.
- **Actual reviewer:** The host accepted the requested Sol/medium configuration but returned no separate runtime identity report.
- **Override/fallback:** None.
- **Packet:** Exact delivery delta, complete plan and review record, both accepted and delta specifications, changed standards/skills/guidance/tests, Governance declaration/footer rules, and recorded automated/fresh-reader evidence.
- **Limitations:** One-shot read-only contract and evidence review; no mutation, disposition, acceptance, staging, or checkpoint action.

### Review Finding 1: Human Acceptance samples were incomplete

- **Source and claim:** Isolated Stage 1 found that task 4.3 was marked complete while the evidence record contained only simple and complex initiation samples. The complex example described what a confirmation would explain rather than presenting it, and the samples did not demonstrate exact paths.
- **Assessment:** Accepted. Human Acceptance 1 planned comparison across simple initiation, complex initiation, Improvement Capture, and review correction; all four must be concrete and owner-visible before the acceptance request is ready.
- **Classification and authority:** Exact implementation-only evidence correction within the stable plan and existing execution authority.
- **Affected surface:** This `evidence.md` sample packet only; no requirement, design, lifecycle authority, or protected meaning changed.
- **Remediation:** Replaced the initiation samples with concrete explanations and exact example paths; added concrete Improvement Capture and review-correction samples; updated Human Acceptance 2 to cover all four bodies and footers.
- **Validation:** `node --test tests/adaptive-confirmations.test.mjs tests/first-usable-release.test.mjs` passed 28/28; strict OpenSpec validation and `git diff --check` passed. The bounded recheck confirmed the finding is resolved and no new defect was introduced.
- **Status:** Resolved.

### Stage 2 result

The delivery matches both modified requirements and every planned task. Direct archive-applicability comparison confirms that the `governed-review` delta preserves all four accepted scenarios and the `improvement-reporting` delta preserves all six accepted scenarios while adding the planned adaptive cases. Automated evidence is complete and coherent. No roadmap effect exists. Human Acceptance 1 and 2 remain explicitly pending and are the only acceptance-readiness conditions; no acceptance is inferred.

## Owner feedback correction: canonical ownership and thin consumers

### Feedback Item 1: Review invoked confirmation before completing assessment

- **Source and concern:** The owner observed that `review-and-response.md` referenced protected-meaning confirmation before the item assessment that determines whether protected meaning changes.
- **Assessment and disposition:** Accepted. Stage 2 must first assess, classify, disposition, determine authority, affected surfaces, and route. Only a selected protected-meaning correction lacking exact prior authority triggers confirmation.
- **Correction:** Moved the conditional confirmation step after the assessment procedure and made its trigger explicit. No-change results now return without confirmation or Change Update.

### Feedback Item 2: Durable-content terminology and repetitive canonical prose

- **Source and concern:** The owner questioned why the base rule used “intended durable content” rather than “intended protected meaning” and found the explanation requirements repetitive.
- **Assessment and disposition:** Accepted in part. Durable writes and protected planning meaning are related but distinct: an advisory improvement proposal is durable without becoming protected meaning. The distinction was unclear, while collapsing the concepts would incorrectly promote advisory content.
- **Correction:** Renamed the base rule to `Confirm a durable write before writing`, defined it as the general contract, retained protected planning meaning as its stricter planning extension, and consolidated presentation and semantic obligations into one requirements list.

### Feedback Item 3: Wrapper skills repeated the shared contract

- **Source and concern:** The owner asked that Plan Review and the other wrappers reference the canonical planning rule and shared Stage 2 application rather than repeat generic content.
- **Assessment and disposition:** Accepted. The complete content contract belongs in the planning standard; assessment-triggered Review behavior belongs in shared Stage 2; wrappers should state only phase-specific emphasis, record location, admission behavior, or lifecycle route.
- **Correction:** Plan Review and Change Review now reference both shared owners and state only their distinct return routes. Change Initiate, Roadmap Develop, and Improvement Capture retain only phase-specific emphasis and effects. Change Update retains its complete/incomplete/direct-route admission behavior while referring to the shared content rule instead of restating it.

### Bounded validation and fresh-reader result

- **Focused checks:** `node --test tests/adaptive-confirmations.test.mjs tests/first-usable-release.test.mjs tests/openspec-documentation.test.mjs tests/distribution-boundary.test.mjs` passed 33/33; strict OpenSpec validation and `git diff --check` passed.
- **Full check:** `node --test tests/*.test.mjs` passed 103/103.
- **Fresh-reader profile:** Codex internal subagent; requested `gpt-5.6-terra`, low reasoning; the host returned no separate runtime identity report; no fallback or escalation.
- **Fresh-reader finding:** No material defect. The reader distinguished durable writes from protected meaning, found the canonical contract nonrepetitive, reconstructed assessment-before-confirmation, verified both review wrappers' distinct routes, and confirmed Update fails closed without rebriefing.
- **Limitations:** Contract and reader evidence do not prove every future generated message will be natural. The fresh reader inspected only the changed standards and direct wrapper references.

### Review return

This is a bounded, within-plan documentation correction that preserves the accepted requirements, lifecycle authority, mutation admission, declaration/footer controls, and Human Acceptance samples. The prior delivery checkpoint has dependent commits, so Operations requires one explicitly linked successor rather than amendment. Human Acceptance 1 and 2 remain pending; no acceptance is inferred.

### Bounded Change Review result

Change Review inspected every path in successor `4fade2d` and repeated the
proof affected by terminology, anchors, Stage 2 ordering, wrapper ownership,
and tests. The shared rule remains complete; Review assessment now precedes
confirmation; wrapper skills are thin consumers; and Change Update retains its
fail-closed admission behavior. The fresh reader found no material defect, the
focused suite passed 33/33, the full suite passed 103/103, strict OpenSpec
validation passed, and `git diff --check` passed. The correction is stable and
introduces no new finding. Human Acceptance 1 and 2 subsequently passed by the
owner's explicit 2026-08-12 acceptance: “HA passes for each.”

## Completion

- **Authority:** On 2026-08-12 the owner stated “HA passes for each” and
  directed completion of `make-protected-confirmations-adaptive`.
- **Acceptance:** Human Acceptance 1 and Human Acceptance 2 passed explicitly;
  every planned Automated Evidence and Human Acceptance label has a terminal
  result.
- **Specification synchronization:** OpenSpec 1.8.0 archived the change with
  two modified capabilities, synchronizing `governed-review` and
  `improvement-reporting`; no additions, removals, renames, warnings, or
  roadmap effects occurred.
- **Archive:** The active change moved transactionally to
  `openspec/changes/archive/2026-08-12-make-protected-confirmations-adaptive/`.
- **Completion validation:** The focused confirmation, first-release,
  documentation, and distribution suite passed 33/33 after archive. Strict
  all-item OpenSpec validation and `git diff --check` passed. The archived
  Markdown contains no internal links requiring relocation.
- **Limitation:** The behavioral evidence remains bounded as recorded above;
  completion performed no push, publication, deployment, or roadmap mutation.
