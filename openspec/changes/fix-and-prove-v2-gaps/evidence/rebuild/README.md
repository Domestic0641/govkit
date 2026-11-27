# Rebuild sources for the focused live tests

These files let phase 2 rebuild each recorded failure moment (design D9)
without `/tmp`. They were copied on 2026-11-27, during planning, from
`/tmp/qc2/process/runs/`, the folder the K3 review used.

## What is here

- `runs/u/`, `runs/u-l1/`, `runs/u-l2/`: the driver records of the three v2
  runs of `reserved-zero-ports` (`messages.jsonl` holds the scripted owner
  replies, word for word) and each session's text transcript under
  `sessions/`.
- `runs/2b.7/`: the text transcripts of K2's run 2b.7, where the planner
  installed OpenSpec after a version stop. That run's repository was not kept.

The transcripts were checked for email addresses before the copy. The one
author line in `runs/2b.7/worker-2.text.txt` was already redacted.

## What is kept outside the repository, and why

The three run repositories are kept as git bundles in
`~/.cache/osgk-work/k3-rebuild/`. They are not committed here because their
commits carry the owner's personal email as author, and this branch may be
published under the `balanced` policy.

| Bundle | sha256 | Heads |
|---|---|---|
| `u.bundle` | `a2e4fc263bb65eb4ba5dc91d7dc0a404ac7357418c1cf0312d97266e96b13448` | `main` at `26ae6c1`; `origin/change/refuse-reserved-zero-ports` at `4306926`; `origin/ideas` at `925136a` |
| `u-l1.bundle` | `64e539e48f2c569ca6c0584c2658d5b8f59de5ecbc6e485d8f79040d8dab051e` | `main` at `d46645c`; `origin/change/refuse-reserved-zero-ports` at `d5f23ba`; `origin/ideas` at `0231b4b` |
| `u-l2.bundle` | `5df6c563948b2d4667244e61a12530a91a15549ec22d46bbf3c8b7939af5cf08` | `main` at `2b3a3d3` (the change branch's commits are reachable through the merge's second parent); `origin/ideas` at `d262575` |

Each bundle was made with `git bundle create <file> f13a9fa..HEAD --all`, so
it needs the import commit `f13a9fa74d4a0e4ae693824a05ed445781889390` first.
`openspec-kit2/bin/test-env.mjs build` recreates that commit exactly from
`~/Dev/paseo-remote-exec` at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`
(K2 `evidence.md`, "Two builds, same commits"). The v1-removal commit
`3cb2452` is common to all three runs.

If a bundle is missing or its hash differs when phase 2 starts, the focused
tests stop and the change returns to planning.

## Captured outputs

Everything under `runs/` is captured output: exact copies of the run
transcripts and driver records. Its bytes are the evidence, so it is never
edited or trimmed, including trailing whitespace. The checkpoint whitespace
check excludes `runs/`.
