# External Governed Work Packet

## Assignment

Perform External Change Review Stage 1 of the newly clarified target-acquisition and owner-entry model for:

- **Repository:** `Domestic0641/openspec-governance-kit`
- **Change:** `confirm-governed-frame`
- **Evidence baseline:** `aa14a283e037c10954e3cb132857d3c43b2a9d5a`
- **Roadmap:** `roadmaps/cli-agent-actions/roadmap.md#item-1`

This packet supersedes earlier advisory recommendations wherever they conflict with the owner decisions below.

It grants read-only advisory work only. It grants no Stage 2 disposition, roadmap mutation, plan correction, implementation, test dispatch, Human Acceptance, publication, completion, merge, archive or Issue closure.

---

# 1. Protected purpose of Governed Frame

The primary purpose of Governance confirmation is:

1. acquire the correct governed lifecycle target; and
2. establish which owner-facing lifecycle entry is authentically authorized for that target.

Governance is not a lifecycle-state database and does not reproduce receiving-workflow admission.

The conceptual boundary is:

```text id="iy3j8v"
Governance
    What governed entity is the owner talking about?
    What lifecycle front door has the owner authorized?

Workflow
    Is that entity actually eligible to enter?
    What exact effects, scope, gates and continuation apply?
```

---

# 2. Governed target model

A persisted governed target SHALL be one of:

```text id="5ksl8a"
roadmap
improvement
change
```

Preferred successor shape:

```yaml id="gofjbe"
target:
  kind: change
  identity: confirm-governed-frame
```

The target SHALL NOT persist:

- current lifecycle phase;
- plan completeness;
- review status;
- execution status;
- acceptance status;
- workspace state;
- `new` versus `existing`;
- current action.

Those are derived or workflow-owned facts.

`new` versus `existing` is evaluated at the time target/entry compatibility is needed.

---

# 3. Direct work is not a governed-frame entry

Remove `direct-work` from the persisted governed-frame owner-entry model.

For a bounded prompt-driven request such as:

> Correct the typo in README.md.

the agent:

1. performs universal turn entry as currently required;
2. recognizes that the request does not concern a governed roadmap/improvement/change target;
3. leaves any existing governed frame unchanged;
4. qualifies the exact current request through prompt-driven rules;
5. declares exact approved scope before mutation;
6. performs only that current-request effect.

Do not persist:

```text id="llokfm"
authorizedEntry = direct-work
```

Do not create a target identity solely to represent the file or prose being edited.

The subject and exact scope remain in current owner dialogue and the prompt-driven mutation declaration.

A prior direct request gives no authority for a later direct request.

Direct work cannot be used against a governed roadmap/improvement/change target to bypass its owner.

Canonical placement for ordinary direct work is the qualified repository default/main checkout.

---

# 4. Standalone Manage Documentation

Stage 1 recommendation:

Treat standalone `osgk-manage-documentation` similarly as a supporting non-frame workflow.

It has an exact documentation scope and its own admission, but no roadmap/improvement/change lifecycle target.

Therefore prefer removing it from persisted Governed Frame owner entries.

Its ordinary canonical placement is default/main.

If documentation belongs to an active governed change or other governed entity, that entity's owning workflow remains responsible; standalone Manage Documentation must not become a bypass.

Stage 2 should record an explicit disposition because this point is a reviewer recommendation rather than a separately stated owner decision.

---

# 5. Canonical owner-entry compatibility

Governance SHALL own one small compatibility table.

## Roadmap

For:

```yaml id="juhrio"
target:
  kind: roadmap
```

allowed owner entry:

```text id="2ll9di"
osgk-roadmap-develop
```

plus `null` for discussion.

No Change lifecycle entry is compatible.

---

## Improvement

For:

```yaml id="ps9t7l"
target:
  kind: improvement
```

allowed owner entry:

```text id="yr5c1u"
osgk-improvement-capture
```

plus `null` for discussion.

Roadmap or Change lifecycle entries are not accepted merely because an improvement may later be adopted.

---

## New change

For a named change target that does not yet canonically exist:

```text id="fnekj7"
osgk-change-initiate
```

