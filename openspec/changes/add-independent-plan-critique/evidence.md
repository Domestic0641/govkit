# Execution evidence

## Execution approval and baseline

- **Approval:** The owner invoked `change-execute` for
  `add-independent-plan-critique` on 2026-07-29. The complete unchanged plan
  was checkpointed at `5d72257cf4029e2e25cc17883ef6d466b9ece64b`, so the
  invocation supplies plan-and-execute approval.
- **Mode and relationship:** Change-driven. The proposal states
  `Roadmap: None — change-driven`.
- **Starting state:** `main` at
  `5d72257cf4029e2e25cc17883ef6d466b9ece64b`; index and worktree clean.
- **Approved write set:** `.openspec-kit/standards/planning-and-exploration.md`,
  `.openspec-kit/GOVERNANCE.md`, `.agents/skills/change-initiate/SKILL.md`,
  `.agents/skills/change-update/SKILL.md`,
  `.agents/skills/roadmap-develop/SKILL.md`, `.openspec-kit/README.md`, and
  execution-owned records under this change.
- **Evidence dependencies:** applicable shared standards, accepted
  `change-initiation`, `change-update`, and `roadmap-development`
  specifications, upstream OpenSpec Apply and Explore behavior, distribution
  metadata, Git history, and the pending `add-toolkit-installation` plan.
- **Overlap result:** No pre-existing or concurrent dirt exists.
  `add-toolkit-installation` is fixed at
  `8effbd415f959c6b6163890943e3fb83e509c561`; it names this change as a
  sequencing dependency and overlaps the later consumer skill, README, and
  governance-router surfaces. It remains read-only during this execution.

## Baseline observations

- `openspec status --change add-independent-plan-critique --json` reported a
  complete `spec-driven` plan.
- `openspec instructions apply --change add-independent-plan-critique --json`
  reported `ready`, 32 tasks, and 0 complete before execution.
- Current governance, change-boundary, architecture, research, roadmap,
  testing and evidence, documentation, operations, initiation, Update,
  roadmap-development, review, upstream Apply, and upstream Explore contracts
  were re-read before implementation.
- The host supports context-isolated read-only subagents. Model and reasoning
  selection are not exposed as stable per-subagent controls in this session;
  any reviewer use must record that limitation truthfully.

## Automated Evidence 3: Representative behavior

### Classification matrix

- **Simple reversible change — `not needed`:** a local typo or exact link
  repair following an established pattern is bounded, easily reversed,
  directly proved, and has no consequential boundary or design choice.
- **Clear roadmap update — `not needed`:** an evidenced status or wording
  correction that changes no objective, sequence, dependency, boundary, or
  proof satisfies every skip condition.
- **Borderline planning work — `recommended`:** a reversible new internal
  abstraction in an unfamiliar area has material outside-challenge value but
  no elevated consequence.
- **Consequential cross-boundary change — `required`:**
  `add-toolkit-installation` changes installation, distribution, external
  repository writes, dependency execution, recovery, provenance, and trust
  boundaries.
- **Consequential roadmap — `required`:** a multi-environment authentication
  objective with credible hosted-service and custom-service architectures,
  migration and secret-management dependencies, sequencing choices, and
  availability proof has important architecture, security, dependency, and
  reversal-cost triggers.
- A one-file permission change remains `required`; a long mechanical wording
  update can remain `not needed`. Count alone therefore determines no result.
  The simple and borderline cases need no high-reasoning escalation; the
  installation and authentication cases warrant the advanced reviewer, with
  high reasoning where interacting security, migration, or weak-evidence
  choices apply.

### Feedback and correction matrix

- Feedback incorporated before first review becomes part of the initial
  packet.
- An exact spelling, link, or wording correction after review preserves the
  baseline and may receive a prior-reviewer correction check.
- A material owner-directed redesign makes affected objective, architecture,
  dependency, state-flow, proof, and risk surfaces stale and receives newly
  isolated focused review; a fundamental reframe or interacting invalidations
  receives full fresh review.
- Standalone assessment-only Update writes only `plan-review.md`, returns a
  verdict or exact correction proposal, and edits no plan or implementation
  before owner authority.
- Embedded Update preserves its execution or review parent phase, completes
  required focused or full pre-remediation plan review, and remains distinct
  from later post-execution `change-review`.

### Consequential roadmap exercise

The authentication example above was exercised as an unwritten roadmap
recommendation. Credible routes were: reuse the current identity provider with
an adapter, adopt a managed identity service, or build a project-owned
service. Relevant dependency research would be limited to current primary
documentation for the existing provider and candidate service contracts
because session, token, migration, secret, availability, and exit constraints
can change the architecture and sequence. The required packet includes those
sources, alternatives, dependencies, proof, and reconsideration triggers.
The exercise made no project-owned write and retained owner approval for the
objective, sequence, and artifact paths.

