# Git and Pi spike: report (runtime item B3)

**Result: all four checks pass.** v2's records and sessions can be linked
with native Git and Pi features. Nothing needs a checkout, a manual step or a
Paseo-only feature. C2 can keep its `ideas`-branch design. R can create
sessions through Pi's SDK and use Paseo import to show them. Paseo, however,
does not show the parent link or the metadata entry (see check 4).

The spike ran on 2026-10-28 in a throwaway clone of the kit
(`~/.cache/osgk-b3-spike/`, from `main` at `37cc77d2`, no remote), with Pi
1.2.0 and Paseo 0.11.2. No model was called. The evidence labels refer to
`evidence.md` in this change folder, and the raw outputs are in `evidence/`.
The two scripts in `spike/` repeat the run.

## Check 1: commit without checkout — pass

**Evidence:** Automated Evidence 1 (`evidence.md` sections 1.2 and 3.3,
`evidence/git-run.txt`).

`spike/commit-entry.mjs` made three commits on `refs/heads/ideas`. The clone
stayed on `main` throughout, and its `HEAD`, `git status --porcelain`
(empty) and tracked-content hash were identical before and after. The ledger
file holds both real entries at
`ideas/runtime-git-pi-spike/idea-ledger.md`.

The script uses only plumbing: `hash-object`, a temporary index outside the
working tree (`read-tree`, `update-index`, `write-tree`), `commit-tree`, and
`update-ref` with the old tip as a guard.

## Check 2: find by target — pass

**Evidence:** Automated Evidence 2 (`evidence.md` section 3.3,
`evidence/git-run.txt`).

`git log ideas --grep='^Osgk-Target: idea/runtime-git-pi-spike$' --format=%H`
returned exactly the two real commits. It did not return the decoy, whose
target `idea/runtime-git-pi-spike-decoy` starts with the real id. Without
the `^` and `$` anchors, the same search also returned the decoy, so the
anchors are required.

## Check 3: trailers to session — pass

**Evidence:** Automated Evidence 3 (`evidence.md` section 3.4,
`evidence/lookup.txt`).

`node spike/pi-session.mjs lookup <clone> <commit>` read `Osgk-Session` and
`Osgk-Session-Entry` from the latest real commit. It was given only those
trailers, with no cwd or path. It then found the session file and printed
the exact entry: the child session's first user message, `9d1b748a`, which
matches what the Pi script wrote.

- **How it finds the file:** it lists the file names in every folder under
  `~/.pi/agent/sessions/` (241 folders on this host), keeps the one named
  `*_<session id>.jsonl`, checks that the file's header `id` matches, and
  opens it with `SessionManager.open`. `SessionManager.findById` was not
  usable because it searches only one cwd's folder, and the trailers carry
  no cwd.
- **Reverse direction (observation):**
  `git log ideas --grep='^Osgk-Session: <child id>$'` returned exactly the
  two real commits. A session id therefore also finds its commits.

## Check 4: Pi-native session — pass

**Evidence:** Automated Evidence 4 (`evidence.md` sections 3.1, 3.2 and 3.5,
`evidence/pi-create.json`, `evidence/child-session.jsonl`,
`evidence/paseo.txt`).

- **Pi.** Through its SDK, Pi created a parent session and a child session
  with no model call. The child's header names the parent file in
  `parentSession`. The child holds the `osgk.session-meta` custom entry
  (target, action, parent id) and the first user message, and
  `SessionManager.open` read it back.
- **Paseo.**
  `paseo import --provider pi --cwd ~/.cache/osgk-b3-spike <child id>`
  created agent `cbf9b534`. `paseo ls` and `paseo inspect` showed it, idle,
  with no usage. It was then archived.

**What this pass does not show.** Each point is an open item for R's launch
interface:

1. The imported agent was not continued. No prompt was sent, so the spike
   does not show that Pi resumes the session correctly from Paseo.
2. No model was chosen or run. At import, Paseo gave the agent a model
   (`claude-bridge/claude-opus-5-5`) and thinking `low` on its own; the
   session named neither.
3. Whether Paseo keeps or shows the parent link and the metadata entry was
   only observed. Paseo showed neither (below).

## Observations

### Paseo

- **First message:** shown, as the agent's title and in `paseo logs`.
- **Parent link:** not shown. `ParentAgentId` is `null`, and no output names
  the parent session.
- **Metadata entry:** not shown by `ls`, `inspect` or `logs`.
- **Import writes to the session.** Importing appended a
  `thinking_level_change` entry (`low`) to the child session file. The earlier
  entries are unchanged.

### Git and Pi details C2 and R should know

- **Search patterns must be anchored.** `--grep` matches anywhere in the
  message, but `^` and `$` match at line boundaries, so an anchored trailer
  line is an exact search.
- **Trailers parse as expected.** `%(trailers:key=…,valueonly)` read every
  trailer, including values that contain commas or spaces (`Osgk-Writes`,
  `Osgk-Decided`).
- **Commits use the global Git identity.** `commit-tree` takes the author and
  committer from the host's Git configuration; the script sets none.
- **Nested paths need an index.** Record paths are nested, so the script
  builds the tree in a temporary index rather than a chain of `mktree`
  calls. Each commit rewrites the whole ledger file with the new entry
  appended.
- **Pi writes nothing to disk until the first message.** A session file is
  first written when it holds a user or assistant message. Entries appended
  before that, such as the metadata entry, are held in memory and written
  with the message. R must write the first message for the session to exist
  on disk.
- **Lookup cost grows with sessions.** The trailer-only lookup lists every
  session folder (241 on this host). Its run time was not measured; its
  cost grows with the number of folders.

## Consequences

No check failed, so no later design must change before it is built.

- **C2 can rely on:**
  - committing record entries to `ideas` with plumbing while any other branch
    is checked out, with no effect on the working tree;
  - finding a target's commits with an anchored `Osgk-Target` search;
  - session trailers resolving to the exact Pi entry, and a session finding
    its commits.
- **R can rely on:**
  - creating a session through Pi's SDK with a parent link and a metadata
    entry, without a model call;
  - Paseo importing and listing that session.
- **R must still decide** the open items under check 4: how a launched
  session is continued, how its model and thinking are set when Paseo would
  otherwise apply its own, and where an owner sees the parent link and the
  metadata, since Paseo shows neither.
- **For the conversion roadmap and C2:**
  - The record path `ideas/<idea-id>/idea-ledger.md` and the trailer names
    `Osgk-Session` and `Osgk-Session-Entry` are **provisional spike choices**,
    not decisions.
  - Schema §7 has no session trailer, and
    `openspec-kit2/docs/infrastructure-requirements.md` §3.5 leaves the
    commit-to-session link open. This spike shows that such a link works; it
    does not adopt one.
  - If the lookup's cost matters, two options are a cwd or path hint in the
    trailers, or an index of sessions. The spike chose neither.

## Remaining host files

The scratch clone was deleted at the end of the spike (task 4.2, Automated
Evidence 5). The two Pi session files stay, because deleting them was not an
approved effect:

`/home/ubuntu/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b3-spike--/`

- `2026-10-28T04-49-05-237Z_01a180d7-22d4-770a-a309-a55659a3ea02.jsonl`
  (parent)
- `2026-10-28T04-49-05-238Z_01a180d7-22d6-770a-a309-a55994140075.jsonl`
  (child)

They hold only spike text, and their cwd no longer exists. The owner may
delete the folder. The Paseo agent `cbf9b534` is archived.
