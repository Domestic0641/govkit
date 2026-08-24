## Context

The Governance Kit already has general clear-writing rules, an in-context
editorial pass, and conditional Fresh Reader review. It also explains protected
planning meaning conversationally before the first write. The observed failure
occurred after that confirmation: the durable artifacts were complete and
valid, but their owner still needed a separate translation.

The implementation must close that narrow gap without building a second
writing system. It must also avoid overlapping execution with the active
`establish-experiment-readiness-and-resilient-recovery` change, which plans to
edit the same lifecycle skills.

This design uses five Governance Kit terms:

- **Protected planning meaning:** an approved plan's consequential decisions
  and boundaries, which wording edits must not silently change.
- **Canonical owner:** the one document that contains a rule's complete
  explanation.
- **Thin lifecycle consumer:** a skill that states only when it uses a shared
  rule and what it does with the result.
- **Fresh Reader:** an optional isolated check of whether selected
  documentation can be understood without the author's context.
- **Generated OpenSpec integration:** upstream-created `openspec-*` skills that
  this Kit uses but does not customize as Governance Kit workflow code.

Here is the practical transformation this change protects:

> **Before:** “The wrapper consumer SHALL disposition material semantic
> opacity through the canonical protected-meaning route.”
>
> **After:** “Before Plan Review approves a plan, it checks whether the owner
> can explain the result and important limits. If clearer wording might change
> an approved decision, the plan returns through Change Update instead of being
> silently rewritten.”

The second version preserves the technical boundary but makes the actor,
decision, and next step visible.

## Goals / Non-Goals

**Goals:**

- Give owner-readable planning prose one canonical behavioral owner.
- Make Change Initiate apply that rule before handoff.
- Make Plan Review detect evidence-backed comprehension failures.
- Prove that the rule accepts necessary technical language and scales down for
  minor work.

**Non-Goals:**

- A universal plan template, controlled vocabulary, readability score, prose
  linter, or automatic rewrite.
- A new review phase or mandatory Fresh Reader dispatch.
- Changes to upstream-generated `openspec-*` skills.
- Rewriting existing plans or general Governance Kit documentation.

## Decisions

### 1. Put the complete rule in the documentation standard

`.openspec-kit/standards/documentation.md` already owns clear writing,
information order, canonical rule ownership, the in-context editorial pass,
and conditional Fresh Reader use. It will gain one focused subsection for
protected planning artifacts.

The rule will explain five observable practices: practical framing before
machinery, definition before reliance, examples when abstraction hides
meaning, visible owner decisions, and one canonical owner for safeguards. The
practices apply only when they materially help comprehension.

**Alternative considered:** Put the full rule in planning or review guidance.
That would duplicate documentation ownership and encourage lifecycle consumers
to grow separate writing methods.

### 2. Reuse Change Initiate's existing hook and keep Plan Review thin

`osgk-change-initiate` already applies the documentation standard's in-context
writing step before handoff. Implementation will verify that the new rule sits
on that path. It may make the smallest link correction only if the existing
hook does not reach the rule; it will not add another local writing duty.

`osgk-plan-review` will assess the result during its existing material
assessment and writing-evaluation route. Its thin change will state only the
review timing, evidence threshold, and Change Update route.

**Alternative considered:** Add a new wrapper skill or writing-review phase.
That would add ceremony and another authority boundary without addressing a
distinct lifecycle result.

### 3. Judge observable meaning, not vocabulary

A defect needs either an observable comprehension failure or a violated shared
rule. Necessary technical language remains acceptable when it is defined and
connected to the owner's decision. Readability formulas and banned words are
not evidence that governed meaning is understood.

**Alternative considered:** Add automated readability thresholds. They are
repeatable but weakly related to technical comprehension and invite superficial
rewriting.

### 4. Use paired fixtures and structural tests

Focused fixtures will include:

- a formally complete but opaque plan;
- an understandable plan that still uses necessary technical language; and
- a small clear edit that needs no expanded explanation.

Tests will verify rule ownership, short lifecycle references, fixture
classification, and the absence of scoring, vocabulary bans, generated-skill
edits, or mandatory isolated review. They will not claim to execute an agent
workflow or prove human comprehension. Full-project tests will check
integration; delivery review and Human Acceptance 1 will supply the practical
reader evidence.

**Alternative considered:** Assert exact English phrases everywhere. That
would protect wording rather than behavior and make future editing harder.

### 5. Sequence execution after the active overlapping change

Planning can finish now, but Change Execute must recheck that
`establish-experiment-readiness-and-resilient-recovery` is complete before
editing shared lifecycle skills. If that change alters the relevant context,
execution will integrate against its accepted result without expanding this
plan. A material conflict returns through Change Update and Plan Review.

## Risks / Trade-offs

- **Owner comprehension is partly judgment-based** → Require a concrete
  misunderstanding or violated rule and include adjacent positive and negative
  fixtures.
- **Authors may add verbose explanations to appear compliant** → Make the rule
  proportional and preserve one canonical owner for detailed safeguards.
- **Simplification may accidentally change protected meaning** → Permit
  wording-only correction in context and use the existing confirmation route
  for any possible meaning change.
- **The active overlapping change may alter target text first** → Gate
  execution on its completion and re-read the accepted surfaces before editing.

## Migration Plan

1. Wait for the overlapping experiment-readiness change to complete.
2. Add the canonical planning-artifact rule to the documentation standard.
3. Add thin duties to Change Initiate and Plan Review.
4. Add focused fixtures and tests, then run the full validation suite.
5. Do not retroactively rewrite existing plans; apply the rule to new or
   materially revised protected plans after installation.

Rollback is a normal revert of the standards, skill, fixture, and test changes.
No stored data, external service, or installed-project migration is involved.

## Documentation Plan

| Scope | Audience and lasting need | Location and action | Relationships | Proof |
| --- | --- | --- | --- | --- |
| Complete owner-readability rule | Agents authoring or reviewing substantial protected plans need one durable method | `UPDATE` `.openspec-kit/standards/documentation.md` | Keep this as the canonical owner and link lifecycle consumers to it | Structural owner/link tests and fixture classification |
| Change Initiate use | Planning agents need to apply the shared rule before handoff | `NONE` for its existing duty unless link inspection proves a gap; then the smallest `UPDATE` to `.agents/skills/osgk-change-initiate/SKILL.md` | Do not restate the method; the source skill is already inside the declared distribution payload | Focused lifecycle and distribution-projection tests |
| Plan Review use | Review agents need the evidence threshold and correction route | `UPDATE` `.agents/skills/osgk-plan-review/SKILL.md` | State only the local check and link to the canonical rule; the source skill is already inside the declared distribution payload | Focused lifecycle and distribution-projection tests |
| Generated `openspec-*` integration | Maintainers need its ownership boundary preserved | `NONE`; generated skills are not Governance Kit workflow code | Existing integration guide remains authoritative | Prohibited-path assertion and existing integration tests |
| Separate human guide | No lasting audience need is established for another explanation | `NONE` | The agent-facing standard is sufficient; reconsider only if delivery evidence disproves that | Documentation-neighborhood inspection |
| Evidence record | Reviewers and the owner need commands, results, limitations, and pending acceptance | `ADD` the change-local `evidence.md` during execution | Reference Automated Evidence 1–3 and Human Acceptance 1 | Change Review inspection |
