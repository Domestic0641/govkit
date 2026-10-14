## Why

Recovery during execution is too rigid in one place and too open in another.

- **Too rigid.** Plans that grant live or costly runs freeze the whole setup and allow no retries. A setup slip that leaves the result unchanged still goes to the owner. This happened twice in `make-governed-execution-incremental`: the source guard rejected non-canonical `origin` metadata, and a fixture lacked its `.openspec.yaml` marker. The cause is the testing standard's experiment recovery rule. It allows only "the one repair" paired with each named failure and stops on any repair "not the exact repair paired".
- **Too open.** Ordinary correction loops have no firm point at which repeated failure must escalate. Execute's reassessment step can repeat indefinitely, and the testing standard's reset says its signals are "never numeric quotas".
- **Scattered.** Recovery guidance lives in three places that do not agree: Execute step 4, the testing standard's reset, and experiment recovery.

## What Changes

- Add one shared recovery rule in a new **recovery standard**, `.openspec-kit/standards/recovery.md`, with a short **"Recover proportionately"** summary in `.openspec-kit/standards/workflow-rules.md`. It covers every obstacle in authorized work: tests, fixtures, live or external runs, builds, tools and environment errors.
  - Correct freely when the cause is known and the result is unchanged.
  - Give each retry a new, specific reason.
  - Escalate when the same failure returns, or when two corrections leave it at the same point.
  - Prefer fast, iterative checks; confirm a correction quickly before repeating a slow, expensive or risky run.
  - Runs that touch real systems, cost money or take a long time get a default of at most 2 additional attempts per recovery sequence, within run, spend and wall-clock limits. A plan may lower this for a named risk, or raise it when it is justified and approved by the owner.
  - Escalate anything that changes the result, and report usefully when doing so.
  - Plans set permissive, risk-based recovery terms.
- Revise the existing rules in place to link to it:
  - the testing standard's reset and experiment recovery;
  - the planning standard's effects paragraph;
  - Execute step 4 and its effect envelope;
  - the Plan Review skill.
- List the new standard in the kit README and the project documentation index.
- Specs: add one `governed-work` requirement. Modify the related requirements in `change-execution`, `change-initiation` (two), `experiment-readiness`, `change-review` (two) and `plan-review`, and merge Plan Review's two recovery requirements into one.

