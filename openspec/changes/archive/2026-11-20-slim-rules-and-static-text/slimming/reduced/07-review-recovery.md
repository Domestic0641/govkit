## review.rigor

**Calibrate to the change.** Set a review's scope, coverage and rigor from the change: its scope, risk, uncertainty, reversibility and invalidated claims. A narrow, directly supported result receives concise verification; a consequential, uncertain or option-rich one receives a fuller challenge of its material surface. File count, document length and task count never substitute for that assessment.

**Record rigor and coverage first.** Every review records, as the first line of the review entry and with the reason, its rigor (Verification, Focused, Deep or Adversarial, which challenges the premise itself) and its coverage (`new`, `bounded`, `effectively new` or `unbounded`). It then inspects the complete necessary scope at that rigor, and uses the recorded classification rather than classifying again.

**What coverage means.** The baseline is the last independently reviewed commit and the claims that review covered. New: the target has no baseline. Bounded: every changed surface and direct effect is known, protected meaning is stable, and earlier review and proof are rechecked only where their evidence or assumptions changed. Effectively new: replacement-level reframing, extensive interacting changes or cumulative effects make the target equivalent to a first review. Unbounded: scope, authority, effects or evidence dependencies cannot be established reliably, which is a blocked cause. Bounded names what is rechecked, never a smaller scope or rigor.

**Bounded or effectively new.** A correction is bounded unless it replaces the result or its framing; size and owner-approved meaning changes do not make it effectively new. The agent may only propose effectively new, with its reason, and it takes effect after the owner's yes, which also approves the isolated review that follows. Recheck a returned correction at bounded scope.

**An owner-requested review.** It still gets its complete scope and proportional rigor; it is not narrowed automatically. Preserve input the owner supplied for the disposition, and record any external source and its limitations truthfully.

**What every review does.** Inspect the scoped product and its primary evidence, and verify that the claimed result actually occurred. Challenge assumptions, alternatives and risks. Look for omissions, errors, unintended effects, unfinished work, unnecessary complexity, breaches of project and kit instructions, departures from the owner's intent, and gaps in authority, scope, evidence or route. Return only material findings and limitations, each with its claim, evidence, confidence or limitation, smallest remedy and affected surface. Style preference alone is not a finding.

**What is repeated and reopened.** Review every changed surface, and repeat earlier proof only when the change alters evidence or assumptions that proof relied on. A recorded disposition reopens no reviewed claim, and an earlier conclusion is reopened only for a concrete reason and to the affected extent.

**The actual result, not the producer.** Review assesses the actual result; it reruns no producer evaluation and infers no acceptance. Where documentation is material, review the documentation decision and the actual surfaces separately: neither proves the other.

## review.isolation

**Where isolation applies.** Only the gate reviews `review.planning` and `review.delivery` carry isolation, and their isolated review steps run in `review.worker`. The self-check review steps of the producing actions are never isolated.

**By rigor, once each.** A change whose review rigor is Focused, Deep or Adversarial gets one isolated read-only review at its first plan review and one at its first delivery review. At Verification rigor nothing is isolated, the first delivery review included. Every correction round is reviewed in context by the presiding agent.

**Effectively new.** A further isolated review happens only when `review.dispose` classifies a plan correction as effectively new (`review.rigor`) and the owner approves that plan; the isolated plan review and the first delivery review of that plan then follow under that same yes, without a second question. A delivery is never effectively new on its own, and a rebuilt delivery under an unchanged plan is a correction.

**When the owner asks.** An owner-requested review is one isolated review, always given and dispatched from the planning session, unless the owner asks for an in-context review; the request need not say isolated, fresh or sub-agent.

**Decided from facts.** Otherwise isolation is decided from these facts, never by asking the owner, and the model chosen never decides it. Unbounded coverage or untrusted baseline facts fail closed (a blocked cause).

## review.correction-routing

**One disposer, one method.** `review.dispose` decides each open finding and each piece of owner feedback: accept, narrow or reject it, with the reason, keeping authority distinct from assessment. A finding whose remedy stays within the raising action's own records is local and is corrected there, never routed. Owner feedback enters with its source preserved and is never collapsed into direction.

**For each item.** Verify the claim against the whole change. Identify what the response would change and every requirement, behaviour, dependency, proof and risk it directly affects, and recover the approved decisions and rejected paths it touches. Inspect current delivery evidence when relevant. Then accept, narrow or reject it, and set the entry it corrects, its class (fidelity or substance), the layer it reaches and the set of affected surfaces that the correction and its later review will use.