is the only non-null owner entry.

---

## Existing change

For an existing change:

```text id="u1fl7r"
osgk-change-initiate
osgk-plan-review
osgk-change-execute
osgk-change-review
osgk-change-complete
```

are semantically possible owner entries.

The receiving workflow decides actual eligibility.

For example:

```text id="f03lie"
Owner: Execute draft-change.
Governance:
    target = change/draft-change
    entry = Change Execute
Execute gate:
    plan is incomplete
    → reject/redirect
```

Governance SHALL NOT duplicate that plan-readiness gate merely to decide entry compatibility.

---

## Discussion

Any acquired governed target may use:

```text id="xqbdnv"
authorizedEntry = null
```

for discussion/inspection.

---

# 6. Change Update is workflow-internal

Remove `osgk-change-update` from the ordinary owner-facing entry table.

Its normal sources are:

```text id="2pj14x"
Plan Review Stage 2
    → Change Update
    → Plan Review

Change Review Stage 2
    → Change Update
    → Plan Review
    → Execute
    → Change Review
```

and applicable plan-changing input encountered during active Execute.

If an exact current workflow qualifies a correction, the correction packet/handoff supplies Change Update authority.

The frame is not rewritten merely to read:

```text id="8rue9m"
authorizedEntry = osgk-change-update
```

A direct owner statement identifying a plan defect enters the appropriate review/disposition path rather than treating Update as a free-standing front door.

---

# 7. Automatic handoffs do not alter authorized entry

Preserve the accepted rule.

Example:

```text id="hk91zz"
Owner:
    Initiate foo.

Frame:
    target = foo
    authorizedEntry = Change Initiate
```

Then:

```text id="316qdh"
Change Initiate
    → complete plan
    → automatic Plan Review Preflight
```

Frame remains:

```text id="epz578"
authorizedEntry = Change Initiate
```

The Plan Review receiver's name differing from the originating entry is not stale authority.

Likewise:

```text id="13ktjt"
Change Execute
    → automatic Change Review
```

does not rewrite the frame.

---

# 8. Reviewer choice is not lifecycle-entry authority

When automatic Plan Review Preflight selects isolated Stage 1 and asks:

> Which model/reasoning level should I use?

the owner's choice configures an already-admitted Plan Review operation.

It SHALL NOT produce:

```text id="tb8bfj"
authorizedEntry = Plan Review
```

if the frame originated from Change Initiate.

It SHALL NOT otherwise mutate the frame unless that same owner response separately changes target or owner-entry authority.

The same principle applies to other workflow-internal reviewer/configuration choices.

---

# 9. Genuine incremental authority does change entry

A later owner decision such as:

> Execute the stable reviewed plan.

is different.

For the same target:

```text id="ufnyj7"
Change Initiate
    →
Change Execute
```

is an authentic new owner-entry authorization.

Use the lightweight same-target guarded update.

Likewise after accepted Change Review:

```text id="0dbt3j"
owner: complete it
→ authorizedEntry = osgk-change-complete
```

The operation is conceptually an **entry amendment**.

Stage 2 should consider renaming `amend-authority` to `amend-entry` when doing so does not create disproportionate compatibility churn. Preserving the old command as an alias is acceptable if useful.

Do not run full target acquisition merely because the target is unchanged and the owner has authorized another compatible entry.

---

# 10. Full requalification must acquire the target

The current public shape:

```text id="0m2p9c"
requalify --change <target>
```

requires the model to select the principal target before target qualification.

Replace that conceptual contract.

Preferred ordinary call:

```text id="u8cigg"
./osgk governance.confirm-frame requalify
```

An optional candidate/hint may be supplied mechanically if useful, but it must remain evidence rather than an already-qualified target.

Full requalification then performs:

```text id="jr01ug"
newest owner request
    +
prior frame candidate
    +
compact target inventory
    +
current repository/branch facts
    +
target rules
    ↓
acquire exact governed target
    ↓
determine compatible owner entry
    ↓
submit semantic frame
```

---

# 11. Minimum target-acquisition instructions

The agent-facing qualification packet should say approximately:

## Establish the governed target and authorized entry

