# Catalogue additions: planning

Ids declared by the distiller (pass 2b, 2026-10-25) that `framework.md` does not have. Each has a one-paragraph definition and the ledger rows it comes from. Nothing here is accepted design; the owner authors the catalogue items from the drafts (pass 4a, 4b). The frame workflow may later re-home the facts and helpers, which are cross-cutting by nature.

## rule:planning.explore-stance

**Applies:** pasted (cited by `idea.intent › develop-objective`, `idea.propose-sequence › what-sequence`, `change.propose › what-solution`; Stage 1 reviews cite it at Deep and Adversarial rigor).

**Definition.** The conversational stance of the kit's upstream Explore skill, kept as a rule because every planning conversation applies it (M12). Be a thinking partner, not an interviewer: ask the questions that emerge, with the reason each matters, grouped as `owner.requests` says (owner 2026-10-25, after the 5a audit: the stance's "one at a time … batch only when the owner asks" is cut), and never follow a script or a fixed format. Open several directions and let the owner follow what resonates; follow dependencies, settling the next blocking decision before its details and revisiting downstream assumptions when an earlier answer changes. Ground the conversation in the actual project before asking the owner for facts the agent can verify, and state a limitation when evidence is missing or conflicting. Challenge assumptions, including the agent's own; reframe; find analogies; surface what could go wrong and the gaps in understanding; use plain ASCII diagrams where they clarify. Keep the record in the conversation (confirmed decisions apart from proposed defaults and open questions) until an approval writes it. Stop asking when the owner has enough clarity; let them pause, pivot or defer (parking is the route for that) and do not force a proposal. Do not invent intent, priorities or external constraints.

**Rows.** R41, R109b, R130a, R178, R249–R254, R257, R258a, R258c, R259, R260, R261b, R262a, R263, R268, R270–R273, R284, R287, R288, R292, R306, R308, R321, R334–R339, R384, R389–R391, R394, R396, R478b, R937, R1152, R1158, R1170.

## rule:records.privacy

**Applies:** always.

**Definition.** Whatever an action writes or reports (idea and research entries, ledger entries, findings, experiment diagnostics and provenance) excludes credentials, personal data, private repository paths and identity, proprietary content, unrelated logs, raw transcripts and unnecessary detail. Keep what locates a cause: stage, status, a safe error class, a correlation identity. When sanitization makes a claim unprovable or a cause cannot be kept safely, state the limitation or report the cause as unresolved rather than weaken privacy or invent an explanation. Safe aggregates may stand in for raw detail only while they still let the dependent claim be verified.

**Rows.** R736a, R1028b, R1123, R1137 (and R1042's sanitized references).

## fact:project.inventory

**Observed by:** helper `project-context`. **Use:** always (idea.intent; the command observes and pastes it).

**Definition.** What the project already has in flight and already claims to do: the active changes with their names and task status, and the list of the project's specs. Read at the start of planning so the conversation builds on what exists and does not ask the owner for facts the repository holds. Which active target a request concerns is the routing layer's question, not this fact's.

**Rows.** R9b, R294, R296–R299a.

## fact:project.context

**Observed by:** helper `project-context`. **Use:** always (idea.intent, idea.propose-sequence, change.propose).

**Definition.** The project's own context from its OpenSpec configuration: tech stack, conventions, constraints and artifact rules. Constraints for the agent to follow, never content to reproduce: not copied into the conversation, an entry or a plan.

**Rows.** R258b, R301, R302, R304 (and the "project standards" part of R9b, R85).

## fact:project.spec-text

**Observed by:** helper `openspec-show`. **Use:** selective (change.propose › what-solution; idea.intent when a spec bears on the objective).

**Definition.** The full text of one spec, with its scenarios, or the artifacts of one existing change. Read before deciding what is already covered or what should change; the inventory is only an overview.

**Rows.** R300, R317.

## fact:sequence.item-status

**Observed by:** helper `sequence-status`. **Use:** selective (change.propose › single-change-or-sequence; review.delivery.dispose › sequence-realized).

**Definition.** Each sequence's items with their current derived status and the change behind each: not started (no change names the item), underway (a change's origin entry names it and the change has no completion entry), delivered (that change has a completion entry); dropped is read from the sequence entry itself. Never written by an action (owner 2026-10-25, after the planning 5a audit). Declared by the distiller when the decision was propagated; the frame or review workflow may re-home it.