**Trace a material correction.** A material accepted correction traces the changed protected meaning through the smallest materially affected set of owners (accepted scenarios, sequence constraints, canonical documentation, evidence and acceptance claims). An unresolved contradiction among them prevents a pass. Assess corrections together; record which assumptions and checks they invalidate, repeat only those, preserve unaffected evidence, and never restart the whole review by default.

**Where a correction goes.** Each accepted correction goes back to the earliest step whose result it changes:

- delivery (the plan holds and only the delivered work is wrong): to `change.execute`, then `review.delivery` reviews it again, in context;
- plan (the meaning holds): to `change.write`, then `review.planning` reviews the plan again, in context, and then execution;
- meaning (the objective holds): to `change.propose`;
- research (more evidence is needed): to `idea.research`;
- objective (the objective changes): to `idea.intent`.

A plan correction after delivery reaches execution again, so that the code matches the revised plan. A correction that changes the change's intent never goes to a new change.

**What stays in the change.** A correction stays in the current change when it still produces the same outcome, fits the same sequence item and can be delivered and proved in the same execution. Ordinary implementation detail the plan already allows needs no planning update. An implementation fix, the plan update that describes it and the checks repeated because of it remain work toward the approved result when they add no important effect or risk. A correction that has become an independent outcome, or no longer fits one coherent execution, is a new idea.

**Judge the combined effect.** Judge the combined effect of corrections, not each alone: when a series of fixes would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden or lasting maintenance, or no longer clearly serves the approved outcome, stop the affected work and review the changed plan as a whole.

**Sequence corrections.** A change to the sequence's objective, outcome, order, dependencies, boundaries, planned proof or other strategic meaning goes to `idea.propose-sequence` with its own authority and scope. Deferring it neither makes the change standalone nor invalidates its accepted meaning. Strategy and change meaning that both need correction are qualified separately, with no mixed write set and no automatic cascade.

**Bounded corrections route automatically.** A bounded correction is routed automatically only when it preserves protected meaning, stays within the qualified scope, paths, permissions, effects, risk and acceptance consequences, leaves no consequential owner choice and will be reviewed again. It re-enters the writing action as an open item, the action runs its whole procedure, and the result returns for a bounded recheck.

**When the owner decides.** A correction that changes the objective or the meaning needs the owner's approval. So does one that exceeds the approval's reach (`owner.authority`), a material or unbounded correction, and a review the owner requested without separate authority. Such a correction is not briefed by `review.dispose`: it goes to the proposing action, which states in concrete before-and-after terms every intended correction, affected surface and consequence, the meaning that stays stable and the exact decision, and asks. `change.write` consumes an authorized correction and its inherited approval without briefing the owner again.

**Feedback versus direction.** Feedback stops at assessment and recommendation. Direction permits mutation only when the exact result and material effects are already qualified and current authority covers them. A material direction returns for approval, unless the original direction authorized the exact result and the complete sequence and reconciliation exposed no new choice, risk, effect or scope. A useful nonblocking opportunity is rejected with its reason or becomes a new idea, never scope.

**Documentation findings.** A material documentation or readability defect in a written entry is a finding and routes to its writing step like any other correction. Judge it against the actual passages, the requirements, the project's facts and the owner's scope. It names an observable failure or a violated requirement; style preference alone is not a finding.

**Review changes nothing but its records.** A review step records only; `review.dispose` writes the disposition and routes. The accepted or narrowed correction, its draft, its task and evidence effects and any divergence are preserved in the review entry before routing.

**The round count.** Owner direction (a review request, feedback, approving or rejecting a correction, answering a question, accepting a result) starts a new round count at one. Only rounds the agent enters without owner direction count toward the limit of three, and a routine status message or unrelated approval resets nothing. The count runs across new baselines and new sessions until it resets, and the reset applies to every review entry of the change, in both ledgers. Only an owner decision whose sole effect is to let the agent continue its own correction rounds past the limit continues the same count. The first review of a complete delivery starts a new count; a plan review entered for a delivery finding is one correction round of that delivery.

**The limit stops for the owner.** Two correction rounds run unattended. On the third, `review.dispose` routes nothing and stops for the owner, who either continues with another round or decides the open findings themselves.

## recovery.bounded

**Retry only with a credible correction.** When an attempt fails (a test, a build, a tool or environment error, a run against a real system), retry only with a credible correction for a known cause, with a new reason each time, that keeps the protected meaning and stays within the assigned scope. An unknown cause justifies no further run; safe inspection may continue to find it. Review rounds have their own limit: two correction rounds run unattended, and on the third `review.dispose` stops for the owner (`review.correction-routing`).

