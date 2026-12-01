# Design

## Context

Sequence item 6 of idea `action-framework` (sequence version 8, "Fast state commands"). Research entry 12 (unit code-speed, hotspots 2 and 3) and entry 13 (rank 13) found the causes; the figures below were measured again on this host on 2026-12-01 at bf8afed44 (change ledger entry 2), with a process-counting shim and node's CPU profiler:

- `idea-state` 2.5 s and `sequence-status` 3.2 s: `loadChanges` → `loadChange` → `readChangeFile` (`lib/state.mjs`, `lib/git-store.mjs`) reads each archived change's `ledger.md` with its own `git cat-file blob` (239 calls), and each per-name lookup also takes a ref stamp (`refsStamp`, 0.65 s in all). One `git cat-file --batch` with the same 229 names took 0.09 s against 1.72 s.
- `follow-up list` 1.3 s: it reads no ledgers; most of its time is the drafts check.
- `cleanup list` 19.5 s with today's 5 sessions: 11 Paseo calls (`ls --all` and `inspect` once per session) and 604 git calls. The per-command Paseo cache and the reader of Paseo's agent store (`withPaseoCache`, `agentStore`, `lib/session-adapter.mjs`) exist, but `cleanup` does not run inside them.
- `session find` 2.3 s: 51 git calls; 1.0 s in `placeIndex` (`lib/session-adapter.mjs`), which reads every record file of the place whole (310 files, 170 MB here) to find the kit's session entries, and 0.3 s reading the session's own record. A text search for the entry marker matches 50 of the 310 files in 0.09 s.
- Link scan: `inventory` in `lib/link-inventory.mjs` reads every tracked Markdown file and skips those without the change's name: 0.5 s warm, 5.0 s cold; `git grep -l` finds the same candidates in 0.04 s warm, 1.6 s cold. Follow-up [2026-12-01-completion-link-scan-slow](https://github.com/Domestic0641/openspec-governance-kit/blob/ideas/follow-ups/2026-12-01-completion-link-scan-slow.md) reported about 10 s in a fresh scratch copy.
- Follow-up [2026-12-01-sequence-status-misses-item-1](https://github.com/Domestic0641/openspec-governance-kit/blob/ideas/follow-ups/2026-12-01-sequence-status-misses-item-1.md): change `governed-cutover` was governed by v1 and has no `ledger.md`, so no origin entry names item 1. The follow-up's guess (an origin entry in an older form) is wrong: there is none.

Specification impact: none

No accepted requirement in `openspec/specs/` describes how state is read, how cleanup lists sessions, how session records are found, how the link scan finds files, or the sequence item's fields; the commands' results are unchanged.

## Goals / Non-Goals

Goals, on this repository and host: `idea-state` and `sequence-status` in about a second, `follow-up list` no slower than 1.3 s, `cleanup list` in about 3 s, `session find` in about 1.5 s, the link scan in about 0.05 s warm and under 2 s cold; every result unchanged; `sequence-status` shows item 1 as delivered once the item names its change.

Non-goals: the wider refactor (git, Paseo and openspec passed in as arguments, read apart from derive, the checker split), which is idea `coding-and-testing-standards` items 3 and 4 (follow-up `2026-12-01-kit-io-seams-and-checker-split`); making the check suites faster; completion's embedded full check (hotspot 4); the drafts check of `follow-up list`.

## Decisions

1. **One batched read, into the existing cache.** Before `loadChanges` reads the ledgers, it collects the archived changes' ledger paths at the default commit and reads them in one `git cat-file --batch` call, putting each result into the per-object cache that `readAt` already uses (`byId`, keyed by repository, commit id and path). The callers do not change. A commit id names immutable content, so a cached read can never be stale; reads by a ref name stay uncached as today. Rejected: a new cache keyed by ref (it could go stale when a branch moves); a cache kept across commands (needs invalidation for no measured gain).
2. **One session listing per command.** `cleanup list` runs inside the existing per-command Paseo cache, so the host listing is taken once and each session's state, place and name come from Paseo's agent store or the one listing, not from a listing or `inspect` per session. Rejected: a listing cache with a time limit (a time is not freshness).
3. **The link scan reads only candidates.** `inventory` first runs `git grep -l -F -e <name> -- '*.md'` and scans only those files; it already skipped every file that does not contain the name, so the result is the same. Rejected: caching the scan by tree id (more machinery for the same gain).
4. **A sequence item may name its change.** An item may carry `change: <name>`. When it does and no origin entry names the item, the item's status is derived from that change: delivered when it is archived. Nothing writes a status. The line goes onto item 1 through a one-line sequence revision after this change lands (idea.propose-sequence, the owner's yes there). Rejected: writing an origin entry into the archived `governed-cutover` folder (changes an archive); matching an item by its name (guesswork).
5. **Session records found by one search.** `placeIndex` first finds, with one fixed-string search for the kit's session entry marker over the place's record files, the files that contain it, and reads and parses only those; a file without the marker was already skipped after being read. The index it builds is the same. When the search cannot run, it reads every file as today. Rejected: an index file kept between commands (needs invalidation as sessions write); reading only the newest files (could miss an older session).

