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
  correction. Reconcile the plan so review offers either a guided
  one-requirement-at-a-time walkthrough or a combined response. In guided
  mode, review supplies the claim, artifact-grounded evidence, requested
  observation or decision, expected result, and safe alternatives without
  requiring the owner to open artifacts. After remediation and focused
  validation, return for fresh independent review. R1 remains open until that
  review passes.