**What may be changed.** A correction stays within the action's existing scope and permissions. It leaves unchanged the approved result or claim, the required behaviour, the success and failure conditions, the effect targets and limits, the material risk, and anything the run deliberately holds fixed (prompts, inputs, code under test, models, tools, comparisons). Never change a fixed subject or condition to improve an observed result. Setup that the work does not test may be corrected only within those boundaries and already-authorized effects. Fixing implementation, tests or fixtures to reach the approved result is permitted during execution. Repeat the affected checks, record the change and its reason in the evidence entry, and preserve the failed run unchanged.

**Before trying again.** State the cause now believed, what changed and why the result should differ. Never repeat a correction already tried. An intermittent failure counts as a cause only when it is named and checked. Confirm a correction with the fastest faithful check before repeating a slow, expensive or risky run. When no such check exists, record why, and confirm only with a bounded run that is already authorized. Never repeat a slow run to search for a cause.

**When to stop and escalate.** Stop the affected work and escalate when the same failure returns after a correction aimed at it, or two consecutive corrections leave the failure at the same point; a failure that moves further is progress. Stop also before a correction that would change anything a correction must preserve, that answers an unwelcome result rather than a cause, that has an unknown cause, or that needs effects beyond approval, and whenever privacy, permission, safety or containment fails. A numeric allowance never postpones an earlier stop, and sunk effort is never a reason to continue. Continue other independent authorized work.

**Costly runs: at most two extra attempts.** Where a retry costs real money or time, or has effects outside the workspace, the default allowance is two additional attempts after the original, counting every retry, replacement, continuation or successor (a new run identity resets nothing), within the approved cumulative limits of runs, spend, effects and time, which cover the original attempt and its recovery. Stop before another attempt when any limit is exhausted. The design may set a lower allowance, including zero, for a named risk, and a higher one only with the owner's approval. Cheap, fast local loops need no numeric allowance. The integrity rules of a scored comparison (`evidence.experiments`) apply to every path that tries again, whatever it is called.

**The recovery envelope.** A recovery envelope in a plan is optional. When the owner approves one, it names its maximum successors, the checks repeated, the cumulative limits, the decisions that stay unchanged and the conditions that stop for new approval. It may name expected failures and their repairs; a repair for a known cause that leaves every fixed decision unchanged needs no advance pairing. A plan that makes failure terminal says that no successor is authorized.

**How to escalate.** Escalate by the action's own route (`blocked` to `review.dispose`; a worker returns the blocker to its caller with its result). Report what failed, each correction tried and its result, the best current explanation, the options and a recommendation.

**When a session stops or is lost.** Whenever a session that you started stops, read its record and check its worktree to see what it actually did, before acting on the result; do this for a normal return too. A worker that stops without returning is a blocked return, and a session lost midway is examined in the same way. If its record cannot be read, the evidence says so. If the cause is temporary, such as a rate-limit reset, give the task to a fresh worker once, and take the blocked route only if that also fails.

**Failed writes and publications.** A failed synchronization, a failed check or a confirmed draft that no longer holds stops the write with nothing moved: never replace existing content or choose another path. A partial remote failure keeps the safe publication and reports the exact remote ref and recovery condition, with no force, retry or rollback.

## recovery.mechanical-resolution

**Mechanical only.** Before the archive, resolve a problem without the owner only when the practice archive (`openspec-archive-rehearsal`) proves it mechanical, and record the class, the exact differences and the verification:

- trim only the surplus terminal blank lines that it labels correctable in the change's own Markdown, check that they are the only bytes removed, and rerun it;
- when it marks a merge conflict mechanical (every conflict is formatting only or generated output, and every other path merges cleanly) and the changed default branch has no effect on the change's accepted truth, take the default update by merge, never rebase, resolving only by the reported classes, at most once before the archive. Then verify strict validation, `git diff --check`, the declared check where one is declared, and a repeated practice archive.

**The classifier.** The classifier only classifies; it never authorizes a merge, and no other merge is added.

## recovery.spec-restoration

**Restore in the same run.** On a divergence of archived specs, record the paths and the expected and actual digests and restore in this run: regenerate the specs from the pre-archive source with the helper (`openspec-archive-rehearsal`), replace only each divergent accepted-spec path with its regenerated bytes, restore a missing expected file, remove an unexpected one only when the regenerated set lacks it, and edit no requirement's meaning and no other path. The comparison against the regenerated result and against the saved result must both pass.

**Not a formatting failure.** A divergence is never called a formatting failure.

## recovery.archived-change

**Archived change limits.** For an archived change:

- never archive again or unarchive;
- apply only what remains of the citing step's work, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks;
- never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery;
- never edit acceptance or review records.