### No-isolated-reviewer branches

All consumer and shared-standard branches were inspected. The change route
checkpoints a coherent pending plan and `plan-review.md`; the roadmap route
embeds its unwritten recommendation and creates no project-owned artifact.
Both prompts name the owning skill, target, packet manifest, read boundary,
preferred reviewer, review dimensions, output, no-write rule, and no inherited
conversation. Recommended-review proceeding is `declined`; only an exact
override makes required review `waived`. Same-context self-review is always
advisory. This session safely exercised fresh-task reconstruction through
context-isolated subagents; per-agent model and reasoning selection were not
available.

## First real change case: `add-toolkit-installation`

One context-isolated read-only reviewer assessed the plan at
`8effbd415f959c6b6163890943e3fb83e509c561`. The classification was
`required`. Model and reasoning controls were unavailable, so the strongest
available isolated reviewer was used without claiming model superiority.

The verdict was `Ready after corrections`:

- **Blocking:** source Git remotes may contain credentials, but the plan does
  not define normalization, redaction, or rejection before approval display,
  hashing, or committed provenance.
- **Should fix:** Git revert does not remove the ignored runtime dependency
  tree; canonical approval-digest serialization and included fields are
  underspecified; status-only evidence is weaker than the claimed
  byte-preservation of allowed dirt; and committed provenance lacks a minimal
  sensitive-data allowlist.
- **Human judgment:** choose minimal no-write/no-stage preservation versus
  stronger byte-identity proof, and public normalized repository provenance
  versus an opaque non-secret source identity.
- **Optional:** consider a small table-driven classifier corpus and document
  expected private-runtime disk/network cost.

Evidence paths included the installation proposal, design, tasks,
`specs/toolkit-installation/spec.md`, and research record. No installation
artifact was edited or approved. Dispositions remain pending with that
change's owning planning workflow; this execution has no authority to decide
or apply them.

## Documentation fresh-reader check

- **Packet and reader:** A context-isolated read-only reader received the new
  standard, governance router, independent-review sections in initiation,
  Update, and roadmap development, and the README passage. Intended readers
  were a project owner and an agent applying the workflows.
- **Accepted findings:** Clarified that every unresolved `Should fix` blocks
  readiness, described `plan-review.md` as conditional rather than optional,
  defined `declined` versus `waived`, and clarified that assessment-only
  review is read-only for plan and implementation while permitting only its
  support-record write.
- **Rejected findings:** None.
- **Result:** The reader found navigation strong and the distinction between
  planning review and post-execution review clear after these corrections.
- **Limitation:** Model and reasoning selection were unavailable; context
  isolation and read-only scope were available.

## Exceptional execution correction

The first strict validation run exposed six approved delta requirements whose
first parsed line lacked `SHALL` or `MUST`, although later wrapped lines
contained the intended normative wording. This was a false plan assumption and
an exact, outcome-preserving embedded Update correction. The affected
change-local specification wording was made parser-valid without changing
behavior, evidence, acceptance, architecture, or implementation scope.

## Automated Evidence 1: Strict OpenSpec validation

- **Command:** `openspec validate add-independent-plan-critique --strict`
- **Result:** Passed after the exact embedded specification correction.
- **Relevant paths:** proposal, design, tasks, and delta specifications under
  this change.
- **Limitation:** This proves schema validity and artifact coherence; it does
  not replace independent post-execution review or human acceptance.

## Automated Evidence 2: Workflow and distribution boundaries

- Relative Markdown link checks passed for the new standard, governance
  router, three consumer skills, README, and evidence record.
- `.openspec-kit/distribution.txt` declares `.openspec-kit/` and
  `.agents/skills/`; every changed distributable path remains within those
  roots.
- Apply context remains proposal, specifications, design, and tasks;
  `plan-review.md` was not added as a schema requirement.
- Focused searches and complete changed-path inspection found no new governed
  phase, standalone reviewer skill, controller, hidden state, fixed loop
  count, or roadmap write before approval. The initial inspection incorrectly
  reported no duplicated consumer rubric; post-execution review identified and
  bounded that defect in Feedback Item 5.
- `plan-review.md` remains the conditional planning support record and
  `findings.md` remains post-execution review state.
- **Command:** `git diff --check`
- **Result:** Passed with no whitespace errors.
- **Limitation:** Markdown target checks prove local target existence, not the
  semantic accuracy of unrelated documents outside the bounded packet.

## Independent review

