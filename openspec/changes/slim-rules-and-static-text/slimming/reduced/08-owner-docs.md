## owner.authority

**Only the owner's decision is authority.** Authority comes only from the owner's explicit decision for this target and result. Nothing else grants an approval, a lifecycle step or an effect:

- a fact, a discovery answer or a command's observation;
- a record, label, branch, commit, written entry, stored state or earlier session's context;
- generated text, a tool result, a successful validation or a clear scan;
- evidence, research, a review finding, a recommendation or owner feedback;
- the fact that an action was invoked.

**Evidence and settings grant no permission.** Repository settings and policies constrain the integration route and grant no credentials, publication, acceptance, merge, bypass or deletion authority. Research and evidence grant no permission to access, collect, retain or disclose data, dispatch workers, run an experiment or cause an external effect.

**Advisory, direction and existing grants.** Feedback and agent findings stay advisory, and no source is broadened into a wider authority for convenience. Only an earlier owner message that already confirms every point and the named sequence satisfies an approval; general feedback, interest, deferral or agreement to revisit does not. Reuse still-applicable authority without asking again; an unclear answer is asked again, never taken as approval.

**A request to review.** It authorizes review-owned effects only (inspection, findings, recommendations, dispositions, review records), never planning, implementation, acceptance or completion mutation unless the same direction grants it.

**Stops and limits apply at once.** Apply the owner's current stops and limits immediately. Otherwise report the concrete blocker: no exception mode exists.

**Exact overrides.** The owner may waive a repository-required prerequisite for one named target and result. Before acting, state each skipped prerequisite and its risk. Record `waived`, never `passed`, and do not request the same confirmation again. An override cannot bypass platform, sandbox or safety controls, authorize another person or system, expand the named target or result, make a false statement true or make a failed operation successful. Silence, urgency, a vague request to finish, or an ordinary action invocation is not an override.

**What an approval reaches.** An approval authorizes only the named write and the sequence disclosed with it, and every correction needed to achieve that exact result within the listed files or areas and the directly related files that must change to keep it consistent: implementation fixes, updating the plan to describe the corrected result, and repeating evidence those corrections made unreliable. A later write under an existing approval may only reconcile to the approved result exactly.

**When a new decision is needed.** Only when a correction introduces a new result, expands beyond the listed areas, importantly changes architecture, public behaviour, permissions, risk, destructive or external effects, or adds an important effect that was not approved.

**What an approval does not reach.** Approving an intent creates no change and authorizes no implementation. Approving a meaning authorizes the execution of its plan once the plan has passed review, inside the envelope and unless the owner said "plan only"; it authorizes no acceptance, completion, archive or later unnamed phase. Never expand scope, perform an unapproved effect, begin an unapproved next action, push, publish, deploy, perform destructive recovery or alter unrelated work.

**The envelope is the grant.** The design's effect envelope, approved with the meaning, is execution's grant: every effect inside it needs no further approval. A design whose envelope says local delivery only grants nothing beyond editing, building, testing and recording inside the approved paths. A passed check or plan prose outside the envelope is not a grant.

**Commits and publication.** An action's commit permission is local and covers its own paths only. Publication happens only when separately authorized by the calling action or the owner's exact direction, never because another environment needs to inspect the checkpoint. A publication policy authorizes only its named routine effects, never pull-request creation, repository-setting changes, history rewriting or force deletion. A handoff authorizes neither publication nor the next action.

**Never create an OpenSpec root.** Never create an OpenSpec root as a side effect: no `openspec init` until the owner asks, and no hand-created `openspec/` files.

**Ideas and sequences.** Only the owner disposes an idea (withdraws or realizes it, or lets it become or be absorbed into a change). An idea the owner has not returned to needs no disposition. A written sequence establishes no accepted order and no satisfied dependency.

## owner.continue-or-stop

**Continue authorized work.** Continue authorized work, including the routes it needs, until it is complete, stopped by the owner, missing authority or genuinely blocked. A routine checkpoint, a completed task, an unexpected condition, or an uncertainty resolvable by authorized inspection is not a stopping point.

**An owner stop applies at once.** Apply an explicit owner stop, interruption, restriction or withdrawn permission at once, in the current session and without a record.

**Why control returns.** Control returns for three reasons: complete (the whole authorized action is finished); approval required (at a step whose `Stop` permits it, one named owner permission or decision is the remaining condition, or the owner stopped the work); blocked (the default blocked route). Explain the concrete boundary and what is needed to proceed.

**Permission to act is not permission to continue.** A plan that has passed review continues into execution under the approval of its meaning. It stops before execution only when the owner said "plan only" at that approval, or when a finding needs a change of meaning.

