# Tasks

All host effects stay inside the design's effect envelope. Record evidence
in `evidence.md` as each task completes.

## 1. Scratch clone ready

- [ ] 1.1 Create the scratch clone per design D1 steps 1–2. Check: `~/.cache/osgk-b3-spike/` did not exist before; afterwards `git -C ~/.cache/osgk-b3-spike remote` prints nothing and `git -C ~/.cache/osgk-b3-spike branch --show-current` prints `main`. Record the clone's `HEAD` commit.
- [ ] 1.2 Record the clone's baseline for Automated Evidence 1 before the spike's first Git write: `HEAD` branch, `git status --porcelain` output, and a hash of the tracked files' working-tree contents (`git ls-files -z | xargs -0 sha256sum | sha256sum`, run in the clone). Check: the three values are in `evidence.md`.

## 2. Git: commit without checkout and find by target

- [ ] 2.1 Write `spike/commit-entry.mjs` per design D2 (step 2 plumbing, provisional record path, §7 trailers plus `Osgk-Session` and `Osgk-Session-Entry`). Check: a first dry run against the clone with placeholder session values creates `refs/heads/ideas`, and `git log -1 --format='%(trailers:key=Osgk-Target,valueonly)' ideas` prints the target. Then delete that `ideas` ref (`git update-ref -d refs/heads/ideas`) so the real run in 3.3 starts clean.
- [ ] 2.2 Write the two entries for idea `runtime-git-pi-spike` and the one decoy entry per design D2 step 5, as text files under `spike/entries/`. Each opens with the §8a record header and follows its `openspec-kit2/templates/idea-ledger/` template. The `session` header field and the session trailers are filled in by 3.3. Check: each file's header has every §8a header field.

## 3. Pi: sessions, trailers and Paseo

- [ ] 3.1 Write `spike/pi-session.mjs` per design D3 (`create` and `lookup`). Check: `node spike/pi-session.mjs create ~/.cache/osgk-b3-spike` prints the parent and child ids, file paths and the metadata and first-message entry ids, and creates exactly two files in Pi's session folder for that cwd. Record the actual folder path.
- [ ] 3.2 Verify the child session for Automated Evidence 4, first part: its header's `parentSession` names the parent file, it holds the `osgk.session-meta` custom entry and the first user message, and `SessionManager.open` reads it. Record the header line and the two entries.
- [ ] 3.3 Run `spike/commit-entry.mjs` for the two real entries and the decoy, with `Osgk-Session` set to the child id and `Osgk-Session-Entry` to its first-message entry id. Then record Automated Evidence 1 (repeat the 1.2 baseline checks: all unchanged, still on `main`; `ideas` holds three commits, and `git show ideas:ideas/runtime-git-pi-spike/idea-ledger.md` shows both entries) and Automated Evidence 2 (the anchored `git log ideas --grep` returns exactly the two real commits, not the decoy).
- [ ] 3.4 Run `node spike/pi-session.mjs lookup ~/.cache/osgk-b3-spike <latest real commit>` for Automated Evidence 3; the lookup finds the session from the trailer alone, per design D3 step 2. Check: the printed entry id, type and content match the first message from 3.1. Then run the reverse lookup from design D3 step 4 and check that it returns exactly the two real commits. Record both outputs.
- [ ] 3.5 Import the child session into Paseo per design D4. Check: `paseo ls` and `paseo inspect <agent>` show it. Record the import output, what Paseo shows (first message, parent link, metadata entry) and then archive the agent; `paseo ls` no longer lists it as active. If import fails, record the exact message as the check 4 result and archive anything it created.

## 4. Report and closure

- [ ] 4.1 Write `report.md` per design D5 from the recorded evidence: one verdict per check with its evidence label, then the consequences for C2 and R, the Paseo observations, what check 4 does not show (design D5), the reverse lookup result (design D3 step 4), the provisional status of the path and trailer names, and the path of the remaining Pi session files. Check: every check has a verdict, and every verdict cites recorded evidence.
- [ ] 4.2 Delete `~/.cache/osgk-b3-spike/` and record Automated Evidence 5: the folder is gone; the Paseo agent is archived; `openspec validate runtime-git-pi-spike --strict` passes; `git diff --check` is clean; `git diff 37cc77d2 --stat` lists only paths in this change folder.
