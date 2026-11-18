# Catalogue additions: frame

Ids declared by the distiller (pass 2b, 2026-10-25; the two observing helpers and the name corrections in pass 4b, 2026-10-26; the callers and the Isolation wording re-pointed to the gate review actions `review.planning` and `review.delivery` in pass 4c, same day) that `framework.md` does not have. Each has a one-paragraph definition and the ledger rows it comes from. Nothing here is accepted design; the owner authors the catalogue items from the drafts (pass 4a). The planning additions (`conversion/planning/catalogue-additions.md`) are reused, not duplicated: `fact:project.*`, `fact:sequence.item-status`, `command:project-context`, `command:sequence-status`, `command:change.write`, `rule:planning.explore-stance` and `rule:records.privacy` keep their planning declarations. Three cross-cutting helpers the planning sheet said the frame may re-home are re-homed here with the same definition: `admission`, `openspec-show`, `plan-readiness`.

How the kit's two large helpers were split. `session-handoff.mjs` (144 rows) does three different jobs, so it becomes three commands: `session-launch` (starts the destination session of a route and delivers the packet), `reviewer-dispatch` (one contained read-only reviewer session, waited for and post-checked), and `model-roles` (resolves a profile's model and reasoning pair, read-only). Its planner-return, labelling and close-source operations depend on `return-planning-to-planner` and are `superseded:M3`. `paseo-workspace.mjs` (73 rows) is one command, `worktree`, run at execution entry (M10); its Paseo-specific internals (project membership, trust reports, titles, reconciliation windows, manual command contracts) are `left-to:kit-mechanics`.

## command:session-launch

**Kind:** route (run by the route command of every `next` and `re-route` route whose target's Context is `fresh` or `fork`; also the manual fallback).

**Definition.** After the route's commit, starts the target action's session where its Context calls for one, in the change's worktree, and delivers a packet the command composes from structured fields: the approval the transition rests on (source and the owner's words), the target action and its target, the branch and checkpoint. The packet routes the session and restates no scope, tasks, procedure or plan content; the receiver reads the repository and takes its authority from its own action and records. One command from the worktree derives repository, branch, change and checkpoint; the caller never supplies them. A launch confirmation setting (`always-ask`, `ask-on-escalation`, `always-external`) is the command's install-time configuration, applied to lifecycle and reviewer launches alike (assumption A1); when it asks, the question is part of the transition, not a stop of the work, and a declined or unavailable launch returns the same packet as a copyable manual handoff. The recorded approval covers that one handoff only. The receiver's command runs its own admission and placement checks; a mismatch means the approval does not apply. Never a direct send to an existing session; never direct Paseo commands around the helper. The kit's planner-return route, role labels and `close-source` are `superseded:M3`.

**Rows.** R9a, R10b, R105, R229, R230, R238a, R240d, R243, R246, R249, R252, R272, R273, R408, R620a, R621, R626, R629, R1858, R1914, R2236, R2237, R2240, R2241, R2243, R2256, R2265, R2266, R2282.

## command:reviewer-dispatch

**Kind:** helper (invoked by the tool for the review steps of `review.planning` and `review.delivery`, the actions whose `Isolation` is `by review.isolation`, when the rule says isolate; it starts `review.worker` and the action waits for the drafts. Owner 2026-10-26, `docs/review-design.md` D6 and the evening decision that gate reviews are actions, schema §6a; earlier: the delegate step of a Stage 1 action, then a step field.)

