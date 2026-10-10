# Prevent automatic-review checkpoint type drift

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prevent automatic-review checkpoint type drift
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

Automatic Plan Review and Change Review can still create a separate `review:`
commit even though the canonical checkpoint contract explicitly reserves that
commit type for a human record-only review outside an active mutation/review
run.

The observed behavior does not reflect an unresolved architectural question.
The current Governance Kit already distinguishes:

- the mutation workflow's governed checkpoint lineage;
- automatic review as part of that active governed run;
- amendment while the current mutation checkpoint remains provisional and safe;
- linked successors after meaningful reliance fixes a checkpoint identity; and
- the exceptional standalone `review:` commit used only for a human-invoked,
  record-only review outside an active run.

The defect is that review agents can still choose the exceptional `review:`
checkpoint form during an automatic review despite those rules.

The desired outcome is that Plan Review and Change Review reliably select the
correct checkpoint action immediately before every review-record Git effect:

1. automatic review never creates a separate `review:` commit;
2. a safe provisional mutation checkpoint retains its existing mutation prefix
   and message when review records are amended into it;
3. a relied-upon checkpoint is preserved and any separately authorized
   successor remains in the applicable governed mutation lineage;
4. the `review:` prefix is available only when the workflow has positively
   established the manual record-only exception; and
5. unresolved checkpoint provenance, reliance, authority, or action selection
   stops rather than falling back to `review:`.

## Current understanding and evidence

The canonical requirements are already substantially correct.

`.openspec-kit/standards/operations-and-handoffs.md` states:

- a human review outside an active mutation/review run that changes only the
  review record may create one `review:` commit;
- automatic review never creates a separate `review:` commit;
- a provisional mutation checkpoint may be amended only before meaningful
  reliance and after all existing safety predicates pass;
- after reliance, the existing checkpoint must be preserved and separately
  authorized coherent work belongs in a linked successor; and
- the first governed working commit uses the lifecycle mutation prefixes
  `roadmap:`, `initiate:`, `update:`, or `execute:`, while `review:` is the
  manual record-only exception.

The accepted `governed-review` specification independently requires the same
behavior. In particular, automatic review records on a safe provisional
working commit remain in that mutation commit and preserve its prefix and
message, while a separate `review:` commit is permitted only for manual
record-only review outside an active mutation/review run.

The lifecycle consumers are also explicit:

- Plan Review says to supply Operations with the source workflow's
  prefix/message, keep the mutation prefix, and use `review:` only for a human
  record-only review outside an active run.
- Change Review says to retain the `execute:` prefix and message and permits
  `review:` only for a human record-only review outside an active
  Execute/Review run.

Despite that settled contract, two recent automatic reviews used separate
`review:` checkpoints.

### Observed Change Review incident

For `make-external-advisory-workflow-native-and-validation-ready`, delivery
checkpoint:

`d529a3cffceb29a2fc716c0fa71e28484ec4c92f`

was followed by automatic Change Review checkpoint:

`030635c8a2dfe76ac22d4a636538993246ac5e4e`

with message:

`review: assess Issue 72 advisory corrections`

The review records themselves identify this as an automatic Change Review, not
a human record-only review outside an active Execute/Review run.

External Change Review Stage 1 therefore found the checkpoint form inconsistent
with the governing procedure even though the underlying Issue #72 source
delivery was substantively correct.

### Observed Plan Review incident

The same change's automatic Plan Review checkpoint:

`10a8327ad496ced5da36c2a7b757298941f77a53`

also used a `review:` message while its review record identifies the review as
automatic.

The recurrence across both Plan Review and Change Review is stronger evidence
than one isolated mistaken commit. It shows that the distinction between
"review is the current phase" and "review owns a `review:` checkpoint type" is
still easy for an agent to collapse.

### Relationship to the prior checkpoint correction

The archived `reconcile-checkpoint-amendment-rules` improvement and change
corrected a different defect: contradictory instructions about when a
checkpoint may still be amended and when reliance requires a linked successor.

That work established the intended ordering:

1. determine meaningful reliance;
2. amend only before reliance and only when every other safety predicate
   passes;
3. after reliance, preserve the checkpoint and use an authorized linked
   successor when applicable; and
4. do not create a commit per finding or record.

The present defect does not contradict that result. Instead, it appears after
that decision: once the workflow knows it must checkpoint review records, the
agent can still incorrectly classify the Git effect as a standalone review
checkpoint.

Reopening amendment-versus-successor architecture would therefore address the
wrong problem.

