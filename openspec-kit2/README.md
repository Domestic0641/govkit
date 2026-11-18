# `openspec-kit2/`: the action-framework design

This folder holds the current design of the action framework, the planned
replacement for the kit's workflow files. It is **not normative**: nothing here
governs the kit, changes any workflow or runtime behavior, or ships to
projects. It is outside the release payload (`.openspec-kit/distribution.txt`
does not list it). The owner decided this on 2026-10-27 (conversion handoff
item 37).

Edit this design only through a governed change. The front end below is
read-only.

## What is here

| Path | What it is |
| --- | --- |
| `framework.md` | The action framework: the actions, then the rules, information, facts, commands and profiles they cite. Start here. |
| `runtime.md` | The data formats the kit's action runtime moves between actions, such as the handoff packet. |
| `schema/action-schema.md` | The shape every action in `framework.md` follows. |
| `docs/` | The settled design documents: principles, infrastructure requirements, artifacts, context transitions, review design, roadmap model, roadmap-as-idea, rule mechanics, card weight, kit map, domain packs, the cutover adapter, the harness adapters and the framework's history. |
| `templates/` | The record templates the framework names, with examples. |
| `bin/framework-server.mjs` | The read-only front end (see below). |
| `bin/check-server.mjs` | A smoke test for the front end. |
| `bin/render.mjs` | Prints one action as the card an agent works from, in full or with the rules a session was already given in one line; the static rule text; the card sizes beside their limits; or an action's parse as JSON (see below). |
| `bin/rule.mjs` | Prints a named rule or preamble topic in full (helper `rule`). |
| `bin/record.mjs` | Writes, reads and shows ledger and artifact entries; commits and publishes them without a checkout (see "Records"). |
| `bin/sequence-status.mjs` | Prints each sequence item's derived status and the change behind it (see "Records"). |
| `bin/follow-up.mjs` | Adds, lists, points, finishes and drops follow-ups (see "Records"). |
| `bin/ledger-query.mjs` | Answers questions about a target's change and idea ledgers: rounds, kinds, next finding, coverage, acceptance, execution approval, open items (see "Records"). |
| `bin/chain-reader.mjs` | Reads a target's chain of records at a commit in one call, each with its path and commit (see "Records"). |
| `bin/idea-state.mjs` | Prints one idea's derived state and the entries it rests on (see "Records"). |
| `bin/check-records.mjs` | Checks the records code against the templates, the examples and scratch Git repositories (see "Records"). |
| `bin/check-framework.mjs` | Checks `framework.md` and the two adapter documents: the round trip, the invariants, the failing examples, the rendered cards and the card budget. |
| `bin/lib/` | The modules the front end and the conversion scripts share. |

## Read it in the browser

The front end shows the flowchart, each action's card, the tables and the
catalogues. It never writes: every non-`GET` request to `/api` returns `405`.

```
node openspec-kit2/bin/framework-server.mjs --host 127.0.0.1 --port 8765
```

- `/` shows `framework.md`.
- The Templates tab shows the entry templates and their examples. The
  conversion drafts are adopted; their last text is in
  `roadmaps/action-framework-conversion/workspace/history/adopted-drafts/`.
- The scripts find the kit through `--kit`, then `OSGK_KIT`, then the nearest
  parent folder that holds `.openspec-kit`.

The owner's copy is served at `https://framework.donorinsight.org/`, registered
in vps-infra as `openspec-governance-kit/framework`.

To check the server, run `node openspec-kit2/bin/check-server.mjs`. It should
report `0 problems`.

## Render a card

Run these from `openspec-kit2/`:

```
node bin/render.mjs idea.intent            # the card, as Markdown
node bin/render.mjs idea.intent --json     # the same action as parsed data
node bin/render.mjs idea.intent --given a,b  # each pasted rule in the ids a, b, given in full earlier, as one line
node bin/render.mjs idea.intent --full     # ignore --given: the whole card in full
node bin/render.mjs idea.intent --as-built # show every command as if built (the budget check uses this)
node bin/render.mjs --static               # the static rule text
node bin/render.mjs --sizes                # every card, the static text and the totals beside their limits
node bin/rule.mjs owner.requests           # one rule or topic, in full
node bin/check-framework.mjs               # every check; exit 1 on any FAIL
```

