# Evidence: Git and Pi spike

Executed by Change Execute on `change/runtime-git-pi-spike` from reviewed
plan checkpoint `ec8040a7`. Tools: Git, Node (`~/.local/share/node-runtime`),
Pi 1.2.0, Paseo 0.11.2, OpenSpec 1.14.1 (preflight `ready`, Doctor healthy).
Scratch clone: `~/.cache/osgk-b3-spike/`.

## 1.1 Scratch clone

- Before: `~/.cache/osgk-b3-spike` did not exist.
- `git clone --branch main ~/Dev/openspec-governance-kit ~/.cache/osgk-b3-spike`,
  then `git remote remove origin`.
- After: `git remote` prints nothing; `git branch --show-current` prints
  `main`; local branches: `main` only.
- Clone `HEAD`: `37cc77d215955ad99fc45e66e7f1e4fdf3f9b558` (the plan's base).

## 1.2 Baseline for Automated Evidence 1

Recorded in the clone before the spike's first Git write:

- `HEAD` branch: `main`
- `git status --porcelain`: empty
- `git ls-files -z | xargs -0 sha256sum | sha256sum`:
  `15684ccfc18f2cbafb2d6846b2d2bd821203e6c5bd5f58c5df9f7d4ba179761d`
- `refs/heads/ideas`: absent (`main` is the only branch).

## 2.1 Git script dry run

`spike/commit-entry.mjs` was run once against the clone with a throwaway
entry and placeholder session values (`placeholder-session`,
`placeholder-entry`).

- It printed commit `2599186d4daa132d04752c366ac5fdf8a1065467` and created
  `refs/heads/ideas`.
- `git log -1 --format='%(trailers:key=Osgk-Target,valueonly)' ideas`
  printed `idea/runtime-git-pi-spike`. `%(trailers)` returned all eight
  trailer lines, so Git parses the block as trailers.
- `git show ideas:ideas/runtime-git-pi-spike/idea-ledger.md` showed the
  entry, with its `session:` line set to the passed value.
- The clone stayed on `main`, `git status --porcelain` was empty and the
  tracked-content hash was unchanged.
- `git update-ref -d refs/heads/ideas` then removed the ref, and
  `git rev-parse --verify` confirms it is absent. The dry-run objects stay
  unreachable in the clone, which is deleted in 4.2.

## 2.2 Entry files

`spike/entries/1-review.md` (review, idea.intent / pursue now),
`spike/entries/2-disposition.md` (disposition, change.propose / meaning
written, outcome `became`) and `spike/entries/decoy-review.md` (review for
`runtime-git-pi-spike-decoy`). Each follows its
`openspec-kit2/templates/idea-ledger/` template, with that template's
properties after the header. A loop over the 13 §8a header fields (`entry`,
`kind`, `record`, `idea`, `action`, `route`, `date`, `session`, `source`,
`purpose`, `authority`, `base`, `summary`) reported none missing in any of the
three files. The `session:` value is a placeholder that `commit-entry.mjs`
replaces at commit (3.3).

## 3.1 Pi sessions created

`node spike/pi-session.mjs create ~/.cache/osgk-b3-spike` printed the ids,
files and entry ids, saved verbatim in
[`evidence/pi-create.json`](evidence/pi-create.json):

- parent `01a180d7-22d4-770a-a309-a55659a3ea02`
- child `01a180d7-22d6-770a-a309-a55994140075`; metadata entry `4a6be31b`;
  first-message entry `9d1b748a`

Actual session folder (matches the expected path):
`/home/ubuntu/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b3-spike--/`.
It did not exist before the run and afterwards holds exactly two files,
`2026-10-28T04-49-05-237Z_01a180d7-22d4-….jsonl` (parent, 334 bytes) and
`2026-10-28T04-49-05-238Z_01a180d7-22d6-….jsonl` (child, 792 bytes). The
session root went from 240 to 241 folders. No model was called. The script
imports `dist/core/session-manager.js` from the global Pi package by
absolute path, so nothing was installed.

## 3.2 Child session verified (Automated Evidence 4, first part)

The child file is saved verbatim in
[`evidence/child-session.jsonl`](evidence/child-session.jsonl). Its three lines:

- Header: `{"type":"session","version":3,"id":"01a180d7-22d6-770a-a309-a55994140075",…,"cwd":"/home/ubuntu/.cache/osgk-b3-spike","parentSession":"/home/ubuntu/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b3-spike--/2026-10-28T04-49-05-237Z_01a180d7-22d4-770a-a309-a55659a3ea02.jsonl"}`.
  `parentSession` names the parent file.
- `{"type":"custom","customType":"osgk.session-meta","data":{"target":"idea/runtime-git-pi-spike","action":"idea.intent","parentSession":"01a180d7-22d4-770a-a309-a55659a3ea02"},"id":"4a6be31b","parentId":null,…}`
- `{"type":"message","id":"9d1b748a","parentId":"4a6be31b",…,"message":{"role":"user","content":"B3 spike child session: first owner message for idea runtime-git-pi-spike.",…}}`

`SessionManager.open(<child file>)` read it without error: `getSessionId()`
returned the child id, `getHeader()` returned the header above,
`getEntryCount()` was 2, and `getEntry('4a6be31b')` and `getEntry('9d1b748a')`
returned the two entries unchanged.

As the design notes, the metadata entry was appended before any message.
Pi held it in memory and wrote it to disk together with the first message.

## 3.3 Entries committed (Automated Evidence 1 and 2)

The full output is saved in [`evidence/git-run.txt`](evidence/git-run.txt).

**Run.** `spike/commit-entry.mjs` was run three times against the clone:

| Commit | Target | `Osgk-Session` / `Osgk-Session-Entry` |
|---|---|---|
| `ac0cbb73a7101f0c6b786622a91d8dacfebbd933` | `idea/runtime-git-pi-spike` (review) | child `01a180d7-22d6-…40075` / `9d1b748a` |
| `3231db28f8a90498a9322666d660e1cc7c3c4c1f` | `idea/runtime-git-pi-spike-decoy` | parent `01a180d7-22d4-…3ea02` / `fd0b0723` |
| `22144b4e850e388e31219e8af854aa0b7bcf827c` | `idea/runtime-git-pi-spike` (disposition) | child / `9d1b748a` |

**Corrected run method.** The first attempt (commits `e0a1d584`, `ae879821`,
`f0a5d83c`) gave the decoy the child's session trailers too. That would make
the reverse search in design D3 step 4 return three commits, while D3 step 4
and Automated Evidence 3 expect exactly the two real commits. The run was
corrected inside the throwaway clone:
`git update-ref -d refs/heads/ideas f0a5d83c…`, then the three commits were
made again with the decoy naming the parent session and its message entry
`fd0b0723`. Task 3.3's wording ("the two real entries and the decoy, with
`Osgk-Session` set to the child id") is read with the design: the two real
entries carry the child id, and the decoy does not. The first attempt showed
the same AE1 and AE2 results as the run recorded here.

**Automated Evidence 1: commit without checkout. Pass.**

- After the run: branch `main`; `git status --porcelain` empty; tracked
  content hash
  `15684ccfc18f2cbafb2d6846b2d2bd821203e6c5bd5f58c5df9f7d4ba179761d`; `HEAD`
  `37cc77d2`. All are identical to the 1.2 baseline.
- `refs/heads/ideas` was created and holds three commits
  (`git rev-list --count ideas` = 3). The tree holds
  `ideas/runtime-git-pi-spike/idea-ledger.md` and
  `ideas/runtime-git-pi-spike-decoy/idea-ledger.md`.
- `git show ideas:ideas/runtime-git-pi-spike/idea-ledger.md` shows entry 1
  (review) and entry 2 (disposition). The `session:` header of each is set to
  the child id.

**Automated Evidence 2: find by target. Pass.**

- `git log ideas --grep='^Osgk-Target: idea/runtime-git-pi-spike$' --format=%H`
  returns exactly `22144b4e…` and `ac0cbb73…`, the two real commits. The
  decoy `3231db28…` is not returned.
- For contrast, the same search without anchors returns all three commits,
  so the anchors are what exclude the prefix-sharing decoy. The anchored
  decoy search returns only `3231db28…`.

## 3.4 Trailers to session (Automated Evidence 3)

The output is saved in [`evidence/lookup.txt`](evidence/lookup.txt).

**Automated Evidence 3: trailers to session. Pass.**

- `node spike/pi-session.mjs lookup ~/.cache/osgk-b3-spike 22144b4e…` (the
  latest real commit) read `Osgk-Session: 01a180d7-22d6-770a-a309-a55994140075`
  and `Osgk-Session-Entry: 9d1b748a` from the trailers.
- It was given no cwd or session path. It listed the file names in all 241
  folders under `~/.pi/agent/sessions/`, found one `*_<id>.jsonl`, confirmed
  the header `id`, then opened the file with `SessionManager.open` and called
  `getEntry`.
- It printed entry `9d1b748a`, type `message`, role `user`, content
  "B3 spike child session: first owner message for idea
  runtime-git-pi-spike.". These match the first message written in 3.1
  (`evidence/pi-create.json`, `evidence/child-session.jsonl`).
- Search cost: one directory listing of the root, one listing per session
  folder (241 here), and one header read of the single matching file. No
  transcript bodies were loaded except the target file's.
- Contrast: the decoy commit resolves to the parent session's message
  `fd0b0723` ("B3 spike parent session"). A commit with no session trailers
  (`main`) fails with exit 1 and a clear message.

**Reverse direction (observation, not part of the verdict).**
`git log ideas --grep='^Osgk-Session: 01a180d7-22d6-770a-a309-a55994140075$' --format=%H`
returns exactly `22144b4e…` and `ac0cbb73…`, the two real commits.

## 3.5 Paseo import (Automated Evidence 4, second part)

The output is saved in [`evidence/paseo.txt`](evidence/paseo.txt).

- **Import.**
  `paseo import --provider pi --cwd /home/ubuntu/.cache/osgk-b3-spike --json 01a180d7-22d6-770a-a309-a55994140075`
  ran once and exited 0 with `agentId cbf9b534-79ec-4876-b772-90f27b509962`,
  `status created`, `provider pi`, and title "B3 spike child session: first
  owner message for idea runtime" (the first message, truncated).
- **Shown.** `paseo ls` listed the agent (14 active agents before, 15 after):
  status `idle`, provider `pi/claude-bridge/claude-opus-5-5`, thinking `low`.
  `paseo inspect` showed it with `LastUsage: null`, `ParentAgentId: null`,
  `Archived: false`.
- **No prompt was sent and no model ran.** The agent was `idle` with no
  usage, and `paseo logs` showed only `[User] B3 spike child session: first
  owner message for idea runtime-git-pi-spike.` with no assistant output.
- **Observations, not part of the verdict:**
  - First message: shown, as the agent's title and in `paseo logs`.
  - Parent link: not shown. `inspect` has `ParentAgentId: null`, and no
    command output mentions the parent session or its file.
  - Metadata entry (`osgk.session-meta`): not shown by `ls`, `inspect` or
    `logs`.
  - The import wrote to the session: it appended one entry to the child file,
    `{"type":"thinking_level_change","id":"4c1146c3","parentId":"9d1b748a",…,"thinkingLevel":"low"}`
    (792 → 924 bytes). The first three lines are byte-identical to
    `evidence/child-session.jsonl`. The parent file is unchanged (334 bytes).
    This stays inside effect 2's folder and is not a model call.
  - Paseo assigned the agent a model (`claude-bridge/claude-opus-5-5`,
    apparently its default for Pi) and thinking `low` at import. The session
    named neither.
- **Archive.** `paseo archive cbf9b534-…` exited 0 (`archived`,
  `2026-10-28T04:51:07.372Z`). `paseo ls` no longer lists it, and the 14
  active agents are the same ids as before the import. `inspect` shows
  `Archived: true`, `Status: closed`.

## 4.1 Report

`report.md` was written from the evidence above. It gives the four verdicts
(all pass). Each opens with an **Evidence:** line naming its Automated
Evidence label and the `evidence.md` sections and `evidence/` files behind
it. The report also covers:

- the Paseo observations and what check 4 does not show (the three items
  from design D5);
- the reverse lookup result;
- the provisional status of the record path and the session trailer names;
- the consequences for C2 and R;
- the path of the remaining Pi session files.

**Same-context rewrite** (readers: the owner at Human Acceptance 1, and the
planners of C2 and R):

- Materially revised: one sentence claimed the lookup was "fast". Its run
  time was not measured, so the sentence now gives only the folder count. The
  clone sentence in "Remaining host files" is in the past tense, because 4.2
  deletes the clone.
- Substantially kept: the verdict sections, the consequences and the open
  items already lead with their result. Commands, ids and paths must stay
  exact.
- Unresolved: none.

## 4.2 Closure (Automated Evidence 5)

**Automated Evidence 5: hygiene. Pass.**

- **Clone deleted.** Before deleting, the script checked that the clone was
  still the spike's (`HEAD` `37cc77d2`, no remote). `rm -rf
  ~/.cache/osgk-b3-spike` followed, and `test -e` now reports the folder
  gone.
- **Paseo agent archived.** `paseo inspect --json cbf9b534-…` shows
  `Archived: true`, `Status: closed`, and `paseo ls --json` does not list it.
- **Validation.** `openspec validate runtime-git-pi-spike --strict` passes:
  "Change 'runtime-git-pi-spike' is valid", with `skip_specs` info only.
- **Whitespace.** `git diff --check` is clean. The first run flagged trailing
  spaces on one line of `evidence/paseo.txt`: the padding at the end of
  Paseo's `archive` table header. That file is a composed transcript, not a
  byte-preserved capture, so the padding was stripped. No other byte changed.
- **Scope.** `git diff 37cc77d2 --stat` lists 17 paths, all under
  `openspec/changes/runtime-git-pi-spike/`. No path outside the change folder
  changed.
- **Remaining host files.** The two Pi session files stay in
  `~/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b3-spike--/`, as planned.

Human Acceptance 1 is still pending: the owner reviews `report.md` at
Change Review.

## Change Review round 1 (planner session)

- Delivery checkpoint `81a27dc3`, reviewed at `f9b96f72` against baseline
  `ec8040a7`. Findings and dispositions are in `findings.md`, round 1.
- **Automated Evidence 1–4:** verified against the recorded outputs in
  `evidence/` by the isolated reviewer and in this session.
  **Supported within tested conditions:** Pi 1.2.0, Paseo 0.11.2, one host.
- **Automated Evidence 5:** checked again directly.
  - `~/.cache/osgk-b3-spike/` does not exist.
  - The session folder holds exactly the two files named in `report.md`.
  - `paseo inspect cbf9b534` reports `closed`, `Archived: true`.
  - `openspec validate --strict` passes.
  - `git diff --check 37cc77d2` is clean.
  - The diff touches only the change folder.
- **CR-1 trailer value:** `fd0b0723` is the `message` entry
  "B3 spike parent session" in the parent session file.
- **CR-2:** the `thinking_level_change` entry in the child session was
  written by `paseo import` (effect 3). The note above under §3.5 is
  superseded on this point.
- **Human Acceptance 1:** pending the owner (see `findings.md`).

## Change Complete

- **Frame:** GOVERNED, `osgk-change-complete`. Authority: owner chat
  2026-10-28 (planner session), "Accept and complete"; Human Acceptance 1
  passed. Repository policy `balanced`.
- **Checkpoints:** accepted A = `38cba738`; planning base B = integration
  target T = `origin/main` `37cc77d2`.
- **Guards:** Change Review round 1 stable, no blockers, covers delivery
  `81a27dc3`. Planning complete; 11 of 11 tasks done; `openspec validate
  --strict` passes. `skip_specs: true` with no delta files, consistent with
  delivery. Tree clean at A. No other active change; no improvement packet
  used.
- **Links:** five Markdown links, all in `evidence.md`, all to
  `evidence/` files inside the change folder. They resolve unchanged at the
  archive path, so no rewrite. No incoming references to the active path;
  the spike scripts reference no repository path.
- **Roadmap Status:** origin item B3 in `roadmaps/action-framework/roadmap.md`,
  read at T. Edit unit: the single line `- **Status:** Proposed.`, replaced
  with `- **Status:** Done; [runtime-git-pi-spike](../../openspec/changes/archive/2026-10-28-runtime-git-pi-spike).`
  Preparation-entry state: file identical to T, sha256
  `0e274a368ed3e2bad27c323c39899faeb91b4b039d32d38cef68875d3f37e6b1`.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref 37cc77d2
  --roadmap-file roadmaps/action-framework/roadmap.md`: `passed`.
  Whitespace checks `synchronized-specs` and `prospective-integration` clean,
  no findings; `specCombination` passed with no comparisons.
- **Archive:** `openspec-native.mjs archive runtime-git-pi-spike --json
  --yes` archived as `2026-10-28-runtime-git-pi-spike`, `specsUpdated:
  false`. `--compare-synced` against the saved rehearsal: `passed`. The
  active folder is gone; `openspec/specs/` is unchanged.
- **Strategy reconciliation:** not material. B3 passed, so the roadmap's
  existing conditionals apply as written: C2's storage follows B3's result
  and R's launch backend is Pi-native creation. No priority, sequence,
  dependency, boundary or objective changes, and other items remain open.
  The report's open items for R (session continuation, model and thinking at
  import, where the parent link and metadata are shown) and the provisional
  record path and trailer names are inputs to C2 and R's own planning. No
  Roadmap Develop follow-up.
