# Where rules and steps may overlap

The owner asked on 2026-11-20 whether rules and steps repeat each other, and approved adding this list. A shared rule exists to hold an instruction that more than one action needs, so that it is written and kept in one place.

This list is a starting point for roadmap item M2, which slims the steps. This change edits no step and removes no rule because of this list.

**How the list was made.** `node tools/overlap.mjs <K at the base>` printed everything below the line. It compares each sentence of each reduced Statement with each sentence of each step, by the words they share. The pairs are candidates found by counting words. Nobody has judged them: a pair may be a true repeat, a rule and its application, or a chance match. A repeat in different words is not found.

---

## Rules that one action cites

A rule on one card is not shared. Each is a candidate to fold into that action's steps.

| Rule | The one action | Bytes after M1 |
|---|---|---|
| `sessions.cleanup` | `change.complete` | 3,015 |
| `planning.compose-existing` | `change.propose` | 1,238 |
| `review.correction-routing` | `review.dispose` | 5,578 |
| `recovery.mechanical-resolution` | `change.complete` | 714 |
| `recovery.spec-restoration` | `change.complete` | 637 |
| `recovery.archived-change` | `change.complete` | 528 |
| `owner.continue-or-stop` | `review.dispose` | 1,404 |

## Pasted rules that no action cites

No card shows these today.

- `sessions.from-a-follow-up`
- `sessions.another-repository`

## Sentences that a rule and a step may both say

54 pairs in 23 rules share at least six words and 60% of the shorter sentence's words. "Cited" says whether the step's action cites the rule, so that both are on one card.

### routing.close-with-a-trace

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.propose, step 5` | yes | A route elsewhere taken before the content has moved writes no disposition. | A route elsewhere taken before the other target has the content writes no disposition: |
| `change.propose, step 5` | yes | Settle every other open item of the idea before it closes, and record each one in the "Other open items" of the disposition entry: | When approving closes the idea, with the disposition became, the answers are recorded in its 'Other open items', and the orphaned follow-ups are list… |
| `change.complete, step 1` | no | `done`, `drop` with the owner's words, or `point` to the idea or change that took the content (`routing.follow-up-outcomes`, "Closing an idea"); | the owner drops it in their words, points it at another idea or change, or answers 'not accepted', which sends it to `review.dispose` ('Follow-ups fo… |

### routing.follow-up-outcomes

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.propose, step 5` | yes | a follow-up that belongs to a later item of the idea's sequence, or to the sequence itself, stays with the idea, and the stop names the item or the s… | Only an idea with a sequence, which stays open until the sequence is realized, keeps a follow-up that belongs to a later item or to the sequence itse… |
| `idea.intent, step 1` | yes | Compare each proposed idea with what the owner says they want to work on. | Read also the proposed ideas (`osgk follow-up list --new-idea`), and compare each with what the owner says they want to work on. |
| `idea.intent, step 1` | yes | Bring forward those that align with it, connect to it or overlap it, and say how. | Bring forward only those that align with it, connect to it or overlap it, and say how. |
| `change.propose, step 2` | yes | Bring forward those that align with it, connect to it or overlap it, and say how. | the proposed ideas (`osgk follow-up list --new-idea`) compared with what the owner wants this change to do, only those that align with it, connect to… |
| `change.propose, step 6` | yes | At `change.propose`, run `done` for one that the change's proposal and design take. | run `osgk follow-up done <id>`, naming the new change and its commit, for each one the change's proposal and design take, whether it was for the idea… |
| `idea.propose-sequence, step 3` | yes | With the stop's own question, list the unconfirmed follow-ups this target raised (`osgk follow-up list --origin <target>`), grouped by the target eac… | With its question the stop lists the unconfirmed follow-ups this idea raised, as one list with one question (`routing.follow-up-outcomes`, 'At a stop… |
| `change.propose, step 6` | yes | Once the change is written, run `done` for each one the change's proposal and design take, naming the change; | run `osgk follow-up done <id>`, naming the new change and its commit, for each one the change's proposal and design take, whether it was for the idea… |
| `change.complete, step 1` | yes | With the stop's own question, list the unconfirmed follow-ups this target raised (`osgk follow-up list --origin <target>`), grouped by the target eac… | First, the unconfirmed follow-ups the change raised, as one list with one question (`routing.follow-up-outcomes`, 'At a stop'). |
| `review.planning, step 2` | yes | A proposed idea is an open follow-up whose primary target is a new idea not yet created (`osgk follow-up list --new-idea`). | every overlap with an aligned proposed idea (`osgk follow-up list --new-idea`) is managed: |
| `idea.intent, step 4` | yes | With the stop's own question, list the unconfirmed follow-ups this target raised (`osgk follow-up list --origin <target>`), grouped by the target eac… | With its question the stop lists the unconfirmed follow-ups this idea raised, as one list with one question, and the proposed ideas brought forward: |
| `change.complete, step 1` | yes | A follow-up is orphaned when it is `open` and its destination will never be worked on (`osgk follow-up list --orphaned` finds them). | Third, the orphaned follow-ups (`osgk follow-up list --orphaned`), each with a recommendation to drop it or to point it at a target that will take it… |

