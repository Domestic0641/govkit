# Conversion workspace

These are the working files for the
[action-framework conversion roadmap](../roadmap.md): the mapping ledgers, the
action and catalogue drafts, the mapping method, the status log and the
handoffs. Roadmap items A2 to A4b edited and ran them. They state no kit
behavior and are not normative.

The current design is in [`openspec-kit2/`](../../../../openspec-kit2/README.md),
not here. This folder came from the former `osgk-design` repository. Paths inside
it keep their original layout, so links between the working files still work.
Links to files that went elsewhere use the old paths; look them up in
`migration-manifest.tsv` in the `imported/` folder of the change
`bootstrap-openspec-kit2` (under `openspec/changes/archive/` once archived).

Working-directory and path instructions inside the moved files (handoffs, launch
prompts, `docs/mapping-brief.md`) refer to the former `~/Dev/osgk-design`
repository. They now mean this folder, or `openspec-kit2/` for canonical files,
through `imported/migration-manifest.tsv`.

## What is here

| Path | What it is |
| --- | --- |
| `conversion/<workflow>/` | One folder per workflow: its sources, ledger, candidates and the sheet for the owner. |
| `drafts.md` | The 2026-10-19 reference drafts. Every conversion draft is adopted; the `drafts/` folder is gone. |
| `history/adopted-drafts/` | The drafts and their mapping files as A4a and A4b adopted them into `framework.md`. |
| `conversion/adoption/` | The register, the sweep, the operations and the owner sheet of the last adoption (A4b). |
| `docs/` | The mapping brief and method, the conversion brief, and the roadmap, task, routing and rule drafts. Handoffs are in `docs/handoffs/` and review prompts in `docs/review-prompts/`. |
| `STATUS.md`, `HANDOFF.md` | The former workspace's status log and numbered handoff decisions. They are history and context; the roadmap ([`../roadmap.md`](../roadmap.md)) is the plan of record. |
| `bin/` | The mapping scripts (below). |

## Run the mapping scripts

Run them from this folder. They import their modules from
`openspec-kit2/bin/lib/` and read `framework.md` from `openspec-kit2/`. They find
the kit through `--kit`, then `OSGK_KIT`, then the nearest parent folder that
holds `.openspec-kit`.

```
node bin/check-mapping.mjs <workflow>
node bin/skeleton.mjs <workflow>
node bin/check-ledger.mjs <workflow> <card-id>
```

`check-mapping.mjs` checks a workflow's ledger against `framework.md`. When
`drafts/<workflow>.md` is absent, it resolves the adopted items' current text
in `framework.md`, taking the ids from `history/adopted-drafts/<workflow>.md`,
and runs its strict, tracing and citation checks against the adopted actions'
purpose, steps, routes and records. Catalogue items and preamble topics are
resolved, not traced, and `frame` adopts no action, so it has nothing to trace.
It warns
when a ledger row's `preamble:<topic>` names no topic in `framework.md`. Its
second output line says which source it used.

`check-ledger.mjs` is a tool from the earlier card stage. It reads the converted
card from `actions/<card-id>.md`, and those cards were moved to history with the
rest of the superseded files. Copy or link the `actions/` folder from the
`imported/` folder of the change `bootstrap-openspec-kit2` here to run it.
