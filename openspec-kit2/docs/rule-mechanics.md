# Mechanical reads and writes in the shared rules (for the owner's review)

Draft by the agent, 2026-10-21. Companion to `docs/rule-catalogue-draft.md`.

Update, same day: rule ids below are from the first catalogue draft;
`provenance/rules-ledger.md` maps every kit section to its new place. H4, H6
and H7 become one read-only helper, `osgk targets`
(`docs/routing-table-draft.md`). Change `weight-design-catalogue` replaced
that plan: "Future helper candidates" below gives each candidate's
disposition and catalogue id.

Every kit section cited by the draft rule catalogue (kit at `25154c6b`) was
read for steps that read or write something by fixed procedure: files,
records, labels, Git state, commands. Judgment (comparing, weighing,
deciding) is left out; it stays in the rules.

Each step is put in one of five places:

- **Framework (built):** already covered by what `framework.md` defines today:
  record Location and Write rules, entry templates, the entry header (date,
  kind, action and route, session, approval, base commit), route Information,
  Decision Records, Owner stop, Profiles.
- **Framework (planned):** covered once the action system does what is
  intended but not yet built: the target's command committing a route's
  writes at the transition, and status reported automatically.
- **Kit helper:** already mechanized by an existing kit command; the action's
  procedure just calls it.
- **Future helper `Hn`:** mechanical, not yet mechanized; listed at the end.
- **Project-owned:** belongs in the project's own guidance or config.

## By rule

