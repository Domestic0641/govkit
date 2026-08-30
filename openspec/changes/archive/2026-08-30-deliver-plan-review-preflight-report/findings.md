# Execution findings

## Documentation Finding 1: rollback guidance lacked a safe actor and route

- **Source:** Isolated `fresh-reader` writing evaluation over the maintained
  usage guide, generated catalog, integration context, and entry-point link.
- **Requested configuration:** `gpt-5.6-terra`, reasoning `low`, as required
  by the `fresh-reader` profile.
- **Actual configuration:** Not independently observable from the supplied
  reader packet or harness metadata.
- **Concern:** The initial rollback sentence named deletion effects without
  identifying the authorized actor, governing route, or prohibition on manual
  installed-kit deletion.
- **Disposition:** Accepted as a within-plan documentation correction. The
  guide now directs rollback through an authorized governed change, prohibits
  manual deletion of kit-managed paths, links Governance, and preserves the
  fact that existing Plan Review and OpenSpec commands do not depend on the
  report.
- **Bounded rerun:** The same isolated reader reviewed only the corrected
  paragraph and necessary Governance link and returned no findings. The reader
  could identify the actor, prohibition, route owner, and non-effect without
  inferring deletion authority.
- **Limitation:** Fresh Reader evidence covers only the supplied documentation
  journey; automated link checks and repository inspection cover broader
  discoverability and placement.

## Change Review Preflight and isolated Stage 1

- **Entry provenance:** `automatic`, from Change Execute checkpoint `844a605`.
- **Coverage / rigor / mode:** `new`; Focused challenge; isolated, read-only
  Stage 1.
- **Reviewer configuration:** Owner-selected and requested `gpt-5.6-sol`,
  reasoning `medium`. Actual model and reasoning were unavailable beyond the
  harness allocation.
- **Review baseline:** Stable reviewed-plan checkpoint `1840710`; delivery
  commit `844a605`, tree `0609c07`.
- **Preflight:** OpenSpec `1.8.0` healthy; Apply 24/24; strict validation
  passed; eight `ADDED` requirements are archive-applicable without
  `skip_specs`; worktree clean and scope packet trustworthy.

## Review Finding 1: v1 classification and serialization are not fully deterministic or fail-closed

- **Source/checkpoint:** Isolated Stage 1 at `844a605`, against the versioned
  fact-contract requirement and design Decisions 4–6.
- **Evidence:** Production serialization does not recursively canonicalize
  opaque values; comparison operands can be untyped or absent yet become
  conflicts or facts instead of unknowns; duplicate Review configuration
  sections are not ambiguous; the byte test canonicalizes after report
  construction and therefore masks the production path.
- **Affected surfaces:** Qualification policy, neutral probes, CLI serializer,
  known-answer tests, and Automated Evidence 1 and 4.
- **Stage 2 assessment:** Verified and material. The accepted contract already
  requires exact value validation, all three observations for comparisons,
  duplicate-section rejection, and fixed canonical serialization.
- **Classification / disposition:** Implementation-only local correction;
  `accept`.
- **Authority / route:** Original exact Change Execute Direction covers this
  within-plan completion. Route consolidated remediation through Change
  Execute and bounded Change Review.

## Review Finding 2: the manifest is not the complete schema-validated rule owner

- **Source/checkpoint:** Isolated Stage 1 at `844a605`, against the one-manifest
  requirement and tasks 1.1, 1.2, and 1.4.
- **Evidence:** The manifest omits per-rule contract version, applicability,
  exact inputs and value schema, precedence, and possible results. Validation
  does not freeze the 17-field/check/supplier inventory or fully validate
  reviewer values/source and lookup anchors.
- **Affected surfaces:** Source manifest, manifest validator, generated JSON
  and catalog, known-answer tests, and Automated Evidence 6.
- **Stage 2 assessment:** Verified and material. These semantics are already
  frozen by the stable plan and require no new design choice.
- **Classification / disposition:** Implementation-only local correction;
  `accept`.
- **Authority / route:** Same consolidated Change Execute remediation and
  bounded Change Review.

## Review Finding 3: invalid required requests can invoke suppliers before rejection