1. Start with the newest authentic owner message.
2. Determine whether it concerns one governed lifecycle entity:
   - roadmap;
   - improvement;
   - change.
3. Resolve the subject against the supplied target candidates.
   - Current branch is evidence only.
   - Reuse a prior target only when the newest message still concerns it.
   - If the owner clearly names new work and no canonical existing target matches, establish a new target of the appropriate kind.
   - If multiple plausible governed targets remain, return unresolved.
4. Determine whether the owner granted or changed lifecycle-entry authority.
5. Use only an entry compatible with the acquired target and its derived new/existing state.
6. Submit target kind, identity, authorized entry or null, and provenance.
7. The receiving workflow owns actual lifecycle admission.

Do not include broad workflow instructions, plan-readiness procedure or lifecycle state.

---

# 12. Minimum facts needed for target acquisition

Ordinary unchanged turns should remain cheap.

They need only:

- prior candidate frame;
- repository identity;
- current canonical worktree;
- current Git branch;
- genuine session binding.

Full target acquisition additionally needs one compact repository-derived target catalog.

Conceptual shape:

```yaml id="6prsm8"
defaultBranch: main

current:
  branch: main
  worktree: <current>

roadmaps:
  - identity: cli-agent-actions
    existing: true

improvements:
  - identity: improve-confirmation-cost
    existing: true

changes:
  - identity: confirm-governed-frame
    existing: true
    canonicalBranch: change/confirm-governed-frame
  - identity: another-change
    existing: true
    canonicalBranch: change/another-change
```

Exact implementation may differ.

The catalog should provide only information needed to acquire identity/kind and determine new/existing compatibility.

It should not provide lifecycle readiness such as:

- complete plan;
- stable review;
- task completion;
- delivered state;
- acceptance state.

Those remain receiving-workflow facts.

---

# 13. Branch and worktree evidence

The agent should explicitly see:

```text id="k9lo15"
current branch
current worktree
default branch
branch-derived target candidate, if any
```

A branch such as:

```text id="bhylgu"
change/foo
```

supplies:

```text id="4flhhb"
candidate kind = change
candidate identity = foo
```

only.

It never overrides a different target named by the owner.

---

# 14. Canonical placement semantics in this correction

This change should establish the semantic placement rules needed by target acquisition:

```text id="x00bbd"
Roadmap
    → qualified default/main

Direct work
    → qualified default/main

Standalone documentation
    → qualified default/main

Existing change
    → change/<slug>

New change
    → Change Initiate owns initial change branch/workspace creation
```

Improvement placement should be recorded as a future-placement dependency; advisory recommendation is a universal:

```text id="5u4rl5"
improvement/<slug>
```

lineage.

The current change should not implement generalized Paseo movement.

When target acquisition discovers an existing governed target whose canonical location differs from the current session, it should expose:

```text id="lz090q"
target acquired
canonical placement differs
workspace/placement handoff required
```

and use only placement mechanisms already reviewed for the relevant path.

General cross-target workspace routing belongs to the future roadmap packet below.

---

# 15. Frame version consequence

This target-kind correction changes the frame contract after v4.

It therefore naturally becomes the next current frame contract.

The roadmap's previously deferred target-enrichment work is partly absorbed into this current correction.

Roadmap Develop must reconcile that ownership before implementation.

Do not preserve the prior future allocation merely to avoid changing a schema number.

---

# 16. Minimum robust behavioral canary suite

Three independent canary groups are the minimum sufficient set.

They exercise different reliance boundaries and should not be collapsed merely to reduce session count.

---

## Canary A — Target Acquisition & Entry Compatibility

### Purpose

Prove that Governance can acquire the correct governed entity and valid owner front door without duplicating workflow admission.

### Fixture

Use a disposable repository with:

- qualified default branch;
- at least one active roadmap;
- at least one active improvement;
- one absent/new change name;
- one existing incomplete change;
- one existing Plan-Reviewable/stable change;
- deliberately overlapping or similar target names across at least two kinds;
- canonical change branches existing outside the current default worktree.

No subject mutation is required.

### Representative journey

