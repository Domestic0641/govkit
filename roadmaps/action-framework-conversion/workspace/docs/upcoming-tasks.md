# Upcoming tasks

The agent's ledger of agreed design work that is not done yet. Started 2026-10-22 from the owner's
review of the rule catalogue. Add a task when the owner agrees to it; remove it when it is done, saying
where the result lives.

## Actions and templates

| # | Task | Notes |
|---|---|---|
| D1 | `change.write`: add a documentation decision | Covers the affected documents, their audience and task, a target outline where the structure changes, the fit check before adding content, and drafts at the threshold (policy, user promise, multi-step procedure, major restructuring). Informed by `docs.one-owner` and `docs.quality`. The five documentation production rows in `provenance/rules-ledger.md` point here. |
| D2 | Tasks template: add a Documentation section | Each task names the document, its reader and the source text, never "update the documentation". `plan.review.stage1` checks that drafts exist where the threshold applies. |
| D3 | `change.write`: choose its OpenSpec skill | Check the kit's `openspec-*` skills and recommend one. |
| D5 | Review the draft execute, review and complete actions (added 2026-10-22) | Decisions are a first cut. Their criteria take the documentation proposal's enforcement parts: execution checks each referring document against the planned treatment; review compares delivered documents with the plan. `build.coding` is used by Execute. |
| D6 | Transition command and automatic status | Design with the `osgk targets` helper; both read the same repository evidence. |
| D7 | Extend the idea meaning template and the related-targets template | As listed in `docs/rule-mechanics.md`. |

| D8 | Step 2: correction loops not yet drawn | A separate change update action if `change.write` revising in place proves too coarse; stopping a change; Plan Review Stage 1 profile model. |
| D11 | Transition the OpenSpec workflow skills through the provenance ledger | Keep OpenSpec for artifacts and specs; drop its workflow skills (owner, 2026-10-22). Add a source section to `provenance/rules-ledger.md` for each kit skill in `.agents/skills/openspec-*`: explore, propose, new-change, continue-change, ff-change, apply-change, verify-change, update-change, sync-specs and archive-change. Give each statement and guardrail one row with a disposition, as for the standards: kept as or merged into a rule (judgment, e.g. explore's conversational stance, possibly from the `planning-and-exploration` standard), mechanized (the transition command, a helper or a template: store selection, project-root check, re-read artifacts from disk, tick tasks at the reported line, spec-sync before archive), moved to an action (a decision, Criteria or route), superseded by the framework (write confirmation by Owner stop and approval entries; handoffs such as "point to openspec-propose" by routes; "track decisions in the conversation" by the planning record), or left to OpenSpec (the CLI's own behaviour). Then set "OpenSpec skill composed" to (none) where a card still names a workflow skill (`idea.intent` and `change.propose` name `openspec-explore`), and rebuild the ledger. |
| D12 | Session frame on fresh routes | A fresh route ("fresh" or "several fresh, in parallel") creates a Pi session with its frame in the session metadata: mode, target and entry action. Within a chain of governed actions only the entry action changes: each fresh session inherits mode and target from its parent and records the parent; the current action then moves along the routes within the session. Mode and target change only through `governance.routing`, whose routes are fresh and set all three from D1-D3 (owner, 2026-10-22). Resuming later still starts at routing from repository evidence. Changes: routing's routes become fresh; the Context transition hint and §3.10 "Start the action" state this definition; a check flags any route to `governance.routing` that is not fresh; the transition command refuses any command for another mode or target. |

## Tool

| # | Task | Notes |
|---|---|---|
| E1 | Admission field and generated routing view | One Admission field per action, written as named facts; the routing table is generated from them. See `docs/routing-table-draft.md`. |
| E2 | Persistent red banner when a save is refused as out of date (HTTP 409) | Prevents lost edits after a server restart. |
| E3 | Check that every end route writes the disposition entry | Add to `check()` in `bin/lib/framework.mjs`. |
| E4 | Profile Models | Owner fills them in when models are chosen. |
| E5 | Brief assembly by the transition command | At every transition, same session or fresh, the command prints the next action's full brief (purpose, decisions, the full statement of each rule it cites, what it reads), never relying on earlier context: distance and compaction lose earlier text, and a brief is only about 300-800 tokens. Rules with Applies "kit maintenance only" are not printed in hosted projects. A return prints nothing. Try the briefs on real tasks rather than judging them by length. |
| E6 | Helper H3: "test these two changes together" option | When active changes overlap and cannot be separated, combine their exact versions in a throwaway copy, run the checks, and record the inputs and result without moving either branch. From kit `operations-and-handoffs.md#Compose two changes without moving either lineage`; judgment in `planning.unique-meaning`. |

## Done or dropped

- D9 roadmaps: done 2026-10-22. A roadmap is an idea with a sequence entry; see `idea.propose-sequence` in `framework.md`, `templates/planning-record/sequence.md` and `docs/roadmap-as-idea.md`. `roadmap.write` and the `roadmap` artifact are dropped.
- D4 roadmap review entries: dropped 2026-10-22. The owner approves the sequence at `idea.propose-sequence`; there is no separate roadmap artifact to review.
- D10 move helper: dropped 2026-10-22. Records never move; the idea names the change and the change's origin entry links back (owner).
