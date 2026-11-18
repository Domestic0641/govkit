# F1: the owner's answers

Work session F1 wrote these operations from "The owner's stop" in `conversion/adoption/decisions.md`. They apply the owner's answers OA1, OA12 and OA13, and the wording of `routing.progress` that the planner decided (`plan-review.md`, "Execute escalation: S3's wording operations"). The ids run from OP-A1.

Every operation acts on `openspec-kit2/framework.md` after the splice. Each passage is held there by an adopted item or by the new text of an earlier operation, and several of the `Ref:` lines are the new text of an operation of S2. The retired drafts keep the wording from before this sitting for these passages.

No operation is written for:

- OA2 to OA9: the owner deferred the eight shared-checkout questions.
- OA10 and OA11: nothing is adopted in `openspec-kit2/`.
- OA14: no state line is added, and "No state line." stays as it is.

## The citations of the session rules (OA1)

One operation for each step. A step that cites several of the rules has them in one operation. Each rule is added at the end of the step's rules, in the order of the owner sheet's list.

## OP-A1 · `idea.intent` › `read-context`: Ref: rules `sessions.planner-session`
- target: `openspec-kit2/framework.md`
- within: `## idea.intent ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
- supersedes: OP-P107
~~~~~~old
   - Ref: facts `project.inventory`, `project.context`, `project.spec-text`, `idea.summary`; helpers `openspec-show`, `follow-up`
~~~~~~
~~~~~~new
   - Ref: rules `sessions.planner-session`; facts `project.inventory`, `project.context`, `project.spec-text`, `idea.summary`; helpers `openspec-show`, `follow-up`
~~~~~~

## OP-A2 · `idea.research` › `conduct-where`: Ref: rules `sessions.orchestration`
- target: `openspec-kit2/framework.md`
- within: `## idea.research ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `work.delegation`
~~~~~~
~~~~~~new
   - Ref: rules `work.delegation`, `sessions.orchestration`
~~~~~~

## OP-A3 · `idea.research` › `delegate-research`: Ref: rules `sessions.launches`, `sessions.waiting`
- target: `openspec-kit2/framework.md`
- within: `## idea.research ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
- supersedes: OP-P120
~~~~~~old
   - Ref: helpers `session`
~~~~~~
~~~~~~new
   - Ref: rules `sessions.launches`, `sessions.waiting`; helpers `session`
~~~~~~

## OP-A4 · `idea.research` › `review-research`: Ref: rules `sessions.route-kinds`, `sessions.owner-questions`
- target: `openspec-kit2/framework.md`
- within: `## idea.research ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
- supersedes: OP-P121
~~~~~~old
   - Ref: rules `review.rigor`, `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`, `sessions.context`
~~~~~~
~~~~~~new
   - Ref: rules `review.rigor`, `research.sources-and-depth`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`, `sessions.context`, `sessions.route-kinds`, `sessions.owner-questions`
~~~~~~

## OP-A5 · `research.execute` › `what-is-established`: Ref: rules `sessions.owner-questions`
- target: `openspec-kit2/framework.md`
- within: `## research.execute ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `evidence.validate-relative-to-claim`, `owner.authority`; steps `investigate`
~~~~~~
~~~~~~new
   - Ref: rules `evidence.validate-relative-to-claim`, `owner.authority`, `sessions.owner-questions`; steps `investigate`
~~~~~~

## OP-A6 · `change.propose` › `what-solution`: Ref: rules `sessions.orchestration`
- target: `openspec-kit2/framework.md`
- within: `## change.propose ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `planning.explore-stance`, `planning.minimum-sufficiency`, `planning.outcome-fidelity`, `research.credible-choices`, `planning.compose-existing`, `planning.protected-meaning`, `evidence.reuse-truthfully`, `roadmap.relationship`; facts `project.spec-text`, `project.context`; helpers `openspec-show`
~~~~~~
~~~~~~new
   - Ref: rules `planning.explore-stance`, `planning.minimum-sufficiency`, `planning.outcome-fidelity`, `research.credible-choices`, `planning.compose-existing`, `planning.protected-meaning`, `evidence.reuse-truthfully`, `roadmap.relationship`, `sessions.orchestration`; facts `project.spec-text`, `project.context`; helpers `openspec-show`
~~~~~~

## OP-A7 · `change.propose` › `write-meaning`: Ref: rules `sessions.planner-session`
- target: `openspec-kit2/framework.md`
- within: `## change.propose ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
- supersedes: OP-P126
~~~~~~old
   - Ref: helpers `follow-up`
