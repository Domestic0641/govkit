# Proposal

## Why

The commands that read the state of ideas, changes and sessions are slow, and some get slower with every change archived. Measured on this repository on 2026-12-01: `idea-state` takes 2.5 s and `sequence-status` 3.2 s, each starting one git process for every archived change (229 today); `follow-up list` takes 1.3 s; `cleanup list` takes 19.5 s, asking Paseo eleven times at about 1.1 s each; `session find` takes 2.3 s, most of it reading about 170 MB of session record files whole. Completion's link scan takes 0.5 s with a warm disk cache and 5 s with a cold one. Agents and the owner wait on these commands at every step, and `session find` runs at every owner message. `sequence-status` also shows item 1 of the `action-framework` sequence as not started, though change `governed-cutover` delivered it, because that change predates the records the command reads.

## What Changes

- The state commands read every archived change's ledger in one batched git read per command, and keep it in the existing per-commit cache: `idea-state` and `sequence-status` run in about a second, and `follow-up list` stays about a second.
- `cleanup list` runs inside the existing per-command Paseo cache, so it lists the host's sessions once and reads each session from Paseo's own store: about 3 s.
- `session find` reads in full only the session record files that contain the kit's session entry, found with one text search: about 1.5 s.
- Completion's link scan finds, with one `git grep`, the Markdown files that mention the change, and scans only those: about 0.05 s warm and under 2 s cold, with an unchanged result.
- A sequence item may carry a `change: <name>` line naming a change that took the item up before origin entries existed (archived without a ledger, which the command checks); its status is derived from that change's archive, never written. The rule on sequence status and the sequence template say so, in place.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The rule `roadmap.relationship`, the `sequence.item-status` fact and the sequence template gain the `change:` line; no accepted requirement in `openspec/specs/` changes.

## Impact

- `.openspec-kit/bin/lib/git-store.mjs`, `lib/state.mjs`, `lib/records.mjs`, `lib/cleanup-list.mjs`, `cleanup.mjs`, `lib/session-adapter.mjs` (the session record index), `lib/link-inventory.mjs`, and their check cases.
- `.openspec-kit/framework.md`: the rule `roadmap.relationship`, the sequence entry's description and the `sequence.item-status` fact; `.openspec-kit/templates/idea/sequence.md`.
- Temporary scratch clones and files under `/tmp` for the proofs, removed after use.
- No effect outside this repository before completion.
