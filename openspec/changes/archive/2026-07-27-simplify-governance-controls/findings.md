# Independent review findings

## Review correction R1: acceptance guidance requires artifact self-service

- **Severity:** Blocking.
- **Affected requirement and paths:** `change-review` — Post-review human
  acceptance and completion invitation;
  `proposal.md`, `design.md`, `tasks.md`,
  `specs/change-review/spec.md`, and
  `.agents/skills/change-review/SKILL.md`.
- **Standard:** Testing and evidence requires human acceptance to be
  proportionate to the owner-visible claims and risks. Governance requires
  clear communication that helps the owner act and decide.
- **Evidence:** After the passing review at `4919073`, the owner asked the
  review skill to offer a one-at-a-time acceptance walkthrough so they do not
  have to open all planning and evidence artifacts themselves. The approved
  review contract instead requires all remaining IDs to be presented together
  followed by one combined question, and it does not require the skill to
  bring the relevant artifact evidence into a guided step.
- **Consequence:** An owner who wants help understanding each acceptance
  requirement must reconstruct the artifact context themselves or answer a
  dense combined prompt. That makes the acceptance workflow less usable than
  the approved proportional, owner-controlled outcome and prevents honest
  acceptance from continuing in this review.
- **Classification:** Outcome-preserving plan and implementation correction.
- **Disposition:** The owner explicitly authorized a plan-and-remediation
  correction. The plan and skill now offer either a guided
  one-requirement-at-a-time walkthrough or a combined response. In guided
  mode, review supplies the claim, artifact-grounded evidence, requested
  observation or decision, expected result, and safe alternatives without
  requiring the owner to open artifacts. Focused validation passed. Fresh
  independent review of implementation commit `b8103ad` verified both routes
  against the corrected plan and closed R1 with no remaining action.

## Review correction R2: core instructions are not clear enough for an owner

- **Severity:** Blocking.
- **Affected requirements and paths:** Plain-language owner control and shared
  rule ownership in `governed-work`; completion qualification in
  `change-completion`; evidence-plan presentation in `change-initiation`; and
  the documentation quality required across
  `.openspec-kit/GOVERNANCE.md`,
  `.openspec-kit/standards/change-boundaries.md`,
  `.openspec-kit/standards/operations-and-handoffs.md`,
  `.openspec-kit/standards/roadmaps.md`,
  `.openspec-kit/standards/documentation.md`,
  `.openspec-kit/templates/evidence-and-acceptance-plan.md`,
  `.agents/skills/change-complete/SKILL.md`,
  other lifecycle consumers of the same terms,
  `.openspec-kit/README.md`, and the matching planning artifacts and delta
  specifications.
- **Standard:** Governance requires familiar words and immediately useful
  communication. The documentation standard requires concrete examples when a
  rule could be misunderstood and one clear owner for each shared instruction.
- **Evidence:** During guided acceptance, the owner could not understand
  completion guard 6, “matching plan wording,” “repository-governance check,”
  or the roadmap section headed “Classify item entry and successor
  transitions.” The owner also found the README additions unhelpful, asked
  not to mention `acceptance.md` in operations, preferred a readable list
  instead of Markdown tables for the evidence plan, questioned the placement
  of correction guidance in the change-boundary standard, and asked that an
  override disclose the risks of skipped prerequisites before the agent acts.
- **Consequence:** An owner cannot confidently understand which prerequisite
  is missing, what an override skips, why a correction remains in the current
  change, or what a roadmap transition will do. Dense tables and compressed
  policy language also undermine the planned human review walkthrough. HA-2
  and HA-3 cannot honestly continue against this version.
- **Classification:** Outcome-preserving plan and implementation correction.
  The correction keeps the same controls and stable evidence IDs, but rewrites
  them in plain language, presents evidence plans as per-ID lists, and requires
  the agent to state any known risk before honoring an explicit override. Risk
  disclosure must not introduce a second confirmation after the owner has
  already given an exact override.
- **Disposition:** Route one combined correction through embedded
  `change-update` and execution. Keep correction-versus-new-change guidance in
  the change-boundary standard, but limit it to that boundary decision and use
  clearer headings and examples. Remove the `acceptance.md` reference from
  operations, strengthen the canonical writing rules in the documentation
  standard, update all affected consumers and planning records consistently,
  re-run the relevant evidence, and return for fresh independent review. The
  plan and implementation corrections are complete and focused validation
  passed. Fresh independent review of implementation commit `5baf9d3` verified
  the corrected result and closed R2 with no remaining action. HA-1 remains
  honestly `waived`; HA-2 and HA-3 are ready for the owner's post-review
  decision.

## Review correction R3: acceptance should open with useful combined context

- **Severity:** Blocking.
- **Affected requirement and paths:** `change-review` — Post-review human
  acceptance and completion invitation; `proposal.md`, `design.md`,
  `tasks.md`, `specs/change-review/spec.md`, and
  `.agents/skills/change-review/SKILL.md`.
- **Standard:** Testing and evidence requires proportionate acceptance.
  Documentation requires owner-facing instructions to start with the purpose,
  evidence, and next decision rather than making the owner reconstruct hidden
  context.
- **Evidence:** After the fresh review pass at `5baf9d3`, review listed only
  the names of HA-2 and HA-3 and asked the owner to choose guided or combined
  handling. The owner requested that future reviews first show all outstanding
  checks with concise high-level details, then let the owner answer them
  together or ask for guided help.
- **Consequence:** The current route-selection turn delays the useful
  acceptance context and does not guarantee that an owner sees what remains
  before choosing how to proceed.
- **Classification:** Outcome-preserving plan and implementation correction.
  The correction changes only the default presentation order and preserves
  every acceptance claim, result, evidence obligation, and completion guard.
- **Disposition:** The owner's exact request authorizes a bounded
  plan-and-remediate correction. Reconcile the four planning artifacts, update
  only `.agents/skills/change-review/SKILL.md`, run focused validation, and
  return for fresh independent review. The plan and skill correction are
  complete and focused validation passed. The owner explicitly waived fresh
  independent review of R3 after being told that a separate reviewer might
  catch a subtle plan, skill, or usability defect. R3 is closed with its
  review prerequisite recorded as `waived`, not `passed`. HA-1 remains
  `waived`, HA-3 is `passed`, and HA-2 remains pending guided verification.