- **Source/checkpoint:** Isolated Stage 1 at `844a605`, against design Decision
  5 and the fail-closed requirement.
- **Evidence:** The CLI's preliminary gate checks only types; an empty required
  string reaches OSGK preflight, Status, and Apply before report validation.
- **Affected surfaces:** CLI request validation, process-invocation tests, and
  Automated Evidence 4 and 5.
- **Stage 2 assessment:** Verified and material. Complete request validation
  must precede all supplier invocation.
- **Classification / disposition:** Implementation-only local correction;
  `accept`.
- **Authority / route:** Same consolidated Change Execute remediation and
  bounded Change Review.

## Review Finding 4: neutral fact derivation remains embedded in the Plan Review policy

- **Source/checkpoint:** Isolated Stage 1 at `844a605`, against the neutral-fact
  requirement, design Decision 2, and task 2.2.
- **Evidence:** `probes.mjs` supplies generic accessors and Markdown readers,
  while `policy.mjs` owns supplier normalization, field construction, type
  checks, compatibility comparisons, and diagnostics.
- **Affected surfaces:** Neutral probes, policy, architecture tests, and
  implementation evidence.
- **Stage 2 assessment:** Verified and material. Moving admitted neutral
  derivation behind an independently tested probe interface preserves public
  behavior and the four-layer design.
- **Classification / disposition:** Implementation-only local correction;
  `accept`.
- **Authority / route:** Same consolidated Change Execute remediation and
  bounded Change Review.

## Review Finding 5: Automated Evidence 1–6 overstate their cited observations

- **Source/checkpoint:** Isolated Stage 1 at `844a605`, against the evidence
  completion rules and tasks 5.1–5.8.
- **Evidence:** The cited tests do not directly assert every claimed supplier
  path, failing preflight preservation, Plan Review report variants, production
  CLI bytes and exits, success/failure state comparisons, or two-generation
  and JSON-drift cases. Reproduced Findings 1–4 contradict several recorded
  conclusions.
- **Affected surfaces:** Qualification tests and Automated Evidence 1–6.
- **Stage 2 assessment:** Verified and material. Narrow facts remain useful,
  but each label must be re-established with exact claim-specific checks and
  honest residual limitations.
- **Classification / disposition:** Implementation-only local correction;
  `accept`.
- **Authority / route:** Same consolidated Change Execute remediation and
  bounded Change Review.

## Stage 2 consolidated response

All five findings preserve the roadmap objective, stable plan, public v1
contract, supplier boundary, advisory behavior, one-policy scope,
documentation outcome, acceptance label, and exclusions. They change no
protected plan or roadmap meaning and introduce no new dependency, source,
permission, external effect, or consequential alternative. Automated Evidence
1–6 are not accepted at checkpoint `844a605`; Automated Evidence 7 remains
supported within its tested integration conditions. The correction invalidates
implementation-correctness and evidence-fidelity claims only; planning
stability, archive applicability, documentation Fresh Reader evidence, and the
roadmap relationship remain reliable.

## Consolidated remediation return

- **Review Finding 1 — resolved:** The public v1 report now uses one canonical
  serializer with fixed public key order and recursively canonical opaque
  values. Missing or malformed comparison operands return `unknown`; duplicate
  reviewer sections are ambiguous and invalid. Tests exercise production bytes.
- **Review Finding 2 — resolved:** The manifest now owns and validates the
  exact 17-rule inventory, field schemas and inputs, result and failure
  contracts, conflict semantics, reviewer values, rule metadata, suppliers,
  checks, precedence, and every source or lookup anchor. Both generated
  projections expose that contract.
- **Review Finding 3 — resolved:** Complete request validation precedes every
  production supplier call; an empty required value invokes no supplier.
- **Review Finding 4 — resolved:** Neutral normalization, fact construction,
  comparison, and diagnostics now live in `neutral-probes.mjs`; policy only
  admits the operation and delegates to that neutral layer.
- **Review Finding 5 — resolved:** Tests and evidence now make claim-specific
  assertions with their actual limitations and no untested consumer,
  usefulness, superiority, or burden-reduction claim.