### sessions.owner-questions

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.complete, step 1` | no | Ask the owner at the stop of the action the question is routed to, in your own words, with the context the worker may lack: | An owner question that a blocker of this action raised and review.dispose routed here is asked in this stop, with the blocker's options, recommendati… |

### sessions.launches

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.propose, step 6` | no | Every other session of a change runs in the change's worktree, and the sessions of an idea run in the primary checkout. | The idea's drafts (its review entries, its `became` disposition and the follow-ups it settles) are written in the primary checkout, the idea's place,… |

### sessions.waiting

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.execute, step 5` | yes | Do this for a normal return too, because a session's reply can misstate what it did. | It includes a normal return, because a worker's reply can misstate what it did. |

### planning.outcome-fidelity

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `execute.worker, step 2` | no | During execution, work the plan requires stays unfinished until it is done: | A task is done only when its specified behaviour is fully implemented and verified against its proof, never partial or deferred, and work the plan re… |

### planning.change-boundaries

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `idea.propose-sequence, step 1` | yes | Research or architecture inside one sufficient change does not by itself need one. | research or architecture inside one sufficient change does not by itself need a sequence. |
| `idea.propose-sequence, step 1` | yes | A sequence is for one functional outcome that needs several sequenced changes and decisions that must stay durable across them. | An objective that needs several sequenced changes, with decisions that must stay durable across them, becomes a sequence here, before any solution is… |

### planning.compose-existing

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.propose, step 1` | yes | Before adding functionality, look for what the project and its upstream tools already provide, and compose it rather than recreating it. | compose what the project and its upstream tools already provide; |

### roadmap.relationship

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `review.dispose, step 3` | yes | For every accepted correction that could change the plan's or the sequence's meaning, `review.dispose` also classifies the sequence impact: | For every accepted line that could change the plan's or the sequence's meaning, classify the sequence impact too. |
| `review.planning, step 7` | yes | Every review checks whether the change still fits its item and whether what was learned changes the sequence. | For a sequence item, the change still fits its item's result, scope, order and dependencies, and the plan's sequencing question, when the objective t… |

### roadmap.sequencing

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `idea.propose-sequence, step 3` | yes | The owner approves the whole conditional journey at once (the sequence and the first item), and an earlier approval is reused only when it covers the… | an earlier approval is reused only when it covers the same sequence exactly. |
| `idea.propose-sequence, step 4` | yes | The owner approves the whole conditional journey at once (the sequence and the first item), and an earlier approval is reused only when it covers the… | Write the sequence entry exactly as approved, with the first item marked as the owner chose. |

