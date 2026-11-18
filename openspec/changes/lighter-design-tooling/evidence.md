# Evidence

Run from this worktree. K is `openspec-kit2/`.

## 1.1 The hold is lifted

- `git ls-tree --name-only main openspec/changes/archive/ | grep build-ledger` prints `openspec/changes/archive/2026-11-18-build-ledger-layer`.
- `git merge-base --is-ancestor main HEAD` succeeds; the archive folder is in this worktree.

## 1.2 Start state (after C2)

- Branch `change/lighter-design-tooling`, HEAD `2165809c386d0c081292ae5ad02898564b516ad8`; `git status --short openspec-kit2` empty (clean K).
- From K: `node bin/check-framework.mjs` prints 41 `ok` lines and nothing else; `node bin/check-server.mjs` prints `0 problems`.
- `evidence/text-digest.mjs` (reads F; one sha256 over each topic's and rule's Statement, each rule's Intent/Summary, each rule's Applies; writes nothing): **`1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`**.
- W1 projection (`project-cards.mjs openspec-kit2`): always=11 pasted=46 linked=0 other=1 of 58 rules; facts 45; commands 37; static rule text 47,749 bytes (as CW). Per card (today / full / repeat), against CW's table: `idea.intent` today 149,037 (CW 148,452), full 92,748 (CW 92,743), repeat 34,663 (CW 34,658). Reference small change: today 1,326,668 (CW 1,325,837), designed 650,282 (CW 650,277), full 956,242 (CW 956,237).
- The differences (+5 bytes on the full/designed figures, +585 on `idea.intent` today, +831 on the reference total today) come from C2's edits to F (`git diff 2c949aa19 HEAD -- openspec-kit2/framework.md`: 12 insertions, 24 deletions) and are within the margins. Static text is unchanged at 47,749.

## 1.3 The plan fits the merged text

- Every "from" text of `design-text-drafts.md` sections 1, 2 and 4 is found exactly once (`grep -cF` / exact multi-line count): both Context lines, the two anchor lines for the follow-up drafts, the two `Expects` lines (steps `delegate-tasks`, `delegate-research`), S §6a's sentence, the seven S sentences of the §2 table (rows at S lines 458, 463, 465, 580, 582, 593, 598), CW's one, S §8b's "Once per session is conditional" paragraph, CW's provisional paragraph and row label. `grep -c '^\*\*Intent:\*\*' framework.md` prints 58.
- Uses of the field in code (`grep -n Intent -r openspec-kit2/bin`): `lib/framework.mjs` lines 68, 71 (comment, field list); `lib/render.mjs` lines 15, 39; `framework-server.mjs` lines 518, 519, 557. These are the places design D8 names. C2 added none. The other matches (`hasIntent` in `check-records.mjs`, `lib/state.mjs`) belong to the idea's intent entry, not the rule field, and stay: task 3.1's "the word `Intent` appears nowhere under `K/bin/`" is read as the rule field, checked with the field's own patterns.
- No return condition applies.