### Evidence limitation

Repository structure tests can prove that the correct words and links exist.
They cannot prove that an agent will select the correct checkpoint action in a
real lifecycle run.

Operations now explicitly acknowledges this limitation: its instructions add
no helper, wrapper, hook, controller, or executable enforcement, and structural
tests do not certify universal agent behavior.

The observed commits provide direct behavioral evidence that this limitation is
material.

## Exploration, ideas, and options

### Option 1 — Add more prohibitive wording

Repeat "automatic review never creates a `review:` commit" in additional
locations.

This is low cost but weak. The rule already appears in Operations, the accepted
specification, and lifecycle consumers. Repeating the same sentence is unlikely
to correct the underlying action-selection failure and would increase semantic
duplication.

### Option 2 — Replace automatic review checkpointing with a helper, hook, or service

Create executable machinery that chooses or enforces checkpoint type.

This could provide stronger mechanical enforcement, but it is disproportionate
to the evidence and would reopen architectural decisions that were deliberately
excluded from the checkpoint model.

The current evidence does not justify a Git wrapper, hook, controller,
checkpoint service, persistent ledger, hidden state, or commit-per-action
design.

### Option 3 — Make checkpoint disposition an explicit local decision immediately before the Git effect

Add a small mandatory checkpoint-disposition step to automatic Plan Review and
Change Review Stage 2.

Immediately before any review-record amendment or successor commit, the
presiding review must resolve and record a compact factual capsule such as:

- **Review entry:** `automatic` or `manual-record-only`
- **Source mutation owner:** `Roadmap Develop | Change Initiate | Change Update | Change Execute`
- **Source prefix/message:** exact current lifecycle prefix and commit message
- **Reliance:** `provisional | relied-upon | unresolved`
- **Selected Operations action:** `amend | linked successor | stop | manual review commit`
- **Resulting prefix/message:** exact prefix/message permitted for the Git effect
- **Reason `review:` is allowed:** required only when selecting the manual
  record-only exception

For automatic review, absence of the first five qualified facts must fail
closed. The workflow must never infer `review:` merely because Plan Review or
Change Review is the active phase.

This capsule would not create new durable state. It is simply the explicit
application of already-required Operations facts at the point where the Git
decision is made.

### Option 4 — Add focused behavioral scenarios around the disposition step

Add regression coverage for representative checkpoint decisions rather than
only checking that the governing prose exists.

At minimum, cover:

1. **Automatic Change Review before reliance**
   - safe provisional `execute:` working commit;
   - review records are added;
   - result amends that checkpoint and preserves its exact `execute:` prefix
     and message;
   - no `review:` commit is created.

2. **Automatic Change Review after substantive reliance**
   - reviewed delivery identity is now fixed;
   - predecessor is preserved;
   - only an authorized linked successor or stop route is available;
   - `review:` is not a fallback.

3. **Automatic Plan Review from Change Initiate**
   - source workflow and prefix remain explicit;
   - automatic review cannot replace the mutation lineage with `review:`.

4. **Automatic Plan Review after Change Update**
   - the applicable mutation lineage remains explicit across the return to Plan
     Review;
   - checkpoint action follows reliance and safety rather than phase name.

5. **Manual record-only review**
   - no mutation/review run is active;
   - owner invokes review;
   - only the review record changes;
   - `review:` is permitted.

6. **Ambiguous provenance or reliance**
   - the workflow stops;
   - it does not resolve uncertainty by creating a standalone `review:` commit.

These tests should verify the decision contract and lifecycle consumers without
claiming that deterministic structural coverage proves universal model
behavior.

A later natural agent run should remain useful Human Acceptance evidence.

## Recommendation and likely value

Adopt Option 3 with the proportional regression coverage in Option 4.

Keep Operations as the sole owner of checkpoint action semantics. Do not
rewrite amendment, reliance, successor, or publication rules.

Instead, make Plan Review and Change Review consume those rules through one
explicit **checkpoint disposition** immediately before any review-record Git
effect.

The minimum useful correction is:

1. define one small canonical checkpoint-disposition format in Operations;
2. require automatic review to establish `automatic` versus
   `manual-record-only` before choosing any commit effect;
3. require source mutation owner and exact prefix/message to be carried into
   that decision;
4. require the selected Operations row and resulting action to be explicit;
5. make `review:` fail closed unless the manual record-only predicate is
   positively established;
6. update Plan Review and Change Review as thin consumers rather than copying
   the complete checkpoint table;