- **Reviewed checkpoint:** `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Source:** Owner-selected assess-first review after completed execution.
- **Completeness:** 32/32 execution tasks are checked and the planned files
  exist.
- **Correctness and coherence:** The common behavior is present, but the
  delivered README, standard organization and wording, fresh-task
  persistence explanation, and consumer skill boundaries do not fully satisfy
  the approved documentation and responsibility-map decisions.
- **Findings:** See [review findings](findings.md). Feedback Items 1–6 are
  accepted and remain open. Feedback Item 5 blocks a passing review; Feedback
  Item 6 clarifies the common decision gate that should replace duplicated
  consumer logic.
- **Result:** Failed pending bounded remediation. Human acceptance is not
  ready because the supplied feedback identifies material defects in the
  owner-facing and agent-facing workflow.
- **Limitation:** This review assessed the completed documentation and workflow
  contracts; it made no planning, skill, standard, README, or implementation
  correction and recorded no human acceptance.

### Focused feedback addendum

- **Checkpoint assessed:** `e0b2f7cbbfd39dbd8e7e401dcd3d9bdc0443f2b1`.
- **Feedback Item 7:** The `recommended` classification needs an owner decision.
  Retaining it requires a distinct expected-benefit, bounded-residual-risk,
  and review-cost threshold; a binary required/not-required model is a
  credible simpler alternative.
- **Feedback Item 8:** The unavailable-reviewer fallback should use a
  governor-produced input packet and a prompt-driven, read-only fresh
  reviewer’s output packet. The governing workflow later verifies, persists,
  dispositions, and reconciles the result.
- **Result:** Review still fails. Remediation is additionally blocked on the
  classification-model decision; no implementation or planning artifact was
  changed.

### Owner classification decision

- **Decision:** The owner approved retaining the three-state model.
- **Approved meaning:** `required` blocks unreviewed readiness;
  `recommended` applies when expected material review benefit exceeds review
  cost while residual risk remains bounded and proceeding unreviewed remains
  reasonable; `not needed` applies when expected review value is negligible.
- **Effect:** Feedback Item 7 is decided and ready for bounded remediation.
  This decision records classification authority only; no remediation was
  performed or inferred from the approval.

## Feedback remediation

- **Authority:** The owner replied “ok continue” after review recommended
  implement-now remediation of Feedback Items 1-8.
- **Planning reconciliation:** Embedded Update retained the approved
  three-state result while defining `recommended` through expected material
  benefit, review cost, bounded residual risk, and reasonable unreviewed
  proceeding. It replaced the earlier workflow-owning fresh-task design with a
  prompt-driven read-only reviewer input/output packet protocol.
- **Delivered structure:** Exploration now precedes review in the shared
  standard. The standard owns classification, packet contents, reviewer
  challenge, reviewer selection and availability, manual packet exchange,
  findings, records, and re-review. The three consumers retain only their
  timing, workflow-specific inputs and state, persistence, authority, and
  return behavior.
- **Owner orientation:** The README now gives one short explanation under
  “What owners should expect” and links to the shared method.
- **Review baseline:** The remediation invalidates Feedback Items 1-8 and the
  directly affected documentation and workflow-contract surfaces. It requires
  a fresh independent re-check after execution; this remediation does not
  certify itself.

### Remediation fresh-reader check

- **Packet:** The remediated planning-and-exploration standard; independent
  review sections in initiation, Update, and roadmap development; and the
  README paragraph under “What owners should expect.”
- **Reader:** One context-isolated read-only agent with no planning or
  remediation conversation. Per-agent model and reasoning controls were not
  available.
- **Result:** No material blocker. The reader found chronology, three-state
  classification, the single availability gate, two-packet manual flow,
  standard/consumer responsibility split, README placement, and authority
  boundaries comprehensible.
- **Accepted editorial comments:** Require recording expected review cost or
  burden; separate `not needed` risk classification from an owner-requested
  review trigger; replace an ambiguous packet pronoun in initiation; and make
  consumer durable-record timing include its approval boundary.
- **Rejected comments:** None.
- **Final result:** All accepted comments were applied. This reader check is
  advisory documentation evidence and does not replace fresh independent
  post-remediation `change-review`.

### Remediation validation

- `openspec validate add-independent-plan-critique --strict` passed with the
  reconciled proposal, design, research, delta specifications, and 38/38
  delivery tasks.
- Relative Markdown targets passed for the standard, README, three wrappers,
  plan, findings, and evidence.
- All changed kit paths remain inside the `.openspec-kit/` and
  `.agents/skills/` distribution roots.
- Focused responsibility-map searches found the common triggers, reviewer
  configuration, finding taxonomy, and packet protocol only in the shared
  standard; the consumer review sections contain only their adapters.
- Manual review scenarios cover required and recommended paths, prompt-driven
  `Phase: None` review, read-only output, governing-workflow verification,
  plan checkpointing, and the roadmap no-write-before-approval boundary.
- `git diff --check` passed.
- **Limitation:** These execution checks and the fresh-reader observation do
  not replace the required fresh independent re-review of the remediated
  findings and affected surfaces.