**Rows.** R1202 (and R690b, R1004, R924b as the kit statements it satisfies).

## command:sequence-status

**Kind:** helper (called from a step; also runnable by the owner as the roadmap view).

**Definition.** One command that shows each sequence's items with their latest derived status and the change behind each one, for `sequence.item-status`: it reads the sequence entry on the `ideas` branch and the origin and completion entries of the active and archived changes, and needs no agent judgment. The owner's condition for deriving item status instead of writing it: without the helper the derivation is not accepted (owner 2026-10-25, after the planning 5a audit; `docs/infrastructure-requirements.md` 3.9).

**Rows.** R1201.

## command:admission

**Kind:** helper (run by every action command and route command).

**Definition.** Checks that the current frame admits the action and the write: the target, the owner-authorized entry and the authority they rest on, read from the records, never from a stored mode or the fact that an entry names the action. A contradiction returns the action `blocked` before the procedure. Never agent-facing; replaces the kit's per-skill admission gates and "immediately before the write" checks (M5).

**Rows.** R2c, R4c, R84c, R524c, R1147.

## command:project-context

**Kind:** helper (run by the action commands of `idea.intent`, `idea.propose-sequence`, `change.propose`).

**Definition.** Observes `project.inventory` and `project.context` (OpenSpec's list of changes and specs, and the project's configuration) and renders them with the action. Stops with the limitation when the project has no OpenSpec root; what to do then is the routing layer's (R1163, R1164).

**Rows.** R294, R296–R299a, R301, R302.

## command:openspec-show

**Kind:** helper (called from a step).

**Definition.** Shows one spec in full, with scenarios, or one existing change's artifacts, for `project.spec-text`. The CLI's own behaviour is `left-to:openspec`.

**Rows.** R300, R317.

## command:plan-readiness

**Kind:** helper (run by `change.write`'s route command before the plan commit, and by `review.plan`'s action command).

**Definition.** The kit's complete-plan readiness check, kept as one helper: from OpenSpec's status result (artifact paths, action context, planning complete), confirm every required artifact exists, the proposal and design are unchanged since the approval commit, every task names its proof, every numbered done item in the intent is named by a task's proof or marked for the owner's observation, every planned delta passes archive applicability against its accepted owner and complete scenarios (failing closed on disagreement), and the task ledger matches the plan. Records one readiness result (ready, or the exact failure) that the commit carries. Content is not its business: reviewing it is `review.plan`'s. (Owner 2026-10-25: the kit's Documentation Plan and Evidence and Acceptance Plan sections no longer exist; their structural checks become the task-proof and done-item checks above.)

**Rows.** R532, R533, R538a, R539, R561b, R821, R832.

## command:change.write

**Kind:** action command (belongs to the change workflow; declared here because planning sources describe it).

**Definition.** Before rendering `change.write`: admission; ordinary preflight of the change folder that `change.propose` created (bootstrap preflight and the scaffold belong to `change.propose`'s write step, owner 2026-10-25); the schema-reported artifact paths; the destination session where the context calls for one (M3). The branch and worktree are created at execution, not here (M10 as amended). Its route command validates the plan (strict OpenSpec validation, links, structure, coherence) and commits it. The change workflow refines this item.

**Rows.** R9a, R47, R60b, R61a, R61c, R62a, R75, R800.

## rule:sessions.cleanup

Redeclared (A4b, sitting S2 of change `adopt-remaining-drafts`, 2026-11-17) so that the planning rows added at the move to `03d40b79` resolve. The rule is drafted in `drafts/sessions.md` (roadmap item A6b) and adopted by A4b: every integration ends with cleanup; the operation removes what the integration has finished with; every other leftover is listed for the owner with a recommendation and removed only on the owner's answer; and the closing message reports each candidate as removed or kept.

**Rows.** R1226, R1235, R1237, R1238, R1244, R1254, R1255, R1257 (the roadmap skill's entry inventory, release question, cleanup and report; sessions rows SD10 and SD11 of `conversion/sessions/rows.md`).
