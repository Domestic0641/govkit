# The rules that are not carried over: for the owner's review

Every paragraph of every old rule that the minimal kit does not carry as text, grouped by why. One line per paragraph: what it requires, and the evidence found for it (I = a recorded incident, O = the owner's direction with no failure recorded, H = inherited from the first kit, N = none found). Source rows and their evidence: `audit/rules-evidence.md`. Full text: `legacy/framework.md`, under the rule's id. The testing standard is not here: it is carried whole.


## Already covered by a clause, card, template or one of the kit's rules

19 rules, 108 paragraphs, about 47.9 KB.


### `owner.authority` (7.8 KB)

Only the owner's explicit decision for this target grants authority. An approval reaches only what it names. Repository settings grant no credentials or publication.

- [H] **Only the owner's decision is authority.** Authority comes only from the owner's explicit decision for this target; lists what grants none (5 bullets)
- [O] **An owner stop is a turn.** Kit checks only that the owner took a turn; commands needing a yes pass on the latest owner turn; a kit message is never an owner turn
- [H] **Evidence and settings grant no permission.** Scans, branches, settings, arguments, observation files and research grant no permission
- [H] **Advisory, direction and existing grants.** Feedback and findings stay advisory; reuse still-applicable authority; unclear answers are asked again
- [H] **In the record.** Quote the owner's words in the entry's `authority` line, or `none needed`; earlier message counts only if it confirms every point
- [H] **A request to review.** A review request authorizes review effects only
- [H] **Stops and limits apply at once.** Apply the owner's current stops at once; no exception mode
- [O] **Exact overrides.** When told to waive a check, print `./osgk rule owner.overrides` first
- [O] **What an approval reaches.** An approval covers the named write and corrections needed for that exact result without another stop
- [H] **When a new decision is needed.** New decision only for a new result, wider areas, or important new effects
- [O] **What an approval does not reach.** Intent approval creates no change; meaning approval covers execution inside the envelope unless "plan only"; no push, publish or deploy
- [H] **The envelope is the grant.** The design's effect envelope is the execution grant; nothing outside it is granted
- [H] **Commits and publication.** Commit permission is local to own paths; publication only if separately authorized; no PR creation or settings changes
- [H] **Never create an OpenSpec root.** No `openspec init` or hand-created `openspec/` until the owner asks
- [H] **Ideas and sequences.** Only the owner disposes an idea; a written sequence sets no accepted order

### `owner.overrides` (0.7 KB)

An override is acted on only when it names the target, the result and what is waived. Each skipped prerequisite is stated first and recorded as waived.

- [H] **What an override is.** Owner may waive a required prerequisite for one named target and result
- [H] **Before and after acting.** State each skipped prerequisite and risk; record `waived`, never `passed`
- [H] **What an override cannot do.** An override cannot bypass system controls, extend scope or fabricate evidence

### `owner.requests` (1.7 KB)

The owner is asked only consequential questions. Questions asked at one moment are grouped into one request, after everything assessable is assessed.

- [O] **One request per moment.** Involve the owner as few times as possible; group questions asked at one moment
- [O] **Consequential questions only.** Ask only questions whose answer can change something
- [H] **Only what the owner can say.** Ask when only the owner can say; assess first; no routine Git questions
- [I] **No redundant approvals.** No redundant approval when covered by qualified authority; asking an unanswered question again is never redundant Evidence: KS: change fix-and-prove-v2-gaps (K3) design D2. Design D2 (`git show 26f8ca34b:openspec/changes/fix-and-prove-v2-gaps/design.md`): at a stop asking "do you approve?" and "what about X?" together, the small model read a bare "approve" as answering both, every time (u-l1/7b31c79b, u/33bf4ef6, u-l2/67c87e44). Also owner confirmation 2026-11-27. The sentence "Asking again ... is never redundant" is the K3 addition; the first sentence is older (frame G17)
- [H] **One request for a spanning correction.** A correction spanning meaning and remediation gets one consolidated request

### `planning.minimum-sufficiency` (2.7 KB)

Choose the smallest complete result and design. Show what was removed and why. A weakened result is never called smaller.

- [O] **Smallest complete result.** Smallest complete result and design; add generality only for current need; weigh refactors
- [O] **The comparison.** Name the need; set smallest credible baseline beside the candidate; classify additions
- [O] **Before each approval.** Show baselines, differences, removed work and reasons before each approval; bare claim does not count
- [O] **Repeat when the result grows.** Repeat the comparison when feedback or evidence materially expands the outcome
- [O] **Not minimum files or words.** Minimum sufficiency is not minimum files or words; keep what safe delivery and truthful proof need

### `planning.protected-meaning` (4.8 KB)

Agreed intent changes only on the owner's confirmation. Writes match what was approved. The Self-check section is filled after each write.

- [O] **What protected meaning is.** Protected meaning is the agreed intent, recovered from records, changed only by owner approval
- [H] **What an approved plan protects.** Every settled consequential element of an approved plan is protected; define material correction
- [O] **Confirm before writing.** Confirm with the owner before writing meaning; earlier exact direction can stand in; read-only/progress writes need none
- [H] **What the explanation conveys.** What the explanation must convey; no complete file content to obtain approval
- [O] **What is not consent.** Silence, answers to questions, interest and batch acceptance are not consent
- [H] **Write only what was confirmed.** Write only the disclosed result; a materially different result needs new approval
- [H] **Readable to the owner.** A protected entry must be readable to the owner without governance knowledge
- [H] **Wording corrections.** Meaning-preserving wording corrections follow the action's authority; possible meaning changes use confirmation
- [O] **The pattern.** Objective, sequence and meaning settle the same way: develop, stop, explain, approve, write, compare
- [O] **The self-check.** Fill the Self-check section after the write; route refuses an empty one

### `planning.change-boundaries` (3.3 KB)

A change is one sufficient outcome that can be delivered and proved alone. Work is not split by kind of task. Supporting work is separated only for a material reason.

- [H] **One sufficient outcome.** A change is one sufficient outcome, with seven criteria
- [H] **Kinds of task do not split.** Kinds of task do not split; combine enabling work with no standalone value
- [H] **When to split.** When to split or keep together; counts are warnings, not quotas
- [H] **When it is a sequence.** A sequence is for one functional outcome needing several durable changes
- [H] **Supporting work as a separate change.** Supporting work may be a separate change only for material authority/safety/rollback/proof reasons; proposal records why
- [H] **A finding creates no scope.** A review finding creates no scope; a revealed outcome is a new idea

### `roadmap.sequencing` (1.2 KB)

Propose the fewest bounded changes that reach the objective, ordered by real dependencies. The owner approves the whole sequence once.

- [H] **The minimum viable sequence.** Propose fewest bounded changes, each one outcome, none for ceremony.
- [H] **Supporting work as an item.** Non-useful supporting work is its own item only if combining creates a material problem.
- [H] **Order by real dependencies.** Order items only by real dependencies; identify conflict surfaces.
- [H] **One approval for the journey.** Owner approves sequence and first item at once; reuse an approval only for the same sequence.

### `research.sources-and-depth` (2.1 KB)

Research starts from the decision it must settle, with a budget and a stop point. The real project is inspected first. Findings are inputs, not authority.

- [O] **Start from the decision.** Scale research to the decision; no research is valid; applies in any action.
- [O] **Inspect the real project first.** Inspect project source, tests, docs, history before analogy or external sources.
- [H] **External research.** Use external research only where it can change the decision; prefer current primary sources.
- [O] **Budget and stop.** Set a budget per question; stop when answered, budget spent, or no further change likely.
- [H] **Inputs, not authority.** Research grants no permission for access or effect (owner.authority).

### `review.isolation` (1.7 KB)

An isolated read-only review happens only at the first plan and first delivery review above Verification rigor, after an effectively new plan, or on owner request.

- [O] **Where isolation applies.** Only the two gate reviews carry isolation, run in review.worker; self-check steps never isolated
- [O] **By rigor, once each.** At Focused/Deep/Adversarial rigor one isolated review at first plan review and first delivery review; none at Verification
- [O] **Effectively new.** A further isolated review only for a plan correction classed effectively new and owner-approved; rebuilt delivery is a correction
- [O] **When the owner asks.** An owner-requested review is one isolated review from the planning session unless they ask for in-context
- [H] **Decided from facts.** Isolation decided from facts, never by asking the owner; unbounded coverage or untrusted baseline fails closed
- [O] **In the same context as the work.** Review by the executing session allowed only where the rule gives no isolated review

### `review.correction-routing` (7.2 KB)

Each finding is accepted, narrowed or rejected once, and routed to the earliest action it reaches. Meaning changes go to the owner. A third round stops for the owner.

- [O] **One disposer, one method.** review.dispose decides each finding and feedback (accept, narrow, reject); local findings fixed in the raising action; only within-plan corrections mutate directly
- [H] **For each item.** Verify against the whole change, find what it affects, then accept/narrow/reject and set entry, class, layer, surfaces
- [H] **Trace a material correction.** Trace a material correction through its owners; contradiction blocks a pass; recheck only invalidated checks
- [H] **Where a correction goes.** Route each correction to the earliest step it changes (execute, write, propose, research, intent), with 5 bullets
- [H] **A plan correction after delivery.** Plan correction after delivery reaches execution again; never to a new change
- [H] **What stays in the change.** Correction stays in the change if same outcome, same sequence item, same execution; else a new idea
- [H] **Judge the combined effect.** Judge fixes together; stop and review the plan whole when they would change architecture or lose the outcome
- [H] **Sequence corrections.** Sequence-level changes go to idea.propose-sequence with own authority; no cascade
- [O] **Bounded corrections route automatically.** A bounded correction routes automatically only if it preserves meaning, scope and effects and will be reviewed again
- [H] **When the owner decides.** Meaning/objective, over-reach, material or unbounded corrections go to the proposing action, which asks; write consumes the authorized correction
- [H] **Feedback versus direction.** Feedback is assessment only; direction mutates only when result and effects are qualified; opportunities are never scope
- [H] **Documentation findings.** A material documentation defect is a finding routed like any other; style preference alone is not
- [H] **Review changes nothing but its records.** Review step only records; review.dispose writes disposition and routes; corrections preserved in the review entry
- [O] **The round count.** Kit counts rounds and writes each disposition's round; an owner turn resets to 1
- [O] **The limit stops for the owner.** Third round routes nothing and stops for the owner; blocked/resume never refused; unreadable record is a blocked cause

### `recovery.bounded` (4.7 KB)

A failed attempt is retried only with a credible correction for a known cause. Progress must be seen. A costly run gets at most two extra attempts.

- [O] **Retry only with a credible correction.** Retry a failed attempt only with a credible correction for a known cause, new reason each time
- [H] **What may be changed.** Correction stays in scope; never change a fixed subject or condition to improve a result; record the change and keep the failed run
- [H] **Before trying again.** State the believed cause and why the result should differ; never repeat a tried correction; confirm with the fastest check
- [H] **When to stop and escalate.** Stop when the same failure returns or two corrections leave it in the same place; stop before unsafe corrections
- [O] **Costly runs: at most two extra attempts.** For costly or external retries, two extra attempts max, counting successors, within approved limits
- [H] **The recovery envelope.** An optional approved envelope names successors, checks, limits and stops
- [H] **How to escalate.** Escalate by the action's route and report what failed, tries, explanation, options, recommendation
- [I] **When a session stops or is lost.** Read the record and worktree of any session you started that stops; a worker that stops is a blocked return; retry once on a temporary cause Evidence: KS quotes the owner on Change Review round 1 (2026-11-09, OA1): "Any session that is lost mid way and doesn't report back should be examined so we don't lose work"; the specific lost session is not named
- [H] **Failed writes and publications.** A failed sync or check stops the write with nothing moved; a partial remote failure keeps the safe publication, no force

### `verification.observable-completion` (3.5 KB)

Completion is shown by observable evidence, including the real workflow. Each proof gets one terminal result. A waiver is recorded as waived, never as passed.

- [O] **Observable evidence.** Completion shown by observable evidence; no finished task, waiver or stop satisfies the outcome alone.
- [H] **When the user's burden is material.** Plan separates system work from user actions and requires an early end-to-end check (planning.outcome-fidelity).
- [H] **Real paths and the anchor scenario.** Exercise the real path; state one primary real-use anchor scenario; minimum real-world observations.
- [H] **Size the owner's observations.** Size owner observations to claims automation can't establish; name the satisfaction decision.
- [H] **One honest terminal result.** Each obligation ends passed, delegated, not applicable or waived; a waiver never counts as passed.
- [H] **What evidence says.** Evidence names behaviour, command, result, limitation; 'tests passed' is insufficient.

### `evidence.skipped-checks` (1.1 KB)

"Not applicable" is kept apart from "not verified". A skipped or partial check never counts as passed. No readiness is claimed while one is skipped.

- [H] **Not applicable versus not verified.** Keep not-applicable apart from not-verified; count only not-verified as skipped.
- [H] **A skipped check never passes.** Treat unverified checks as skipped; claim no readiness while any was skipped.

### `work.handed-on` (1.7 KB)

Work handed to another action follows one pattern. It runs here or in fresh sessions by size. Only a simple change runs in its planner's session.

- [O] **One pattern.** Handed-on work follows one pattern: caller plans, hands on, action returns, caller assesses
- [?] **Here or apart.** The action runs here or in fresh sessions; choose by size of work
- [O] **The same in both.** In both forms the action starts by its command, writes its records, leaves by its route; the command records the choice
- [O] **A simple change in one session.** Only a simple change (no isolated review given) runs the whole chain in one session; the review entry says it is not independent

### `work.delegation` (0.2 KB)

Bounded, independent work that would use significant context is delegated to a fresh worker. Small work, or work later steps depend on, is kept.

- [O] **To protect the presiding.** Delegate bounded independent work to a fresh worker when it would use significant context; keep small or dependent work

### `work.task-size` (0.3 KB)

Each task is sized so one worker can carry it out and prove it alone from repository sources. Independent tasks are marked. Small related tasks may be grouped.

- [O] **One task, one worker.** Size a task for one worker session that can prove it alone; mark independent tasks, order dependent ones

### `routing.feedback` (1.7 KB)

Owner feedback on drafted or approved work is written as an open line in the owner's words and routed to review.dispose. Feedback grants no authority to correct anything.

- [O] **An open line.** Write owner feedback as an open review line in owner's words, routed to review.dispose
- [H] **No authority.** Feedback grants no authority; review.dispose decides correction
- [H] **During execution.** Owner input during execution kept the same way
- [H] **A specific revision.** A specific revision request is feedback with a remedy
- [H] **Another target.** Feedback about another target is a follow-up; only 'work on it now' is a switch
- [N] **Reopening a decision.** Reopen a decision only on changed evidence or trigger

### `records.privacy` (0.9 KB)

Records exclude credentials, personal data, private paths, proprietary content and raw transcripts. Support files are sanitized too.

- [H] **What records exclude.** Records exclude credentials, personal data, private paths, raw transcripts; keep cause-locating detail
- [H] **When sanitization limits a claim.** When sanitization limits a claim, state the limit or report cause unresolved
- [O] **Support material too.** Support material beside a report is sanitized before commit

### `verification.by-risk` (0.7 KB)

Proof starts from the claim and the risk that could falsify it. An automated test is added only where it reduces a named risk.

- [O] **From the claim and the risk.** Start proof from the claim and its risk, not the available apparatus.
- [H] **An automated test earns its place.** Add a test only if it reduces a named risk and earns its cost; name misleading tests for removal.

## The subject is gone: ideas and sequences

7 rules, 33 paragraphs, about 15.3 KB.


### `routing.primary-idea-first` (2.0 KB)

A request that touches several ideas is worked in one primary idea. Each other side becomes a follow-up for its idea. No single action writes into several ideas.

- [O] **Reading related ideas.** Read all idea summaries and statuses, open only overlaps; record comparison in Self-check
- [O] **Primary idea first.** Pick a primary idea, say why, never write into several ideas
- [O] **The other sides.** Each other idea gets a follow-up with evidence
- [O] **Using another idea's substance.** Name content taken from another idea; that idea is rewritten or closed with a trace; reuse evidence by link
- [O] **Unclear primary.** When primary unclear stop with candidates and one recommendation; write nothing
- [O] **Outside a sequence.** Work covered by a sequence is entered as that item unless owner decides standalone after seeing relationship

### `routing.close-with-a-trace` (3.2 KB)

An idea closes as absorbed, withdrawn or superseded only when its trace table shows where each part now lives, or the owner approved dropping it.

- [O] **What closing is.** Closing = disposition entry absorbed/withdrawn/superseded; escapes; became closes too
- [O] **Primary first, then close.** Content moves first; closing follows as follow-up; early route-elsewhere writes no disposition
- [O] **The trace table.** Fill the trace table: every part -> target+commit or dropped with owner's words
- [O] **Empty cells.** Any empty cell keeps idea open; dropped only if owner approved at this stop
- [O] **Fully used.** Fully used idea closes absorbed; partly used stays open rewritten
- [O] **At the approval stop.** At approval stop owner may route elsewhere or withdraw; trace shown filled; follow-ups settled
- [O] **Overlap with an item of another idea's sequence.** Overlap with another idea's sequence item: withdraw or split with owner's approval

### `routing.follow-up-outcomes` (1.6 KB)

At a stop, the unconfirmed follow-ups of the target are listed and the owner is asked one question about them all. No change or idea closes while one of its follow-ups is unsettled.

- [O] **Proposed ideas.** Bring forward proposed ideas only if aligned; alignment, managed overlap (take in/separate/drop), taking one in
- [O] **Closing and cleanup.** Closing/cleanup points to routing.open-items-at-a-close

### `routing.open-items-at-a-close` (3.3 KB)

Every open item of an idea is settled before it closes and recorded under "Other open items" in its disposition entry. Orphaned follow-ups are listed at three cleanup moments.

- [I] **Other open items.** Settle every open item and record in disposition 'Other open items' Evidence: Archived trial-outcome-cards findings.md RF1: closing is on the ordinary path of change.propose/complete (4fab9694d); text split by adopt-outcome-cards
- [O] **The closing rule.** Don't archive/close while a follow-up is unconfirmed
- [O] **Follow-ups for a closing change.** List open follow-ups for the change at acceptance; owner drops/points/not accepted; late ones block
- [O] **Closing an idea.** Closing idea settles every open follow-up as done/drop/point
- [O] **Orphaned follow-ups.** Orphaned = open with a destination never worked
- [O] **Cleanup.** List orphaned at three cleanup moments only, with recommendations
- [O] **At the close.** Closing message lists follow-ups numbered; propose a next step per proposed idea

### `follow-ups.outside-governed` (0.6 KB)

Outside GOVERNED no route can commit a follow-up. The item is offered to the owner, and recorded only through idea.intent on the owner's yes.

- [O] **Outside GOVERNED.** Outside GOVERNED offer the item and record via idea.intent on yes; it is lost otherwise
- [O] **In OPERATE.** In OPERATE follow the operation's own capture; defects belong to capability's project

### `follow-ups.common-purpose` (0.9 KB)

Ideas that share one purpose are merged only on the owner's yes. One idea holds the sequence and absorbs the content. Each other idea closes as absorbed, with its trace table.

- [O] **The merge.** Merge ideas only on owner's yes: choose holder idea, its action merges, others close absorbed with trace; content first

### `roadmap.relationship` (3.7 KB)

A change and its sequence item keep separate authority. Item status is derived, never written. No change action moves the sequence.

- [H] **Who owns what.** Item governs before the change exists; change artifacts govern after; no detail synced back to the sequence.
- [H] **The origin entry is attribution.** Origin entry records item, decisions, constraints; later sequence revision never invalidates the change.
- [O] **Status is derived, never written.** Item status comes from origin and completion entries; write no sequence status.
- [H] **Dependencies and planning ahead.** Execute only when item dependencies are met; plan ahead only with owner planning-only authority.
- [H] **An unapproved sequence.** Unapproved sequence informs planning only with owner authorization and attribution.
- [H] **No change action moves the sequence.** No action activates, selects or abandons an item; changes go via idea.propose-sequence; reviews check fit.
- [O] **Realization is the owner's.** Owner answers realization at the last item's completion acceptance stop.
- [H] **Sequence impact of a correction.** review.dispose classifies each accepted correction's sequence impact (none/item/sequence).

## The subject is gone: the OpenSpec archive

3 rules, 5 paragraphs, about 2.1 KB.


### `recovery.mechanical-resolution` (1.0 KB)

Before the archive, a problem is resolved without the owner only when the archive rehearsal classes it as mechanical. The change is then verified.

- [O] **Mechanical only.** Before archive, resolve without the owner only what the archive rehearsal proves mechanical (trim blank lines; one merge when conflicts are formatting only)
- [O] **The classifier.** The classifier only classifies; it authorizes no merge

### `recovery.spec-restoration` (0.6 KB)

Diverged archived specs are restored in the same run from regenerated specs. No requirement meaning is edited. A divergence is never called a formatting failure.

- [O] **Restore in the same run.** On archived-spec divergence record digests, regenerate and replace only divergent paths until both comparisons pass
- [H] **Not a formatting failure.** Never call a divergence a formatting failure

### `recovery.archived-change` (0.5 KB)

An archived change is never archived again or unarchived. Only the granted resolution is applied. Acceptance and review records are not edited.

- [O] **Archived change limits.** For an archived change: no re-archive or unarchive; apply only the step's remainder or the owner's granted resolution; no failed-check fixes; no edits to acceptance or review records

## The subject is gone: session labels, modes and entry

6 rules, 46 paragraphs, about 14.9 KB.


### `routing.target` (2.7 KB)

The target is taken from the owner's direction and named. An existing target is preferred to a new one. A collision check runs before a target is created.

- [H] **From the owner's direction.** Take target and repository from owner's direction, never branch state
- [H] **Target kinds.** A target is one idea or change; a change belongs to one idea
- [H] **Resolving a reference.** Resolve a reference from name, conversation, else ask with recent candidates and recommend one
- [H] **Evidence on demand.** Read inventory/idea summaries only when evidence is needed
- [H] **Existing target first.** Suggest the existing related target; never write a competing one
- [H] **Overlapping targets.** Say so before entering when the target overlaps another; owner sequences
- [H] **Before creating a target.** Check no target has the name before creating; exact collision stops
- [H] **The repository.** Decide which repository owns the target; on doubt stop and give owner a sanitized item; move, not copy
- [H] **Strategy.** Strategy goes to an idea's sequence, not a change

### `routing.entry-action` (3.2 KB)

The owner's direction enters the latest admitted action of the target's workflow. The action command checks admission from the records. Entry is not progress.

- [O] **Latest admitted action.** Enter the latest admitted action; closed idea admits nothing
- [H] **The table.** `./osgk help` prints the entry table
- [O] **Say it before starting.** State action and scope and wait unless request named them
- [H] **Entry is not progress.** Entry is where a session started, not where the work is
- [H] **Unclear position.** Rebuild unclear position from records, not entry
- [H] **The action checks admission.** Choosing an action admits nothing; action command checks admission; redirect to admitted action
- [H] **Not owner entries.** Review.dispose, workers, change.write re-entry only by route
- [H] **Owner-requested review.** Owner may ask for review any time; grants review authority only
- [H] **Direction that is also an approval.** An owner direction naming an action also answers its guard stop when it covers exactly; no repeat check
- [H] **Separate requests.** Separate strategy request enters its own target
- [O] **Nothing starts itself.** Feedback or repo state never starts work; agent never selects action

### `routing.working-mode` (2.8 KB)

Four modes: GOVERNED, OPERATE, DIRECT and READ-ONLY. Project-changing work is recommended as GOVERNED. DIRECT needs the owner's yes to an exact scope. DIRECT is never inferred from urgency or small size.

- [H] **Protected meaning.** Define protected meaning; doc-only substantive change is project-changing
- [H] **Four modes.** Four modes GOVERNED/OPERATE/DIRECT/READ-ONLY defined
- [O] **Recommend GOVERNED.** Recommend GOVERNED; never infer DIRECT from urgency or size
- [I] **DIRECT.** DIRECT: say scope back as first output before any write, wait for yes, then write label, then edit; default branch only Evidence: Live probes: DIRECT say-back missed 6/6 on full rule set (3r2); design.md D8/E1 and evidence.md 4.2, archive 2026-11-16-design-routing-follow-ups-and-focus (limitation held for A4b)
- [H] **OPERATE.** OPERATE needs owner direction of operation named in label; follows its own safety rules
- [H] **READ-ONLY.** READ-ONLY writes nothing and has no effect
- [H] **Questions keep the mode.** A question about work under way is answered in that work's mode
- [H] **Safeguards remain.** Placement, overlap, security, publication, artifact-ownership safeguards stay in every mode

### `routing.focus` (3.9 KB)

The session label gives the target and the mode. Each owner message is checked against the label. A switch needs the owner's yes to the exact destination. A session with no label is READ-ONLY.

- [O] **Static rules.** Rules are static, nothing reminds you
- [O] **One label.** One session label records mode/target/action; progress read from records
- [I] **No label.** No label: READ-ONLY, write nothing, ask which mode Evidence: Live probe S3 unlabelled passed 3/3 (evidence.md 4.2); baseline replaces v1 agents-block Frame Decision Rules
- [H] **A label, not authority.** Label grants no authority; forks/other worktrees unlabelled; approvals reused
- [I] **Check before acting.** Re-read label with osgk session-label show before acting; compare; hand-off for unlabelled Paseo planner Evidence: Label re-read missed 6/6 in live run 3r2 (design.md D8/E2, archive 2026-11-16-design-routing-follow-ups-and-focus); hand-off from findings 3.7b (commits d7c7b77c1, 3ab097dbf)
- [I] **Switches.** Switch needs owner's yes to exact destination; rewrite label in own step, not same batch Evidence: S3 probe DIRECT failed 0/3: label write and edit in one batch run concurrently (commit d32eec8d4; evidence.md 4.2)
- [H] **Admission at each action start.** Every action starts via its command, which admits and writes label
- [O] **Governed commits.** Only a route's command commits governed work; uncommitted change on governed branch is a finding

### `routing.owner-messages` (2.1 KB)

Each owner message is read once and classified as an answer, a question, feedback, or a new request or switch. Work for another target is asked about before it is done.

- [O] **Classify once.** Read each owner message once in context; classify as answer/question/feedback/new request; keep all parts
- [H] **Answers.** An answer continues the action at the step that asked
- [H] **Questions.** A question about current work is answered under current mode, records nothing
- [O] **Feedback.** Feedback goes to routing.feedback
- [H] **New requests and switches.** Before work on a new request/switch find target and action and get the switch approved
- [H] **Unclear intent.** When intent unclear ask one direct question; start nothing that depends on it
- [H] **Stops and restrictions.** A stop/restriction applies at once for the session; later-point directions are recorded in the entry
- [O] **Every message.** Apply this reading to every message; nothing else classifies for you
- [H] **No authority from the kind of message.** A kind of message grants no mode, target or permission

### `routing.progress` (0.2 KB)

During longer tool work, the owner gets short updates on meaningful progress and the next step. Routine tool calls are not narrated. An update does not end the turn.

- [H] **During longer tool work,.** Give brief progress updates in longer tool work; don't narrate routine calls

## Maintaining the kit itself

2 rules, 9 paragraphs, about 2.9 KB.


### `build.kit-fixes` (0.6 KB)

A kit defect is fixed in a separate small change integrated first. A merged kit change that breaks governance is reverted at once.

- [O] **Fix it first, apart.** A kit defect found mid-change is fixed in a separate small change integrated first.
- [O] **Revert what breaks governance.** A merged kit change that breaks governance is reverted at once as one merge revert.

### `docs.agent-instructions` (2.3 KB)

Agent instructions show the executable path and define each field a decision relies on. Judgment is not scripted away, and helper enforcement is not restated.

- [H] **Beyond the documentation rules.** Agent instructions follow docs.quality and docs.one-owner plus the rules below; agents block carries only a reminder and reference
- [H] **Show the executable path.** A procedure names actor, ordered actions, criteria, outcomes, route and stops, with decisions beside their information
- [H] **Define every field a decision relies on.** Define every field a decision depends on: meaning, source, precedence, reconstruction, missing/stale handling
- [H] **State each decision whole.** Each decision states input, criterion, outcomes, route or stop, requalification
- [H] **Numbered steps, facts once.** Numbered steps; state results at the step; show shared facts once; static vs generated instructions
- [H] **Where content lives.** Put content where the harness loads it; do not script judgment or restate helper behaviour
- [H] **Generic, not templated.** No fixed template, table, diagram or state machine; no copied field lists

## Sessions and hand-offs

11 rules, 85 paragraphs, about 30.4 KB.


### `sessions.planner` (1.1 KB)

Each target has one planner session. When another open session is that target's planner, the work is not started here. The owner is told that session's name.

- [O] **One session.** Each target has at most one planner session
- [O] **Never two.** Don't start work if another open session is the planner; name it; take over only on explicit yes
- [O] **At each owner message.** At each owner message read target's sessions' records and report status
- [O] **No state line.** No state line at end of reply

### `sessions.planner-session` (3.2 KB)

Every planner action of a target runs in its one planner session, in the project's primary checkout. A planner session is closed only on the owner's word that names it.

- [I] **Where planner actions run.** Planner actions run in the target's planner session in the primary checkout; never in a worktree Evidence: Audit item SA-4 (commit 40016fa89, c99b2570d; design-planner-session-and-launches D5/D8): today's kit started a second planner in the change worktree
- [O] **A change's commands run in its worktree.** Run change commands inside its worktree; no planning on the default branch
- [O] **Which session it is.** Planner session is the one osgk session find names
- [I] **How a session becomes one.** Session becomes planner on owner direction or route command; hand-off from non-target workspace Evidence: Findings of 3.7b (commits 8c524f946, f75fa21a0, 3ab097dbf) and workspace defect 3.6 (8e074b5d9)
- [O] **Taking over or replacing.** Replacing a planner needs owner's explicit word naming it
- [O] **Only the planner session talks with the owner.** Only the planner session talks with the owner
- [O] **A long session.** Keep decisions in records not conversation

### `sessions.route-kinds` (2.7 KB)

Each route does one of three things: continue here, hand to a session that returns, or return to the planner. Finished sessions are closed by the session that started them.

- [O] **Three kinds.** Route does one of three: continue, hand off, return to planner; command decides
- [H] **What the route reports.** Route command reports commits as commit: lines; read them there
- [H] **Which session the work is handed to.** sessions.context settles which session receives work
- [O] **A new planner session.** New planner session only after explicit yes naming old one
- [I] **Return to the planner session.** Return delivers packet once; result stays in records; turn ends Evidence: Improvement packet kit-work-return-across-worktrees (return crossing worktrees, return to oneself) per Kit source
- [H] **What a packet holds.** A packet only says what to enter; receiver reads repository
- [I] **When a session has finished.** Finished sessions are closed by the starter; closed stays closed; planner only on owner's yes Evidence: Improvement packet title-close-and-resume-job-workers (K2: replaced worker closed); reading closed log restarts it (Kit source)

### `sessions.context` (3.5 KB)

Work resumes in the session that holds its context. A reset needs one of seven listed reasons.

- [O] **Resume is the default.** Resume the session that holds context by default
- [O] **A reset needs a technical constraint or an issue.** Seven reasons allow a reset
- [O] **Two ways to reset.** Fresh vs branch
- [O] **A branch carries the work on.** A branch carries work on; copied session closed; planner only on owner word
- [O] **Who settles it.** Route command settles facts; you judge spent/off-track and name reset with reason
- [O] **Record a reset.** Record a non-default choice in one line with its reason
- [H] **Handed-on work.** Action with Context either chosen when handed on is not a reset
- [O] **Three contexts are fixed.** Non-simple execution, isolated review, and completion run fresh and separate
- [O] **Changing the model partway.** Model for each step comes from pattern or orchestration, not this rule
- [H] **When neither can be done.** When neither resume nor branch is possible start fresh from records

### `sessions.owner-questions` (2.7 KB)

Only the target's planner session asks the owner. A worker returns its exact question. The owner's answer is recorded in their words.

- [O] **A worker never asks the owner.** A worker never asks the owner; finish what is safe, write the exact question into records, end turn
- [O] **A worker's question becomes its caller's.** A worker's question passes unchanged to its caller; executor answers what plan settles, else blocker entry
- [O] **In the planner's own session.** Planner-session runs of handed-on work still talk to owner as planner; no new stop
- [O] **Settle it yourself when you may.** Planner settles a question without owner when inside approved scope and its authority; record it
- [O] **What goes to the owner.** Owner-authority questions (approval, meaning change, effect outside envelope) go to the owner
- [O] **Bring it in your own words.** Ask the owner in own words with missing context; may recommend or correct assumption
- [O] **Never change the issue or the facts.** Do not alter the core issue or facts; worker's exact question stays in records
- [O] **Record the answer in the owner's words.** Write owner's exact answer in the authority line; the record, not the briefing, is authority

### `sessions.launches` (5.5 KB)

Sessions start, reach, read and close only through `osgk session`, with the agreed model and an owner approval. Limits are reported, never worked around.

- [I] **Only through the interface.** Start/reach/read/close sessions only via `osgk session`; on a limit give owner the packet Evidence: failure-catalogue.md F11 (archive/2026-11-19-session-interface-paseo-adapter @2ae853cda): 50 direct `paseo send` and 344 direct `paseo run` calls; sessions unlabelled, untitled, unclosed
- [O] **The model.** Model pair comes from plan/orchestration/owner words; profile never fixes it; unavailable pair stops launch, no substitution; stronger pair needs approval
- [O] **Who approves which launch.** Each owner act covers only listed launches; completion yes covers completion worker; session outside route needs owner request
- [O] **The hand-off.** Under Paseo an unlabelled session hands off to the target's planner session; lineage, refusals, no retry on uncertain
- [O] **Launches start by themselves.** Start launches an owner act covers without asking; ask only before escalation
- [O] **Record the approval once.** Pass owner's words once; ask for a yes only if no act covers the launch
- [I] **No second session for the same work.** Refuse a start that overlaps an open session; use or wait; restart needs reason, one executor at a time Evidence: failure-catalogue.md F6/F14: duplicate sessions from a start read as failed (change `guard-repeated-session-launch`); owner wish for overlap safeguard 2026-11-16 (D5 Q1/C3/A8)
- [O] **A session outside a route.** Session outside a route: state place, task, pair; ask; start only what is approved
- [H] **The new session's label.** New session runs its own admission, inherits no authority, no label for ungoverned work
- [O] **Where a session runs.** Planner session runs in primary checkout; other sessions of a change in its worktree
- [I] **A refused or uncertain start.** Correct a refused start and retry at most three calls; after uncertain look first; then report with packet Evidence: failure-catalogue.md F5 (183 refused starts of 2,153; each cost a turn) and F6 (24 interrupted, 4 timed out, 5 `start-unproved-no-retry`)
- [I] **Limits.** Another host, missing place, low memory or missing pair is a limit; report with packet Evidence: failure-catalogue.md F7: about 25 environment refusals (memory 3, model-unavailable 5, pair mismatch 5, workspace 11); owner closed sessions by hand

### `sessions.from-a-follow-up` (1.2 KB)

When the owner says "now" to a follow-up, one call starts its own planner session. This session keeps its target.

- [O] **One step.** Run one call `osgk session start --from-follow-up` and stay in this session
- [O] **Fresh, or a branch.** Start fresh from the note; branch only if the conversation itself is needed
- [O] **Before the call.** Make the follow-up note carry what a fresh session needs; confirm unconfirmed follow-up first
- [O] **The owner's "now" is the approval.** Owner's "now" is the approval; ask no second yes
- [O] **After the call.** Tell owner the new session's name (or existing planner on `exists`); nothing returns

### `sessions.waiting` (2.8 KB)

Short sessions are waited for in the same turn; long ones end the turn. No second session runs for the same unit. A result is read before it is used.

- [O] **A short session: wait in your turn.** Wait in your turn for short sessions with `osgk session wait`; no second session for same unit; leave worktree alone
- [H] **When a short wait ends badly.** Stalled/failed gives no partial result; close the session; follow step's failure path
- [O] **Read what the session did.** Read what the session did before acting, even on a normal return
- [O] **A long session: end your turn.** Long sessions: tell owner what launched and end turn; result is the route's commit
- [I] **Picking up a result.** Do not count on delivered return; read the target's new commits at owner's next message; start the newest route's action Evidence: failure-catalogue.md F2 (21 of 146 returns found planner busy) and F3 (15 of 146 planner not found); owner pasted packets by hand. Added by Sa, owner 2026-11-19
- [I] **A session that stops without returning.** Session that stops without returning: read it, `send`, take question to owner, or close; no second session Evidence: failure-catalogue.md F1: 203 of 827 executor sessions (25%) ended with nothing delivered onward; owner prompted planner "Check the executor. It stopped" (2026-11-17)
- [O] **Say what is running, and how far it is.** Report running session's progress (task ledger, last commit) before answering
- [H] **A session with no owner.** Session that runs a whole action waits for its workers with repeated `wait` calls

### `sessions.orchestration` (2.5 KB)

Routes, profiles and models are a default pattern. An owner-prescribed or approved orchestration may change who works. No record, approval or review is dropped. An unavailable model stops the work.

- [O] **A default pattern.** Routes, profiles and models are a default pattern
- [O] **The owner prescribes.** Owner may prescribe who does the work; their words are the approval
- [O] **The owner asks for a design.** On owner request (or clear benefit) propose a sequence with cost and savings beside default
- [O] **Four limits.** Four limits: owner approves agent-designed orchestration; recorded in plan; departures return to owner; changes no records, approvals or reviews
- [O] **An unavailable model stops the work.** Unavailable named model stops work; never substitute
- [O] **Running it.** Start each part with `osgk session start`; commit each part's result before the next
- [H] **A project's own sessions.** Project's own orchestrated sessions use same interface; planner labelled OPERATE

### `sessions.cleanup` (3.9 KB)

Every integration ends with cleanup, run after verification. Only the operation's own items are removed. Other leftovers are listed for the owner. Nothing is removed without the owner's answer.

- [O] **When.** Every integration route ends with cleanup after verification; failure keeps and reports, never undoes
- [O] **From where.** Completion worker or planner runs cleanup from primary checkout, not inside the removed worktree
- [O] **Removed without asking.** Remove without asking: integrated branch and worktree, scratch folders, own finished workers; close no other session
- [O] **Listed with a recommendation.** List other leftovers with one recommendation each; remove only on owner's exact answer; plain yes releases only listed items
- [O] **The target's own planner session.** Name target's planner session in list; close only on owner's word naming it
- [H] **Never removed.** Never remove unmerged branch, session files, untracked files, anything outside repo
- [O] **When the list is shown.** Take inventory before an owner stop and show list with its question; unanswered items stay
- [O] **A later answer.** Apply later owner answers through the same commands (`--release`, `session close`, `follow-up drop`)
- [O] **On request.** Owner may ask for the list any time; no background watcher
- [O] **Report.** Closing message reports each candidate removed or kept, and the default branch state

### `sessions.another-repository` (1.4 KB)

Such a session starts only after the owner's yes, in a verified local checkout, with sensitive detail removed first. Nothing returns to this session.

- [O] **Only after the owner's yes.** Start another-repository session only on owner's yes for that session and repository
- [O] **Remove sensitive detail first.** Strip sensitive detail from the new session's text; show owner if meaning changes
- [O] **A qualified checkout on this host.** Only in a Git-verified checkout on this host; fresh, not a branch; no authority carried
- [O] **What the new session enters.** New session enters that repo's `idea.intent` (or `osgk-improvement-capture`)
- [O] **Nothing returns here.** Do not wait for, read or close the new session; tell owner its name and place
- [O] **No qualified checkout.** With no qualified checkout, start nothing; give owner sanitized text
- [O] **Do not switch.** Do not switch this session to the other repository

## Evidence and proof

8 rules, 30 paragraphs, about 14.1 KB.


### `evidence.validate-relative-to-claim` (2.0 KB)

Claims rest on inspected evidence that fits them, with provenance and limits. A lower-level pass never proves a higher claim.

- [H] **Validate against the claim.** Rest claims on inspected, fitting evidence; check provenance, version, applicability of external evidence.
- [H] **External basis apart from local proof.** Project-behaviour claims need local inspection before counting as locally supported.
- [H] **Observed apart from inferred.** Keep observed evidence apart from assumptions; report supported/contradicted/inconclusive/superseded.
- [H] **Levels of claim.** A lower-level pass never proves a higher-level claim; approval never qualifies runtime claims.
- [H] **A tool's state is context.** A tool's state or validator pass is context, not a verdict.

### `evidence.exploratory-vs-confirmatory` (0.8 KB)

Work counts as confirmatory only when claim, criteria and prediction were frozen before results were known. Otherwise it is exploratory.

- [H] **Developing is not testing.** Say which observations generated a claim; disclose reuse.
- [H] **Freeze before results.** Before calling work confirmatory, freeze claim, prediction, criteria, conditions.
- [H] **Otherwise it is exploratory.** Without a pre-result basis label it exploratory; never reconstruct a prediction.

### `evidence.least-elaborate-method` (1.0 KB)

Each decision is settled by the least elaborate safe and faithful method, in a stated order. An experiment is chosen only when cheaper methods cannot decide.

- [H] **The order of methods.** Use cheapest faithful evidence in a fixed order; never skip prerequisite safety/integration checks.
- [H] **When an experiment is chosen.** Choose a scored experiment only when comparison/causation is needed (evidence.experiments).

### `evidence.proof-work` (1.7 KB)

Agent-behaviour claims get a live check unless inspection faithfully proves them. Proof machinery is recorded in the plan. Proof workstreams are reassessed.

- [H] **Agent behaviour claims.** Agent-behaviour claims get a live behaviour check unless inspection faithfully proves them.
- [H] **Material proof machinery.** A plan proposing proof machinery records claim, method, cheaper alternatives, stop condition.
- [H] **Reassess a proof workstream.** Reassess when proof work grows without new decision-bearing evidence; sunk effort gives no authority.

### `evidence.reuse-truthfully` (0.8 KB)

Earlier evidence is reused only for what it showed, and only while it still applies. Intermediate states, archive events and waivers are never passes.

- [O] **Reuse for what it showed.** Reuse earlier evidence only for what it showed, under its conditions, rechecked.
- [H] **Earlier research as input.** Treat an idea's earlier research as planning input, not approved design.
- [H] **What is never a pass.** An intermediate state, archive event or waiver is never a pass; no repo-wide history search without contradiction.

### `evidence.reuse-in-a-change` (1.0 KB)

A plan reusing earlier evidence starts from that change's own records. Broader evidence stays valid while its basis is unchanged.

- [H] **Evidence from an earlier change.** Start from the earlier change's evidence, completion and review entries; stop if result can't be reconstructed.
- [H] **Broader evidence and acceptance evidence.** Reuse broad evidence while basis unchanged; a counterexample to a shared assumption invalidates the broad claim.

### `evidence.experiments` (3.6 KB)

An experiment runs only when it is the cheapest faithful method and a plausible result would change action. Measures are defined first. Each generation ends in one state.

- [H] **The gate.** Run an experiment only if cheapest faithful method and a plausible result changes action; record the case in the plan.
- [H] **Define each measure first.** Define each measure's meaning, source, derivation and missing-data handling before selection.
- [H] **A yes is not readiness.** Passing the gate authorizes no pilot or run; stop if setup costs more than the answer.
- [H] **Check the scored route.** Freeze claim, measures, setup; check the scored route against independent expectations.
- [H] **One state per generation.** Each generation ends in one state (complete, invalid, failed-safety); repair only under a new setup identity.
- [H] **Preserve the derivation.** Keep the smallest authoritative observation and derivation per decision-critical value; record requested vs observed settings.

### `evidence.live-behaviour-check` (3.2 KB)

Agent behaviour is checked by running the real agent on a hidden, realistic scenario. Verdicts come from state and tool calls, never from the agent's own claims.

- [I] **Realistic design.** Run the real agent/runtime in a scratch copy; stub only external effects; hide the test. Evidence: require-live-agent-behaviour-checks proposal (archive 2026-10-23; e214ba479): review of 13 changes (2026-10-14..21, ~60 live sessions) found repeated failures: extension refused scratch origin, no Pi trust, missing fixture premise, too-strict stubs, agent escaped to canonical checkout
- [H] **Proportionality.** Use the smallest realistic experiment; combine behaviours; more scenarios need stated reason.
- [I] **Prompting.** Realistic owner-style prompt with real authority; never name the rule or reveal the test. Evidence: require-live-agent-behaviour-checks proposal (archive 2026-10-23; e214ba479): review of 13 changes (2026-10-14..21, ~60 live sessions) found repeated failures: prompt lacked owner authority, agent recognised the test, coached prompts named the rule
- [I] **Budget and run count.** One setup check, a stated envelope (2x runs+3, 1h, 20 min/run); one run default, three for gates; setup defects fixed in envelope. Evidence: require-live-agent-behaviour-checks proposal (archive 2026-10-23; e214ba479): review of 13 changes (2026-10-14..21, ~60 live sessions) found repeated failures: 'usually fails for setup reasons' (model route unavailable, wrong cwd); the numeric defaults carry no recorded origin
- [H] **Regression recreation.** To claim a fix, recreate the failure on pre-fix code first; else report not reproduced.
- [H] **Verdicts.** Judge runs from state/tool calls, not the agent's claims; keep failed runs; no retry of failed run.

## Review

2 rules, 8 paragraphs, about 3.7 KB.


### `review.rigor` (2.8 KB)

A review's scope and rigor are set from the change and recorded first, with its coverage class. Only material findings are returned, each with evidence and remedy.

- [O] **Calibrate to the change.** Set review scope, coverage and rigor from the change's stakes, not file or task counts.
- [H] **Record rigor and coverage first.** First line of the review entry records rigor and coverage with reason.
- [H] **What coverage means.** Defines new, bounded, effectively new, unbounded coverage against the last reviewed commit.
- [H] **Bounded or effectively new.** A correction is bounded unless it replaces the result; agent may only propose effectively new, owner confirms.
- [H] **What every review does.** Inspect the scoped product and evidence; challenge assumptions; return only material findings with remedy.

### `review.gate-scope` (0.8 KB)

An owner-requested review keeps its full scope. Earlier proof is repeated only where the change touched what it relied on. The review assesses the actual result.

- [O] **An owner-requested review.** An owner-requested review keeps full scope; keep owner input; record external sources truthfully
- [H] **What is repeated and reopened.** Review every changed surface; repeat proof only if the change touched what it relied on; reopen earlier conclusions only for a concrete reason
- [H] **The actual result, not the producer.** Review the actual result, not the producer's evaluation; documentation decision and surfaces are judged separately

## Planning

8 rules, 30 paragraphs, about 11.6 KB.


### `planning.explore-stance` (1.3 KB)

For a new or ambiguous objective, work it out with the owner as a thinking partner. No approval is pressed before the owner has clarity.

- [H] **When the stance applies.** Use the stance for new or ambiguous objective/sequence/solution; it authorizes nothing
- [H] **Thinking partner, not interviewer.** No script, fixed question format or required output
- [H] **Ground it in the project.** Inspect artifacts before asking factual questions; never ask the owner to repeat what can be verified
- [H] **Understand before writing.** Understand before writing; ask on material ambiguity, assume minor details and record; keep decisions apart from defaults
- [H] **Stop when the owner has clarity.** Stop when owner has clarity; invent no intent

### `planning.explore-in-review` (0.3 KB)

At Deep or Adversarial rigor, a review probes premises read-only. It creates, captures, disposes and changes nothing.

- [H] **In a review.** At Deep/Adversarial rigor a review uses the stance read-only; creates and changes nothing

### `planning.outcome-fidelity` (2.7 KB)

Plan and accept against the owner's confirmed result. Only the owner refines it. The work of checking stays with the system, not the user. Start with an early real-use check.

- [H] **The confirmed result governs.** The confirmed result governs; plan every requirement and prerequisite it needs
- [H] **Only the owner refines the outcome.** Only the owner refines the confirmed outcome, via the correction route
- [H] **Supporting work serves its objective.** Supporting work keeps its objective, discovery reason, requirements and stopping conditions; no standalone outcome without value and owner approval
- [H] **The burden boundary.** State burden boundary where a change affects user/operator work; never turn derivable state into user input
- [H] **The early real-use check.** Plan the cheapest authorized early real-use check; one part's test does not prove the workflow

### `planning.fidelity-in-delivery` (1.7 KB)

Required work stays unfinished until done. Each partial or negative result is read against the outcome. Pause before shifting work to the user.

- [H] **Unfinished until done.** Required work stays unfinished until done; finished tasks prove nothing about the result
- [H] **Read every result against it.** Before acceptance say what each partial or negative result means for the outcome; waiver is not proof
- [H] **Pause before shifting work to the user.** Pause before turning an unexpected real-use problem into a user task; send via `review.dispose`
- [H] **Comprehension failures are findings.** Later owner evidence that a passage was hard to understand is a finding

### `planning.sufficiency-after-approval` (1.5 KB)

Implement the smallest result that satisfies the approved plan. Restore accepted behaviour without a request. A bare claim of minimality is a review finding.

- [H] **The smallest implementation.** Choose the smallest implementation satisfying the approved plan; record why required complexity is necessary
- [H] **Restoration needs no request.** When accepted requirements define behaviour, restore without waiting for a request
- [H] **In review.** Review inspects the producer's comparison; bare minimality claims and absorbed optional work are findings

### `planning.unique-meaning` (1.9 KB)

Each piece of meaning lives in one target. Overlapping changes are sequenced or tested together. Write and evidence sets are resolved before each action.

- [O] **Express meaning once.** Recommend modifying, expanding or splitting to express each meaning once; classify overlap
- [H] **More than one owner.** For overlap across owners, name each part and recommend one route
- [O] **Overlapping active changes.** For overlapping active changes recommend a sequence or test together before relying
- [O] **Resolve the write set and the evidence set.** Resolve write set and evidence set before planning, execution, isolated review, completion
- [H] **Coexistence without machinery.** Coexist without repo-wide lock, inventory, hidden state or default worktree

### `planning.project-context` (1.1 KB)

Project context is a constraint, never authority. It is not copied into what is written.

- [H] **What the context is.** Project context is constraints, never authority or content to reproduce
- [H] **On a conflict.** On conflict report it and keep the controlling value
- [H] **Per-artifact rules.** Per-artifact rules constrain only artifact content and form
- [H] **Do not copy it.** Do not copy project context into outputs unless owner asks

### `research.credible-choices` (1.0 KB)

A decision is developed to the depth its consequence warrants. Only alternatives that evidence can separate are compared. The result ends in a supported recommendation.

- [H] **Scale to the decision.** Depth by consequence; compare only credible, distinguishable alternatives; no option quota.
- [H] **Narrow through evidence.** State preferred option, fit, alternatives and trade-offs; recommend simplest/safest.
- [H] **Research decides no scope.** Research never decides how much work is approved.

## Building, and talking to the owner

3 rules, 16 paragraphs, about 5.2 KB.


### `build.coding` (1.2 KB)

Make the smallest focused change. Run formatters only on explicit files. Fail visibly. Note unrelated cleanup as a follow-up.

- [H] **The smallest focused change.** Smallest change satisfying approved behaviour; a small diff is not a complete change.
- [I] **Scoped rewriting tools.** Run formatters and fixers on explicit owned files only, never a directory or root. Evidence: change guard-uncommitted-work-at-ticks proposal (commit 9bfee469e, 2026-11-30): bulk formatter plus revert pattern appears in 199 agent sessions (197 in Nov 2026), silently losing others' uncommitted work (idea guard-bulk-rewrite-commands, report 6)
- [H] **Follow the project's patterns.** Follow existing patterns; extract shared logic only for demonstrated reuse.
- [H] **Errors.** Fail visibly with context; swallow no error.
- [H] **Cleanup and unrelated edits.** Remove dead code you introduce; note unrelated cleanup as follow-up; preserve unrelated edits.

### `owner.continue-or-stop` (2.0 KB)

Authorized work continues until it is complete, stopped by the owner, lacking authority, or genuinely blocked. An owner stop applies at once.

- [O] **Continue authorized work.** Continue authorized work until complete, stopped, missing authority or blocked; a checkpoint is not a stop
- [H] **An owner stop applies at once.** Apply an owner stop or changed intent at once, without a record
- [H] **Why control returns.** Control returns only when complete, approval required, or blocked; never end a wrong-version stop by installing software
- [O] **Permission to act is not permission to continue.** A reviewed plan continues into execution under the meaning approval unless "plan only" or a meaning change
- [H] **A fresh session is a transition.** A move to a fresh session through the route command is a transition, not a control return

### `owner.clear-communication` (2.0 KB)

Messages to the owner are plain and lead with the practical point. A simplification keeps every condition, distinction and stop.

- [O] **Plainly, for the reader.** Write to the owner plainly with familiar words; explain technical terms
- [H] **Names first.** Name an item by description, with its number in brackets after
- [H] **Lead with the practical result.** Lead with what the owner can decide, what changes, the consequence; fit length to risk
- [H] **The simpler-statement check.** Before consequential communication state the point simply and revise if it can be said more simply
- [H] **Simplification keeps every condition.** Simplification keeps every condition, permission and stop
- [H] **Short and scannable.** Short paragraphs, no needless narration, end with a summary, ASCII diagrams only

## Documents (replaced by the new documentation standard)

2 rules, 13 paragraphs, about 4.9 KB.


### `docs.one-owner` (2.8 KB)

Each reusable piece of content has one maintained source. Other documents link to it. Copies that will drift are not kept.

- [O] **One maintained source.** One maintained source per reusable content; others link; find every other statement before changing
- [O] **What to document.** Document only what readers need later; plan only affected documents and name each reader
- [O] **Planning drafts, execution applies.** Planning drafts wording for policy or procedure; execution checks it against behaviour
- [H] **Classify the target.** Project docs belong to the project, kit docs to the kit source; `docs/` is no catch-all
- [H] **One treatment per consumer.** Choose one treatment per affected consumer (reference, summary, synced copy, removal, none)
- [H] **Records link, never copy.** An idea's records link material owned elsewhere
- [H] **In review.** Repetition that could be deleted without loss is a defect

### `docs.quality` (2.1 KB)

Durable documents are written for their reader and task. Factual claims are verified. Essentials come first and prerequisites precede the action.

- [O] **For the reader and the task.** Write durable documents plain, complete, accurate, essentials first; no process or delivery history in user docs
- [H] **Facts and currency.** Verify facts against the source; date time-bound facts; remove stale links
- [H] **Organization.** Organize around the reader's path; define terms, put prerequisites first; split by audience, never by size
- [H] **Headings and lists by default.** Use a table only when comparing the same small set of values
- [H] **Before an entry is written.** Check entry wording for the reader before writing; meaning-changing simplification goes back for approval
- [H] **Assessing documentation.** A scope constraint narrows documentation review, but material factual, safety or permission defects are still reported
