# Design

## Context

Sequence item 6 of idea `action-framework` (sequence version 8, "Fast state commands"). Research entry 12 (unit code-speed, hotspots 2 and 3) and entry 13 (rank 13) measured the cost on this repository:

- `loadChanges` → `loadChange` → `readChangeFile` (`lib/state.mjs`, `lib/git-store.mjs`) reads each archived change's `ledger.md` with its own `git cat-file blob`: 229 calls in `idea-state`, `session find`, `sequence-status`, `follow-up list` and `cleanup`. One `git cat-file --batch` with the same 229 names took 0.09 s against 1.72 s.
- `cleanup list` starts Paseo about 25 times (11 identical `ls --all`), about 45 of its 54 s.
- Follow-up [2026-12-01-completion-link-scan-slow](https://github.com/Domestic0641/openspec-governance-kit/blob/ideas/follow-ups/2026-12-01-completion-link-scan-slow.md): `inventory` in `lib/link-inventory.mjs` reads every tracked Markdown file to find incoming links, about 10.5 s.
- Follow-up [2026-12-01-sequence-status-misses-item-1](https://github.com/Domestic0641/openspec-governance-kit/blob/ideas/follow-ups/2026-12-01-sequence-status-misses-item-1.md): change `governed-cutover` was governed by v1 and has no `ledger.md`, so no origin entry names item 1. The follow-up's guess (an origin entry in an older form) is wrong: there is none.

Specification impact: none

No accepted requirement in `openspec/specs/` describes how state is read, how cleanup lists sessions, how the link scan finds files, or the sequence item's fields; the commands' results are unchanged.

## Goals / Non-Goals

Goals: the five state commands run in about a second on this repository, `cleanup list` in about 5 s, the link scan in under 1 s, with unchanged results; `sequence-status` shows item 1 as delivered once the item names its change.

Non-goals: the wider refactor (git, Paseo and openspec passed in as arguments, read apart from derive, the checker split), which is idea `coding-and-testing-standards` items 3 and 4 (follow-up `2026-12-01-kit-io-seams-and-checker-split`); making the check suites faster; completion's embedded full check (hotspot 4).

## Decisions

1. **One batched read, into the existing cache.** Before `loadChanges` reads the ledgers, it collects the archived changes' ledger paths at the default commit and reads them in one `git cat-file --batch` call, putting each result into the per-object cache that `readAt` already uses (`byId`, keyed by repository, commit id and path). The callers do not change. A commit id names immutable content, so a cached read can never be stale; reads by a ref name stay uncached as today. Rejected: a new cache keyed by ref (it could go stale when a branch moves); a cache kept across commands (needs invalidation for no measured gain).
2. **One session listing per command.** `cleanup list` takes the host listing once and passes it to the per-session reads (`readSession`, the target search), which use it instead of listing again. Rejected: a listing cache with a time limit (a time is not freshness).
3. **The link scan reads only candidates.** `inventory` first runs `git grep -l -F -e <name> -- '*.md'` and scans only those files; it already skipped every file that does not contain the name, so the result is the same. Rejected: caching the scan by tree id (more machinery for the same gain).
4. **A sequence item may name its change.** An item may carry `change: <name>`. When it does and no origin entry names the item, the item's status is derived from that change: delivered when it is archived. Nothing writes a status. The line goes onto item 1 through a one-line sequence revision after this change lands (idea.propose-sequence, the owner's yes there). Rejected: writing an origin entry into the archived `governed-cutover` folder (changes an archive); matching an item by its name (guesswork).

## Files and state it may change

`.openspec-kit/bin/lib/git-store.mjs`, `bin/lib/state.mjs`, `bin/lib/records.mjs`, `bin/lib/cleanup-list.mjs`, `bin/cleanup.mjs`, `bin/session.mjs` (the session read), `bin/lib/session-adapter.mjs` (the host listing), `bin/lib/link-inventory.mjs`, the matching `bin/check-*.mjs` cases, `.openspec-kit/framework.md` (the `sequence.item-status` fact and the sequence item template), `.openspec-kit/trace/` where those entries are traced, and `docs/` where a reference needs it.

## Documentation

`framework.md`: the `sequence.item-status` fact and the sequence item template gain the `change:` line, in place. No other document describes the internals changed here.

## Effect envelope

- Editing, building, testing and recording inside the paths above, in this change's worktree on this host.
- Read-only timing of the commands on this repository, with their git and Paseo process counts.
- No network use, no live model runs, no Windows host.
- At completion, integration into the default branch and publication to this repository's GitHub remote through the kit's completion route, after the owner's yes there.

## Order and models

Execution starts after change `owner-stops-by-turn` lands, because both edit `lib/cleanup-list.mjs`, `cleanup.mjs` and `session.mjs`; this change brings main in first. It also shares `session.mjs`, `session-adapter.mjs` and `framework.md` with `kit-upgrade-and-release-bundle`: whichever lands second brings main in first. Models are the kit defaults: plan and delivery reviews on `claude-bridge/claude-opus-5-5` medium, isolated; execution on `claude-bridge/claude-sonnet-5-5` medium.

## Risks / Trade-offs

- A cache that returned an old ledger would make commands report a wrong state quietly. Only reads by commit id are cached, as today; a check moves a branch and reads again.
- A listing passed down could be out of date if a session starts during the command; the same is true today between the repeated listings, and the command is read-only.
- Item 1 shows delivered only once the sequence revision adds its line.

## Owner answers

approval: answered: "approve."

## Self-check

Checked against the list in `what-solution`: (a) justified by research entries 12 and 13 and the two follow-ups; (b) baselines: do nothing, and the batched read alone (leaves cleanup at 45 s); the I/O-seam refactor routed to idea coding-and-testing-standards; (c) overlap with `owner-stops-by-turn` and `kit-upgrade-and-release-bundle` stated with the order; (d) intent done item 2 served (less elapsed time per change), measured by timing; (e) each check tied to one decision; (f) one change; (g) envelope local, timing read-only; (h) plain language. Uncertain: the exact Paseo call sites inside `readSession` and the target search, settled in the plan. Differs from the approval: none in meaning; the item 1 premise correction (no origin entry exists) was presented at the stop.
