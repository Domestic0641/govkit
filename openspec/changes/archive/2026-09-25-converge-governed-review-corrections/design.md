## Context

See [proposal.md](proposal.md) for the approved outcome. Accepted contracts and current ownership are in `openspec/specs/` and `.openspec-kit/standards/`. The full source reasoning remains in [support/advisory-issue-76.md](support/advisory-issue-76.md).

OSGK currently combines several distinct concepts under checkpoint finalization:

- exact semantic version reviewed;
- current Git working tip;
- durable workflow record;
- lifecycle owner transition;
- remote availability;
- transfer between agents/environments.

Those concepts often coincide, but they are not identical.

The previous checkpoint correction properly established that once review uses exact commit identity `P`, `P` cannot be amended. The remaining problem is what happens **after** that boundary.

## Goals / Non-Goals

Keep authoritative correction closure and Git durability boundaries coherent without a new governance subsystem. Preserve immutable reviewed and published identities, finite correction cycles, and each workflow’s write ownership.

## Decisions

### Executive Summary is a scan-first owner briefing

Review & Response owns one shared presentation rule for external Plan Review and Change Review Stage 1. The owner-facing Executive Summary begins with the overall conclusion and then gives each material finding a short point-form block: the finding, what it means, why it matters, the recommended remedy, and risks or practical implications. The lifecycle skills link to that rule and retain their distinct plan-correction and delivery-remediation content. The complete External Governed Work Packet carries detailed evidence, rationale, exact edits, host checks, and limits. The summary changes no finding, disposition, authority, or Issue payload.

The no-findings case says so plainly and gives the result, material limits, and next step without empty finding blocks. A mandatory word count could make a nuanced finding misleading, so the fields stay fixed while wording stays as short as fidelity permits. This also avoids duplicating the detailed packet in the summary.

### Decision 1: closure follows authoritative relationships

Use one judgment-based affected-authority rule.

Whenever a first plan, accepted plan correction, or delivery finding materially changes behavior/protected meaning or disproves a shared assumption:

1. state the changed meaning/failed assumption;
2. identify the smallest authoritative set materially affected;
3. reconcile each member as:
   - changed by the current correction;
   - unchanged and demonstrably compatible;
   - historical/superseded only; or
   - blocking unresolved conflict;
4. check dependent decision-bearing claims for direct contradiction;
5. determine which evidence remains valid;
6. apply minimum sufficiency to mechanisms retained solely for the superseded assumption;
7. withhold readiness/stability/acceptance-readiness while a blocking authoritative relationship remains unresolved.

This is semantic judgment, not a persisted graph or classifier.

#### First-plan specialization

Start from both directions:

- delta → accepted owner;
- material behavior → relevant accepted owner.

Preserve the concise reconciliation in an existing proposal/design/review surface rather than creating another artifact.

#### Plan-correction specialization

Start from the changed protected meaning and correction packet, not only the files modified by Change Update.

#### Delivery specialization

When a counterexample disproves a shared contract assumption, replacement proof must address the materially affected contract family before the broad claim is restored.

### Decision 2: distinguish review identity from correction working tip

A substantive review target is an immutable identity.

A correction working tip after that reviewed identity is not automatically another reliance boundary.

Use these roles:

- **Reviewed baseline `P`:** exact commit substantively assessed; immutable.
- **Correction working tip `C`:** authorized successor under construction; amendable only while unpublished/unrelied-upon and all ordinary safety predicates pass.
- **Reviewed correction `P2`:** once substantive review assesses `C`, its resulting exact commit identity becomes immutable.
- **Terminal record successor `S`:** may legitimately exist to record the stable review/acceptance result after `P2` has already become immutable.

The design explicitly accepts that `S` may be necessary. Eliminating it by amending `P2` would rewrite the exact reviewed identity.

### Decision 3: publication remains amendment-unsafe

Do not require a named consumer to preserve an already published commit.

Distinguish:

- **meaningful semantic reliance**, which explains why an exact identity is required; from
- **amendment-safety finalization**, which also includes publication because unknown external consumption cannot be disproved.

Thus the new model does not weaken published-history safety.

### Decision 4: same-context correction continuation is not automatically a durable handoff

Review → mutation is classified into two cases.

#### Immediate same-context continuation

When:

- Stage 2 has qualified exact correction authority and route;
- the same governed agent/context continues;
- the same canonical worktree remains in use;
- no external/session/host transfer needs a recoverable exact intermediate SHA;
- record and correction paths remain separable and authorized;

then Plan/Change Review may write its owned record and continue directly into Change Update/Execute without first finalizing a record-only durable checkpoint.

The mutation workflow writes only its own authorized plan/implementation surfaces.

The final correction checkpoint includes the already-written review record plus the mutation owner's changes.