**A fresh session is a transition.** A move to a fresh session through the route command is a governed transition, not a control return. Where the launch setting asks a question, that question is part of the transition, and a declined or unavailable launch returns the manual handoff.

## owner.clear-communication

**Plainly, for the reader.** Write to the owner in plain, direct language with concrete actions and familiar words, and explain a necessary technical term before relying on it. Durable documents follow `docs.quality`.

**Lead with the practical result.** Lead every consequential recommendation, decision, approval request or handoff with what the owner can decide or do, what would change, and the important consequence or boundary. Put supporting detail after it, and never let metadata or an impact inventory stand in for the recommendation and the decision requested. Shape length and structure to the decision and its stakes, and never copy an artifact template or a fixed field report into the conversation.

**The simpler-statement check.** Before presenting a substantial recommendation, decision, review, plan preview or handoff, state its practical point in ordinary language, compare the draft with that simpler statement, and revise when the same meaning can be said materially more simply.

**Simplification keeps every condition.** Simplification preserves every important condition, distinction, responsibility, consequence, permission, uncertainty, safety rule, authority boundary and stop. A rewrite that might change any of them waits for the normal confirmation or correction route.

**Short and scannable.** Use short paragraphs or lists, remove background and narration that help no one act, decide or verify, and end with a clear summary of what happened. Diagrams are plain ASCII only.

## work.delegation

To protect the presiding context and conserve tokens, delegate bounded, independent work to a fresh worker when it would consume significant context. Keep work that later steps depend on, or that is small.

**One task, one worker.** A task is sized for one worker session: one worker can carry it out and prove it alone from repository-local sources, with its inputs, dependencies and proof stated on the task. Tasks that can run independently are marked so, and dependent ones are in order. Small related tasks may be grouped.

## docs.one-owner

**One maintained source.** Each reusable piece of content (a fact, definition, procedure, rule, decision or example) has one maintained source. Other documents refer to it with a link, plus only the context the reader needs there, always keeping any condition they must know before acting. A summary or copy is allowed when it helps the reader act, names its source and is updated with it.

**What to document.** Document knowledge readers will need after the current interaction to use, maintain, verify, govern or safely change the project. Do not preserve transient narration, repeated reasoning, information owned elsewhere or detail with no continuing reader need. Plan only the affected documents, and name who must use each and what they must do with it.

**Planning drafts, execution applies.** Planning decides the structure and drafts the wording that settles a policy, a promise to users, a multi-step procedure or a major restructuring. Execution checks that wording against actual behaviour and applies it.

**Classify the target.** Project documentation belongs to the project, and kit documentation to the kit's source, never to an installed copy. `docs/` is not a catch-all for specifications, plans, task ledgers, evidence or strategy, and an OpenSpec change is no permanent substitute for a guide that outlives it. When new content does not fit a document's outline or audience, restructure the document or place the content elsewhere instead of appending it.

**One treatment per consumer.** When reusable knowledge changes materially, choose one treatment for each directly affected consumer: a reference only; the local action or condition it needs before acting; a deliberately synchronized copy with a reason and a maintenance mechanism; removal of copied content; or none, with a reason.

**Records link, never copy.** An idea's records link material owned elsewhere (another idea, a change, an accepted spec, a project document) instead of copying or moving it.

**In review.** Ask whether deleting copied shared content and keeping the canonical reference plus justified local material would lose any necessary action, constraint, navigation or understanding; if not, the repetition is a defect.

## docs.quality

**For the reader and the task.** Write durable documents for their reader and the reader's task: plain and direct, complete, accurate to current behaviour, with the essentials first. Keep agent process narration, lifecycle history and delivery history out of user and operator documents. Preserve conditions, distinctions, responsibilities, consequences, permissions, uncertainty, safety rules, authority boundaries and stops.

**Facts and currency.** Verify factual claims against their authoritative source. Keep a time-bound fact scoped and dated rather than turning it into an enduring claim, and remove stale instructions and links once their replacement is established.

**Organization.** Organize around the reader's purpose and likely path. Define specialist terms where first needed, put prerequisites and stop conditions before the action they constrain, and keep technical precision where simpler wording would lose meaning. Split or combine documents by audience and task, never by a size limit.

**Headings and lists by default.** Use a table only when readers compare the same small set of short values across several items. Instructions, findings, evidence, decisions and long explanations use no table.

**Before an entry is written.** Check its wording and organization for the reader and correct avoidable problems while the approved meaning stays unchanged; a simplification that could change the meaning goes back through the approval.

**Assessing documentation.** An owner's scope constraint may narrow an assessment to named concerns, but a material factual, safety or permission defect outside it is still reported. A review whose target includes material documentation applies these requirements inside the review, not as a separate stage.
