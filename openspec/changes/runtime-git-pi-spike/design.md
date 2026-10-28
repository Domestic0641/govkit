# Design: Git and Pi spike

## Context

See `proposal.md` for why the spike exists and what each verdict decides.
The sources the spike works from:

- **Commit convention:** `openspec-kit2/schema/action-schema.md` §7. Every
  transition is one commit carrying `Osgk-From`, `Osgk-Route`,
  `Osgk-Decided`, `Osgk-To`, `Osgk-Target` and `Osgk-Writes` trailers.
- **Entry format:** the same schema, §8a. An entry opens with a `key: value`
  record header (`entry`, `kind`, `record`, `idea`, `action`, `route`,
  `date`, `session`, `source`, `purpose`, `authority`, `base`, `summary`),
  followed by declared properties and a body. Templates are under
  `openspec-kit2/templates/`, with examples in `templates/examples/`.
- **Open point:** `openspec-kit2/docs/infrastructure-requirements.md` §3.5
  leaves open whether a trailer names the session and the exact session entry.
- **Pi 1.2.0** (`@earendil-works/pi-coding-agent`, `dist/core/session-manager.d.ts`
  and `docs/session-format.md`):
  - `SessionManager.create(cwd, sessionDir?, { parentSession })` starts a
    session file whose header records `parentSession`;
  - `appendCustomEntry(customType, data)` and `appendMessage(message)` add
    entries without calling a model;
  - `SessionManager.findById(cwd, id)` and `SessionManager.open(path)` read a
    session back, and `getEntry(id)` returns one entry.
  - With no `sessionDir`, files go to `~/.pi/agent/sessions/<encoded-cwd>/`.
  - A session file is first written when the session holds a user or
    assistant message; earlier entries are written with it
    (`dist/core/session-manager.js`, `_persist`).
- **Paseo 0.11.2:** `paseo import [--provider pi] [--cwd <path>] <id>`
  imports a provider session as an agent; `paseo archive <id>` soft-deletes
  it.

## Goals / Non-Goals

**Goals:** a pass or a fail on each of the four checks, from evidence that
can be repeated with the kept scripts.

**Non-Goals:** choosing C2's storage layout, the final trailer names or R's
launch backend. Paths and trailer names below are provisional spike choices.

## Decisions

### D1. Scratch clone

1. `git clone` this repository's canonical checkout
   (`~/Dev/openspec-governance-kit`, branch `main`) to
   `~/.cache/osgk-b3-spike/`, then `git remote remove origin`. Nothing is
   pushed or fetched from it later.
2. The clone stays on `main` for the whole spike. That is the "other branch"
   whose working tree must stay unchanged.
3. Alternative rejected: `git init` in an empty folder. A clone gives a
   realistic working tree (the kit's own files) to prove untouched.
4. Delete the folder after the evidence is recorded (task 4.2).

### D2. Git script: commit a record entry without checkout

File: `spike/commit-entry.mjs`. Node, built-in modules only, running `git`
through `child_process.execFileSync` with `-C <clone>`.

1. **Inputs:** clone path, target idea id, record path, entry text file,
   trailer values (§7 set plus the two session trailers).
2. **Build the commit with plumbing only:**
   - `git hash-object -w <entry file>` stores the entry blob;
   - a temporary index (`GIT_INDEX_FILE` set to a file outside the working
     tree) is loaded with `git read-tree refs/heads/ideas` when the branch
     exists, or left empty when it does not;
   - `git update-index --add --cacheinfo 100644,<blob>,<record path>` adds or
     replaces the record file;
   - `git write-tree` writes the tree;
   - `git commit-tree <tree> [-p <old ideas tip>] -F <message file>` writes
     the commit;
   - `git update-ref refs/heads/ideas <new> <old>` moves the branch, with the
     old value as a guard (an empty old value when the branch is created).
   The temporary index replaces a hand-built `mktree` chain because record
   paths are nested; both leave the working tree alone.
3. **Record path (provisional):** `ideas/<idea-id>/idea-ledger.md`. The script
   appends the new entry to the file's current content on `ideas`
   (`git cat-file -p ideas:<path>`), so each commit holds the whole ledger.
4. **Message:** a subject in the §7 form (`<from> → <to>: <route>`), a blank
   line, then the trailers:
   ```
   Osgk-From: idea.intent
   Osgk-Route: <route>
   Osgk-Decided: <id>=<answer>
   Osgk-To: <next action>
   Osgk-Target: idea/<idea-id>
   Osgk-Writes: idea-ledger/<entry kind>
   Osgk-Session: <Pi session id>
   Osgk-Session-Entry: <Pi entry id>
   ```
   The script prints the new commit id. Check that Git parses the block as
   trailers: `git log -1 --format='%(trailers:key=Osgk-Target,valueonly)'`.
5. **Commits made in the spike:** two for `idea/runtime-git-pi-spike` (an
   intent-stage review entry, then a disposition entry, each shaped by
   `openspec-kit2/templates/idea-ledger/`), and one for the decoy
   `idea/runtime-git-pi-spike-decoy`. The decoy id starts with the real id,
   so it tests that the search is anchored.

### D3. Pi script: sessions, metadata entry and lookup

File: `spike/pi-session.mjs`. Node ES module importing `SessionManager` from
the globally installed Pi package by absolute path
(`/home/ubuntu/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent`),
so nothing is installed. Two subcommands:

1. **`create <cwd>`:**
   - `SessionManager.create(cwd)` makes the parent session; append one user
     message ("B3 spike parent session") so the file is written.
   - `SessionManager.create(cwd, undefined, { parentSession: <parent file> })`
     makes the child session.
   - `appendCustomEntry('osgk.session-meta', { target: 'idea/runtime-git-pi-spike', action: 'idea.intent', parentSession: <parent id> })`
     adds the metadata entry; R's metadata entry carries these fields (plus a
     route commit, unknown at session start).
   - `appendMessage({ role: 'user', content: <first message>, timestamp })`
     adds the first message.
   - Print the parent and child ids, file paths, and the metadata and first
     message entry ids as JSON.
   - No model is called and no agent session is started.