~~~~~~
~~~~~~new
   - Ref: rules `sessions.planner-session`; helpers `follow-up`
~~~~~~

## OP-A8 · `change.write` › `read-approved-meaning`: Ref: rules `sessions.planner-session`
- target: `openspec-kit2/framework.md`
- within: `## change.write · Write the plan`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `research.sources-and-depth`; facts `project.context`, `plan.progress`; helpers `openspec-show`
~~~~~~
~~~~~~new
   - Ref: rules `research.sources-and-depth`, `sessions.planner-session`; facts `project.context`, `plan.progress`; helpers `openspec-show`
~~~~~~

## OP-A9 · `change.execute` › `are-the-tasks-done`: Ref: rules `sessions.route-kinds`
- target: `openspec-kit2/framework.md`
- within: `## change.execute ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `docs.one-owner`, `docs.quality`, `evidence.reuse-truthfully`, `sessions.context`; facts `plan.progress`, `git.changes`
~~~~~~
~~~~~~new
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `docs.one-owner`, `docs.quality`, `evidence.reuse-truthfully`, `sessions.context`, `sessions.route-kinds`; facts `plan.progress`, `git.changes`
~~~~~~

## OP-A10 · `change.execute` › `plan-executable`: Ref: rules `sessions.owner-questions`
- target: `openspec-kit2/framework.md`
- within: `## change.execute ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `recovery.bounded`, `owner.authority`; facts `plan.progress`; helpers `follow-up`
~~~~~~
~~~~~~new
   - Ref: rules `recovery.bounded`, `owner.authority`, `sessions.owner-questions`; facts `plan.progress`; helpers `follow-up`
~~~~~~

## OP-A11 · `change.execute` › `next-tasks`: Ref: rules `sessions.orchestration`
- target: `openspec-kit2/framework.md`
- within: `## change.execute ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `work.delegation`, `sessions.context`
~~~~~~
~~~~~~new
   - Ref: rules `work.delegation`, `sessions.context`, `sessions.orchestration`
~~~~~~

## OP-A12 · `change.execute` › `delegate-tasks`: Ref: rules `sessions.launches`, `sessions.waiting`
- target: `openspec-kit2/framework.md`
- within: `## change.execute ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: helpers `session`
~~~~~~
~~~~~~new
   - Ref: rules `sessions.launches`, `sessions.waiting`; helpers `session`
~~~~~~

## OP-A13 · `change.execute` › `verify-units`: Ref: rules `sessions.route-kinds`, `sessions.owner-questions`
- target: `openspec-kit2/framework.md`
- within: `## change.execute ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `review.rigor`, `verification.by-risk`, `verification.observable-completion`, `evidence.validate-relative-to-claim`, `evidence.live-behaviour-check`, `docs.one-owner`; facts `plan.progress`
~~~~~~
~~~~~~new
   - Ref: rules `review.rigor`, `verification.by-risk`, `verification.observable-completion`, `evidence.validate-relative-to-claim`, `evidence.live-behaviour-check`, `docs.one-owner`, `sessions.route-kinds`, `sessions.owner-questions`; facts `plan.progress`
~~~~~~

## OP-A14 · `execute.worker` › `is-each-task-done`: Ref: rules `sessions.owner-questions`
- target: `openspec-kit2/framework.md`
- within: `## execute.worker ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `recovery.bounded`, `evidence.validate-relative-to-claim`
~~~~~~
~~~~~~new
   - Ref: rules `build.coding`, `verification.by-risk`, `verification.observable-completion`, `recovery.bounded`, `evidence.validate-relative-to-claim`, `sessions.owner-questions`
~~~~~~