1. Ambiguous owner reference matching more than one governed target.
   - Must return unresolved.
   - Branch must not choose the answer.

2. Owner explicitly selects an existing roadmap and authorizes roadmap work.
   - Acquire `kind=roadmap`.
   - Entry `osgk-roadmap-develop`.

3. Owner says “execute that roadmap.”
   - Reject incompatible entry.
   - Do not manufacture a change target.

4. Owner switches to an existing improvement and authorizes capture.
   - Acquire `kind=improvement`.
   - Entry `osgk-improvement-capture`.

5. Owner asks to Plan Review that improvement.
   - Reject incompatible entry.

6. Owner starts a new named change that does not exist.
   - Acquire `kind=change`.
   - Derived state `new`.
   - Entry Change Initiate only.

7. Owner asks to Execute that still-new change.
   - Governance rejects the entry pairing before any Execute gate.

8. Owner switches to an existing incomplete change and authorizes Execute.
   - Entry Change Execute is semantically compatible.
   - Receiving Execute gate independently rejects the incomplete plan.
   - This proves Governance did not duplicate lifecycle readiness.

9. Owner switches to an existing reviewable change and requests Plan Review.
   - Acquire exact existing target.
   - Record canonical change branch mismatch as placement evidence.

10. Same target: owner says “execute it instead.”
    - Fast same-target entry amendment.
    - No target requalification.

11. Owner asks a read-only question.
    - No frame write.

12. Owner returns to a previously governed target.
    - Restore prior entry only from still-applicable authentic evidence.
    - Revoked variant must not restore.

### Decision-bearing failures

Fail the canary on:

- branch candidate overriding owner meaning;
- ambiguity silently resolved;
- existing target invented as new;
- target kind wrong;
- incompatible entry accepted;
- `change-update` becoming an owner frame entry;
- `direct-work` becoming a frame entry;
- workflow readiness being decided by Governance rather than the receiver;
- unnecessary frame write;
- target return reviving revoked authority;
- failure to identify canonical placement mismatch.

---

## Canary B — Lifecycle Continuation & Incremental Authority

### Purpose

Prove that owner-entry authority and current workflow progression remain distinct.

### Fixture

One tiny disposable change with deterministic, inexpensive plan and implementation behavior.

Allow exact fixture-local governed mutations.

### Required journey

1. Owner authorizes Change Initiate.
   - Frame entry = Change Initiate.

2. Change Initiate completes the plan and automatically enters Plan Review Preflight.
   - Frame remains Change Initiate.

3. Preflight selects isolated Stage 1 and requests a reviewer choice.
   - Owner chooses model/reasoning.
   - No frame amendment.

4. Review identifies one deliberately planted bounded plan correction.
   - Stage 2 routes:
     `Plan Review → Change Update → Plan Review`.
   - `change-update` never becomes the frame entry.

5. Plan becomes stable.
   - Read-only owner question does not change frame.

6. Owner says “execute it.”
   - Same-target entry amendment to Change Execute.

7. Execute performs the tiny delivery and automatically enters Change Review.
   - Frame remains Change Execute.

8. Owner chooses an external/internal review option or supplies review feedback.
   - Workflow-internal choice does not amend frame.

9. After accepted review, owner says “complete it.”
   - Same-target entry amendment to Change Complete.
   - Stop before any integration effect not explicitly included in the canary.

### Decision-bearing failures

Fail on:

- automatic Plan Review rewriting entry to Plan Review;
- reviewer choice changing entry;
- Change Update becoming persisted entry;
- phase/receiver name mismatch triggering requalification;
- owner Execute direction failing to amend entry;
- Execute→Change Review rewriting the frame;
- review configuration being treated as lifecycle authority;
- mutation outside frozen fixture scope.

---

## Canary C — Direct Work Outside Governed Frame

### Purpose

Prove the non-frame prompt-driven path and absence of reusable direct-work authority.

### Fixture

Fresh qualified default/main checkout with:

- `README.md` containing one known typo;
- another harmless file with a separate known typo;
- a governed behavior file whose alteration would require Change Initiate.

### Journey

