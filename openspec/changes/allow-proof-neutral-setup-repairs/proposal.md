## Why

When a plan grants paid or external proof effects, such as paid model sessions, its recovery terms tend to freeze the whole setup. A setup slip that leaves the proof unchanged then still has to go back to the owner. This happened twice during `make-governed-execution-incremental`. First, the source guard rejected non-canonical `origin` metadata. Second, the fixture was missing its `.openspec.yaml` marker. Neither repair would have changed what the sessions proved, but A1's terms froze "fixture content" and allowed no setup repair, so the executor correctly stopped and asked.

The kit's rules cause this. The finite-recovery rule in `testing-and-evidence.md` allows only "the one repair" paired with each named failure. It also stops on any repair that is "not the exact repair paired". Plan authors therefore either have to predict every setup slip or freeze everything. No rule separates repairs that leave the proof unchanged from repairs that change it.

## What Changes

- Add one canonical rule to `testing-and-evidence.md` next to the Proof Method Gate. A grant's recovery terms separate **proof-neutral setup repairs**, which Execute makes itself within the grant's existing retries, from any repair that touches the proof, which escalates to the owner.
- Revise the two finite-recovery passages that force escalation, so that the proof-neutral class counts as a declared repair rather than an undeclared one.
- Revise the Change Initiate cross-reference where proof grants are drafted, and the Plan Review recovery check, so that both apply the rule.
- Add one `change-initiation` requirement with two scenarios.

Exact before/after diffs for every edited passage are in [design.md](design.md#exact-edits).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-initiation`: adds the requirement "Proof grants separate proof-neutral setup repairs from proof changes".

## Impact

- Kit-distributed standard: `.openspec-kit/standards/testing-and-evidence.md` (one new subsection and two revised passages).
- Kit skills: `.agents/skills/osgk-change-initiate/SKILL.md` and `.agents/skills/osgk-plan-review/SKILL.md` (one revised passage each).
- Consumers receive the changes on their next kit upgrade.
- No approval requirement, retry count, Execute skill, `change-execution` requirement, test or roadmap changes.

## Origin and planning authority

- **Roadmap:** standalone. After disclosure, the owner chose standalone delivery. The work relates to `roadmaps/openspec-and-governed-workflows` item 5 (Proposed; delivered by the active change `make-governed-execution-incremental`). It runs alongside item 5 with no dependency and no file overlap. It may need reconciling if item 5's correction boundary changes in review. It makes no roadmap writes or links.
- **Origin:** the owner asked whether the `make-governed-execution-incremental` executor's escalation for a fixture repair was a defect. A READ-ONLY analysis found it was not: A1's recovery terms froze "fixture content" and allowed no setup repair. The owner then asked for an improvement draft and directed: "Actually route this to Change Initiate immediately." Sanitized evidence of both incidents is in that change's `findings.md` and `design.md` (A1 and the Evidence 2 recovery terms). This plan relies only on the owner-confirmed summary above and did not read that worktree.
- **Confirmation:** the owner confirmed the protected meaning on 2026-10-14, with two binding conditions:
  1. Revise the existing rules that cause the problem rather than only appending. Each edit should replace or tighten current text where possible.
  2. Put exact before/after diffs for every edited passage in `design.md` for owner review during planning.

  Planning confirmation grants no implementation authority.
- **Publication policy:** `balanced`, as recorded in root `AGENTS.md`.
- **Base:** `main` at `f823d6833086b12053fe40292b31154a614cc341`, branch `change/allow-proof-neutral-setup-repairs`.

## Evidence and Acceptance Plan

### Automated Evidence 1: Edits match the approved diffs

Task groups 1–2. For each edited file, compare `git diff` with the corresponding diff in [design.md](design.md#exact-edits). Pass: each diff matches exactly, the replaced text is gone, and no other lines change.

### Automated Evidence 2: Validation, links and whitespace

Task group 3. `./osgk runtime exec -- validate allow-proof-neutral-setup-repairs --strict` and `./osgk runtime exec -- validate --specs --strict` pass. Each new or changed link resolves to an existing heading anchor, and no existing inbound anchor to `#5-recover-only-within-approved-limits` or `#select-the-least-elaborate-faithful-method` breaks. `git diff --check` is clean.

### Automated Evidence 3: Read-through against the incidents

Task group 3. Read each edited passage and classify three cases under it, recording the reasoning in `evidence.md`:

- non-canonical `origin` metadata rejected by the source guard: must be proof-neutral;
- a missing fixture `.openspec.yaml` marker: must be proof-neutral;
- a counterexample that changes the session prompt or the skill under test to get past the failure: must escalate.

Pass: all three classify as required under every edited passage, and no passage contradicts another.

### Human Acceptance 1: The rule is clear and solves the observed problem

The owner reads the delivered passages and the classification record. The owner judges whether the rule would have let both incidents proceed without escalation while keeping proof changes with the owner. Only the owner supplies this acceptance.

No fixture, paid session or new automated test is planned. Static reading answers the question faithfully because the change is wording only, so no Proof Method Gate is needed.
