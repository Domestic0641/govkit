# Design gaps found while building the session interface

Change `session-interface-paseo-adapter` (roadmap item Sa). Each entry is
a case where the harness behaved differently from what HA or F assumes,
or a case the adopted text does not settle. The tool takes the interim
behaviour below and does not invent an answer. The entries are in the
form of C3a's
(`openspec/changes/archive/2026-11-19-v2-session-and-test-environment/design-gaps.md`).
A suggested destination is a suggestion only.

Short names as in `design.md`. The probes' records are in `evidence.md`,
tasks 1.2 to 1.4.

## P1. A named workspace overrides the folder of a session

- **Passage:** HA, Paseo table, `start` ("A folder other than the
  workspace's (`--cwd <path>`): see the layout, L4"), and layout line
  L4.
- **Case:** `paseo run --workspace <id> --cwd <worktree>` placed the
  session in the named workspace with the workspace's own folder. The
  `--cwd` was not used.
- **Interim behaviour:** design D6's fallback. A change's sessions other
  than the planner start in a local workspace on the worktree's folder,
  titled `<target> · worktree`, found by its title and made when
  missing. HA's L5 is corrected by the drafts' words for that case.
- **Suggested destination:** HA, L4 and L5 (task 6.2); Sb if it needs
  one entry for each target.

## P2. Archiving a session archives the sessions it started

- **Passage:** HA, Paseo table, `start` ("Leaving it in place is new:
  see the layout, L4"), and design D6, "The parent link".
- **Case:** after the parent was stopped and archived, its child was
  `closed` and archived too.
- **Interim behaviour:** the adapter detaches each session after its
  start (`paseo agent detach`), as v1 does. `find` gives who started
  whom from the stored state.
- **Suggested destination:** HA, the layout's limits.

## P3. Paseo's `wait` ends between two turns

- **Passage:** design D7, "The fallback"; F, `sessions.waiting`.
- **Case:** a `paseo wait` that spans the end of a turn returns in the
  moment between that turn and a turn that a message sent from
  `agent_settled` starts, even though `paseo inspect` shows `running`
  throughout. With the second way (a process that waits for `idle` and
  runs `paseo send`), the session is `idle` for about two seconds before
  the delivered turn.
- **Interim behaviour:** the second way of D7 is built. A caller's
  `wait` can return `finished` for a session whose delivered turn then
  starts; that turn's result reaches the caller by the session's own
  `return` or by a notice.
- **Suggested destination:** HA, the new line for a delivery at the end
  of a turn (task 6.2).

## P4. A Pi process under Paseo carries another session's Pi variables

- **Passage:** HA, Pi and Paseo tables, the reference of the calling
  session; C3a's G1 (detection by `PI_SESSION_ID`).
- **Case:** a process started from a Paseo-held Pi session saw its own
  `PASEO_AGENT_ID`, and also `PI_SESSION_ID`, `PI_SESSION_FILE` and
  `PI_MODEL` of an older session that is not this one. Paseo also
  started a Pi process that ran `session_start` with no
  `PASEO_AGENT_ID`, two seconds before the session's own.
- **Interim behaviour:** under Paseo the adapter reads the calling
  session only from `PASEO_AGENT_ID`. The extension does nothing for a
  `session_start` that has no agent id beyond what C3a built.
- **Suggested destination:** TE, section 6 (an environment fault), and
  HA, the Pi table.

## P5. A workspace on a worktree folder, and its archive

- **Passage:** HA, L5 and L6 ("until the runtime proves that archiving
  that workspace is safe").
- **Case:** `paseo workspace create --isolation local` on a Git
  worktree's folder is reported with isolation `worktree`. Archiving it
  left the worktree, its branch and its files as they were. Archiving a
  local workspace on the primary checkout left the checkout's status,
  `HEAD`, branches, worktrees and the sha256 of every tracked file
  unchanged, and the other workspaces on that folder listed.
- **Interim behaviour:** `close` archives a target's workspace (L7) when
  no open session is left in it (task 1.4's decision).
- **Suggested destination:** HA, L5 to L7 (task 9.3).

## P6. Where Paseo shows a session's workspace and project

- **Passage:** HA, the layout L1 and L2, and design D6.
- **Case:** `paseo ls --json` and `paseo inspect --json` give no
  workspace. `paseo workspace ls --json` gives each workspace's project
  by name, not by id. A session's workspace is in Paseo's own agent file
  (`~/.paseo/agents/<folder>/<id>.json`, `workspaceId`).
- **Interim behaviour:** the adapter finds a workspace by project name,
  folder and title, and verifies a new session by its folder. The live
  runs read the workspace from Paseo's agent file.
- **Suggested destination:** HA, the Paseo table, `read`.

## P7. A message to an archived session reopens it

- **Passage:** F, `session`, `close`; HA, L7.
- **Case:** `paseo send` to an archived agent unarchived it, and it took
  the turn.
- **Interim behaviour:** `send` and `return` refuse a session whose
  stored or Paseo state says it is closed, so the interface never sends
  to it.
- **Suggested destination:** HA, the Paseo table, `send`.

## P8. Which action a fresh planner session enters on `return`

- **Passage:** F, `session`, `return`; design D5.
- **Case:** when no planner session of the target is open, `return`
  starts a fresh one, and a started session's label needs its action.
  F's `return` does not say which action that is. In S-5, a `return`
  with no `--action` gave `left-in-records` (S5-1); the same call naming
  `--action` gave `started-fresh`.
- **Interim behaviour:** `return` takes `--action`. With no planner open
  and no `--action`, it gives `left-in-records` with the reason and
  starts nothing (IF-4).
- **Update (Change Review round 2, task 12.2):** the owner approved
  the clause on 2026-11-19, and F's `return` now names `--action`:
  the caller names the action a fresh planner enters, and a call with
  none gives `left-in-records`. What stays open is who supplies the
  action.
- **Suggested destination:** Sb, whose routes supply the action a
  fresh planner enters.

## P9. `read` prints its fields before the command's whole text

- **Passage:** F, `session`, `read`; live-check LC-S1 (scores S3-5).
- **Case:** `session read` prints the session's fields and then the
  command's whole contract text. A receiver that trims the output, as A
  did in S-3 with `| tail -60`, keeps only the contract text and loses
  the fields it ran `read` for.
- **Interim behaviour:** none.
- **Suggested destination:** Sb.

## P10. Renaming a workspace that the owner opened

- **Passage:** HA, the layout, L3; F, `session-label`.
- **Case:** HA's L3 says that a workspace the owner opened by hand
  takes the target's title when the session's label is first written,
  and follows the label when an idea becomes a change, with `paseo
  workspace rename`. No code of Sa calls `paseo workspace rename`, so
  the rename is not built and nothing checked it (Change Review round 2,
  correction C6).
- **Interim behaviour:** the workspace keeps the title the owner gave
  it; the label and the session's name are written as usual.
- **Suggested destination:** Sb.

## P11. `return` when the target's planner session is closed

- **Passage:** F, `session`, `return`; design gap P8.
- **Case:** the owner's wish of 2026-11-19. When no planner session of
  the target is open but a closed one exists, `return` should bring that
  session's context back, by reopening or forking it, in place of
  starting a fresh one.
- **Interim behaviour:** `return` starts a fresh planner session
  (`started-fresh`), as F says.
- **Suggested destination:** Sb, which builds `--from-follow-up`.
