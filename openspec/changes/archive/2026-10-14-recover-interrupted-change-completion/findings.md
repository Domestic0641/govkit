# Change Review — Stage 2 dispositions

## Receipt and scope

Owner requested “Stage 2 disposition” of the external Stage 1 packet supplied
in conversation history. This is a manual conversational receipt, not an
Issue-backed receipt or an internally isolated reviewer run. The proposed
Issue was not authorized or published here. Advice grants no correction authority.

Inspected baseline: `1e2dd46750c6c250216e5198a486d7aacad84d28`, preserving
implementation checkpoint `6c19d33e` and stable plan `53b95ffb`. Human entry;
context-integrated assessment of F1–F3 and dependent proof. The eight-path
delivery scope is unchanged. No roadmap relationship or protected-plan change.

## F1 — Working-tree copy with HEAD-based temporary commit

**Disposition: reject. Response: no change.**

The implementation does read current OpenSpec inputs and initialize its
quarantined index from HEAD. That is the approved design, not in itself a
mismatch: the real archive also reads current files, and the helper replaces
the temporary tree's specs with the rehearsed output, including additions
and deletions. HEAD supplies the whitespace baseline and unaffected tracked
content, not an alternative source for the archive inputs. The packet has
not demonstrated an archive-output divergence caused by uncommitted inputs.
Unreviewed delivery changes still require the existing acceptance/overlap
and safe-Git guards; the rehearsal does not authorize them.

Reject both proposed fixes as requirements of this result. Copying from HEAD
could instead omit current inputs that the real archive will consume. A blanket
clean-openspec prerequisite would add a restriction not needed to establish
the reported claim and may reject legitimate evidence-only changes.
No helper, help text, tests, documents, requirements or acceptance scope change.
Preserve working-tree rehearsal, quarantine, failure stops and existing guards.
Reopen if a concrete admissible state produces materially different real and
rehearsed spec output; dirty state alone does not establish that result.

## F2 — Temporary commit requires Git identity

**Disposition: defer. Response: no change (optional assurance).**

The dependency is real: the helper does not supply author/committer values to
commit-tree. Missing identity is caught and reported as setup-failed with Git's
diagnostic; the temporary directory is removed, and step 5 forbids proceeding.
The procedure explicitly requires resolution of the exact setup prerequisite.
This is a safe pre-archive stop, not evidence of a stranded archived target or
false pass. Ordinary completion also needs a real completion commit. No current
claim requires identity-free operation, so usefulness is not a correction gate.

Retain the advisory option of scratch-only author/committer values as context,
not approved work. If separately authorized, affect only the helper environment
and an identity-free fixture; preserve real Git configuration, quarantine,
cleanup, result schema and completion ordering. Repeat focused isolation tests
and strict validation; success would mean identity-free scratch operation
without changing host configuration. No Windows-host action is authorized or
needed for this disposition. No active improvement packet is created.

## F3 — No setup-failed fixture

**Disposition: defer. Response: no change (optional assurance).**

The focused test file covers the five approved cases, not setup-failed.
The missing case does not invalidate those observations or contradict the
approved evidence plan. The catch/finally path is directly inspectable.
An invalid-target-ref fixture could add assurance in separately authorized
work, but fails before temporary-directory creation and therefore cannot by
itself prove cleanup after allocation. A cleanup claim would need a failure
after allocation. Preserve the five cases, CLI contract and existing proof.
No test, documentation, task or requirement change is required now.

## Result and limits

No accepted correction and no Execute handoff. Stage 2 is stable for these
three supplied findings; no scope expansion or Human Acceptance is inferred.
The disclosed T-moving race remains unresolved by design. Focused Linux tests
pass 5/5; full-suite and Windows results remain the recorded delivery evidence,
not newly reproduced results. See evidence.md for checks and checkpoint scope.


## Final review closure

Final whole-delivery verification and documentation audit are recorded under
“Final Change Review and Human Acceptance 1” in evidence.md. The reviewed
implementation remains unchanged from `1e2dd467`; readiness checks introduced
no new material finding. F1 stays rejected and F2/F3 deferred with no change.
No blocking finding or correction remains. Human Acceptance 1 is passed from
the owner's explicit “Accept” after the procedure/race walkthrough; the actual
sequence and remaining proof limitations are preserved in evidence.md.
Change Review is stable and accepted. Completion remains separately authorized
and must pass its own current prerequisites; nothing was archived or published.
