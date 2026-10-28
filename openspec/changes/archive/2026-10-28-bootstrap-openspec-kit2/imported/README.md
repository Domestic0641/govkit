# OSGK action-architecture design workspace

## Becoming `openspec-kit2/`

This workspace is frozen (2026-10-27) and is being imported into the OSGK kit
repository as `openspec-kit2/`. There it stays non-normative: nothing in it
governs the kit, and it is outside the release payload
(`.openspec-kit/distribution.txt`), so it is never shipped. The work continues
as a kit roadmap: start from `HANDOFF.md` (what is settled, drafted and open)
and `docs/kit-roadmap-draft.md` (the roadmap's input draft).

## About this workspace

Non-normative design workspace for decomposing the OpenSpec Governance Kit
(OSGK) into governed workflow actions. Nothing here is accepted policy, a
plan, or an action definition. Earlier text that names Roadmap Develop on
`cli-agent-actions` as the route into the kit (`docs/draft-v0.md` §9) is
history: the new roadmap supersedes that roadmap.

Kit repository: `<kit>`. Every locator in
this workspace is relative to that repository at the checkpoint named in
`STATUS.md`. Historical text writes `<workspace>` for this workspace's root
and `<kit>` for the kit's root.

## Paths in `bin/`

The scripts find the workspace root from their own location, so they run from
any directory. They find the kit (`bin/lib/kit.mjs`) from, in order:
`--kit <path>`; the `OSGK_KIT` environment variable; then a default that
works in both places this workspace lives: `../openspec-governance-kit` when
the workspace sits beside the kit, or the parent directory when it sits inside
the kit as `openspec-kit2/`. `--kit` and `OSGK_KIT` resolve against the
current directory. The servers listen on `127.0.0.1` unless given
`--host <host>`.

`bin/framework-server.mjs` is meant to stay OSGK's front end for configuring,
reviewing and editing it. `node bin/check-server.mjs` starts it on a free
port on `127.0.0.1`, requests every read-only route once and stops it; run it
after any change to what the server reads.

## Resume here

1. Read `STATUS.md`: the plan of record, where each workflow stands, the
   next step and the decision log.
2. For a mapping sitting (the current work): read `docs/mapping-brief.md`,
   then `schema/action-schema.md`, then `conversion/<workflow>/progress.md`,
   and do the pass it names. A converter sitting starts from the workflow's
   `launch-prompt.md`.
3. For design questions: open the action framework, the current design
   source: `node bin/framework-server.mjs --host <host> --port 8765`,
   or read `framework.md`; and `docs/infrastructure-requirements.md` for the
   records, git and command design it rests on.

A fresh agent needs nothing from any chat transcript. If something here is
only explicable from a conversation, that is a defect: write it down.

## Layout

| Path | Owns |
|---|---|
| `framework.md` | The current design source: the owner's action framework (actions, routes and the information on them, rules and information catalogues). See "Action framework tool" below |
| `schema/action-schema.md` | The action schema `framework.md` and the drafts follow |
| `docs/mapping-brief.md` | Method for mapping the kit to the schema: roles and models, sitting procedure, destination vocabulary, decision register, dedup rules, passes, outputs |
| `conversion/<workflow>/` | One folder per workflow: `sources.txt`, `ledger.md` (every kit statement and its destination), `progress.md` (pass status and handoff notes), `launch-prompt.md`, and the distiller's `catalogue-additions.md`, `distillation.md`, `for-owner.md`, the converter's `audit.md`. `change-initiate/` and `research/` are the earlier brief's runs, carried forward by locator |
| `drafts/<workflow>.md`, `drafts/<workflow>.mapping.md` | Drafted actions and catalogue items in `framework.md` format, and the element-to-rows mapping behind them. Reference for the owner's authoring; never the design source |
| `bin/skeleton.mjs`, `bin/check-mapping.mjs` | Write a ledger skeleton from a source set; check a ledger, its additions, its distillation and its drafts |
| `provenance/` | The standards-and-AGENTS-block ledger of 2026-10-21/22, carried forward by the mapping |
| `docs/infrastructure-requirements.md` | Records, git placement and action commands the framework rests on |
| `sketch.md` | Earlier stage, reference only. The owner's first-pass writing space: every action with blank parts (purpose, inputs, context and session, norms, writes and effects, dispositions) and a `Next:` line. Edited in the browser with `node bin/sketch-server.mjs --host <host>` (saves to the file; shows the earlier draft card under each part); `node bin/sketch.mjs` renders a read-only `out/sketch.html` |
| `actions/<id>.md` | Earlier stage, reference only (kit summary per action). One readable card per action: Purpose, Invoked when, Input, On invocation, Facts, Rules, Procedure, Dispositions, Spec, Open questions. The only hand-edited design source for actions. A small header holds graph data (status, owner stops, routes) |
| `schema/card-template.md` | The card template |
| `edges.yaml` | Nodes that aren't actions (Done, Roadmap Develop) |
| `rules/<id>.md` | One shared rule per file, re-cut by concern; shall-statements |
| `specs/rule.<id>.md` | Normative spec for each rule (action specs live inside the card) |
| `runtime.md` | The data formats the existing action runtime moves between actions |
| `bin/render.mjs` | Validates the catalog, writes `out/graph.mmd` and `out/index.html` |
| `out/` | Generated; never edit |
| `docs/draft-v0.md` | The workshop's first draft: inventory, contracts, decision register |
| `docs/method.md` | How a sitting works |
| `inbox/` | The owner's inbound advisory packet, unchanged |

## Status vocabulary

- `accepted`: matches shipped, specified kit behaviour at the checkpoint.
- `3b`: in the active, unaccepted change `proportional-fresh-context-review-routing` or roadmap items 2–4.
- `new`: introduced by this design.

Card verdicts (given by the owner, recorded in `STATUS.md`): `accepted` (matches today), `revise` (today's text must change), `new`.

## Kit reference (`reference.md`)

`drafts.md` holds the agent's first drafts (reference only; the editor shows them under each field). `reference.md` is a per-action summary of the kit (procedure, rules, dispositions, writes and mutations, specs) with a check of each `sketch.md` draft (Missing, Contradicts, Departure (flagged), Wrong source). Generated by read-only review agents; the prompt is in `docs/review-prompts/kit-reference-common.md`. The editor shows each action's section at the top of its card. Regenerate after the drafts change materially.

## Action framework tool

`framework.md` holds the owner's action framework, imported from their
spreadsheet: one card per action (the spreadsheet's rows as fields; decisions, each
citing the rules that inform it, with criteria for how they apply; the
action's rules derived from its decisions; routes as next / re-route / end,
each citing the decisions that select it, from which owner approval is
derived),
and rules and information catalogues. Browse and edit it with
`node bin/framework-server.mjs --host <host> --port 8765`:
Flowchart (click an action to edit), Table (the spreadsheet view) and Rules
(the catalogue, with which actions use each rule). `/#<id>`, `/#table` and
`/#rules` open a view directly.
