# Plan Review

## Preflight

- **Entry:** Owner-returned external Stage 1 packet following the automatic Change Initiate handoff.
- **Target:** Complete Item 5B plan at published checkpoint `8573f379cd8980e9cced2c1440becf5c48481219`.
- **Immutable planning base:** `73d73a05644d05b4b20c51e3160bdafda3df3fe3`.
- **External source:** Owner-operated Focused Stage 1 for `osgk-plan-review`, bound to repository `Domestic0641/openspec-governance-kit`, the Item 5B branch, and the exact plan checkpoint.
- **Coverage and rigor:** New complete plan; Focused challenge. The external packet performed the substantive read-only Stage 1 assessment. The presiding workflow verified current local applicability without repeating that review.
- **Current local state:** OpenSpec 1.8.0 admission, structured Status, Show/delta inventory, and strict validation pass. Item 5A completed at `af3d664847c912477172d67c73c816ebe2fa2091`, satisfying Item 5B's implementation dependency. That later completion was excluded from the external checkpoint and does not change the reviewed findings.
- **Checkpoint consequence:** The published `initiate:` commit has a dependent Item 5A completion commit, so it is not amendment-safe. Approved corrections require one linked consolidated `update:` successor.

## External Stage 1 findings

### PR5B-01 — Evidence and Acceptance Plan is misplaced

- **Severity:** Blocking.
- **Assessment:** Accepted. The required plan belongs exactly once in `proposal.md` and must use full stable Automated Evidence and Human Acceptance labels. The Documentation Plan remains in `design.md`.
- **Correction:** Move and rewrite the evidence obligations without changing their claims; keep only evidence rationale in design.

### PR5B-02 — Tasks assign later lifecycle work to Apply

- **Severity:** Blocking.
- **Assessment:** Accepted. Independent Change Review and Human Acceptance are later workflow gates, not delivery tasks.
- **Correction:** Remove those checkboxes. Delivery prepares evidence and preserves the later obligations without performing or inferring them.

### PR5B-03 — Four additive deltas duplicate accepted behavior

- **Severity:** Blocking; direct specification and archive-applicability defect.
- **Assessment:** Accepted. Direct comparison shows newly explicit observable gaps only in Change Initiation and Plan Review. Execute and Change Review already own the intended behavior strongly enough at the accepted specification layer.
- **Correction:** Replace the two planning `ADDED` requirements with complete `MODIFIED` owning requirements that preserve every accepted scenario and add the credible-baseline, anti-vacuity, reconciliation, and reapplication behavior. Remove the Execute and Change Review deltas while retaining their lifecycle responsibilities and only demonstrated thin operational corrections.

### PR5B-04 — Fixtures and current initiation cannot prove post-correction behavior

- **Severity:** Blocking.
- **Assessment:** Accepted. Structural fixtures prove the instruction contract, not universal agent behavior. This initiation predates delivery and is baseline/diagnostic evidence only.
- **Correction:** Require a genuine later substantive Change Initiate observation for producer success. Use genuine Execute and Change Review decisions when they arise, do not manufacture architecture, and preserve an unmet observation honestly rather than substituting a fixture.

### PR5B-O1 through PR5B-O3

- **Severity:** Nonblocking.
- **Assessment:** Recorded. Item 5B remains the smallest complete correction; Change Boundaries remains canonical; no new skill or governance mechanism is warranted; lifecycle authority and necessary complexity remain protected; and Item 5A is now complete.

## Stage 2 disposition and correction packet

The owner approved all four blocking corrections after receiving their concrete
before-and-after meaning, exact paths, preserved boundaries, and the Change
Update → Plan Review route.

- **Protected meaning changed:** specification impact narrows from four additive deltas to two modifications; evidence ownership moves to the canonical proposal; delivery tasks stop before independent review and Human Acceptance; proof claims distinguish instruction contracts, diagnostic baseline, and genuine later use.
- **Protected meaning preserved:** the Item 5B outcome, roadmap relationship, Change Boundaries ownership, four lifecycle responsibilities, no-new-skill architecture, material-expansion trigger, necessary safeguards, Item 6 exclusion, and all prohibited machinery.
- **Authorized paths:** `proposal.md`, `design.md`, `tasks.md`, the four original delta paths with two removed and two rewritten, and this `plan-review.md`.
- **Evidence dependencies:** accepted requirements and scenarios for the four lifecycle capabilities, the adopted improvement, roadmap Item 5B, Item 5A's completed accepted result, OpenSpec 1.8.0 diagnostics, and the external packet.
- **Return route:** Change Update returns automatically to bounded Plan Review. No execution authority is granted.

## Bounded recheck target

Plan Review must verify that the corrected proposal has exactly one stable-label
Evidence and Acceptance Plan, design has exactly one Documentation Plan, tasks
contain no later lifecycle gates, the two modified requirements preserve their
complete accepted scenarios, removed deltas leave no capability mismatch, and
the proof plan makes no post-correction claim from fixtures or the original
initiation. Strict validation alone is insufficient.

## Bounded correction recheck

PR5B-01 through PR5B-04 are resolved:

- `proposal.md` now owns exactly one Evidence and Acceptance Plan with five full Automated Evidence labels and two full Human Acceptance labels;
- `design.md` retains exactly one Documentation Plan and only evidence rationale;
- `tasks.md` prepares evidence but assigns no independent review or Human Acceptance gate to Apply;
- Show reports two `MODIFIED` requirements and no Execute or Change Review delta;
- both modified requirements preserve every accepted scenario and add only the reviewed baseline, reconciliation, anti-vacuity, justification, and reapplication behavior;
- a temporary-copy archive rehearsal applied exactly two modifications with no additions, removals, or renames; and
- fixtures are limited to instruction-contract evidence, this initiation is baseline/diagnostic evidence, and genuine later lifecycle observations remain explicit Human Acceptance obligations.

OpenSpec 1.8.0 strict validation passes. Ten focused planning, objective,
roadmap, and improvement tests pass, and `git diff --check` passes for the
change. The temporary rehearsal remains outside the repository at
`/tmp/tmp.xXCPzjZK8Q`; it is disposable local test output and no active
OpenSpec state was mutated.

### Roadmap alignment after Item 5A completion

The first local inspection overlapped Item 5A completion and briefly observed
its uncommitted intermediate `Ready` state. The completed checkpoint
`af3d664847c912477172d67c73c816ebe2fa2091` already records Item 5B as Active
with Plan Review as the current action. There is no status defect.

The owner authorized the ordinary post-review pointer result: after this
bounded recheck establishes stability, Roadmap Develop changes only the Item
5B next action from Plan Review to
`change-execute enforce-preapproval-simplicity-challenge`. That update grants
no execution authority and changes no outcome, dependency, boundary, or later
item.

PR5B-01 through PR5B-04 are resolved, no new material finding remains, and the
corrected plan is stable. The approved bounded pointer update may now record
the stable lifecycle position. No additional internal or external reviewer is
dispatched.