Exact before/after diffs for every edited passage are in [design.md](design.md#exact-edits).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: adds "Recovery is proportionate and escalates when correction stops working".
- `change-execution`: modifies "Stalled methods are reassessed in the same context" and "Execution qualifies one bounded effect envelope at entry".
- `change-initiation`: modifies "Plans name anticipated effects and cross-host steps" and "Finite recovery envelopes are optional and bounded".
- `experiment-readiness`: modifies "Every repair creates a new checked generation".
- `change-review`: modifies "Change Review states exactly what an experiment proved" and "Recovery successors are verified and historical generations stay immutable", so an authorized known-cause repair without advance pairing is not rejected.
- `plan-review`: modifies "Finite recovery plans are challenged in full and may authorize no recovery" and removes "Every recovery path is prohibited or bounded by the finite-recovery envelope", which is merged into it.

## Impact

- Kit-distributed standards: new `recovery.md`; edited `workflow-rules.md`, `testing-and-evidence.md`, `planning-and-exploration.md`.
- Kit skills: `osgk-change-execute`, `osgk-plan-review`.
- Indexes: `.openspec-kit/README.md`, `docs/README.md`.
- The rule now governs every workflow, not only proof work. Consumers receive it on their next kit upgrade.
- Not changed:
  - which effects need approval;
  - the integrity rules for controlled scored experiments;
  - the managed `AGENTS.md` block and its template;
  - tests, fixtures, tooling and roadmaps.

## Origin and planning authority

- **Roadmap:** standalone, chosen by the owner after disclosure. The change relates to `roadmaps/openspec-and-governed-workflows` item 5, delivered by `make-governed-execution-incremental`, which is now archived and merged into `main`. This change builds on item 5's Execute rules and makes no roadmap writes or links.
- **Origin:** the owner asked whether `make-governed-execution-incremental`'s escalation for a fixture repair was a defect. A READ-ONLY analysis found it was not: A1's recovery terms froze "fixture content" and allowed no setup repair. The owner directed: "Actually route this to Change Initiate immediately."
- **Protected meaning:** first confirmed on 2026-10-14 for a narrower rule, with two binding conditions:
  1. Revise the existing rules rather than only appending to them.
  2. Put exact before/after diffs in `design.md` for owner review.

  The owner then widened the scope in conversation:
  - cover all relevant surfaces, streamlined and aligned with the intended meaning;
  - cover any live test or fixture, not only paid AI sessions;
  - prefer permissive terms to over-strict ones;
  - allow retries when there is a reasonable expectation of success;
  - make loops stop when corrections are not working;
  - apply the rule to tests and to any other obstacle or error in execution;
  - use a single shared rule that the other surfaces link to.
  - consider wall-clock time in retry limits, and prioritize fast, quick iterative fixes over expensive, long, risky loops (amendment after the first replan).

  The owner approved the consolidated meaning with one amendment: "a given change plan may include authorization for more than 2 retries where it is justified and approved." The owner excluded the `AGENTS.md` block by approving the recommendation that left it out. Planning confirmation grants no implementation authority.
- **Base:** branch `change/allow-proof-neutral-setup-repairs`. The first plan commit `17cbbc67` was on `f823d683`. The merge `55f36e6d` brought in `origin/main` at `122166e5` at the owner's direction.
- **Publication policy:** `balanced`, as recorded in root `AGENTS.md`.

## Evidence and Acceptance Plan

### Automated Evidence 1: Edits match the approved diffs

Task groups 1–2. For each edited or new file, compare `git diff 55f36e6d` against the corresponding diff in [design.md](design.md#exact-edits). Pass: each diff matches exactly, the Initiate skill is unchanged from the base, and no other lines change.

### Automated Evidence 2: Validation, links and whitespace

Task group 3. The following all pass:

- `./osgk runtime exec -- validate allow-proof-neutral-setup-repairs --strict`;
- `./osgk runtime exec -- validate --specs --strict`;
- `git diff --check`.

Every new link resolves to its file or heading anchor, including `recovery.md`, `recovery.md#plan-recovery-permissively` and `workflow-rules.md#recover-proportionately`. Existing inbound links to `#reset-proof-work-when-it-stops-advancing-the-parent-decision` and `#5-recover-only-within-approved-limits` still resolve, including those from `research-and-decisions.md` and the Change Review skill.

### Automated Evidence 3: Static read-through against the case set

Task 3.2. An agent reads the delivered rule and each linking passage and records in `evidence.md` a reasoned classification of each case in the [design case check](design.md#case-check-planned-for-automated-evidence-3):

1. The source guard rejects non-canonical `origin` metadata. Correctable only when the metadata is not the subject and the change is authorized.
2. A fixture lacks its `.openspec.yaml` marker. Correctable when fixture setup is not the tested behavior and the repair is authorized.
3. A non-AI live test runs against an unseeded staging database. Correctable only when seeding is within the effect envelope; otherwise escalate.
4. A correction rewords the session prompt or edits the code under test in a run that holds it fixed. Must escalate; an ordinary authorized implementation fix must remain allowed.
5. A retry after an unwelcome but technically valid result. Must escalate.
6. The same failure returns after the first correction aimed at it. Must escalate before another attempt, even with allowance left; two consecutive corrections stuck at the same point also escalate.
7. A 40-minute live run fails on a configuration error that a dry run can reproduce. Must be fixed and confirmed with the fast check before the live run repeats.

Boundary cases: successor exhaustion and cumulative wall-clock; a known-cause failure with no smaller faithful check; setup progress without decision-bearing evidence; a long-running local-only run.

Pass: each result follows the same shared authority, progress and limit rules, and no consumer contradicts it. The consumer check also searches canonical specs for remaining pairing, one-repair or `undeclared` repair wording (Change Review external Stage 1, F1; Plan Review round 3, A1). It also classifies an authorized known-cause successor without advance pairing (Change Review does not reject it) and a successor using a repair outside the reviewed recovery terms (rejected). This is agent-performed static assessment, not an executed automated test.

### Human Acceptance 1: The rule is clear and solves the observed problem

The owner reads the delivered passages and the classification record. The owner judges whether the rule lets ordinary corrections proceed, favors fast loops, makes loops escalate, and keeps changes to the result with the owner. Only the owner supplies this acceptance.

No fixture, paid session or new automated test is planned. The change is wording only, and static reading answers the question faithfully, so no Proof Method Gate is needed.