Before this continuation, Operations identifies each incoming Review-record
path, its exact authorized content change and provenance, the destination
mutation paths, and the combined checkpoint path set. It checks overlap and
unexpected dirt. Review retains authority over its record content;
Update/Execute retains authority over its planning or delivery content. The
combined checkpoint includes no unspecified change and cannot bypass a failed
placement, authority, ownership, or amendment-safety check. If the record
cannot be qualified as part of the same-context batch, use the durable-handoff
or stop route.

#### Durable handoff

If another session, process, agent, machine, workspace reconstruction, or other recipient must recover exact intermediate state, finalize the appropriate checkpoint before the handoff.

That checkpoint is a genuine durability boundary and may create an additional successor.

This is not considered undesirable proliferation.

### Decision 5: a provisional successor may be seeded for durability without becoming permanent history

When a durable local checkpoint is useful before the mutation starts but no actor relies on its exact SHA, Operations may permit one destination-mutation-prefixed provisional successor containing the review record.

Change Update/Execute may amend that successor with the authorized correction only when every ordinary amendment-safety predicate passes.

Do not use `review:` for this automatic path.

If anything relies on the seeded successor before amendment, preserve it and create the next qualified successor.

This option is a fallback for durability; same-context uncommitted continuation is smaller when safe.

### Decision 6: mutation → review always freezes an exact target

Change Initiate → Plan Review
Change Update → Plan Review
Change Execute → Change Review

must provide exact committed review targets.

Substantive review is therefore always against a durable, immutable checkpoint.

Do not review a floating working tree merely to reduce commit count.

### Decision 7: checkpoint disposition becomes explicit at the Git decision point

Reuse and broaden PR #73's checkpoint-disposition capsule.

Immediately before any review/correction checkpoint effect resolve:

- **Entry / continuation:** automatic review, human record-only review, same-context correction continuation, or durable handoff.
- **Source mutation owner:** Initiate / Update / Execute / Roadmap Develop as applicable.
- **Current prefix/message**
- **Reviewed/reliance state:** provisional, substantively reviewed, other relied-upon, published, or unresolved.
- **Durability requirement:** none, local durable boundary, remote/cross-environment exact transfer.
- **Selected Operations action:** amend current working commit; continue without interim checkpoint; create/seed one correction successor; create terminal record successor; manual `review:`; stop.
- **Resulting owner/prefix**
- **Reason exact identity must be preserved**

Do not create a new persistent capsule artifact. Record these facts in the normal lifecycle record/packet as appropriate.

### Decision 8: correction batches remain finite

Preserve the existing convergence limit.

The semantic closure rule should make the **first** correction batch broader in the right way; it must not enable unlimited iterative self-expansion.

After the first correction and bounded recheck:

- one newly introduced/exposed-defect follow-up remains permitted;
- another blocking cycle stops for owner decision/requalification/new-session review under current rules.

An “adjacent manifestation” belongs to the current batch only when it follows from the same changed meaning or failed assumption and is supportable before mutation.

Do not use the stronger closure rule to pull unrelated improvements into scope.

### Decision 9: exact-state handoff uses the smallest verified access route

Replace the accepted universal-push implication with route-sensitive transfer.

#### Same supported environment/session

Use supported workspace/session transfer. No remote push merely because control changes.

#### Shared local repository/workspace

Carry exact repository/branch/checkpoint/worktree/cleanliness facts. Commit only when the calling lifecycle requires durable state.

#### Different machine/environment

Use separately qualified publication authority, publish exact checkpoint to the qualified same-named branch, verify remote object/ancestry, then issue the continuation.

#### Unknown or failed access

No runnable handoff.

Return the missing approval, transfer failure, or exact blocker.

### Decision 10: qualified completed-glob bridge belongs in Change Update, not a forked upstream workflow

Keep generated OpenSpec Update authoritative for discovery/reconciliation of existing artifacts.

When upstream Update reports a necessary missing child below a completed glob:

1. verify the correction packet expressly requires that child;
2. resolve current Status and the existing glob artifact;
3. obtain authoritative artifact/template/instruction context through supported current OpenSpec/schema sources;
4. derive a concrete repo-relative child path;
5. prove it matches the existing glob and change root, is absent, noncolliding, and does not create a new top-level artifact;
6. author only the required child;
7. reconcile every affected existing artifact through ordinary Update;
8. apply archive applicability/strict validation;
9. return to Plan Review.

If authoritative instruction context cannot be obtained, fail closed.

This is a narrow compatibility bridge around a known upstream workflow limitation, not an OpenSpec fork.

### Decision 11: no new governance subsystem

The desired behavior can be expressed through:

