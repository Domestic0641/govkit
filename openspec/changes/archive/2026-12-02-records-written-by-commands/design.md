# Design

## Context

Sequence item 8 of idea `action-framework` (sequence version 9): commands write or draft what is mechanical in records, so agents write only judgment. Research: research.md entry 16 (values a command measures or writes; items 1, 4, 9, 13, 15, 16, 17, 19, 20), entry 19 (who owns the record header), entry 21 (candidates A2, B5, B7), entry 22 (row 2: header-and-body calls), entry 24 (opportunities A, B, C, E, F) and entry 25 (change 7b). Item 7 (`review-and-readiness-read-facts`, archived 2026-12-02) is delivered; this change builds on its shared reviewed-commit reader and its `Review pair:` line.

## Goals / Non-Goals

Goals: an agent writing a record supplies only judgment; every value a command measures, computes or already writes is written or drafted by that command; templates say which fields are the command's; the three approved shorter formats.

Non-goals: the reviewer's judgment and review isolation; idea and sequence versions, follow-up notes, research reports, blocker entries and authority lines, which stay as written (research entry 24, I to K); sequence item 9's work (chained completion steps, route output, change creation in one command, exact-edit application, measure counts); any action boundary or owner stop.

## Decisions

1. **Evidence defaults.** With `--task`, `record-header --kind evidence` fills `source` ("task N of tasks.md, its proof and the delivered work"), `purpose` ("record task N as <outcome>"), `authority: none needed` and `summary` (the first line of `## Claim`) unless the agent gives them, and drafts `## Path or commit` from the changed paths `tasks done` collects. Rejected: a new evidence command; the existing writer already knows the task.
2. **Review lines from the reviewer's result.** On collect, `reviewer-dispatch` writes the validated result lines into the drafted review entry's `## Lines`: one `###` section per step with its `of:` and result; pass lines in the short form (decision 7). The presiding agent edits only `open` and `corrected` lines. The collector reads the adapter's last reply (candidate A2), which this needs. The header `result` is derived from the lines. Rejected: having the reviewer write the ledger (it is read-only by isolation).
3. **Derived header flags.** `record-header` derives `--record` and the target from `--file` and the label, and the route from the action; a given flag equal to the derived value is accepted and ignored, a different one refused, as for the label today.
4. **Templates mark command fields.** Each template marks the header lines and fields the command writes, and the owning commands draft: a disposition's `of` from its line sections; completion's sections, `mode` and `pending`; an acceptance's `of`, delivery commit and the realized statuses as `sequence-status` shows them; an origin's `## Idea` and `## Roadmap item` facts; a trace table's rows (cells stay judgment).
5. **Execution direction from the disposition.** `change.write` writes the first paragraph of `## Execution direction` from the latest disposition's owner direction, in the owner's words; the agent adds only the plan's realisation.
6. **Refuse-then-draft.** A route that would refuse for a missing entry prints the entries it needs, with their `record-header` calls, before refusing (candidate B7).
7. **Three shorter formats (owner, 2026-12-01: "2. yes"; 2026-12-02: "Approve all").** A review pass line is the step heading, `of:` and `Result: pass` with the commit and reference in one clause. A clean self-check is one line in the route's entry; the full review entry is kept only when a line is corrected or open. A section the template marks optional may be left out and is read as "none"; only marked sections may be omitted, so a forgotten required section is still refused. Readers accept both the earlier and the short forms, so archived records stay valid.
8. **One owner for the header.** The helper `record-header` owns the key list, the body rule and the label behaviour (both cases: an equal `--idea`, `--change` or `--action` is accepted and ignored, any other supplied value refused); the preamble topic keeps the policy and cites the helper; the four artifact descriptions cite instead of copying. `record.mjs` imports the one key list; `draftCompletion` builds its header through `buildEntry` (research entry 19).
9. **Acceptance carried forward.** When `change.complete` re-enters after a correction routed after acceptance, and the delivery review that passed it names no invalidated accepted claim, the command writes the carried-forward acceptance entry from the earlier one, naming the new delivery commit; the owner is not asked again and the planner copies nothing (follow-up `2026-12-02-acceptance-not-carried-after-correction`). Any other change after acceptance still needs the owner's acceptance.
10. **Cite follow-ups by id.** The design template and the `change.propose` card say to cite a follow-up by its id in code format, never by a file link; the two archived designs' dead links stay as history (follow-up `2026-12-02-cite-follow-ups-by-id`).