- **Paseo workspace:** retained (ordinary completion).

## Change Complete: integration stop after the real archive

- **Completion checkpoint:** C = `8a6032ed` (archive, B3 Done Status,
  completion evidence above). `checkTree` against A and T passed.
  `integrate-paths` returned `ok` with 37 paths.
- **Integration attempt 1** (`--expected-default 37cc77d2`): `stopped`,
  "default differs from caller-qualified expected tip". `main` had moved to
  `5a993709` (completion of restore-execute-task-progress-reporting). No
  merge and no push.
- **Return to step 11 (the one allowed):** the new T changes only that
  change's archive and `.agents/skills/osgk-change-execute/SKILL.md`; no
  specs, roadmaps or improvements; no path this change touches. `git
  merge-tree` was clean. `checkTree` against A and T `5a993709` passed;
  policy `direct-eligible`; `integrate-paths` `ok` with the same 37 paths.
- **Integration attempt 2** (`--expected-default 5a993709`): `partial`,
  `publication: uncertain`, "push failed; publication not verified". Local
  merge M = `3a498fdb` (parents `5a993709`, `8a6032ed`).
  `recoverableWorktree`: `/tmp/osgk-integrate-63G6no/worktree`.
- **Read-back:** `git ls-remote origin refs/heads/main` returns `4146fe99`,
  the completion of cross-platform-line-endings, which was published during
  this attempt. Neither `3a498fdb` nor C is an ancestor of it. Nothing from
  this change is published, and the remote topic branch does not exist.
  `cleanup` did not run.
- **Stop:** an integration stop after the real archive. The moved-default
  return was already used, and integration must not run again while the
  recoverable worktree exists. No conflict was found and no protected
  meaning is affected. The new T `4146fe99` changes
  `openspec/specs/line-ending-tolerance/spec.md`, kit tooling and
  improvement packets. None of them is a path this change touches.
- **Resumption route:** release the recoverable worktree, then
  [Resume after the real archive](../../../../.agents/skills/osgk-change-complete/SKILL.md#resume-after-the-real-archive)
  at step 11 against the current default.