The expanded catalog's bounded Fresh Reader check found one medium ambiguity
in its precedence wording. The accepted correction says the three identity
comparisons have no winner and conflict on mismatch, while every other rule
uses only its named supplier. The bounded reread returned no findings.

## Bounded Change Review result

Context-integrated Stage 1 rechecked only the five accepted correction
surfaces and their evidence dependencies; no new lifecycle reviewer was
dispatched. Presiding Stage 2 confirms Findings 1–5 are resolved without plan,
roadmap, authority, dependency, or public-scope change. The implementation is
ready for the recorded Human Acceptance 1 decision. Acceptance remains with
the owner and is not inferred from automated results.

## Owner acceptance disposition

The owner initially determined that the raw per-run report is not human
readable or independently verifiable without agent validation and waived
Human Acceptance 1. After inspecting the intended human surfaces, the owner
replaced that waiver with `passed with feedback`. The static generated rule
catalog remains an inspectable contract projection, but it is not a management
layer or a human projection of an individual report. That limitation remains
visible for any later retention, promotion, or roadmap decision.

## Human-surface review findings

The owner subsequently inspected the intended human-facing generated catalog
and usage guide and supplied four findings:

1. **Unexplained duplicate names — accept, local correction.** Headings such
   as `request-identity — request.identity` repeat two machine identifiers
   without explaining that the first is the stable rule ID and the second is
   the report field. Replace this with a clear human title and separately
   labelled identifiers.
2. **Unclear language and missing downstream use — accept, local correction.**
   The repeated “Purpose / first-slice use” language does not tell the reader
   how each observed data point is ultimately used by Plan Review. Every entry
   needs a plain-language meaning and an explicit bounded downstream use.
3. **“Rule catalog” misnames the delivered concept — accept, plan
   correction.** The current catalog describes qualified facts. Rename it
   “Fact catalog” and reserve “Rule catalog” for a future layer that gives an
   agent specific instructions based on qualified lifecycle facts. This
   changes protected terminology and the architecture boundary and therefore
   routes through Change Update and Plan Review before implementation.
4. **Shadow qualification contract is unclear — accept, local correction.**
   Explain in ordinary workflow order who compares the report to which direct
   source, when the comparison happens, what may be retained, how outcomes are
   classified, and how they can influence Roadmap Item 3 without changing the
   existing measurement or authority boundary.

These findings contradict the earlier documentation-readability conclusion
for the owner-facing acceptance surface. They do not invalidate the report's
tested machine contract. The owner later passed the human surface with this
feedback, so the findings remain remediation work rather than a failed label.

## Confirmed correction packet

The owner confirmed the correction with one refinement: shared fact
definitions cover lifecycle-neutral meaning, provenance, and rationale;
meaning and rationale may converge where repetition adds no value. They do not
record how every lifecycle phase uses a fact. A later rule catalog may instruct
an agent across several lifecycle phases, while a lifecycle procedure may own
narrower contextual rules. The owner otherwise approved the
stated correction and Update -> Plan Review -> Execute -> originating Review
sequence. No roadmap meaning, public v1 report key, supplier, classification,
authority boundary, or safety behavior changes.

## Corrected Plan Review

Automatic bounded Plan Review at plan checkpoint `a44f67b` found the revised
proposal, design, delta, and tasks coherent and Apply-ready. The correction
keeps shared fact definitions lifecycle-neutral, defers shared or
procedure-owned rule catalogs, preserves the public v1 machine contract and roadmap outcome, and
adds four exact human-surface remediation tasks. No further plan finding was
identified. Execution and its evidence remain outstanding.

## Human-surface remediation Change Review

Automatic bounded Change Review at delivery checkpoint `30b660e` rechecked
the four corrected tasks and dependent documentation evidence. Completeness is
28/28 tasks; correctness covers descriptive headings, separately labelled
fact-definition IDs and report fields, lifecycle-neutral meaning, provenance,
rationale, preserved public v1 `ruleId`, and the workflow-ordered shadow check.
Coherence preserves the fact/rule/procedure boundary. The bounded Fresh Reader
returned no findings. Stage 1 and Stage 2 found no critical issue, warning,
suggestion, or further correction.