**Definition.** Starts exactly one fresh, contained, read-only reviewer session (the `reviewer` profile) in the change's workspace, delivers only the frozen packet, waits within the ten-minute ceiling, collects one labelled advisory result and ends the session. The packet is the shared Stage 1 contract (inserted by the helper so the presiding agent cannot omit it), a review identity block built from structured fields (review kind, change, branch, checkpoint and, for a delivery review, the baseline) and any owner feedback verbatim; it carries no presiding-agent summaries, claim maps, risk lists or conversation. The reviewer reads the artifacts, the diff from the baseline and the evidence at the checkpoint itself. Before dispatch the helper verifies the reviewer profile's command, binary and bridge entry against the documented snippet; it edits no host configuration. It refuses to start unless the request states coverage `new` or `effectively new` and a round number of at most three (an owner decision lifts the limit). At most one isolated reviewer per target and baseline; a finding starts no reviewer. After collection the presiding agent's command compares the repository snapshot with the frozen baseline (HEAD, refs, index, working tree, worktree entry, shared configuration, apart from a versioned harness-residue allowlist); any change makes the result inadmissible. A result that follows the packet is returned with a validation report; format problems are warnings, and a flagged result is returned with the validation report and the decision text the presiding step records before relying on the drafts: usable, admitting them with the problems as limitations, or unusable with the reason; neither permits a retry, a follow-up or a model substitution (R311–R313; owner decision O1, 2026-10-26: the decision travels with the helper's result, not in the preamble); an unlocated packet, empty or oversized text is refused. No follow-up, model substitution or send to an existing session. Failure by mode (owner 2026-10-26, Q1): a moved repository returns the report as reusable input for an in-context review; a technical failure takes bounded recovery, one retry after a credible correction within the agent's authority, then the owner chooses retry or in context; a failed attempt does not count against the per-baseline guard. The kit's External Advisory fallback is `superseded:M7`; the containment limits are disclosed in the review entry.

**Rows.** R307, R309, R310, R311, R312, R313, R314, R1751b, R1759, R1761, R1844, R1845, R1851, R1852, R1853, R1854, R1855, R1856, R1857, R1859, R1860, R1866, R1867.

## command:model-roles

**Kind:** helper (run read-only by `session-launch` and `reviewer-dispatch`, and by the presiding agent to compose a launch statement).

**Definition.** Resolves the model and reasoning pair for a profile from the kit's role configuration and the project overlay: a role names its default, first-line and extraordinary tiers; the Stage 1 keys (`stage-1-plan-review`, `stage-1-change-review`) serve the `reviewer` profile. Roles choose only model and reasoning, never whether a review is isolated (M3). An owner-named pair overrides the role and counts as approval (`profile:user-selected`); the kit's plan-recorded and Direction-recorded reviewer choices are `superseded:M3`. A tier above default is a situational recommendation with reasons and needs the owner's recorded approval under every setting; no automatic criterion selects a tier. No usable profile (missing, malformed, cyclic, uncovered) refuses before any launch and asks the owner for one pair, recommending one with a short reason and listing the options; an in-context Stage 1 asks no reviewer question, and nothing is inferred from the producer, provider defaults or earlier reviews. The pair is validated against the live inventory by exact id and thinking option; an unavailable pair stops and is never substituted. The merge and validation rules of the configuration files are `left-to:kit-mechanics`.

**Rows.** R217, R227, R231, R232, R289, R292, R293, R294, R1756, R1757a, R1758, R1840, R1850b, R1861, R1862, R2267, R2268, R2270, R2271, R2281.

## command:worktree

**Kind:** helper (run by the action command of `change.execute` at entry, M10, and by every command before a change-relative mutation).

**Definition.** The kit's `paseo-workspace` helper and the generic Git placement rule. Before any change-relative mutation it verifies from Git that the process is in the one registered non-primary worktree for the canonical `change/<change-name>` branch at the required checkpoint, and refuses the primary checkout and any missing, wrong, duplicate, detached or ambiguous placement; ordinary authorized dirt is neutral to placement. At execution entry it resolves or creates the change's branch and worktree, once: reuse exactly one matching workspace; an absent branch is created with branch-off from the qualified default at the authorized checkpoint; an existing unoccupied branch is checked out with its exact history and a disclosed comparison limitation; an occupied foreign checkout is never attached, duplicated, deleted or recreated. One branch per change, reused across sessions and corrections; no second branch or nested worktree. Transfer precedes mutation for a Paseo-bound session outside the canonical workspace: the helper provisions or reuses, verifies id, title, path, branch and checkpoint, returns one complete copyable continuation and stops; it launches nothing (that is `session-launch`). The destination verifies its own placement. When automation is unavailable or one attempt stays unresolved after read-only reconciliation, it returns one exact manual command for one owner-run attempt after a fresh precheck, never fabricated. Git and OpenSpec are the live sources of state; no registry or disposition machine. Paseo project membership, trust reports, titles, reconciliation windows, duplicate-record presentation and the composition worktree for testing two changes together are `left-to:kit-mechanics`; the roadmap lane is `superseded:M2`.