The card has a slot for the run block and one for each fact's value; the
command that runs the action fills them. `render.mjs` reads `framework.md` and
`templates/` only and never writes.

## Records

The ledger layer writes and reads the records the templates describe (idea and
change ledgers, the idea artifact, research, follow-ups). It uses Node
built-ins and Git only, writes only what a command names, and reads Git
objects without a checkout. Run these from `openspec-kit2/`:

```
node bin/record.mjs read templates/examples/idea-run.md        # entries of a record file, checked against the templates
node bin/record.mjs view templates/examples/change-ledger-run.md   # each entry with what refers to it, evidence by task
node bin/record.mjs write --file /tmp/demo-ledger.md --record change-ledger --kind origin --change demo \
  --action change.propose --route "meaning written" --session s1 --source "the idea" \
  --purpose "start the change" --authority "none needed" --base abc1234 --summary "one line" \
  --idea none --item none                                       # appends entry 1, 2, 3… in the template's key order
node bin/sequence-status.mjs --repo ..                          # sequence items: not started, underway, delivered, dropped
node bin/follow-up.mjs list --repo ..                           # committed follow-ups and drafts
node bin/ledger-query.mjs rounds --target "change <name>" --repo ..   # review round, read from both ledgers
node bin/chain-reader.mjs "change <name>" --repo ..           # the chain's records at the change's tip, or at --at <commit>
node bin/idea-state.mjs <idea> --repo ..                        # not started, started, realized, closed or undetermined
node bin/record.mjs drafts --repo ..                            # uncommitted drafts in every worktree of this repository
node bin/check-records.mjs                                      # every check; exit 1 on any problem
```

`record.mjs` also commits files to a branch without checking it out
(`commit`) and publishes the `ideas` branch with a retry that never forces
(`publish`); `node bin/record.mjs help` shows every form.

`follow-up.mjs` has five verbs: `add`, `list`, `point`, `done` and `drop`
(`node bin/follow-up.mjs help`).

`record.mjs drafts` lists the files under `ideas/` and the `*.md` files
directly under `follow-ups/` that differ from, or are missing at, the `ideas`
tip, in the primary checkout and in every worktree registered with the
repository. A file that equals an earlier committed version of its path is not
a draft: `drafts` lists it as a stale copy so that it can be deleted, and
`follow-up list` and `sequence-status` ignore it. Only this host's worktrees
are seen, so a draft on another host or in a clone that is not a worktree is
not found, and the output says so.

Each command whose Definition in `framework.md` has more than its first
paragraph prints the rest of it at use: in its usage text, with its output and
with each refusal. `--json` prints nothing more. This holds for
`follow-up.mjs`, `ledger-query.mjs`, `chain-reader.mjs` and `idea-state.mjs`.
`sequence-status.mjs` has no more to print yet. Of `record.mjs`, only `write`
is an F command (`record-header`), so only it prints a contract.

State is always derived from the records and never written. Cases the design
text does not settle are listed in `design-gaps.md` of the change
`build-ledger-layer`, and the tools report them as `undetermined` with the gap
id.

`check-records.mjs` works in a temporary folder and never pushes outside it.
Its replay of the roadmap `action-framework` at commit `001383614` reads
this repository's history.

## Where the rest went

The design workspace was migrated from the former `osgk-design` repository.
This folder keeps only the current design. Each of the other files went to one
place:

- **Active conversion working files** (ledgers, drafts, the mapping method,
  status and handoffs) are in
  [`roadmaps/action-framework-conversion/workspace/`](../roadmaps/action-framework-conversion/workspace/README.md).
  Later roadmap items edit them there.
- **Superseded history** (the sketch stage, the first draft, the inbound packet
  and provenance) is in the `imported/` folder of the change
  `bootstrap-openspec-kit2`. After that change is archived, look under
  `openspec/changes/archive/`.
- **Generated files** (`out/`) were not copied. The sketch scripts in `imported/`
  rebuild them.
- **Full commit history** (259 commits) is on the branch `archive/osgk-design`.
  Its files sit under `openspec-kit2/`, so it can be merged later. The tag
  `osgk-design-final` marks the original repository's last commit, `88b464a`.

The file `imported/migration-manifest.tsv` in that change maps every old path to
its new location. Links inside the moved files still use the old paths; look
them up in the manifest.