| Rule | Mechanical read or write (kit text, shortened) | Where it goes |
|---|---|---|
| planning.protected-meaning | Preserve the exact explanation, its confirmation source and the authorized sequence in the owning record | Framework (built): meaning entry template; header `approval` |
| | Record whether Execute starts after stable Plan Review or the plan is plan-only | Framework (built): a decision with Records into the meaning entry |
| | Authorization summary in fixed order: Scope, Authority, Mutation surfaces, Excluded authority, Sequence | Future helper H1, rendered from the route about to be taken |
| | Mutation admission immediately before the write; report written paths after | Framework (planned): transition command, calling the kit's `openspec-preflight` and `paseo-workspace --verify-session` |
| | Keep the same-context rewrite's reconciliation in the owning record, not in the owner-facing text | Framework (built) once the meaning template has a reconciliation section (it has none yet) |
| planning.minimum-sufficiency, alignment, change-boundaries | Record removed work and why; record the original objective and why supporting work was discovered, in the proposal and design | Framework (built): template fields. Otherwise judgment only |
| planning.complete-plan | Read OpenSpec Status: required artifacts, paths, `isPlanningComplete`; stop when incomplete | Kit helper: `openspec-preflight` / `openspec-native` |
| | Exactly one Documentation Plan in design, one Evidence and Acceptance Plan in proposal, one `## Effect envelope` in design | Future helper H2 |
| | Evidence labels are full, sequential, unique (`Automated Evidence N:`, `Human Acceptance N:`) | Future helper H2 |
| | Each delta operation applies to its accepted requirement and full scenario set; strict validation | Kit helper in part (`openspec validate --strict`, `openspec-archive-rehearsal`) + H2. The reverse check (changed behavior → affected requirements) stays judgment |
| | Read the full task ledger, nested tasks included | Kit helper (OpenSpec CLI); task structure itself is judgment |
| | Record one readiness result | Framework (built): change-ledger plan-review entry |
| planning.preserve-outcome | Record what each partial, stopped or waived result means for the outcome | Framework (built): evidence and completion templates |
| targets/planning.unique-meaning | Creation duplicate scan: default branch, live heads, open PR heads, marker paths, pinned object ids; `clear`/`collision`/`changed`/`incomplete`; `--previous` recheck | Kit helper: `./osgk target-creation-check` |
| | Bind the observation (repository, ids, coverage, result) in the owning record | Framework (built): related-targets entry, Search section (should name the result) |
| | Overlap with concurrent work: files this action changes or its evidence depends on, against other active work | Future helper H3; routes already declare what they write |
| targets.inspect-proposals | Scan title and summary of every active packet, roadmap item and active change; open only plausible overlaps | Future helper H4, extending the kit's `./osgk actions facts --fact target.catalog` |
| | Record compared candidates and the reason for each | Framework (built): related-targets entry |
| | Disposition of used packets: archive intact, `disposition.md`, archive link; drift check of each used packet against the planning base before integration | Framework (built) if packets become ideas (disposition `absorbed`); drift check is future helper H5 |
| targets.routing | Frame Decision Rules generated into `AGENTS.md` from the template | Kit helper: install/upgrade generation |
| | Target existence, archive conflicts, entry compatibility ("native target contracts") | Kit helper in part (`governance-confirm-frame`, `target.catalog`) + future helper H6 |
| roadmap.read-current-strategy | Resolve the remote default and its object id; `git show <sha>:<roadmap-path>`; never local `main` | Future helper H7 (already mechanics candidate R273) |
| | Record the commit read | Framework (built): related-targets template ("the commit it was read at"); sequence template for roadmaps |
| roadmap.item-to-change | Capture roadmap, item and source checkpoint in the change | Framework (built): change-ledger origin entry |
| | Initiate and Execute write no roadmap status or link; Complete writes only the origin item's Done line | Framework (built): routes declare their writes. The Done-line write is future helper H8 |
| roadmap.sequencing (bounded-items) | Each item states status snapshot, outcome, why here, dependencies, real-use scenario | Framework gap: the roadmap artifact has no entries or template yet |
| | Residue inventory before approval; direct integration after review | Kit helpers: `./osgk branch-cleanup --sweep --dry-run`, `./osgk integrate` |
| roadmap.develop-separately | Roadmap-only workspace; roadmap publication | Kit helpers: `paseo-workspace`, `./osgk integrate` |
| research.* | Record source, date or version, applicability, limitation, locator and access date, and each source's role | Framework (built): research report template |
| | Freeze claim, prediction and criteria before results are known | Framework (built): the plan entry is append-only and committed before the report, so commit order shows it came first |
| | Record a consequential decision: question, options, trade-offs, owner decision, rejected paths, revisit trigger | Framework (built): assessment and meaning templates |
| | Destination table: which record owns the research in each workflow | Framework (built): replaced by the Records catalogue |
| | Find out which project evidence sources are authorized | Project-owned (project instructions); at most an optional list in project config |
| evidence.* | Proof Method Gate fields in the Evidence and Acceptance Plan when proof machinery is proposed | Framework (built): template section; when it applies is judgment |
| | Reuse earlier evidence: start at the cited change's `evidence.md`, follow direct links, resolve which record wins | Framework (built) simplifies it to one append-only ledger; lookup is future helper H9 |
| | Evidence entry records commands, observations, results, actors, paths, commits, limitations | Framework (built): change-ledger evidence template |
| | Every label gets one terminal result (`passed`, `delegated`, `not applicable`, `waived`) before completion | Future helper H10 |
| | Testing guidance (`docs/testing.md`) and executable test inventory | Project-owned |
| evidence.experiments | Setup and generation identities; assignments recorded before dispatch; one state record with exactly one terminal state; requested, selected and observed runtime; quarantine of invalid summaries | Future helper H11 (specialist, rarely used) |
| review.* | Preflight facts: run base, current tree, prior checkpoints, review baseline, changed paths, implemented labels | Future helper H12 |
| | Freeze the three-part packet, write the diff file, dispatch, refuse round > 3 | Kit helper: `session-handoff.mjs start --kind plan\|change` |
| | One round section per review round, counted across sessions | Framework (built): plan-review ledger entries; counting by H9 |
| | Stage 1 mode from provenance, coverage and rigor (fixed table) | Framework (built): once coverage and rigor are decided, the route follows by "Decided by" |
| | Feedback Item and Review Finding labels, dispositions, response classes | Framework (built): finding template; next label number by H9 |
| | Correction packet contents (target, changed and kept meaning, authority, paths, checks, sequence) | Framework (built): route Information payload |
| | Durable checkpoint before a handoff that needs one | Framework (planned): transition command |
| recovery.bounded | At most 2 retries across successors within one cumulative time and spend limit | Mostly judgment; launch retries are in the kit's `session-handoff`. A counter (H13) only if paid runs become common |
| owner.* | Record `waived`, never `passed` | Framework (built): template value |
| | Control-return reason: Complete, Approval required, Blocked | Framework (planned): automatic status |
| work.delegation | Launch a work session with owner-approved task text and a model pair | Kit helper: `session-handoff.mjs start --work`; Framework (built): route to the worker action and its Profile |
| work.model-profiles | Merge and validate `model-roles.yaml`, inspect live model ids | Kit helper (`session-handoff profile`), which would read Profiles instead |
| work.declare-state | Verify branch, worktree and `PASEO_AGENT_CWD` before mutation | Kit helpers: `paseo-workspace --verify-session`, `openspec-preflight` |
| | State declaration and footer fields | Kit helper (`./osgk presentation render-footer`, optional) → Framework (planned): automatic status |
| work.context-from-repository | Verify the recipient's access: registered worktree, branch, checkpoint present | Kit helper in part (`session-handoff`, `paseo-workspace`) |
| | Publish a checkpoint for another machine (6 steps) and receive it (fetch, verify containment) | Helper H14 (command `checkpoint-publish`) |
| | Handoff report fields | Framework (built) route Information + Framework (planned) status |
| work.owning-location | Which file holds what (`plan-review.md`, `findings.md`, `evidence.md`) | Framework (built): replaced by the change ledger |
| | One branch `change/<name>`; worktree inspection and reuse rules | Kit helper: `paseo-workspace` |
| | Amend only when no one relied on the commit | Framework (planned) makes it moot if transitions only ever add commits; otherwise future helper H15 |
| work.publish-deliberately | Publication policy, destination resolution, GitHub policy, integration paths, merge, push, read-back, cleanup | Kit helpers: `github-repository-policy`, `./osgk integrate-paths`, `./osgk integrate`, `./osgk branch-cleanup`. The policy setting moves from `AGENTS.md` prose to project config |
| | Protect roadmap content in change integration (prospective merge tree, only the Done line admitted) | Change Complete procedure today; future helper H16 |
| docs.* | Agent-instruction skeleton (Procedure, Facts, Rules) | Framework (built): the action cards are the agent instructions |

