## Context

Two escalations in `make-governed-execution-incremental` came from recovery terms, not from the executor. A1 froze "fixture content" and paired no repair with setup failures. When the source guard rejected non-canonical `origin` metadata, and when the fixture lacked its `.openspec.yaml` marker, the only compliant action was to stop and ask the owner. Neither repair would have changed what the paid sessions proved.

The kit pushes authors toward that shape in two places in `.openspec-kit/standards/testing-and-evidence.md`, "5. Recover only within approved limits":

- "the plan must pair each named failure with the one repair allowed for that failure", which makes every unforeseen setup slip an undeclared repair; and
- the stop condition "the proposed repair is not the exact repair paired with that failure", which escalates any such slip.

No rule tells an author which parts of a setup the proof depends on. Without one, freezing the whole setup is the only safe choice. Change Initiate's proof-planning line and Plan Review's recovery check both point only at the experiment method, so neither prompts the distinction for ordinary paid or external proof grants.

## Goals / Non-Goals

**Goals:**

- One canonical rule that separates proof-neutral setup repairs from repairs that touch the proof, placed next to the Proof Method Gate.
- Revise the two finite-recovery passages that cause the escalation, so that they defer to the rule instead of contradicting it.
- Point Change Initiate's drafting and Plan Review's recovery check at the rule.

**Non-Goals:**

- No change to the approval of paid or external effects, and no retries beyond what a grant allows.
- No edit to the Execute skill or `change-execution`; item 5 (`make-governed-execution-incremental`) owns those.
- No retry counter, registry, fixture, paid session, new test or roadmap effect.

## Decisions

1. **The rule lives in the testing standard, as a subsection after the Proof Method Gate.** Paid or external proof grants are not always controlled experiments, so the rule cannot live only in the experiment method. Placing it in "Select the least elaborate faithful method", the same section as the gate, keeps it next to where proof methods and their machinery are chosen. *Alternative rejected:* putting it only in §5, which applies only to experiments, would leave the A1-style grants uncovered.
2. **One new subsection, plus two passages revised in place.** Following owner condition 1, the escalating text in §5 is replaced rather than left in place with an exception. The canonical rule has no existing text to revise, so it is the only addition. It is short and defines the term the revised passages use.
3. **The proof-neutral class is a declared repair.** Recording the class in the grant keeps `experiment-readiness` ("uses an undeclared failure or repair" ends the envelope) and `plan-review` (every recovery path is bounded) true without editing them. The repair still spends only retries the grant allows, and for experiments it still creates a new setup identity.
4. **A known cause is required.** An unknown cause still escalates, in both the new rule and §5's existing stop list, so a guess cannot pass as a setup fix.
5. **Skills link rather than restate.** Each skill gets a single revised passage that names the trigger and links to the rule, following the existing "link instead of duplicating" pattern.
6. **`planning-and-exploration.md`'s effects paragraph is not edited.** Its "List foreseeable external effects … limits, safeguards and stop conditions" does not cause freezing. It is also outside the confirmed surfaces. Change Initiate's revised line reaches authors at the same point.

## Exact edits

Each diff is against `f823d6833086b12053fe40292b31154a614cc341`. Execute applies them byte for byte. Wording changes need a return to planning.

### E1. `.openspec-kit/standards/testing-and-evidence.md`: add the canonical rule after the Proof Method Gate

```diff
 Ordinary focused tests do not require this expanded explanation, and the gate
 is not a new artifact or lifecycle phase.
 
+### Separate proof-neutral setup repairs from proof changes
+
+When a plan grants paid or external proof effects, such as paid model
+sessions, its recovery terms name what the proof holds fixed: the claim, the
+behavior under test, the prompts or inputs, the code or skill under test, the
+model or tools, the effect targets and limits, and the success and failure
+conditions. Do not freeze setup that the proof does not test, such as all
+fixture content, merely to protect the proof. The terms then separate two
+kinds of repair:
+
+- A **proof-neutral setup repair** has a known cause and leaves every fixed
+  item unchanged. Examples are a missing repository marker in a fixture, or
+  non-canonical remote metadata that a guard rejects before the proof-bearing
+  action. Execute makes the repair without another owner decision. Before
+  spending a retry that the grant already permits, it rechecks the setup,
+  records the repair and its reason, and keeps the invalid run unchanged.
+- **Every other repair touches the proof.** This includes a repair that
+  changes a fixed item, responds to an observed result, has an unknown cause,
+  or needs more runs, spend or effects than the grant allows. Stop before
+  another attempt and ask the owner.
+
+A proof-neutral repair never adds retries, runs or spend. For a controlled
+experiment, it is a declared repair under [finite
+recovery](#5-recover-only-within-approved-limits) and creates a new setup
+identity.
+
 ### Reset proof work when it stops advancing the parent decision
```

### E2. `.openspec-kit/standards/testing-and-evidence.md`: replace the one-repair pairing in "5. Recover only within approved limits"