- stronger canonical semantic closure rules;
- refined checkpoint/handoff classifications;
- existing Git;
- existing lifecycle records;
- one bounded Change Update compatibility exception;
- focused mechanical checks, direct semantic inspection, and natural workflow observations when an authorized venue exists.

Reject:

- checkpoint ledger/database;
- persistent review/correction registry;
- hook or Git wrapper;
- automatic semantic dependency graph;
- correction controller;
- mandatory external reviewer;
- commit-per-action model;
- squashing/rebasing reviewed history.

## Risks / Trade-offs

- A reviewed or published identity could be rewritten: Operations must require all existing safe-amend predicates and fail closed on uncertainty.
- A provisional record could be lost during a context transfer: finalize an exact checkpoint before any recipient must recover it.
- New delta children could escape correction scope: require exact authority, current instructions, glob containment, absence, and strict validation.
- Semantic closure could expand into unrelated work: limit it to materially affected authoritative relationships and retain the two-cycle review bound.

## Migration Plan

Update canonical standards and accepted capability contracts through this change. Align thin lifecycle skills and owner guidance, then run focused regression and distribution checks. No data migration or history rewrite is required.

## Documentation Plan

### Canonical procedural owners

#### `.openspec-kit/standards/operations-and-handoffs.md`

Canonical owner of:

- meaningful reliance versus amendment-safety finalization;
- correction working tip;
- checkpoint-disposition actions;
- same-context continuation versus durable exact-state handoff;
- remote publication mechanics;
- manual `review:` exception.

#### `.openspec-kit/standards/planning-and-exploration.md`

Canonical owner of:

- bidirectional affected-owner reconciliation for complete-plan readiness;
- first-plan planning-object/delta/task readiness.

#### `.openspec-kit/standards/review-and-response.md`

Canonical owner of:

- changed-meaning authoritative closure;
- contradicted-assumption replacement-proof consequence;
- correction batching;
- Review → mutation same-context continuation versus durable handoff consequence.
- scan-first external Plan Review and Change Review Stage 1 Executive Summary composition, with the complete packet kept separate.

#### `.openspec-kit/standards/testing-and-evidence.md`

Retain existing evidence principles; add only the minimum shared replacement-proof wording if current ownership inspection shows it belongs there. Do not duplicate Change Review-specific routing.

### Thin lifecycle consumers

- `osgk-change-initiate`: invoke complete-plan affected-owner readiness and record result.
- `osgk-plan-review`: apply affected-owner closure before stability; invoke checkpoint disposition for correction routing; link to the shared external summary format.
- `osgk-change-update`: consume exact correction set; perform existing-artifact Update plus bounded completed-glob bridge; checkpoint corrected review target.
- `osgk-change-review`: apply shared-assumption replacement proof before acceptance-readiness and checkpoint disposition for remediation routing; link to the shared external summary format.
- `osgk-change-execute`: explicitly receive the qualified Change Review record path and provenance for an already-authorized same-context remediation, without editing review dispositions; preserve its existing delivery-path and checkpoint checks.

The accepted `change-execution` execution-completes scenario says Execute
checkpoints only its owned paths. The change-local `change-execution` delta
preserves that initial delivery rule and adds a narrow exception for exact
incoming Review-owned record content during an authorized same-context
remediation. Execute never edits Review dispositions. The child is the only
new completed-glob file authorized for this plan correction.

### Test guidance and executable inventory

The existing `docs/testing.md` guide already describes the relevant OpenSpec,
publication, documentation, and distribution groups and their limits. Delivery
updates that guide only if a group's purpose, protected risk, apparatus,
trigger, or limitation changes. `scripts/test-inventory.mjs` changes only if
executable membership changes. No absent test suite is an assumed extension
target. A bounded disposable Git observation is run as evidence without
promoting a permanent checkpoint engine.

### Owner-facing guidance

#### `.openspec-kit/docs/governed-git-lineage.md`

Explain in simple language:

- versions actually reviewed remain permanent;
- a correction being passed internally from Review to Update does not always require its own permanent intermediate commit;
- remote/public/exact-transfer boundaries remain durable;
- some stable review/acceptance record successors are legitimate.

#### `.openspec-kit/docs/openspec-integration.md`

If the completed-glob bridge is adopted, explain the narrow qualified exception and that OSGK does not broadly replace generated Update behavior.

Do not add a new user-facing checkpoint taxonomy document.

---

### Draft scope and use

The substantial canonical draft language is preserved in [canonical-drafts.md](support/canonical-drafts.md). Its four sections are section-level drafts for Operations, Planning, Review & Response, and exact-state handoff respectively. Implementing tasks must preserve their decision-bearing meaning; mechanical wording and placement changes are allowed only when the accepted contracts and design stay intact. A conflict or material change returns to planning before implementation. Proof is a direct comparison of canonical owner text, thin consumers, and accepted specs plus focused behavior tests.