### research.sources-and-depth

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `research.execute, step 1` | yes | Stop when the question is answered to the confidence the decision needs, when the budget is spent, or when more searching is unlikely to change the d… | stop when the question is answered to the confidence the decision needs or the budget is spent. |
| `research.execute, step 1` | yes | source, configuration, tests, documentation, history, accepted specs, active plans, recorded decisions and observed behaviour. | inspect the real project before relying on analogy (source, configuration, tests, documentation, history, accepted specs, active plans, planning reco… |
| `idea.research, step 4` | yes | Stop when the question is answered to the confidence the decision needs, when the budget is spent, or when more searching is unlikely to change the d… | inspect the real project before relying on analogy, validate each material claim against its source and its applicability, keep observed apart from i… |
| `research.execute, step 1` | yes | Prefer current primary evidence, and when consensus matters compare independent authoritative sources. | use proportional external research only when it can materially change the decision, preferring current primary sources and comparing independent ones… |

### evidence.validate-relative-to-claim

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `review.delivery, step 4` | yes | Report a claim as supported within tested conditions, contradicted, inconclusive or superseded, never as a score. | the evidence per claim is read against the claim, external basis apart from local proof, and what it shows (supported within tested conditions, contr… |
| `research.execute, step 1` | yes | For material external evidence, check its provenance, its date or version, its fit to the claim and its applicability to the project's version, envir… | Validate each material claim against its source, its date or version, its fit and its applicability to the project; |

### evidence.experiments

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `execute.worker, step 2` | yes | Record requested and independently observed runtime settings as separate facts, and stop readiness when the claim depends on settings that cannot be … | for an experiment the requested, selected and observed runtime settings as separate facts and the claims reported one by one; |

### evidence.live-behaviour-check

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.execute, step 6` | yes | Judge each run from state, tool calls and transcript, never from the agent's own claims: | a live behaviour check is judged from state, tool calls and transcript, never from the agent's own claims; |
| `execute.worker, step 2` | yes | the prompt, the verdict and the decisive observations quoted briefly, with no raw transcripts. | for a live behaviour check one entry per run with the prompt, the verdict, the decisive observations quoted briefly and the model alias used, its und… |

### verification.observable-completion

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.execute, step 1` | yes | Execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself. | execution never asks the owner to perform work the system can reliably observe, calculate, restore or perform itself. |
| `review.dispose, step 3` | no | or waived, recording the exact owner waiver and the known limitation. | A line the owner decides to complete past at this stop is recorded on the disposition entry as waived, with the owner's exact words, the risk stated … |

### review.rigor

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `review.planning, step 1` | yes | its scope, risk, uncertainty, reversibility and invalidated claims. | bounded, or effectively new when the owner approved it so) and rigor from the change's scope, risk, uncertainty, reversibility and invalidated claims… |
| `review.worker, step 2` | yes | Return only material findings and limitations, each with its claim, evidence, smallest remedy and affected surface. | Return only material findings and limitations, each as a numbered line for the calling action's review entry with its source, the target and checkpoi… |
| `review.delivery, step 4` | yes | Review every changed surface, and repeat earlier proof only when the change alters evidence or assumptions that proof relied on. | at bounded, the affected items, repeating earlier proof only where a changed surface alters the evidence or assumptions it relied on), so completion … |
| `review.dispose, step 3` | yes | The agent may only propose effectively new, with its reason, and it takes effect after the owner's yes, which also approves the isolated review that … | bounded, or effectively new when the correction replaces the result or its framing, proposed here with its reason and taking effect only on the owner… |
| `change.write, step 5` | yes | Return only material findings and limitations, each with its claim, evidence, smallest remedy and affected surface. | write no plan element that depends on the failed meaning, record it as an open line in the review entry (the claim, the evidence, the smallest remedy… |

### review.correction-routing

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `review.dispose, step 3` | yes | Ordinary implementation detail the plan already allows needs no planning update. | Ordinary implementation detail the plan already allows is execution's and reaches no plan; |

### recovery.bounded

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.execute, step 5` | yes | If the cause is temporary, such as a rate-limit reset, give the task to a fresh worker once, and take the blocked route only if that also fails. | (a) if the cause is temporary, such as a rate-limit reset, give the task to a fresh worker once, and take the blocked route only if that also fails. |
| `change.execute, step 5` | yes | Whenever a session that you started stops, read its record and check its worktree to see what it actually did, before acting on the result; | whenever a worker session stops, the dispatching session inspects that session's record to see what it actually did, before acting on the result. |

### recovery.mechanical-resolution

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.complete, step 6` | yes | Before the archive, resolve a problem without the owner only when the practice archive (`openspec-archive-rehearsal`) proves it mechanical, and recor… | each correction proved mechanical, with its class, exact differences and verification; |

### owner.authority

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.propose, step 5` | yes | The design's effect envelope, approved with the meaning, is execution's grant: | the change's branch and worktree are created, the change folder is created there and the proposal and design written, review follows, and execution s… |
| `change.propose, step 5` | yes | Approving a meaning authorizes the execution of its plan once the plan has passed review, inside the envelope and unless the owner said "plan only"; | the change's branch and worktree are created, the change folder is created there and the proposal and design written, review follows, and execution s… |

### owner.requests

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `review.planning, step 8` | no | the meaning is re-approved at `change.propose`, that approval again covers execution once the corrected plan has passed review, and the owner is neve… | a meaning correction goes back to the owner at `change.propose`, and the approval of the corrected meaning covers execution again. |

### work.delegation

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.write, step 3` | yes | one worker can carry it out and prove it alone from repository-local sources, with its inputs, dependencies and proof stated on the task. | each task is a bounded unit that one worker can carry out and prove alone from repository-local sources, sized for one worker session (`work.delegati… |
| `change.write, step 4` | yes | one worker can carry it out and prove it alone from repository-local sources, with its inputs, dependencies and proof stated on the task. | each task is observable, names its proof and can be followed by a fresh executor working from repository-local sources alone and is a bounded unit on… |
| `review.planning, step 6` | yes | one worker can carry it out and prove it alone from repository-local sources, with its inputs, dependencies and proof stated on the task. | Each task is a bounded unit that one worker can carry out and prove alone from repository-local sources, sized for one worker session, with its input… |
| `change.write, step 3` | yes | Tasks that can run independently are marked so, and dependent ones are in order. | tasks that can run independently are marked so and dependent ones are in order; |
| `review.planning, step 6` | yes | Tasks that can run independently are marked so, and dependent ones are in order. | Tasks that can run independently are marked so, and dependent ones are in order. |

### docs.quality

| Step | Cited | The rule says | The step says |
|---|---|---|---|
| `change.write, step 3` | yes | Check its wording and organization for the reader and correct avoidable problems while the approved meaning stays unchanged; | Correct wording and organization only while the approved meaning stays unchanged. |
