# Review findings

## Feedback Item 1: README explanation is too large and misplaced

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** The independent-plan-review explanation occupies too much of
  the normal workflow section. A small owner-facing explanation under “What
  owners should expect” should be sufficient.
- **Evidence and assessment:** `.openspec-kit/README.md` lines 66–95 add about
  thirty lines before the governed-skill index. The approved proposal called
  for one concise update, and the documentation standard says a README is an
  orientation surface rather than a complete manual. The shared standard and
  skills already own the detail.
- **Disposition and correction route:** Accept. Implementation-only
  documentation remediation against the adequate plan: replace the passage
  with a short owner-facing paragraph under “What owners should expect” that
  explains proportional review, distinguishes `plan-review.md` from
  post-execution review, and links to the shared standard.
- **Status:** Open.
- **Remaining condition:** Apply the bounded README correction and repeat
  documentation and link checks.

## Feedback Item 2: Exploration should precede review in the shared standard

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** Exploration forms the planning result before independent
  review challenges it, so the standard should present those methods in
  chronological order.
- **Evidence and assessment:** `.openspec-kit/standards/planning-and-exploration.md`
  starts independent review at line 8 and places the reserved “Explore before
  planning” section at line 227. The approved design says the methods have
  different timing and that later work will fill the exploration method. The
  current order works against that timing and will become more confusing when
  the reserved section is implemented.
- **Disposition and correction route:** Accept. Implementation-only
  remediation: put the exploration section before independent review. Until
  the separate exploration change fills it, keep only the minimum truthful
  placeholder or omit the empty section if the later change can add it
  cleanly.
- **Status:** Open.
- **Remaining condition:** Reorder the standard without pre-implementing the
  separately planned exploration behavior.

## Feedback Item 3: The recommended classification is too abstract

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** “A fresh challenge has material expected value” does not say
  what is being challenged or what useful result is expected.
- **Evidence and assessment:** The `Recommended` paragraph in
  `.openspec-kit/standards/planning-and-exploration.md` names examples
  afterward, but its controlling sentence relies on the abstract phrase
  “fresh challenge.” A reader should not need to infer that the reviewer is
  challenging assumptions, alternatives, scope, complexity, feasibility, and
  proof.
- **Disposition and correction route:** Accept. Implementation-only wording
  remediation: say that review is recommended when an independent reviewer
  has a meaningful chance of finding an overlooked alternative, unsupported
  assumption, unnecessary complexity, scope mistake, or proof gap even though
  none could cause the elevated consequences that make review required.
- **Status:** Open.
- **Remaining condition:** Replace the abstract sentence and retain concise
  examples.

## Feedback Item 4: Reviewer selection and fresh-task persistence are not clear

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** Reviewer selection and unavailable-isolation handling are
  linked, and the manual fresh-task route does not explain how review output
  becomes durable `plan-review.md` content.
- **Evidence and assessment:** Reviewer selection appears at lines 114–126 of
  the shared standard, while unavailable-isolation behavior appears at lines
  198–225 after findings, re-review, and record rules. The standard says a
  fresh task receives a prompt, but it does not directly distinguish a fresh
  invocation of the owning skill—which can persist findings and dispositions—
  from a pure read-only reviewer whose output remains only in conversation.
- **Disposition and correction route:** Accept. Implementation-only
  remediation. Keep the concerns sequential rather than merging them:
  identify the reviewer, immediately handle availability, then conduct and
  record review. State the two persistence routes explicitly. The normal
  fallback invokes the owning skill in a fresh task; that agent forms findings
  before edits and then writes `plan-review.md`. A pure read-only reviewer
  cannot save the record, so its result must be supplied back to the owning
  workflow.
- **Status:** Open.
- **Remaining condition:** Clarify the shared concept and keep each skill’s
  exact checkpoint, write, approval, and return behavior in that skill.

## Feedback Item 5: The standard and consumer skills duplicate responsibilities