## Files and state it may change

`.openspec-kit/bin/lib/git-store.mjs`, `bin/lib/state.mjs`, `bin/lib/records.mjs`, `bin/lib/cleanup-list.mjs`, `bin/cleanup.mjs`, `bin/lib/session-adapter.mjs`, `bin/lib/link-inventory.mjs`, the matching `bin/check-*.mjs` cases, `.openspec-kit/framework.md` (the `sequence.item-status` fact and the sequence item template), `.openspec-kit/trace/` where those entries are traced, and `docs/` where a reference needs it.

## Documentation

`framework.md`: the `sequence.item-status` fact and the sequence item template gain the `change:` line, in place. No other document describes the internals changed here.

## Effect envelope

- Editing, building, testing and recording inside the paths above, in this change's worktree on this host.
- Read-only timing of the commands on this repository, with their git and Paseo process counts, and read-only searches of this host's session record files (file names and counts only, no content kept).
- No network use, no live model runs, no Windows host.
- At completion, integration into the default branch and publication to this repository's GitHub remote through the kit's completion route, after the owner's yes there.

## Order and models

Execution starts after change `owner-stops-by-turn` lands, because both edit `lib/cleanup-list.mjs`, `cleanup.mjs` and `lib/session-adapter.mjs`; this change brings main in first. It also shares `session-adapter.mjs` and `framework.md` with `kit-upgrade-and-release-bundle`: whichever lands second brings main in first. Models are the kit defaults: plan and delivery reviews on `claude-bridge/claude-opus-5-5` medium, isolated; execution on `claude-bridge/claude-sonnet-5-5` medium.

## Execution direction

Owner, at this change's meaning stop (change ledger entry 1): "approve.", approving the design's "Order and models": the kit defaults, an isolated plan and delivery review, and execution after change `owner-stops-by-turn` lands. The owner named no executor pair.

Planner's realisation: the kit defaults apply (executor `claude-bridge/claude-sonnet-5-5` medium; isolated reviews on `claude-bridge/claude-opus-5-5` medium). No live model tests. Test runs follow the test-run budget of `docs/testing.md`: targeted checks only.

## Risks / Trade-offs

- A cache that returned an old ledger would make commands report a wrong state quietly. Only reads by commit id are cached, as today; a check moves a branch and reads again.
- A listing passed down could be out of date if a session starts during the command; the same is true today between the repeated listings, and the command is read-only.
- A search that missed a file holding the marker would hide a session from `session find`. The search is a fixed string over the same files, and a check compares the index with and without it.
- The `session find` and cold-cache figures are estimates from one run each; the plan measures them.
- Item 1 shows delivered only once the sequence revision adds its line.

## Owner answers

approval: answered: "approve."
correction after the first plan self-check (figures restated from measurements; decision 5 added for `session find`): answered: "b"

## Self-check

Checked against the list in `what-solution`: (a) justified by research entries 12 and 13, the two follow-ups and the measurements of change ledger entry 2; (b) baselines: do nothing; the batched read alone (leaves cleanup at 19.5 s); option (a) of disposition 3, which drops `session find` (rejected by the owner); the I/O-seam refactor routed to idea coding-and-testing-standards; (c) overlap with `owner-stops-by-turn` and `kit-upgrade-and-release-bundle` stated with the order; (d) intent done item 2 served (less elapsed time per change), measured by timing; (e) each check tied to one decision; (f) one change; (g) envelope local, timing and searches read-only; (h) plain language. Uncertain: the gain of decision 5 and the cold-cache figures. Differs from the approval: none; the figures are those presented at the stop, and decision 5 is option (b) as presented.