## Future helper candidates

The list after change `weight-design-catalogue` (design D6). Each
candidate is defined as a catalogue entry, merged into one, or dropped.
Change `weight-design-catalogue`, `catalogue-map.md`, gives each one's
reason, and for a drop the condition under which it would return. Once
the change is archived, its folder is under `openspec/changes/archive/`.

| Id | Helper | Disposition | Catalogue id |
|---|---|---|---|
| H9 | Ledger query | Defined | command `ledger-query` |
| H17 | Chain reader | Defined | command `chain-reader` |
| H3 | Concurrent-work overlap | Defined | command `active-change-paths` |
| H12 | Review preflight facts | Defined | command `review-baseline` |
| H14 | Checkpoint publish and receive | Defined; publishing built by change `change-complete-and-review-dispose`, receiving deferred | command `checkpoint-publish` |
| H19 | Link inventory | Defined; built by change `change-complete-and-review-dispose` | command `link-inventory` |
| H6 | Target state | Defined | command `idea-state` |
| H11 | Experiment run record | Defined | command `experiment-runs` |
| H2 | Plan readiness check | Merged | command `plan-readiness` |
| H4 | Target inventory | Merged | fact `idea.summary` (ideas); command `active-changes` (changes) |
| H7 | Strategy reader | Merged | command `sequence-status` |
| H16 | Roadmap content protection | Dropped | none |
| H1 | Authorization summary | Dropped | none |
| H5 | Used-idea drift check | Dropped | none |
| H8 | Roadmap Done line | Dropped | none |
| H10 | Completion readiness | Dropped | none |
| H13 | Attempt counter | Dropped | none |
| H15 | Amend safety | Dropped | none |

**Steps name what they read.** A step's `Ref:` names a fact or helper as
soon as its catalogue entry exists, built or not. An entry that is not
built yet opens its Definition with a "**Not built yet.**" paragraph that
says what to do or read by hand until it is built (schema §8). The item
that builds it removes the paragraph. The steps that read each fact and
helper are listed in change `weight-design-catalogue`, `catalogue-map.md`,
"Reading steps and their references".

The write side of command `follow-up` is also still to build: writing a follow-up file for the `ideas` branch from a checkout on another branch, finding the files that are written and not yet committed (`follow-up list`), and publishing the `ideas` branch (command `checkpoint-publish`, under the publication policy that `project-context` reads). It writes the `ideas` branch without checking it out, by the method in the action schema's §7, "Where a commit lands" (`schema/action-schema.md`).

## Framework gaps this exposes

1. The **transition command** (planned) carries a lot: mutation admission,
   committing a route's writes, checkpoints before handoff, and reporting
   written paths. It should be designed as one helper.
2. **Automatic status** (planned) replaces the state declaration, footer and
   control-return reason.
3. The **roadmap** artifact needs entries and a template (item fields).
4. Templates to extend: meaning (rewrite reconciliation, plan-only or
   execute), related targets (name the creation-check result).