- **Source and checkpoint:** Owner feedback after execution checkpoint
  `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** The shared standard should own criteria, content, rationale,
  and requirements. The three skills should retain only procedure and should
  not repeat the standard.
- **Evidence and assessment:** The approved design explicitly assigns the
  common rubric to the standard and limits consumers to phase-specific timing,
  inputs, record locations, authority, and stops. Instead:
  `.agents/skills/change-initiate/SKILL.md` lines 228–273 repeat
  classification dimensions, packet contents, reviewer rules, records,
  invalidation, and fallback; `.agents/skills/roadmap-develop/SKILL.md` lines
  103–143 repeat required triggers, packet contents, challenge dimensions,
  reviewer rules, reconciliation, record placement, and fallback; and
  `.agents/skills/change-update/SKILL.md` lines 97–126 repeat packet,
  invalidation, reviewer, and fallback rules. The execution evidence also
  incorrectly states that focused inspection found no duplicated consumer
  rubric.
- **Disposition and correction route:** Accept. Blocking documentation and
  design-conformance defect. Implementation-only remediation against the
  adequate plan:
  - keep classification, common packet fields, challenge dimensions, reviewer
    qualifications, finding/verdict taxonomy, invalidation principles, and
    generic fresh-task prompt requirements in the standard;
  - keep only timing, workflow-specific packet additions, record location,
    owner authority, checkpoint behavior, and return/stop behavior in each
    skill; and
  - correct the inaccurate execution-evidence statement after remediation.
- **Status:** Open.
- **Remaining condition:** Streamline all three skills, re-read the complete
  standard/skill responsibility map, and repeat strict validation,
  fresh-reader, link, distribution, and diff checks.

## Feedback Item 6: The standard should own one reviewer-availability decision gate

- **Source and checkpoint:** Additional owner feedback during independent
  review of checkpoint `266ba7cbcdb778526cd14bfdb1a9bd0e722f3254`.
- **Feedback:** The standard can own the choice between launching an isolated
  subagent and returning a user-started fresh-task continuation, provided the
  instructions are directive and apply regardless of which workflow invokes
  review.
- **Evidence and assessment:** This clarifies the correct boundary between
  Feedback Items 4 and 5. Reviewer availability, truthful independence,
  required-versus-recommended behavior, prompt completeness, and the rule to
  form findings before edits are common method. The exact checkpointed state,
  permitted support-record write, owner-approval boundary, and return target
  vary by workflow.
- **Disposition and correction route:** Accept. The shared standard should
  state one ordered decision gate:
  1. classify the completed planning result;
  2. determine whether a context-isolated reviewer is available;
  3. when available, launch one read-only reviewer with the bounded packet;
  4. when unavailable and review is required, prevent readiness, preserve
     resumable state, and return a complete fresh-task prompt;
  5. when unavailable and review is recommended, offer fresh-task review or
     proceeding with review recorded as declined;
  6. in the fresh task, invoke the owning workflow, reconstruct the named
     packet, form findings before any edit, and then let that workflow persist
     and disposition them; and
  7. never count same-context self-review as independent.

  Each consumer skill should define only what resumable state it preserves,
  where it records the result, which writes and approvals it owns, and where
  control returns.
- **Status:** Open.
- **Remaining condition:** Implement the common decision gate once in the
  standard and reduce each skill to its workflow-specific adapter.

## Review result

- **Overall result:** Does not pass.
- **Reason:** Feedback Item 5 is a material violation of the approved
  responsibility map and documentation anti-duplication rule. Feedback Items
  1–4 and 6 are actionable clarity, organization, and workflow-persistence
  defects or refinements.
- **Recommended route:** Implement now through bounded remediation of the
  standard, README, three consumer skills, evidence statement, and any
  planning wording that must remain accurate. Then run a fresh independent
  re-check of these five items and the directly affected documentation and
  workflow surfaces.