## OP-A15 · `change.complete` › `owner-acceptance`: Ref: rules `sessions.cleanup`
- target: `openspec-kit2/framework.md`
- within: `## change.complete ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `owner.authority`, `verification.observable-completion`, `planning.outcome-fidelity`, `roadmap.relationship`, `routing.follow-up-outcomes`, `sessions.context`; facts `sequence.item-status`; helpers `sequence-status`, `follow-up`
~~~~~~
~~~~~~new
   - Ref: rules `owner.authority`, `verification.observable-completion`, `planning.outcome-fidelity`, `roadmap.relationship`, `routing.follow-up-outcomes`, `sessions.context`, `sessions.cleanup`; facts `sequence.item-status`; helpers `sequence-status`, `follow-up`
~~~~~~

## OP-A16 · `change.complete` › `ready-to-archive`: Ref: rules `sessions.planner-session`
- target: `openspec-kit2/framework.md`
- within: `## change.complete ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `review.rigor`, `roadmap.relationship`, `owner.authority`; facts `plan.progress`; helpers `openspec-archive-rehearsal`, `integration-check`, `openspec-show`, `follow-up`, `admission`
~~~~~~
~~~~~~new
   - Ref: rules `review.rigor`, `roadmap.relationship`, `owner.authority`, `sessions.planner-session`; facts `plan.progress`; helpers `openspec-archive-rehearsal`, `integration-check`, `openspec-show`, `follow-up`, `admission`
~~~~~~

## OP-A17 · `change.complete` › `record-completion`: Ref: rules `sessions.cleanup`
- target: `openspec-kit2/framework.md`
- within: `## change.complete ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `verification.observable-completion`, `recovery.bounded`, `routing.follow-up-outcomes`; helpers `follow-up`
~~~~~~
~~~~~~new
   - Ref: rules `verification.observable-completion`, `recovery.bounded`, `routing.follow-up-outcomes`, `sessions.cleanup`; helpers `follow-up`
~~~~~~

## OP-A18 · `review.planning` › `read-plan`: Ref: rules `sessions.planner-session`
- target: `openspec-kit2/framework.md`
- within: `## review.planning ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `review.rigor`, `review.isolation`
~~~~~~
~~~~~~new
   - Ref: rules `review.rigor`, `review.isolation`, `sessions.planner-session`
~~~~~~

## OP-A19 · `review.planning` › `execute-now-or-hold`: Ref: rules `sessions.route-kinds`, `sessions.launches`, `sessions.waiting`
- target: `openspec-kit2/framework.md`
- within: `## review.planning ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `owner.authority`, `owner.clear-communication`, `sessions.context`
~~~~~~
~~~~~~new
   - Ref: rules `owner.authority`, `owner.clear-communication`, `sessions.context`, `sessions.route-kinds`, `sessions.launches`, `sessions.waiting`
~~~~~~

## OP-A20 · `review.delivery` › `read-delivery`: Ref: rules `sessions.planner-session`
- target: `openspec-kit2/framework.md`
- within: `## review.delivery ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `review.rigor`, `review.isolation`; facts `plan.progress`, `git.changes`
~~~~~~
~~~~~~new
   - Ref: rules `review.rigor`, `review.isolation`, `sessions.planner-session`; facts `plan.progress`, `git.changes`
~~~~~~

## OP-A21 · `review.worker` › `inspect-and-challenge`: Ref: rules `sessions.owner-questions`
- target: `openspec-kit2/framework.md`
- within: `## review.worker ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `review.rigor`, `evidence.validate-relative-to-claim`, `planning.explore-stance`; steps `read-product`
~~~~~~
~~~~~~new
   - Ref: rules `review.rigor`, `evidence.validate-relative-to-claim`, `planning.explore-stance`, `sessions.owner-questions`; steps `read-product`
~~~~~~

## OP-A22 · `review.dispose` › `verify-each-finding`: Ref: rules `sessions.owner-questions`
- target: `openspec-kit2/framework.md`
- within: `## review.dispose ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `review.correction-routing`, `review.rigor`, `planning.protected-meaning`, `planning.unique-meaning`, `planning.minimum-sufficiency`, `planning.change-boundaries`, `evidence.validate-relative-to-claim`, `evidence.reuse-truthfully`, `owner.authority`
~~~~~~
~~~~~~new
   - Ref: rules `review.correction-routing`, `review.rigor`, `planning.protected-meaning`, `planning.unique-meaning`, `planning.minimum-sufficiency`, `planning.change-boundaries`, `evidence.validate-relative-to-claim`, `evidence.reuse-truthfully`, `owner.authority`, `sessions.owner-questions`
