## Context

The shared planning standard currently specifies the semantic fields required before protected roadmap or plan writes, while individual Governance Kit skills apply that rule at different lifecycle boundaries. Recent use shows that agents can satisfy the field list by emitting a long, repetitive form that is technically complete but poorly suited to the owner's actual decision. Improvement Capture consumes the related durable-content rule, and Review Stage 2 prepares protected-meaning corrections before Change Update performs them.

The canonical pre-mutation state declaration and final governance footer report the governed frame. They are adjacent communication controls but are not the owner's explanation of proposed protected meaning.

## Goals / Non-Goals

**Goals:**

- Make informed owner understanding and agreement the confirmation's primary observable outcome.
- Preserve every material semantic and authority safeguard while allowing presentation to adapt naturally.
- Put correction explanation at the Review Stage 2 decision boundary and avoid redundant Update briefings under complete inherited authority.
- Keep the authorization summary short and consistent without hiding decision substance in metadata.
- Provide testable behavioral contracts without freezing exact prose.

**Non-Goals:**

- Redesign OpenSpec artifact templates or require confirmations to resemble them.
- Remove, weaken, or merge the canonical governance declaration or final footer.
- Change lifecycle authority, mutation admission, review routing, checkpoint, or external-effect rules.
- Add a renderer, schema, structured message format, model-specific prompt, or new workflow abstraction.
- Rewrite unrelated review, handoff, or documentation presentation.

## Decisions

### 1. Specify semantic completeness and decision usability, not a rendering template

The planning standard will define two simultaneous obligations: all applicable material meaning must be present, and the result must be organized so this owner can understand the decision. Skills will describe lifecycle-specific emphasis as examples or responsibilities, not fixed output shapes.

The implementation should instruct agents to infer appropriate depth from user familiarity and from complexity, novelty, uncertainty, risk, consequence, and credible alternatives. It should explicitly allow prose, lists, sections, comparisons, or mixed presentation. A simple case can be brief; a complex case cannot use brevity to omit consequential content.

Alternative considered: create one template per workflow. Rejected because it would reproduce the current rigidity at a more granular level and would encourage template completion over user understanding.

### 2. Use a compact, state-aware authorization footer as a summary layer

Every applicable confirmation will end with the same small set of metadata concepts: scope, authority, intended mutation surfaces, excluded authority, and sequence. A sequence awaiting the confirmation will be labeled `Requested sequence`; `Authorized sequence` is reserved for exact earlier Direction or the preserved post-confirmation record. The contract will require consistent ordering but will not make the footer the authoritative home for detailed meaning. Paths, risks, exclusions, or uncertainty stay in the body whenever summary compression would impair understanding.

Alternative considered: eliminate standardized metadata entirely. Rejected because the exact authorization boundary benefits from predictable scanning and durable comparison with the preserved confirmation source.

### 3. Let the decision owner control lifecycle-specific emphasis

- Roadmap Develop emphasizes objective, sequence, dependencies, boundaries, and next usable states.
- Change Initiate emphasizes the problem, explored direction, important design decisions, proposed outcome, boundaries, and acceptance approach.
- Improvement Capture emphasizes evidence and limitations, options, recommendation, value, ownership, roadmap fit, and advisory status.
- Review Stage 2 explains each proposed protected-meaning correction concretely, including changed and preserved surfaces and the route it seeks to authorize.
- Change Update validates and consumes the exact correction packet and confirmation. An incomplete review-origin packet fails admission and returns to Review Stage 2 or Governance requalification without an Update-owned briefing. Update presents confirmation only when an exact direct Governance route designates it as the presenter.

Alternative considered: require every mutation owner to issue its own briefing or let Update reconstruct an incomplete review packet. Rejected because Update normally begins only after the presiding review or Governance has qualified exact mutation authority; repetition adds friction, while reconstruction would let the wrong lifecycle owner make the decision.

### 4. Keep state reporting independent from meaning confirmation

Governance's point-form pre-mutation declaration and final footer retain their existing fields and authority semantics. Standards and skills will distinguish them explicitly from the adaptive explanation. Focused implementation review will check adjacent output for unnecessary duplication, but any refinement must preserve the declaration's complete approved-scope and checkpoint facts.

Alternative considered: replace the canonical declaration with the confirmation footer. Rejected because the declaration applies to state-changing work beyond protected-planning confirmations and serves a separate frame-establishment purpose.

### 5. Test stable semantic behavior rather than exact wording