Research entry 16 item 21 (task-line counts) is checked at this change's start, in `change.write`.

Specification impact: none

## Execution direction

The owner, at the meaning approval (2026-12-02): models "opus low for planning, opus meidum for review and sonnet meidum for execution", to compare the result with the previous change; and "Approve all". Planning (this change's planner session and `change.write`) runs on `claude-bridge/claude-opus-5-5` low; the isolated plan review and the delivery review on `claude-bridge/claude-opus-5-5` medium; execution, and any worker the executor starts, on `claude-bridge/claude-sonnet-5-5` medium.

Review pair: claude-bridge/claude-opus-5-5 medium

Executor pair: claude-bridge/claude-sonnet-5-5 medium

At completion, `osgk measure` is run for this change and for `review-and-readiness-read-facts`, and the two are set side by side: cost, time, owner turns, review rounds, findings and agent-written record size. The planner's realisation (disposition entry 3, line 2): cost, time and owner turns come from `osgk measure`; review rounds and findings are counted from each change ledger's dispositions and review lines; agent-written size follows research entry 24's method, without command-drafted text (task 8.3).

## Files and state it may change

`.openspec-kit/bin/` (record.mjs, reviewer-dispatch.mjs, action.mjs, lib/records.mjs, lib/dispatch.mjs, lib/execute.mjs, lib/dispose.mjs, lib/complete-steps.mjs, lib/route.mjs, lib/render.mjs and their check-*.mjs cases); `.openspec-kit/framework.md`; `.openspec-kit/templates/`; this change folder.

## Documentation

`framework.md` is the normative text: the helper `record-header`, the preamble topic, the four artifact descriptions, and the cards of change.write, review.planning, review.delivery, change.execute and change.complete change to match. No other document is affected.

## Effect envelope

Local delivery only: editing, building, testing (within `docs/testing.md`'s test-run budget) and recording inside the paths above, and starting the reviewer, executor and worker sessions this direction names through `osgk session start`. No publication, deployment, destructive effect, private data or permission change.

## Risks / Trade-offs

- Many templates and readers change at once; an archived record could stop validating. Mitigation: readers accept both forms; a check validates every archived ledger.
- Drafted pass lines could hide a reviewer line the agent should have read. Mitigation: open and corrected lines stay agent-written; the measurement shows whether findings rise (the item's revision trigger).
- Overlap: active change `kit-upgrade-and-release-bundle` (idea release-and-upgrade) also edits `framework.md` in other sections; merged at integration.

## Owner answers

approval: answered: "Approve all"
- models: planning Opus 5.5 low, review Opus 5.5 medium, execution Sonnet 5.5 medium, with a comparison to the previous change: answered: "We can continue here. I want to try opus low for planning , opus meidum for review and sonnet meidum for execution . I want to compare the result to the previous change to see if they are just as effective ."
- optional sections: only those the template marks: answered: "Approve all"
- follow-up 2026-12-02-acceptance-not-carried-after-correction taken in: answered: "Approve all"
- follow-up 2026-12-02-cite-follow-ups-by-id taken in: answered: "Approve all"
- follow-up 2026-12-01-mechanical-work-in-commands taken in: answered: "Approve all"
- follow-up 2026-12-02-item-7-boundary-owner-stop left open for the sequence's next revision: answered: "Approve all"
- follow-ups 2026-12-02-session-start-wrong-model and 2026-12-02-planner-cannot-close-itself left open for item 5: answered: "Approve all"

## Self-check

Checked against the list in `what-solution`: (a) justified by intent version 3 and research entries 16, 19, 22, 24, 25; (b) template-text-only and no-format-change baselines compared and rejected; nothing taken from item 9; (c) one active change overlaps only in `framework.md` sections; no proposed ideas; (d) item done items 2 and 5 reached through the real-use measure at completion; (e) the measure comparison and archived-ledger check tie to the objective; (f) one change; (g) local-only envelope with session launches named; (h) plain language. Uncertain: the planner's reasoning level could not be observed by the session itself; whether the derived header flags need any card text beyond the helper. Differs from the approval: decision 1's exact default texts and decision 3's refusal of a different flag were not spoken at the stop; they stay inside the approved meaning.