~~~~~~

## OP-A23 · `review.dispose` › `correction-reach`: Ref: rules `sessions.planner-session`, `sessions.route-kinds`, `sessions.launches`, `sessions.waiting`
- target: `openspec-kit2/framework.md`
- within: `## review.dispose ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
   - Ref: rules `review.correction-routing`, `review.isolation`, `review.rigor`, `roadmap.relationship`, `recovery.bounded`, `owner.continue-or-stop`, `owner.authority`, `sessions.context`
~~~~~~
~~~~~~new
   - Ref: rules `review.correction-routing`, `review.isolation`, `review.rigor`, `roadmap.relationship`, `recovery.bounded`, `owner.continue-or-stop`, `owner.authority`, `sessions.context`, `sessions.planner-session`, `sessions.route-kinds`, `sessions.launches`, `sessions.waiting`
~~~~~~

## OP-A24 · `sessions.from-a-follow-up`: Applies becomes `linked`
- target: `openspec-kit2/framework.md`
- within: `## sessions.from-a-follow-up ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
**Applies:**
pasted
~~~~~~
~~~~~~new
**Applies:**
linked
~~~~~~

## OP-A25 · `sessions.another-repository`: Applies becomes `linked`
- target: `openspec-kit2/framework.md`
- within: `## sessions.another-repository ·`
- kind: replace
- source: OA1; AD271; the owner sheet, Q1, option (a)
~~~~~~old
**Applies:**
pasted
~~~~~~
~~~~~~new
**Applies:**
linked
~~~~~~

## The always-on wording (OA12, OA13, `routing.progress`)

## OP-A26 · `routing.working-mode` › "DIRECT": step 1, the say-back is the first output
- target: `openspec-kit2/framework.md`
- within: `## routing.working-mode ·`
- kind: replace
- source: OA12; the owner sheet, Q12
~~~~~~old
1. Say the scope back. Before any tool call that writes, the label write included, tell the owner what will change, where, what is left out, and what working outside the actions means for the project. Do this also when the owner's message already gives the scope and the yes.
~~~~~~
~~~~~~new
1. Say the scope back. Your first output after the owner's message is text to the owner, before any tool call that writes, the label write included. It says what will change, where, what is left out, and what working outside the actions means for the project. Do this also when the owner's message already gives the scope and the yes.
~~~~~~

## OP-A27 · `routing.focus` › "Check before acting": read the label again at every message that asks for a change
- target: `openspec-kit2/framework.md`
- within: `## routing.focus ·`
- kind: replace
- source: OA13; the owner sheet, Q13
~~~~~~old
Before acting on an owner message that asks for any change or effect, compare it with the label as the command shows it, never as you remember it. Read the label with `osgk session-label show`. When the owner's message is itself the yes to a new mode or target, no read is needed before the label write: the write prints the label it replaces, and you compare on that output before any other call.
~~~~~~
~~~~~~new
Before acting on an owner message that asks for any change or effect, read the label again with `osgk session-label show`, never from memory, and compare. Do this for every such message, also when it continues the work in hand. The one exception: when the owner's message is itself the yes to a new mode or target, write the label without reading it first. The write prints the label it replaces, and you compare on that output before any other call.
~~~~~~

## OP-A28 · `routing.progress`: "the user" becomes "the owner"
- target: `openspec-kit2/framework.md`
- within: `## routing.progress ·`
- kind: replace
- source: AD253; C/plan-review.md, Execute escalation: S3's wording operations
- supersedes: OP-P289
~~~~~~old
briefly update the user
~~~~~~
~~~~~~new
briefly update the owner
~~~~~~

## The accepted audit items

No audit item gets an operation.

- AU1 and AU2 are accepted with no text change: each disposition in `decisions.md` is itself the record.
- AU3 is a correction to the owner sheet's counts. Part 5 of the sheet carries the sentence.
- AU4 is answered by the planner's recommendations for Q12 and Q13, which the owner has decided (OP-A26, OP-A27).