Focused tests will inspect the standards and skill contracts for required adaptive criteria, completeness safeguards, ownership boundaries, and Update non-repetition/fallback behavior. Representative scenarios will cover concise and complex initiation, evidence-led Improvement Capture, review correction previews, complete inherited Update authority, and incomplete-authority stops. Tests must not assert whole messages, mandatory headings, or fixed lengths.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Adaptive protected-meaning confirmation contract | Agents maintaining or using governed planning need one canonical decision-usability and completeness rule | `.openspec-kit/standards/planning-and-exploration.md` | UPDATE | Thin links and responsibilities in affected `osgk-*` skills; accepted specs | Focused contract test plus manual comparison of simple and complex representative outputs |
| Review-owned correction preview and Update inherited authority | Agents presiding over Review or applying a correction need to know where confirmation occurs, when repetition is prohibited, and where defective authority returns | `.openspec-kit/standards/review-and-response.md`, `.agents/skills/osgk-plan-review/SKILL.md`, `.agents/skills/osgk-change-review/SKILL.md`, `.agents/skills/osgk-change-update/SKILL.md` | UPDATE | Change Initiate and Roadmap Develop references where needed | Focused scenarios prove review preview, inherited authority, review/Governance return on incomplete packets, and exact direct-route presentation |
| Natural advisory capture confirmation | Improvement Capture users and agents need evidence-led confirmation without an artifact-template recital | `.agents/skills/osgk-improvement-capture/SKILL.md`, `.openspec-kit/docs/improvement-proposals.md` | UPDATE | Proposal template remains unchanged; accepted `improvement-reporting` spec | Contract checks and one owner-visible representative confirmation |
| Separation from governance declarations | Agents need to preserve frame reporting without using it as the confirmation's prose structure | `.openspec-kit/GOVERNANCE.md` only if implementation inspection finds clarification necessary | UPDATE or NONE after inspection | Managed `AGENTS.md` block only if its existing kernel wording becomes inaccurate | Existing governance synchronization tests and focused declaration/confirmation distinction check |

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Adaptive confirmation contracts preserve complete meaning without fixed presentation

- **Check:** Run focused Governance Kit contract tests over the planning standard, affected skills, and accepted-spec deltas, then run the repository's relevant documentation and feature-policy tests.
- **Expected result:** The contracts require user-responsive structure and sufficient detail, retain every material meaning and authority category, and do not require artifact-template correspondence, fixed headings, exact prose, or a universal length.

#### Automated Evidence 2: Review and Update have nonredundant confirmation ownership

- **Check:** Exercise focused fixtures for Review Stage 2 correction previews, Update with complete inherited authority, direct or incomplete authority, and changed sequence.
- **Expected result:** Review presents the decision when owner confirmation is needed; Update proceeds without repetition under exact inherited authority, returns incomplete review-origin packets without briefing, and presents confirmation only under an exact direct Governance route that designates it.

#### Automated Evidence 3: Distributed guidance remains coherent

- **Check:** Run strict OpenSpec validation, documentation/link checks, managed-block/distribution tests, the full relevant Node test suite, and `git diff --check`.
- **Expected result:** Specs, standards, skills, guidance, and distributed surfaces agree; existing declaration, footer, authority, and lifecycle contracts remain intact.

### Human Acceptance

#### Human Acceptance 1: Confirmations are easy to understand and decision-ready

- **Observation or decision:** Compare representative simple initiation, complex initiation, Improvement Capture, and review-correction confirmation messages and decide whether each naturally matches the user's likely intent while explaining all material meaning and consequences.
- **Expected result:** Each message can be understood and confidently confirmed or corrected without reading an administrative field dump or a proposed artifact file.
- **Timing:** After independent review

#### Human Acceptance 2: Metadata supports rather than dominates the decision

- **Observation or decision:** Inspect the representative confirmation footers together with their conversational bodies.
- **Expected result:** Scope, authority, mutation surfaces, exclusions, and sequence are easy to scan, while evidence, trade-offs, uncertainty, and consequences remain clearly explained in the body where needed.
- **Timing:** After independent review

## Risks / Trade-offs

- **[Adaptive language could permit omission under the banner of concision]** → Keep an explicit semantic completeness contract and test both simple and complex cases.
- **[Tests could recreate a hidden template through exact-string assertions]** → Test required concepts and prohibited rigidity, not whole messages, headings, or fixed length.
- **[The metadata footer could become another long form]** → Limit it to five authorization concepts and require material explanation to remain in the body.
- **[Confirmation and state declaration can still feel repetitive]** → Clarify their distinct purposes and inspect adjacent representative output, while preserving the declaration's independent authority evidence.
- **[Inferring user expectations is imperfect]** → Require correction-friendly language and sufficient consequence coverage; adaptation changes presentation, not the protected semantic minimum.

## Migration Plan

Update the canonical standards first, then align lifecycle skills and user guidance, add focused tests, and reconcile accepted delta specs. Existing durable confirmations and historical records remain unchanged. If validation exposes ambiguity or loss of an authority safeguard, revert the affected contract changes within the change rather than introducing a compatibility mode.
