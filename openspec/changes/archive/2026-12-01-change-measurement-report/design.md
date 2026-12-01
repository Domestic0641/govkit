# Design

## Context

Idea `action-framework`, sequence version 4, item 2 (measurement report). The baseline method and prototype are idea research entry 5 (method, kept as support scripts outside the repository) and entries 6 to 8. The session interface (`framework.md`, command `session`) already stores, for each session, its label, profile and the session that started it, and `session read` returns where the session's own record is. Pi session records hold per-request usage, durations, label changes and compaction entries.

## Goals / Non-Goals

Goals:
- one command that gives a change's and an idea's measurement report from the records and the sessions' own records;
- it reproduces the baseline of change `guard-uncommitted-work-at-ticks` within stated differences.

Non-goals:
- recording the report in a change's records automatically (completion's acceptance report is item 3);
- dashboards, trends across changes, or a stored index;
- recording real cost in the bridge; measuring owner typing time.

## Decisions

1. Count work against its recorded target. A session's work is split into segments by its label (target and action) over time; each segment belongs to the label's target. A change report counts the change's segments; an idea report counts the idea's segments and adds one summary line per change the idea produced. No chronological allocation of idea work to changes (owner, 2026-11-30). Alternative rejected: charging idea planning to the next change by commit boundaries, because work such as a sequence revision serves several items and the allocation would be a convention, not a fact.
2. Find sessions through the existing interface. The target's sessions from `session find`, then every session whose stored "started by" is one of them, recursively, through the session adapter. Alternative rejected: scanning all session files for text, as the prototype did, which is slow and guesses roles.
3. Harness details stay in the session adapter. The adapter gains one read-only operation that returns a session's per-request usage, timings, label segments, owner messages and compactions; `measure` itself names no harness. With no adapter support, the report says what is missing.
4. Cost is an estimate from a dated price table (`.openspec-kit/config/prices.yaml`, overridable by the host file `~/.config/osgk/prices.yaml` and the project's `.osgk/prices.yaml`, as model roles are), stating its source and date; when the record carries a non-zero cost, that is shown beside the estimate.
5. Stops: an approval stop is an owner answer recorded in an entry's `## Owner answers` (or an authority line) for the target; every other owner message is a question. Launch packets, return notices and review prompts are not owner messages.
6. Output: a plain table per session and the totals, then the split by action; counts and session references only; `--json` for the same data.
7. Kit payload: the command ships in the kit (install manifest), so other projects can measure their changes.

Specification impact: none

Files and state it may change: `.openspec-kit/bin/measure.mjs`, `.openspec-kit/bin/lib/measure.mjs`, `.openspec-kit/bin/lib/session-adapter.mjs`, `.openspec-kit/bin/osgk.mjs`, `.openspec-kit/config/prices.yaml`, `.openspec-kit/install-manifest.txt`, `.openspec-kit/framework.md` and the copies rendered from it, a no-model check under `.openspec-kit/bin/` with its fixtures, `docs/` pages that list commands, and this change's folder.

Documentation result: the `measure` command contract in `framework.md`, with how to read the report and its limits.

Real-use proof: run on change `guard-uncommitted-work-at-ticks` and idea `guard-bulk-rewrite-commands`, the report matches idea research entry 5 within stated differences (the prototype's role guesses and window); then run on this change itself.

## Execution direction

Owner, 2026-11-30, at this change's meaning stop (change ledger entry 1, whose approval this direction accompanies; quoted in this design's Owner answers): "this can be planned by opus low, with opus medium as reviwer, and sonnet medium as wroker/executor."

Executor pair: claude-bridge/claude-sonnet-5-5 medium

Planner's realisation, adding nothing that binds beyond those words: planning on claude-bridge/claude-opus-5-5 low (role planner); the isolated plan review and the isolated delivery review on claude-bridge/claude-opus-5-5 medium, through this change's `model-roles.yaml` layer, which sets the planner role's default tier (the one `reviewer-dispatch` uses) to that pair, because the dispatch takes no named pair (change ledger entry 4, which quotes the same direction); the first isolated plan review ran on Opus 5.5 low before the layer existed; any worker on claude-bridge/claude-sonnet-5-5 medium (role worker). No live model tests.

## Effect envelope

- Editing, building, testing and recording inside the paths above, in this change's worktree on this host.
- Read-only reads of this host's Pi session records and Paseo session store, which hold the owner's private conversations, for the real-use proof and manual runs; only counts leave them, and nothing from them is committed.
- No network use, no live model runs, no Windows host; tests use synthetic session records.
- At completion, integration into the default branch and publication to this repository's GitHub remote through the kit's completion route, as for every change.

## Risks / Trade-offs

- The Pi record format may change; the adapter isolates it, and the check pins the fields read.
- Sessions started outside the kit and never labelled are not found; the report lists what it could not attribute.
- Estimated cost depends on the price table's currency; the report shows its date.

## Owner answers

approval: answered: "approve."
model roles for this change: answered: "this can be planned by opus low, with opus medium as reviwer, and sonnet medium as wroker/executor."
work counted against its recorded target, no chronological allocation: answered: "Is it going to be really complicated to use a chronological definition to, like, associate planning work happening in an idea before a change was created"
open follow-ups stay with the idea for items 3 and 4: answered: "3 - yes"

## Self-check

Checked against the list in `what-solution`: (a) justified by intent version 3 done item 1 and research entries 3 and 5 to 9; (b) baseline of a repository-only script considered and rejected; automatic recording at completion left to item 3; (c) no active change overlaps (`active-change-paths`); idea `release-and-upgrade` will ship the install manifest, a known small overlap of one manifest line; no proposed ideas; (d) done item 1 reached, done item 8's measuring part reached, the other done items belong to later items; (e) the check and the real-use run are tied to the report's claim; (f) one change; (g) envelope names the private-record reads; (h) plain language. Uncertain: whether the adapter can list sessions by "started by" without a full scan, settled at change.write. Differs from the approval: the price-table override layers, the `--json` option and the file list are detail not spoken at the stop; the delivery reviewer's pair is passed as owner-named because the kit's roles put delivery review under the planner role; no change of meaning.