```diff
 The reviewed plan may allow no retry or a small number of technical retries. If
 it allows none, stop after a failed generation. Do not repair or send it again.
-If it allows a retry, the plan must pair each named failure with the one repair
-allowed for that failure. It must also state:
+If it allows a retry, the plan must pair each named failure with the repair
+allowed for that failure. It may also declare [proof-neutral setup
+repairs](#separate-proof-neutral-setup-repairs-from-proof-changes) for setup
+failures with a known cause; that class is a declared repair. The plan must
+also state:
```

### E3. `.openspec-kit/standards/testing-and-evidence.md`: tighten the exact-pairing stop condition in the same section

```diff
 - the cause is unknown;
-- the proposed repair is not the exact repair paired with that failure;
+- the proposed repair is neither the exact repair paired with that failure nor
+  a proof-neutral setup repair that the plan declares;
 - privacy, permission, or safety failed;
```

### E4. `.agents/skills/osgk-change-initiate/SKILL.md`: revise the proof-planning line in "Create the OpenSpec plan", step 3

```diff
    Apply the canonical [evidence-method selection and conditional Proof Method
    Gate](../../../.openspec-kit/standards/testing-and-evidence.md#select-the-least-elaborate-faithful-method)
-   when planning material proof machinery. Only when that gate selects a
-   controlled scored experiment, link to and apply the shared
+   when planning material proof machinery. When the plan grants paid or
+   external proof effects, write recovery terms that separate [proof-neutral
+   setup repairs](../../../.openspec-kit/standards/testing-and-evidence.md#separate-proof-neutral-setup-repairs-from-proof-changes)
+   from repairs that touch the proof, instead of freezing the whole setup.
+   Only when that gate selects a controlled scored experiment, link to and
+   apply the shared
    [experiment-readiness method](../../../.openspec-kit/standards/testing-and-evidence.md#prepare-a-worthwhile-experiment).
    Record only Initiate's local planning trigger and consequence; link instead
-   of duplicating either canonical method.
+   of duplicating any canonical method.
```

### E5. `.agents/skills/osgk-plan-review/SKILL.md`: revise the recovery check in Stage 1

```diff
    When the plan includes an experiment, find every path that can try again
    after failure or invalidity and apply the shared [finite-recovery
    rule](../../../.openspec-kit/standards/testing-and-evidence.md#5-recover-only-within-approved-limits).
-   The experiment may instead make the failure terminal and allow no recovery.
+   When the plan grants paid or external proof effects, check that its recovery
+   terms separate [proof-neutral setup
+   repairs](../../../.openspec-kit/standards/testing-and-evidence.md#separate-proof-neutral-setup-repairs-from-proof-changes)
+   from repairs that touch the proof, and do not freeze setup the proof does
+   not test. Either kind of plan may instead make the failure terminal and
+   allow no recovery.
```

## Incident check (planned for Automated Evidence 3)

| Case | Fixed items changed? | Cause known? | Result under E1–E3 |
| --- | --- | --- | --- |
| Source guard rejects non-canonical `origin` metadata | No; remote metadata is setup the proof does not test | Yes | Proof-neutral: repair, recheck, record, keep the invalid run, then spend a permitted retry |
| Fixture lacks `.openspec.yaml` marker | No; the marker is repository shape, not the behavior under test | Yes | Proof-neutral: same |
| Rewording the session prompt or editing the skill under test to get past a failure | Yes | — | Touches the proof: stop and ask the owner |

## Accepted-spec reconciliation

- `change-initiation`: adds "Proof grants separate proof-neutral setup repairs from proof changes". "Plans name anticipated effects and cross-host steps" stays compatible: it still requires limits and stop conditions and still grants no permission. "Experiment plans explain how trustworthy evidence will be produced" and "Material proof machinery passes a conditional planning gate" also stay compatible. The gate's record list is unchanged.
- `plan-review`: unchanged and compatible. "Every recovery path is prohibited or bounded by the finite-recovery envelope" and "Finite recovery plans are challenged in full" still hold, because the proof-neutral class is declared, bounded by the grant's retries, and challenged like any declared repair. E5 is a skill-level check that this requirement already implies.
- `experiment-readiness`: unchanged and compatible. Its envelope ends on an "undeclared failure or repair", and the class is declared. Its stop for a repair that changes a claim, measure, comparison, permission or material risk matches E1's "touches the proof".
- `change-execution`: unchanged and compatible. Execute acts within a grant's recovery terms. Its existing escalation for new external effects and unresolved permission is preserved by E1. Item 5 owns any Execute wording.

## Risks / Trade-offs

- An executor could call a proof-changing repair "setup". *Mitigation:* the fixed-item list is explicit, a known cause is required, the record and the invalid run are kept for review, and Plan Review checks the terms.
- Authors may still over-freeze. *Mitigation:* E1 tells them directly not to, and E4 and E5 apply that at drafting and at review.
- Item 5 may change Execute's correction boundary in review. *Mitigation:* this change touches no Execute surface. Reconcile then if needed.

## Documentation Plan

The edited standard and skills are the documentation: E1–E3 in `.openspec-kit/standards/testing-and-evidence.md`, E4 in `.agents/skills/osgk-change-initiate/SKILL.md`, and E5 in `.agents/skills/osgk-plan-review/SKILL.md`. Task group 1 covers E1–E3 and group 2 covers E4–E5. No other documents change.

## Open Questions

None.