2. **`lookup <clone> <commit>`:**
   - read `Osgk-Session` and `Osgk-Session-Entry` from the commit with
     `git log -1 --format=%(trailers:key=...,valueonly)`;
   - find the session file from the session id alone. Search every folder
     under `~/.pi/agent/sessions/` for a file named `*_<session id>.jsonl`,
     reading file names only, then check that the matching file's header
     `id` equals the trailer. `SessionManager.findById(cwd, id)` is not used,
     because it searches only one cwd's folder and the trailers carry no cwd;
     supplying the cwd by hand would be the manual step B3 rules out;
   - `SessionManager.open(path)`, then `getEntry(entryId)`; print the file
     path and the entry's id, type and content, or exit non-zero when the
     session or the entry is missing;
   - the report records the search's cost: one directory listing per session
     folder.
3. The Git script's session trailers name the child session and its first
   message entry: the point where an owner's words would be.
4. **Reverse direction (session to commits):** `git log ideas
   --grep='^Osgk-Session: <child id>$' --format=%H` should return exactly the
   two real commits. The report records this under check 3 as an
   observation; it does not change check 3's verdict.

### D4. Paseo import

1. `paseo import --provider pi --cwd ~/.cache/osgk-b3-spike --json <child id>`,
   once.
2. `paseo ls` and `paseo inspect <agent id>` (JSON) show the agent. Record
   whether the output shows the first message, the parent link or the
   metadata entry.
3. Send no prompt to the agent. Archive it with `paseo archive <agent id>`
   after the evidence is recorded.
4. **If import fails,** check 4 fails. The report records Paseo's exact
   message and states the consequence from the proposal. Do not change Pi or
   Paseo settings to work around it.

### D5. Report

`report.md` in this change folder: one section per check with the verdict
(pass or fail), the evidence label and a short reason, then a "Consequences"
section that names, for each fail, the item whose design changes and how,
and, for each pass, what C2 or R can rely on. It also records the
observations from D4 step 2 and D3 step 4 and anything surprising about
trailers or plumbing that C2 should know.

Check 4's verdict, pass or fail, also states what it does not show, and the
report lists each point as an open item for R's launch interface:

- the imported agent was not continued;
- no model was chosen or run;
- whether Paseo keeps or shows the parent link and the metadata entry was
  only observed.

## Effect envelope

All effects run on this VPS, under the owner's account.

1. **Scratch clone.**
   - Kind: a throwaway test repository.
   - Target: `~/.cache/osgk-b3-spike/`, cloned from the canonical checkout.
   - Limits: no remote; no push or fetch; the canonical checkout and its refs
     are only read. The folder is deleted at the end.
   - Recovery: may be deleted and re-cloned for a fresh run, up to three runs.
   - Stop: if cloning would write anywhere else, or the path already exists
     with content this spike did not create.
2. **Pi session files.**
   - Kind: throwaway sessions, written through Pi's SDK with no model call.
   - Target: Pi's default session folder for cwd `~/.cache/osgk-b3-spike`.
   - Limits: one parent and one child session. No other session folder is
     written. They are not deleted at the end.
   - Recovery: if a run fails partway, the executor may delete the files that
     run created in that folder only, then rerun, so that two files remain;
     up to three runs.
   - Stop: if Pi would write outside that folder, or any step would call a
     model.
3. **Paseo import and archive.**
   - Kind: one agent import on the owner's local Paseo daemon, then a soft
     delete.
   - Target: the child session only.
   - Limits: one import; no prompt sent; no other agent touched. One retry
     only when the first attempt created no agent.
   - Stop: if import starts a model run, archive the agent at once, record it
     and stop for the owner.
- **Paid model calls:** none.
- **Wall-clock budget:** about one hour for the spike.

## Risks / Trade-offs

- **Paseo may not import a session with no assistant reply.** → That is a
  check 4 result, not a defect to work around. The report records it and
  the consequence for R.
- **`--grep` matches anywhere in the message.** → The pattern is anchored to
  the full trailer line, and the decoy target proves it.
- **Session files outlive the scratch clone and point at a deleted cwd.** →
  They are small, contain only spike text, and the report names their path
  so that the owner can delete them.
- **Spike paths and trailer names could be read as decided.** → The report
  labels them provisional and leaves the decision to the conversion roadmap
  and C2.

## Documentation Plan

| Target | Change | Task |
|---|---|---|
| `report.md` (this change) | New: the four verdicts and their consequences, per D5 | 4.1 |
| `evidence.md` (this change) | New: the recorded evidence for Automated Evidence 1 to 5 | 1.2, 3.2–3.5, 4.2 |

No project documentation changes. The report reaches C2 and R through the
archived change. Roadmap follow-up belongs to Change Complete's roadmap
reconciliation.
