# Change Review findings

## Result

One delivery correction is needed before Human Acceptance. The helper's focused
suite passes, but the Completion retry instructions can check the restored
roadmap instead of the intended Done-status edit. No delivery or plan correction
was performed in this review.

## Review Finding 1 — restore and re-prepare the roadmap before an EOF retry

Source: context-integrated Stage 1 at delivery
`381098c5a8b9b3cdce8024ad3e093d4d8306b613`.
Affected surface: `.agents/skills/osgk-change-complete/SKILL.md:208–229`,
Procedure step 5. Confidence: directly supported by instructions and a
representative disposable Git/runtime observation, not a live completion run.

The new spec-EOF retry says to restore the prepared roadmap and rerun with
`--normalize-spec-eof` and the same qualified inputs. The helper reads the
roadmap's current working bytes. Restoration replaces the Done edit with the
entry state; it does not retain that edit as an overlay. No instruction restores
the intended Done edit before retry. The following unconditional failure/stop
paragraphs also fail to distinguish the handled first whitespace failure from
an unresolved retry result.

In a temporary repository with a shared Proposed roadmap and a branch-added
accepted spec with surplus EOF, the first prepared-overlay rehearsal returned
`whitespace-failed`. Following restoration and repeating the same arguments
with normalization returned `passed`, while the working roadmap still said
Proposed. Its projected tree was `445dcb01699792b89cb3be916bed3a5b0f32ffd9`.
Explicitly re-preparing Done before the same retry returned `passed` with tree
`3878795e1ecddc4badffd2c2bc9dfc3560d0e96f`. Thus a pass does not cover the same
planned roadmap effect. These are disposable proof objects, removed by helper
cleanup, not durable repository checkpoints.

### Stage 2 assessment and disposition

Disposition: **accept**. Response class: **local correction**, implementation-only.
Priority: blocking before acceptance readiness. The approved design already
requires qualified roadmap coverage, restoration and bounded correction; this
is a missing executable sequence, not a new protected requirement or plan defect.
It undermines Automated Evidence 3's claim of a coherent retry path and can lose
the permitted status effect or defer discovery until after real archive.

Recommended correction in Change Execute:

1. Make the supported first whitespace failure an explicit retry branch. Keep
   its original diagnostics and successful restoration result; do not apply the
   terminal-failure stop to a failure that this branch is handling.
2. Before the normalized rerun, re-prepare and verify the identical authorized
   Done-status overlay from the same qualified T. Retain the original entry-state
   snapshot for restoration, including absence. If T, the source bytes or the
   authorized edit changes, requalify rather than claiming identical inputs.
3. Rerun with the same evidence qualification and roadmap option. On any failed
   retry, restore the original entry state and follow existing failure routes.
   Preserve the separate roadmap-only conflict fallback; do not silently omit
   the overlay to obtain a normalization pass.
4. Check the combined EOF/roadmap sequence with the existing small Git/runtime
   fixture or an equivalent focused observation. Show that a passing retry
   includes the intended status bytes and a failed retry restores entry state.
   Inspect the actual instructions as well; a prose-token assertion is not proof.

Affected delivery/proof: Completion step 5 and its supporting focused test or
observation in `tests/openspec-archive-rehearsal.test.mjs`, plus correction evidence.
Operations need not duplicate the lifecycle-specific retry; change it only if
needed to keep its existing shared rule consistent. Preserve the helper API,
trusted evidence checks, accepted plan/deltas, ordinary edit checks, standalone
behavior, Plan Review ownership, roadmap-only fallback, all archive/conflict/
validation/setup stops and immutable A. No roadmap file, host action, new
command, runtime, publication or real consumer completion is required.

Keep Automated Evidence 1–2's current passing component results. Repeat the
focused suite if its test changes; repeat the corrected documentation walk,
focused links, strict change validation and owned-diff whitespace check. Resolve
only after the combined retry checks the intended overlay, failure restoration
remains exact, and originating Change Review independently verifies the result.

Authority: this fresh review invocation permits review records and checkpointing,
not implementation correction. Earlier approval requested the initial executor
and this reviewer; it is not exact authority for this newly assessed correction.
Recommend owner-authorized Change Execute followed by bounded return to this
Change Review. No executor or replacement reviewer was launched. Human Acceptance
1 remains pending and is not requested while this finding is open.

## Feedback Item 1 — fresh reviewer launch and shorter-title retry

Source: current launch header, proposal's exact owner sequence and plan-review's
Stage 2 record. The owner authorized this fresh reviewer and one shorter-title
retry after a title-length failure. Disposition: **accept**, **no change** to the
reviewed plan or delivery. The prior no-retry stop was **waived**, not passed;
its risk was another launch failure or ambiguous session. This receiver's exact
cwd, canonical branch, delivery SHA and workspace inventory match the handoff,
and its own admission passed. That observation does not rewrite the earlier
failure or grant another launch, correction, acceptance or publication effect.


## Owner-authorized correction handoff

After the review recommended the exact Review Finding 1 correction and return
to Change Review, the owner replied: “Yes handoff to sol 6.1 low”. This approves
Change Execute for the recorded retry-sequence correction, its focused proof,
and the required bounded return to Change Review. It also approves one fresh
Pi `openai-codex/gpt-6.1-sol` / low executor launch in this change workspace.
The earlier missing-authority stop is now resolved for this correction only;
the finding itself remains open. The receiver must independently qualify
Governance and Execute admission and consume the complete remediation above.
No plan, roadmap, Human Acceptance, archive, publication, Windows or live
consumer effect is approved. No new reviewer launch is approved by this reply;
the executor must follow the owning Review's receiving and launch gates.


## Review Finding 1 — bounded correction resolution

Automatic bounded Change Review assessed `2ebac4b067e895ad5e97f4211e9a96fd5c5693ba`,
with initial correction `a92c8885` and predecessor `dc21644a` preserved.
Disposition remains **accept / local correction**; status: **resolved**.
Completion now explicitly limits normalization to the qualified EOF branch,
re-prepares and verifies the same Done overlay, retains the original entry-state
snapshot, restores it on failed retry, and distinguishes a handled first failure
from the unresolved result. Roadmap-only conflict fallback and all other stops
remain. Direct instruction inspection plus the real-runtime combined fixture
support resolution within the stated manual-sequence limits; no claim of future
agent compliance or live completion is made. No plan or roadmap correction.
Human Acceptance 1 is now eligible and remains pending; no archive authorized.