**Rows.** R87, R179a, R190, R196, R197, R198, R201, R204, R210, R211, R214, R215, R406, R466b, R467, R470, R471, R472, R474, R628, R1910, R1912, R1913, R2095, R2096, R2097, R2133, R2134, R2135, R2139, R2140, R2141, R2142, R2143, R2145, R2149, R2219, R2249, R2250, R2252.

## command:integrate

**Kind:** route (run by `change.complete`'s `archived` route command after the acceptance stop).

**Definition.** The kit's `osgk integrate`. Integrates the accepted completion tip into the qualified default with a verified no-fast-forward merge whose parents are the target then the completion commit, preserving every relied-upon checkpoint; recovery checkpoints the result needs must be contained first. Resolves one publishing destination from Git configuration without asking the owner about routine mechanics; requires a direct-eligible repository policy, re-read immediately before integration (`github-repository-policy`); any other result stops with no pull-request fallback, bypass or settings change. Fetches and compares the target before merging, verifies parents and tree scope, pushes once without force and reads the result back; `stopped` or `partial` is not success, a conflicted or unverified worktree is retained and reported, and nothing is rolled back. Verified refs establish the result; no extra evidence commit, tag or note. Takes the paths from the read-only `integrate-paths` report and runs `branch-cleanup` once after verified publication. Updates from the default merge, never rebase; drift that touches meaning or evidence returns to its owning action. Authority is the calling action's: command arguments and policy facts grant no permission. The kit's roadmap-content preservation checks are `superseded:M2`; publication cadences are the install-time policy (M16).

**Rows.** R398, R475a, R489, R491, R492, R497, R499, R503, R504, R505, R527, R528, R530, R532, R1908, R2116, R2120, R2121, R2124, R2226, R2257, R2258, R2259.

## command:integrate-paths

**Kind:** helper (read-only; run by `change.complete`'s completion and by `integrate`, and callable on its own). Declared 2026-11-02 (A3, owner: callable on its own; mapping Q2).

**Definition.** The kit's `./osgk integrate-paths --tip <C> --base <B> --expected-default <T> --json`: reports the literal paths integration checks, both sides of renames and deletions; the caller passes every path unchanged.

**Rows.** R398, R497, R499, R530 (their destination stays `command:integrate`; this item names the report they describe).

## command:branch-cleanup

**Kind:** helper (run by `integrate` after verified publication, or by `change.complete`'s local-only route).

**Definition.** The kit's `osgk branch-cleanup`. After verified integration (completion tip and accepted checkpoint present in the result, exact parents, clean worktree, no recovery artifacts, no other workspace needing the branch, no unresolved Git operation) removes the plain-Git worktree and deletes the merged local branch without force, and may fast-forward an idle, clean primary checkout that is not the caller; a retained local default is a note for the owner, never a stop. Human-managed Paseo workspaces, their worktrees and held branches are reported and preserved, never archived to satisfy cleanup. Failure or uncertainty retains the branch and worktree and reports branch, tip, cleanliness, publication state, failed operation and recovery owner. Historical cleanup of other branches is a separately invoked maintenance operation, never a step, prerequisite or acceptance condition of `change.complete` (`left-to:kit-mechanics`).

**Rows.** R280, R394, R515, R516, R533, R534, R2117, R2118, R2119, R2260.

## command:github-repository-policy

**Kind:** helper (run by `integrate` before and immediately before integration).

**Definition.** The kit's read-only report of a GitHub repository's effective integration policy: default branch, merge strategies, every active rule for the branch including organization rulesets, classic protection and delete-on-merge. Returns only `direct-eligible`, `pull-request`, `incompatible` or `unresolved`; empty rulesets or a 404 never prove protection absent; a required pull request, disabled merge commits or an unsupported route is never `direct-eligible`. Settings constrain the route but grant no credentials, publication, acceptance, merge, bypass or deletion authority.

**Rows.** R396, R493, R495, R2106, R2107, R2108.

## command:target-creation-check

**Kind:** helper (run by `change.propose`'s write step before the change folder is created, planning F6, and by the routing layer for a new target).

**Definition.** The kit's `osgk target-creation-check`. Before the first effect that creates a new target, one bounded read-only observation of the default branch, every accessible live branch head and every open unmerged pull request head (drafts and necessary forks included), pagination exhausted and content reads pinned to immutable ids, plus the active and archive marker paths for the same kind and identity. Returns `clear`, `collision`, `changed` or `incomplete` with its coverage limits; only `clear` is eligible, and inaccessible sources, truncation, rate limits or uncertain identity stop creation with a diagnostic. The observation is bound to repository, identity, default, branch and PR membership and object ids; an earlier observation is reused only after its mutable dependencies are rechecked, and a timestamp is not freshness. Code search and already-fetched refs alone never clear remote duplicates. A negative result shows only no demonstrated duplicate within the evidenced coverage; it is not authority or a reservation, and the scanner polls nothing and moves no refs. Kinds improvement and roadmap are `superseded:M2`.

**Rows.** R409, R453, R454, R456, R457b, R461, R462, R2227, R2228, R2229, R2231, R2232, R2233.

## command:openspec-archive-rehearsal

**Kind:** helper (run by `plan-readiness`, by `review.delivery`, and by `change.complete`'s `archived` route command before the real archive; callers renamed in pass 4b after the review redesign of 2026-10-26 and again in pass 4c after the gate reviews became actions).

**Definition.** The kit's archive-applicability protocol and rehearsal helper. Rehearses the pinned archive in a temporary copy: records the OpenSpec version, compares each `MODIFIED` requirement's complete accepted scenario set with the delta (never titles or a passing validator alone), requires explicit replacement operations for an intended scenario-set replacement, validates the specs strictly, checks the prospective tree and merge against the target, and fails closed when validator and archive guards disagree. It adds evidence and never replaces the direct comparison or mutates the active change or accepted specs; the judgment Show cannot establish (notes, migration meaning, authority, recovery) stays with the review. At completion it also runs the bounded whitespace policy: preserved captured evidence proven byte-identical is non-blocking, completion-owned output gets only the supported formatting corrections with the original failure and byte diff preserved, the synchronized-spec end-of-file correction is rehearsed first and applied only as recorded, and the final prepared commit is checked against the target with the accepted checkpoint as baseline. Labelled findings are not review findings and never go to the owner; the result is recorded in the completion entry. Never ignore whitespace globally.

**Rows.** R399, R543, R544, R545, R546, R547, R548, R549, R551, R564a, R1990.

## command:openspec-preflight

**Kind:** helper (run by the action command of every action that writes OpenSpec artifacts or records, before the write).

**Definition.** The kit's compatibility preflight against the pinned OpenSpec contract (version, commands, structured-output fields, skill roots): resolves the exact runtime, consumes `doctor --json` and stops on an unhealthy or error result, preserving unfamiliar warnings exactly; uses Status for the selected root and action context and `context --json` only when Status leaves the relationship ambiguous, stopping rather than inventing a root selector. Admits only that one mutation boundary; it is not reused as proof later in the run. Its runtime, health and schema results are the command's, never agent-facing; the selected change's identity agreement is checked by `admission`.

**Rows.** R13a, R330, R342, R343, R344, R401, R554, R555.

## command:admission

**Kind:** helper (run by every action command and route command). Re-homed from the planning additions; same definition.

**Definition.** Checks that the current frame admits the action and the write: the target, the owner-authorized entry and the authority they rest on, read from the records, never from a stored mode or the fact that an entry names the action; and that the selected change and its root agree. A contradiction returns the action `blocked` before the procedure. Entry authority never waives it. Never agent-facing; replaces the kit's per-skill admission gates and "immediately before the write" checks (M5).

**Rows.** R8a, R103b, R172a, R345 (planning: R2c, R4c, R84c, R524c, R1147).

## command:openspec-show

**Kind:** helper (called from a step). Re-homed from the planning additions; same definition.

**Definition.** Shows one spec in full, with scenarios, or one existing change's artifacts, including the `--deltas-only` requirement and scenario inventory the archive-applicability check preserves. The CLI's own behaviour is `left-to:openspec`.

**Rows.** R560 (planning: R300, R317).

## command:plan-readiness

**Kind:** helper (run by `change.write`'s route command before the plan commit, and by `review.planning`'s command, whose `read-plan` reads the result; callers renamed in pass 4b after the review redesign of 2026-10-26 and again in pass 4c after the gate reviews became actions). Re-homed from the planning additions; same definition, with the delta comparison made explicit.

**Definition.** The kit's complete-plan readiness check: from OpenSpec's status result, confirm every required artifact exists, the proposal and design are unchanged since the approval commit, every task names its proof, every numbered done item in the intent is named by a task's proof or marked for the owner's observation, the task ledger matches the plan, and every planned delta passes archive applicability (`openspec-archive-rehearsal`), comparing the plan's stated specification result with the accepted requirements and their complete scenarios so a later phase is never the first to find a discrepancy visible in the plan. Records one readiness result (ready, or the exact failure). An upstream pass waives neither `review.delivery`'s re-run of the archive rehearsal nor completion's final check. Content is `review.planning`'s business, not this helper's.

**Rows.** R559, R565, R1991, R2129 (planning: R532, R533, R538a, R539, R561b, R821, R832).

## command:git-changes

**Kind:** helper (called from a step: `review.delivery`'s `read-delivery` and `change.complete`'s cleanliness checks; caller renamed in pass 4c). Declared in pass 4b (distiller, 2026-10-26) under the owner's decision that every fact has a named observer (T4).

**Definition.** Observes `fact:git.changes`: runs `git status --porcelain=v1 --untracked-files=all` in the change's worktree and returns the changed and untracked paths with their status, fresh at each call; read-only. To build: the kit observes this fact only inside its action runtime (the `git` supplier of `facts.yaml`), with no helper a step can call.

**Rows.** R337 (and R393 for the runtime that observes it today).

## command:openspec-apply-instructions

**Kind:** helper (run by `change.execute`'s action command, which pastes the result; a step may call it again after ticking a task). Declared in pass 4b (distiller, 2026-10-26) under the owner's decision that every fact has a named observer (T4) and C3.

**Definition.** Observes `fact:plan.progress`: runs `openspec instructions apply --change <name> --json` for the selected change and returns the task totals, the next task's location in the tasks entry and the CLI's state (blocked, ready, all done) with its completion criteria, unchanged; read-only. To build: the kit's apply skill called the CLI directly and no kit helper wraps it; the CLI's own behaviour is `left-to:openspec`.

**Rows.** R347, R1247 (and R1158 for the CLI command it runs).

## rule:review.isolation

**Applies:** pasted (named by the `Isolation` field of the two gate review actions, `review.planning` and `review.delivery`, schema invariant 16, never by a review step; pass 4b corrected "cited by the four Stage 1 actions' isolation step" to "the Isolation field of review steps", and pass 4c corrected that after the owner's decision of 2026-10-26 that gate reviews are actions).

**Definition.** When a gate review action's review steps are isolated, run in `review.worker` (owner 2026-10-25, frame C1, from the kit's coverage and rigor rules; 2026-10-26: only `review.planning` and `review.delivery` carry `Isolation`, and the self-check review steps of the producing actions are never isolated). A change whose review rigor is Focused, Deep or Adversarial gets one isolated read-only review at its first plan review and one at its first delivery review. Every correction round is reviewed in context by the presiding agent. A further isolated review happens only when `review.dispose` classifies a plan correction as effectively new; the owner approves that plan, and the isolated plan review and the first delivery review of that plan follow under that same yes (owner 2026-10-26, for-owner Q3: effectively new is the approved plan's property, carried forward; a delivery is never effectively new on its own). A correction is bounded unless it replaces the result or its framing; size, the number of edited requirements and owner-approved meaning changes do not make it effectively new, and the agent may only propose that class with its reason. Unbounded coverage or untrusted baseline facts fail closed (a blocked cause). At Verification rigor nothing is isolated, the first delivery review included: simple changes skip the ceremony (owner 2026-10-25, a departure from the kit's "every first delivery"). An owner-requested review is one isolated Stage 1, always given, dispatched from the planning session, unless the owner asks for an in-context review (R1743; pass 5b restored the clause under C1's "kept until the owner says otherwise"); the request need not say isolated or fresh. Otherwise isolation is decided from these facts, never by asking the owner, and the model chosen never decides it (M3).

**Rows.** R1743, R1753, R1754, R1755a, R1850a (and R1864, R1749 for the coverage classes, kept under `review.rigor`). Also drafted into `framework.md` on 2026-10-26 as the rule the `Isolation` field names.

## profile:reviewer

**Status:** draft. **Model:** from the `stage-1-plan-review` or `stage-1-change-review` role through `model-roles`, unless the owner names a pair.

**Definition.** The isolated Stage 1 reviewer: a fresh session on one frozen packet, read-only by configuration (repository read tools only, no web, no skills, no project instructions, no inherited extensions), started and ended by `reviewer-dispatch`, returning one advisory result to the presiding review action and never talking with the owner. It changes nothing: reviewed meaning, implementation, records, routes or checkpoints; its selection grants no mutation authority (M6, `tool:role-separation`). Containment is configured access plus the repository post-check, not a sandbox; its limits are disclosed with the result. The kit calls this `stage-1-reviewer`; the framework's `worker` profile stood in for it in pass 2a.

**Rows.** R287, R326, R1738.

## fact:git.changes

**Observed by:** `git-changes` (pass 4b; before: `git status --porcelain=v1 --untracked-files=all` through the action command). **Use:** selective (`review.delivery`'s `read-delivery`; `change.complete`'s cleanliness checks; names corrected in pass 4b after the review redesign of 2026-10-26 and again in pass 4c after the gate reviews became actions).

**Definition.** The worktree's changed and untracked paths. Dirt needs semantic attribution; its presence alone proves no authority and never selects a route.

**Rows.** R337.

## fact:plan.artifacts

**Observed by:** OpenSpec status through `plan-readiness`. **Use:** always (`review.planning`; its command pastes it for `read-plan`; name corrected in pass 4b after the review redesign of 2026-10-26 and again in pass 4c after the gate reviews became actions).

**Definition.** The ordered inventory of the change's planning artifacts as the schema reports them, with their paths. Structural only: presence is not quality.

**Rows.** R346.

## fact:plan.progress

**Observed by:** `openspec-apply-instructions`, run by the action commands of `change.execute` (owner 2026-10-25, C3; helper declared in pass 4b) and `review.delivery` (owner 2026-10-26, Q4). **Use:** always (`change.execute`, `review.delivery`).

**Definition.** The task ledger's total, complete and remaining tasks, the next task's location in the tasks entry, and its state (blocked, ready, all done) with the CLI's completion criteria. The supervising agent ticks the tasks entry after verifying each unit; workers never call the CLI or tick. A blocked state is a blocked cause for the route. Task state is not proof, review or acceptance.

**Rows.** R347, R1247 (and R1158 for the command the action command runs).

## command:integration-check

**Kind:** helper (run by `change.execute`'s `tasks done` route command on the staged delivery before its commit, and by `change.complete`'s `archived` route command on the exact integrated tree; the pre-archive run is `openspec-archive-rehearsal --run-integration-check`). Declared in the checkpoint move's classifier sitting (A0, 2026-11-02).

**Definition.** The kit's `./osgk integration-check run` helper for the check a project may declare in `.osgk/integration-check.yaml`. It runs the declared command in the current checkout, which must have no unstaged change or untracked non-ignored file, or in a temporary worktree of `--ref`, optionally with the declaration read from another commit. It returns one result record: status (`pass`, `fail`, `invalid-declaration` or `none-declared`), checked tree id, declaration digest, command, exit code, duration, a sanitized output tail, and a reason when the status is not `pass`. Only exit `0` within the timeout passes; a dirty checkout runs nothing and fails. The action records the result; `none-declared` changes nothing about integration. The declaration format, run modes and limits are `left-to:kit-mechanics`, and the project's command is `left-to:project`.

**Rows.** R2326; change ledger R431, R435, R447.

## command:record-header

**Kind:** helper (run by every action command and route command that writes an entry, before the agent writes the body). Declared by A2 (clean-planning-mapping, 2026-11) under audit PA29.

**Definition.** Writes the record header the `record-header` preamble topic describes, from the structured fields the command holds: the entry number or version, the kind, the record, the idea or change, the action, the route, the date, the session, the source, the purpose, the authority, the base commit observed at entry and the summary, followed by the entry's declared properties in the same block; numbers ledger entries chronologically within their ledger. The agent never composes the header by hand. Writes the block in the working tree; the route commits the entry.

**Rows.** R336, R622, R1814a (planning: R45d, R50c, R51–R58, R113–R121, R133c, R506b, R1216).

## rule:sessions.launches

Redeclared (A4b, sitting S2 of change `adopt-remaining-drafts`, 2026-11-17) so that the frame rows added at the move to `03d40b79` resolve. The rule is drafted in `drafts/sessions.md` (roadmap item A6b) and adopted by A4b: sessions start only through the session interface; one owner act covers each launch; the launch setting; the approval is recorded once; a refused or uncertain start is tried again at most three times; and the limits of a launch.

**Rows.** R2392, R2393, R2394, R2395, R2403, R2405, R2425, R2460, R2464 (sessions rows DR3, DR4, DR5, DR9, DR10, SD1 and SD3 of `conversion/sessions/rows.md`).

## rule:sessions.waiting

Redeclared (A4b, S2, 2026-11-17), as above. Drafted in `drafts/sessions.md`: a short session is waited for in the same turn, in calls of up to ten minutes; a stalled session, or one still running at its ceiling, gives no partial result; a long session is not waited for.

**Rows.** R2442 (sessions row SD7).

## rule:sessions.orchestration

Redeclared (A4b, S2, 2026-11-17), as above. Drafted in `drafts/sessions.md`: the routes, profiles and models are a default pattern; the owner may prescribe or approve another; and a project that orchestrates work of its own uses the same interface.

**Rows.** R2418, R2419 (sessions row DR8).

## command:session

Redeclared (A4b, S2, 2026-11-17), as above. Drafted in `drafts/sessions.md` as the session interface, `osgk session`: `start`, `branch`, `wait`, `read`, `send`, `return`, `close`, `find` and `label`, with what `start` checks before any effect and what the packet holds.

**Rows.** R2410, R2420, R2457, R2458, R2461, R2463, R2465, R2466, R2467 (sessions rows DR6, DR8, SD2, SD4, SD6 and SD8).