7. add focused scenarios covering automatic amendment, relied-upon successor,
   manual record-only review, and unresolved state; and
8. retain natural lifecycle use as the evidence capable of showing whether
   agents actually follow the corrected procedure.

This addresses the observed failure at the decision boundary where it occurs.

It should reduce:

- invalid review checkpoint identities;
- accidental separation of review records from their governed mutation run;
- cleanup successors created solely to repair checkpoint classification;
- confusion between lifecycle phase and Git mutation ownership; and
- later external-review findings about the review process itself rather than
  the delivered work.

No numerical reliability, token, or time improvement is claimed.

## Related proposals and roadmap fit

### `reconcile-checkpoint-amendment-rules`

This archived improvement/change is directly related but not a duplicate.

It owns the ordering of reliance, amendment safety, preservation, and linked
successors.

This proposal must preserve that result intact. It addresses the downstream
failure to choose the correct lifecycle checkpoint type after those facts have
been established.

### `prevent-published-checkpoint-amendment`

This earlier archived work helped establish the prohibition on unsafe
amendment and the automatic-review behavior now represented in the accepted
`governed-review` specification.

Its existence strengthens the conclusion that canonical meaning is already
settled; another prose-only restatement is unlikely to be sufficient.

### `prevent-repeated-contract-closure-false-passes`

The active proposal addresses restoration of a contradicted shared-contract
claim without adequate replacement proof.

The present issue is narrower and operationally different. The checkpoint
contract itself is already explicit and the failure occurs when an agent
selects a Git action contrary to that contract. This proposal therefore should
not widen the contract-closure packet into checkpoint mechanics.

The two proposals may share evidence about why structural tests alone cannot
prove agent behavior, but neither should absorb the other's scope.

### Roadmap fit

No active roadmap objective identified during this review is an unambiguous
owner of this small correctness repair.

A later standalone Change Initiate is the likely adoption route unless Roadmap
Develop identifies a stronger fit.

## Observable success and reconsideration

Evidence of useful correction would include:

- automatic Plan Review runs do not create standalone `review:` commits;
- automatic Change Review runs do not create standalone `review:` commits;
- the review record shows which Operations checkpoint action was selected and
  why;
- provisional mutation checkpoints retain the source workflow's exact
  lifecycle prefix/message when safely amended;
- relied-upon checkpoints remain reachable and correction records use the
  applicable authorized successor lineage;
- manual record-only review remains able to use `review:` when its exact
  exception applies;
- ambiguous provenance or reliance produces a stop rather than a guessed
  checkpoint type; and
- at least one natural Plan Review and one natural Change Review demonstrate
  the corrected behavior before stronger mechanization is considered.

Do not treat the absence of a `review:` string alone as sufficient proof.
Correct behavior also requires preservation of the right predecessor,
authority, reliance boundary, paths, and lifecycle lineage.

If the same failure recurs after the disposition step has been made local,
explicit, and exercised naturally, reconsider whether bounded executable
checkpoint decision support is justified. That later evidence would be needed
before introducing machinery.

## Optional supporting material

- **Detailed evidence:** inline above
- **Extended research, brainstorming, rationale, architecture, or phasing:** none
- **Optional sanitized references:** none

## Boundaries and limitations

This proposal does not:

- change the established single governed-workflow-run checkpoint architecture;
- introduce a commit per action, finding, review result, or acceptance record;
- reopen the reliance definition or amendment-versus-successor rules established
  by `reconcile-checkpoint-amendment-rules`;
- add a checkpoint helper, Git wrapper, hook, controller, daemon, ledger,
  registry, sidecar, or checkpoint service;
- change branch or workspace topology;
- change publication policy or grant publication authority;
- change Plan Review or Change Review Stage 1/Stage 2 responsibility;
- make review itself a mutation owner;
- remove the manual record-only `review:` exception;
- infer that every historical `review:` commit was invalid without examining
  its actual entry mode and governing state;
- repair or rewrite already-published checkpoint history;
- amend, rebase, force-push, or otherwise replace relied-upon checkpoints
  `030635c8` or `10a8327a`;
- authorize correction of the current Issue #72 change;
- authorize Roadmap Develop, Change Initiate, Change Execute, implementation,
  acceptance, completion, pull request, merge, publication, release, or
  deployment.

Existing relied-upon noncompliant checkpoints remain historical evidence.
Any correction to their records must use the currently applicable Operations
successor and authority rules rather than rewriting their identities.
