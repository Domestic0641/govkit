## Context

The shared documentation standard currently defines the Fresh Reader rubric and packet, while `manage-documentation` and governed execution require reader use. The accepted requirements make that use effectively unconditional for substantial assessment and substantive writing. Existing profile selection already fixes Codex Fresh Reader dispatch at Terra/low and should remain unchanged.

The linked improvement evidence found value in isolated comprehension checks but also substantial false positives, missed defects under restricted context, and repeated-check cost. See `proposal.md` for the authorized outcome and boundaries.

## Goals / Non-Goals

**Goals:**

- Make one same-context editorial pass the routine first writing-quality control.
- Give assessment and execution one shared, observable dispatch and rerun decision.
- Keep selected reading late, isolated, advisory, and profile-neutral.
- Produce lightweight prospective evidence that can support later evaluation.

**Non-Goals:**

- Redesign lifecycle Stage 1, profile selection, or canonical review ownership.
- Add scoring infrastructure, a benchmark suite, prose linting, or a writing skill.
- Infer reader effectiveness or causal attribution from the existing small study.

## Decisions

### Put dispatch policy in the documentation standard

The documentation standard will own the editorial-first sequence, four dispatch triggers, material rerun criteria, material-finding threshold, and generic evidence fields. Consuming standalone and execution workflows will link to that rule and retain exact stable-packet timing, disposition, correction handling, and evidence locations, preserving the existing profile requirement's ownership boundary.

This keeps one canonical contract. Duplicating trigger lists in every lifecycle skill would invite drift; leaving policy only in `manage-documentation` would not govern execution writing.

### Use a two-step decision: edit in context, then test comprehension when warranted

The governing agent first edits with access to canonical meaning and relationships. It then assesses whether the stable packet meets a trigger or retains unresolved high-risk density. A selected reader tests comprehension without deciding the canonical correction.

Removing Fresh Reader entirely would discard demonstrated useful findings. Keeping unconditional dispatch would retain avoidable cost. Expanding the packet is rejected because the pilot improved recall at the cost of false failures on controls.

### Treat triggers and reruns as evidence-backed decisions

Every assessment or execution record will state whether a reader was dispatched and why. A dispatched check records elapsed effort when the harness exposes it, accepted and rejected findings, overlap with review, and limitations. Reruns require a material change to one named surface rather than any edit.

This is intentionally lightweight Markdown evidence. A new telemetry system or benchmark would exceed the bounded outcome.

### Preserve profile and authority boundaries

The existing shared profile continues to request Terra/low. Passage complexity does not escalate the Fresh Reader. Consequential uncertainty routes to governed review. The reader may demonstrate confusion or a writing-rule violation but cannot decide architecture, ownership, hierarchy, routing, permissions, or governed meaning.

Changing the model in the same change would confound workflow evaluation. A later representative comparison can consider profile changes after this workflow accumulates prospective evidence.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Shared editorial-first dispatch and rerun contract | Agents authoring or assessing durable guidance need one canonical decision rule | `.openspec-kit/standards/documentation.md`, writing-quality/Fresh Reader section | UPDATE | Documentation-management skill and guide; related review/profile links | Focused search shows one complete canonical trigger/rerun rule, workflow-owned exact timing, and no contradictory unconditional trigger |
| Standalone documentation assessment behavior | Users and agents need predictable assessment, recommendation, and reader behavior | `.agents/skills/osgk-manage-documentation/SKILL.md` and distributable counterpart if distinct | UPDATE | `.openspec-kit/docs/documentation-management.md` | Scenario-based inspection covers dispatch, no-dispatch, material rerun, and fallback |
| Execution documentation evidence | Change agents and reviewers need to know when reading is required and what to record | Relevant `osgk-change-execute` instructions and testing/evidence links | UPDATE | Review guidance only where it currently describes reader evidence | Focused workflow tests and link checks preserve lifecycle ownership |
| Prospective evidence fields | Executors and reviewers need comparable lightweight observations | Existing change `evidence.md` conventions and owning workflow instructions | UPDATE | No new permanent telemetry document | A representative evidence record contains reason, effort if available, dispositions, overlap, rerun reason, and limitations |
| Public orientation | General kit users do not need a new concept or entry point | `README.md` and `docs/README.md` | NONE | Existing documentation-management route remains sufficient | Review confirms no new public entry point is needed |

## Evidence and Acceptance

The stable obligations are defined in `proposal.md` under **Evidence and Acceptance Plan**. Execution must preserve those labels in `evidence.md`, test both dispatch and no-dispatch cases plus material and immaterial reruns, and record limitations rather than claiming that text consistency proves comprehension quality.

## Risks / Trade-offs

- **Trigger wording becomes a new source of ambiguity** → Pair every trigger with representative positive and negative scenarios and keep one canonical list.
- **Conditional dispatch misses a useful independent observation** → Record no-dispatch reasoning and use prospective evidence plus independent review to reconsider the triggers later.
- **Same-context editing silently changes governed meaning** → Preserve lifecycle authority and require governing review for consequential corrections.
- **Evidence collection recreates the avoided overhead** → Use existing Markdown records and only fields available during ordinary work.
- **Old unconditional language survives in a mirror** → Search all distributable and source surfaces and verify distribution synchronization.

## Migration Plan

1. Update the canonical documentation standard and accepted behavior together.
2. Update the standalone documentation and execution consumers to link to the canonical decision rule.
3. Update focused scenarios, tests, and project guidance that encode unconditional behavior.
4. Validate source/distribution synchronization and strict OpenSpec state.
5. Roll back the complete change if conditional routing cannot be made unambiguous; do not retain a mixture of old and new triggers.
