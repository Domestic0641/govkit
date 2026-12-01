# Proposal

## Why

The commands that read the state of ideas, changes and sessions are slow, and they get slower with every change archived. `idea-state`, `session find`, `sequence-status`, `follow-up list` and `cleanup` each start one git process for every archived change (229 today) and take 2 to 9 seconds. `cleanup` also asks Paseo for the same session list about eleven times and takes about 45 seconds. Completion's link scan reads every tracked Markdown file and takes about 10 seconds. Agents and the owner wait on these commands at every step. `sequence-status` also shows item 1 of the `action-framework` sequence as not started, though change `governed-cutover` delivered it, because that change predates the records the command reads.

## What Changes

- The state commands read every archived change's ledger in one batched git read per command, and keep it in the existing per-commit cache, so each runs in about a second.
- `cleanup` lists the host's sessions once per command and passes the list to the per-session reads, so it runs in about 5 seconds.
- Completion's link scan finds, with one `git grep`, the Markdown files that mention the change, and scans only those; its result is unchanged.
- A sequence item may carry a `change: <name>` line naming a change that took the item up before origin entries existed; its status is derived from that change's archive, never written.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The `sequence.item-status` fact and the sequence item template in `framework.md` gain the `change:` line; no accepted requirement in `openspec/specs/` changes.

## Impact

- `.openspec-kit/bin/lib/git-store.mjs`, `lib/state.mjs`, `lib/records.mjs`, `lib/cleanup-list.mjs`, `cleanup.mjs`, the session read in `session.mjs` and `lib/session-adapter.mjs`, `lib/link-inventory.mjs`, and their check cases.
- `.openspec-kit/framework.md`: the `sequence.item-status` fact and the sequence item template.
- No effect outside this repository before completion.
