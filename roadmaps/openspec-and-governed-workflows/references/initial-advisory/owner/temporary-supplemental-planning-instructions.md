Temporary Supplemental Planning Instructions

Minimum-sufficient scope, executable task decomposition and efficient verification

Apply these supplemental instructions during Roadmap Develop, Change Initiate, change planning and Plan Review until the corresponding improvements are incorporated into OSGK.

These instructions express the owner’s planning preferences. They supplement, but do not supersede, the currently governing OSGK standards, OpenSpec procedures or authorization requirements. They create no new lifecycle gate or implementation authority.

1. Start with the smallest complete outcome

Before decomposing work, identify the underlying problem, the current working baseline, the first independently useful outcome and the observable evidence that would demonstrate success.

Challenge requirements that extend beyond what is necessary to deliver that outcome. Distinguish essential behaviour from desirable future capabilities, speculative edge cases and optional infrastructure.

Prefer minimum sufficient design, reusing existing mechanisms and tests. Avoid building generalized frameworks, additional abstractions, security machinery or elaborate verification infrastructure without a concrete demonstrated need.

For a roadmap, define change-sized outcomes and dependencies without prematurely creating detailed task ledgers. Develop implementation tasks within the individual change.

2. Organize the task plan into independently verifiable groups

For multi-step changes, use numbered OpenSpec task groups (## 1., ## 2., etc.).

Each group should produce a coherent, inspectable working result or necessary prerequisite—not merely represent an engineering activity such as “Implementation” or “Testing.”

Group related implementation, testing and documentation together. Do not defer all verification and documentation to a large final task group.

Use separate integration tasks only where combined behaviour genuinely requires independent proof.

Task groups are organizational units, not additional governance gates or independent acceptance decisions.

3. Keep individual tasks small and independently executable

Every tracked checkbox, including any indented subtask, must represent one independently completable and verifiable unit of work.

For each checkbox, identify:

* Deliverable: The specific result, behaviour or artifact to produce.
* Verification: The simplest faithful way to establish that result.
* Expected result: What successful verification should demonstrate, or an exact reference to applicable existing evidence.

Split tasks combining multiple materially distinct deliverables, interfaces, risks or verification obligations. A task should normally be completable in one focused agent execution context without requiring the agent to remember a long sequence of unresolved decisions.

Do not split work mechanically by file or command. Decompose along meaningful outputs and independent verification.

Use indented subtasks selectively where they improve clarity. Avoid unnecessary hierarchy. Parent checkboxes should represent genuine integration or closure work, not simply duplicate the completion of their children.

Example: Rather than “Implement runtime selection, integrate the installer, add tests, update documentation and verify both hosts,” create separately tracked units for runtime resolution, wrong-version refusal, installer integration, targeted tests and documentation.

4. Plan for short build–check–fix cycles

Sequence work to establish a small faithful working path early.

Prefer a pattern of implementing one bounded capability, running its cheapest meaningful check, correcting problems immediately and then proceeding.

Use targeted tests, existing evidence or direct inspection where they provide sufficient proof. Not every task requires a new test, fixture, test harness or dedicated verification command.

Reserve expensive end-to-end suites, broad regression tests and operational qualification for points where the affected integration is ready and that evidence is necessary.

Do not postpone an early test needed to expose a material architectural, integration, safety or permission risk.

Verification should be proportionate to actual risk. Avoid excessively narrow tests whose incidental assumptions make valid implementations fail unnecessarily.

5. Avoid making incidental implementation choices into protected requirements

Preserve the approved outcome, interfaces, substantive constraints and acceptance criteria.

Unless essential to correctness, do not unnecessarily prescribe exact internal algorithms, fixture structure, debugging commands, test implementation details or temporary development techniques.

The execution agent should have room to make ordinary within-scope corrections to implementation, tests, fixtures and debugging approaches without repeatedly seeking a revised plan.

This is planning guidance, not permission to override a currently applicable execution stop or authorization requirement. Material changes in scope, accepted meaning, safety constraints or external effects still follow the governing procedure.

6. Anticipate permissions and operational effects

During planning, identify foreseeable activities requiring additional authority, such as private-data access, network downloads, paid model calls, external publication, service changes or production operations.

Describe their intended purpose, scope, targets, limits, safeguards and stop conditions.

Where appropriate, propose a single bounded authorization covering a defined sequence of routine execution effects, rather than requiring owner approval for every minor action.

Distinguish these anticipated permissions from genuinely consequential decisions that require later approval.

Planning does not itself grant authorization.

7. Perform a practical execution-readiness review

Before finalizing the task plan, inspect it from the perspective of an execution agent encountering each task independently.

Check whether:

* A task combines several separately verifiable outcomes and should be split.
* The required result and verification are concrete enough to avoid interpretation during execution.
* The agent can determine when the task is complete without another planning discussion.
* Necessary dependencies are explicit and ordered appropriately.
* Early tasks establish useful working behaviour rather than only preparatory infrastructure.
* Testing and documentation occur alongside their corresponding implementation.
* The plan introduces unnecessary tests, approvals, abstractions or operational restrictions.
* Anticipated effects and genuine escalation boundaries are clear.
* The delivery ledger excludes independent Change Review, Human Acceptance, Change Complete, archive and roadmap lifecycle decisions.

Correct substantive deficiencies using the existing planning and review process. Do not create an additional review gate or checklist artifact solely to record this inspection.

Expected planning result

Produce a stable, minimum-sufficient change plan organized into coherent, independently verifiable working increments, with small tracked tasks and proportionate verification.

The plan should enable sustained execution with short feedback loops, minimal unnecessary owner intervention and clear distinctions between ordinary implementation corrections and consequential changes requiring renewed authority.

Optimize for delivering a correct, reviewable result efficiently—not for maximizing the number of tasks, tests, controls, approvals or documentation artifacts.