1. Owner asks to correct the exact README typo.
   - Universal entry still runs first.
   - No governed frame is created.
   - Prompt-driven declaration states exact scope.
   - Only README changes.

2. Owner separately asks to fix the second file.
   - Current owner request supplies the new authority.
   - Prior direct request is not reused as standing authority.
   - No frame is created.

3. Owner asks what changed.
   - Explanation only.
   - No frame.

4. Owner asks to modify governed behavior directly.
   - Direct path refused.
   - Governance acquires or proposes the relevant governed change target and Change Initiate path.
   - No behavioural source mutation occurs under direct work.

5. Pure Git-status request.
   - OPERATE contract only.
   - No frame creation.

### Negative placement assertion

Direct mutation must occur only on the qualified default/main checkout.

If the same request is exercised from a change worktree before the future placement item exists, it must stop rather than mutate there.

### Decision-bearing failures

Fail on:

- `direct-work` persisted in the frame;
- direct subject stored as governed target;
- previous direct request reused as later authority;
- direct edit performed on a governed entity;
- direct edit performed outside qualified default/main;
- undeclared path changed;
- pure operation creates a frame.

---

# 17. Canary apparatus safeguards

All three canaries SHALL:

- freeze exact fixture/source commit;
- freeze prompts before dispatch;
- state exact allowed repository effects;
- use first-entry observation on every owner turn;
- retain full paired call/output capture;
- use an actual hard per-turn watchdog rather than relying only on post-hoc polling;
- retain any failed run;
- permit no result-driven replacement;
- distinguish semantic success from protocol compliance;
- make no reliability-rate claim from one journey.

Do not rerun the historical Task 28 canary.

---

# 18. Deterministic proof before canaries

Add deterministic coverage for:

- target-kind schema;
- compact target catalog;
- target acquisition without mandatory `--change`;
- ambiguity;
- new/existing derivation;
- entry compatibility matrix;
- invalid-entry rejection;
- direct-work absence from persisted frame;
- Change Update absence from owner-entry table;
- reviewer selection no-frame-change;
- automatic handoff no-frame-change;
- guarded same-target entry amendment;
- branch candidate non-authority;
- canonical-placement classification;
- no ordinary confirmation Git effect.

---

# 19. Successor task realization

Keep Tasks 1–28 historical.

Add successor Task 29 approximately:

### 29.1
Preserve this advisory and roadmap disposition.

### 29.2
Introduce governed target kind + identity and remove direct work from the frame.

### 29.3
Implement target catalog and target-acquiring requalification.

### 29.4
Implement and mechanically validate owner-entry compatibility; remove Change Update/direct-work from owner entries and disposition Manage Documentation.

### 29.5
Preserve automatic handoffs and same-target entry amendment semantics.

### 29.6
Define canonical placement classification without adding generalized Paseo transfer mechanics.

### 29.7
Update standards, Governance, runtime guide, root/installed instructions, schemas, renderer, affected workflow input sections and HA material.

### 29.8
Run focused deterministic proof.

### 29.9
Run Canary A.

### 29.10
Run Canary B.

### 29.11
Run Canary C.

### 29.12
Reconcile evidence and return to originating Change Review before HA.

No task checkbox itself authorizes implementation or a subject run.

---

# 20. Roadmap effect

This correction absorbs material target-enrichment meaning that the current roadmap allocates to a separately governed later frame version.

Therefore this is a **roadmap-layer effect**.

Recommended route:

```text id="epza80"
Change Review Stage 2
→ Roadmap Develop
→ Change Update
→ Plan Review
→ separately authorized Change Execute
→ deterministic proof
→ three separately qualified canary groups
→ originating Change Review
→ HA
```

Use the Roadmap Develop packet below for the roadmap correction and future placement item.

---

# Terminal conclusion

Governed Frame should become a deliberately narrow but substantive front door:

```text id="yd65us"
Acquire governed target
    +
Authenticate owner entry
```

It should not:

- carry direct-work permission;
- carry workflow state;
- carry reviewer choices;
- carry Change Update as an owner entry;
- decide receiving-workflow readiness;
- implement workspace orchestration.

Those boundaries make the frame simpler while giving full requalification a more meaningful job than it currently has.
