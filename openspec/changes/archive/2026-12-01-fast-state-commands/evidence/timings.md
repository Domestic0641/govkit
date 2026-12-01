# Timings (change fast-state-commands)

One run each, from the worktree, on this host. Task 6.2 adds the other commands and the baselines.

## Link scan (task 5.2)

`node evidence/compare-inventory.mjs [--cold]`: the new `inventory(<worktree>, 'fast-state-commands', {date: '2026-12-01'})`, timed inside the script.

| run | time | bound |
| --- | --- | --- |
| warm | 0.117 s | under 0.15 s |
| cold (page cache evicted for tracked Markdown and pack files) | 1.018 s | under 2 s |

The old and the new inventory are equal (4 links, 0 incoming, 0 dependencies). The warm run was made twice, 0.117 s both times.

## Commands (task 6.2)

One run each with `evidence/count-processes.sh node .openspec-kit/bin/<command>`, from the worktree, on this host, after the link scan figures above.

| command | baseline (ledger entry 2 / design) | now | bound | git processes (cat-file) | Paseo |
| --- | --- | --- | --- | --- | --- |
| `idea-state.mjs action-framework` | 2.5 s, 239 cat-file | 0.50 s | 1.2 s | 30 (11) | 0 |
| `sequence-status.mjs --repo .` | 3.2 s, about 400 git calls | 1.13 s | 1.2 s | 169 (17) | 0 |
| `follow-up.mjs list` | 1.3 s | 1.04 s | 1.3 s | 175 (40) | 0 |
| `cleanup.mjs list` | 19.5 s, 604 git calls, 11 Paseo calls | 4.70 s | 4 s | 363 (57) | 1 |
| `session.mjs find` | 2.3 s (design); 12.5 s with the old kit on this host today | 7.63 s | 1.8 s | 184 (33) | 0 |
| link scan, warm / cold | see above | 0.117 s / 1.018 s | 0.15 s / 2 s | | |

Over the bound, recorded as measured:

- `cleanup list` 4.70 s against 4 s. The Paseo calls are down to one; what is left is git work (363 processes) and reading sessions.
- `session find` 7.63 s against 1.8 s. This host's session store is larger or slower today than when the design measured 2.3 s (the old kit takes 12.5 s here). A CPU profile of one run puts the time in `spawnSync` (about 2.0 s: git and grep), file reads (about 2.8 s: `readFileSync`, `readFileUtf8`), `placeIndex` itself (0.6 s) and `readEntries` (0.35 s). The index now reads only the files that hold a session entry; the other reads are the record files of the sessions found.

`sequence-status` at 1.13 s and `follow-up list` at 1.04 s are inside their bounds.
