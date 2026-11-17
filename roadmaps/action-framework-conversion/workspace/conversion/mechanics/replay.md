# Replay: the Change Complete run of `draft-execute-workflow`

Work session S5 of change `account-for-mechanics-and-code` (roadmap item A1d), Claude Opus 5.5 high, 2026-11-17. This file replays one real completion against the drafted `change.complete` (`roadmaps/action-framework-conversion/workspace/drafts/complete.md`) and the inventory in this folder. It chooses no homes.

## Sources

- **The record:** the section "Change Complete" of `openspec/changes/archive/2026-11-09-draft-execute-workflow/evidence.md` (lines 838 to 965).
- **The Pi session file:** `~/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-draft-execute-workflow--/2026-11-09T23-33-57-403Z_01a1c2a9-4c1a-71d0-b181-e8345624ad41.jsonl`. It was present and readable: 326 entries, 131 tool results. A throwaway script under `/tmp` read it and took only the order of the tool calls, their commands, the failure codes in tool results, and counts. Each row below describes a step in this file's own words.
- **The run's extent:** tool calls 1 to 51 are the Change Complete run. It ends when the integration result has been read. Calls 52 onward are later work that the owner directed under another frame, and are not replayed.

## How a hit code was told from a mentioned code

A code counts as **hit** only when two things hold:

- the tool result for that call is marked as an error; and
- the code is the result's own failure: it opens the result text, or it is the `code` field of the failure envelope that the extension appends after the captured output (`index.ts:649-658`).

A code that appears anywhere else counts as **mentioned**: for example, in a file the run read, or in a grep result that was not an error.

- **Codes hit.** In calls 1 to 51, two codes were hit, and no other:
  - `osgk-native-bash-overlap-unsupported` at call 5. The call started while call 4 was still running. Call 6 ran the same command alone, which is what the code's recovery class `retry-safe` tells an agent to do.
  - `osgk-native-timeout` at call 19. A recursive search of the Paseo data folder ran past 120 seconds. The run did not repeat that command; it took another route at call 20.
- **Codes mentioned only.** Calls 1 to 51 read no result that carried another `osgk-` failure code. Two non-error results did name a `reason`, both in the integration result: one for a retained worktree and one for a cleanup assessment (calls 50 and 51). These are part of a successful result, not failures.
- **After the run.** Later calls (52 onward, not replayed) include three plain errors with exit codes and no `osgk` code (calls 71, 72 and 97), and some reads of text that names codes (calls 65, 90, 91 and 103). None of these is a hit of this run.

## The replay

Row ids are those of this folder: `M` (`steps.md`), `FN` (`facts-needed.md`), `K` (`code-behaviours.md`), `O` (`code-observers.md`), `T` (`tests.md`). A row marked `GAP` is something the run did that no inventory row carries. The ids in a `GAP` row are the nearest related rows, not carriers. Steps of `change.complete`:

- `owner-acceptance` (`complete.md:24`)
- `ready-to-archive` (`:42`)
- `resolve-before-archive` (`:54`)
- `archive-change` (`:59`)
- `links-and-integration-check` (`:67`)
- `record-completion` (`:75`)

`none` means the work sits outside the steps: in the action command's admission, in the route `archived` and its command `integrate` (`drafts/complete.mapping.md:68`), or in work specific to this change.

| Row | What the run did | Kind | Step of `change.complete` | Rows |
|---|---|---|---|---|
| RP1 | Confirmed the governed frame for the change with today's frame command, then read the completion skill (calls 1, 2). | helper called | none (admission, before the steps) | M139, FN15, FN16, K98, K103 |
| RP2 | Read the worktree: status of uncommitted files at the start, and that the run was in the change's own worktree (calls 1, 3). | fact used | none (admission) | FN13, FN41 |
| RP3 | Read the branch, the remotes and the change folder's presence and contents (call 3). | fact used | none (admission) | FN10, FN15, K99 |
| RP4 | Read the current commit and recent history (call 3). | fact used | `ready-to-archive` | FN11, M64 |
| RP5 | Read the change's files: sizes, the evidence headings and the review record (call 4). | by hand | `owner-acceptance` | M60, M64 |
| RP6 | The read of the previous change's archive started while call 4 was still running, and was refused with `osgk-native-bash-overlap-unsupported` (call 5). | failure code | none | K28, T279 |
| RP7 | Reran the refused command alone. Then read the previous change's archive commit and its Change Complete evidence, using them as a model for this run's sections and cost method (calls 6 to 9). | by hand | none | M73, M111 |
| RP8 | Ran today's OpenSpec preflight, the change's status and strict validation (call 10). | helper called | `ready-to-archive` | FN43, M66, K121, K123 |
| RP9 | Counted open and done tasks, and looked for the cost task (call 11). | fact used | `ready-to-archive` | FN8, M64 |
| RP10 | Read the change's findings and design for what the cost record must hold, and the evidence for the session ids it names (calls 12, 13). | by hand | none | GAP: no step of `change.complete` writes a cost record; nearest FN23, M53, M54 |
| RP11 | Collected the session ids named in the change's records, and listed the Pi session folder for the change's worktree (calls 14, 15). | fact used | none | FN18, FN19 |
| RP12 | Asked Paseo, for each agent id, for its session file (`paseo inspect`). No session-file path came back (calls 16, 17). | by hand | none | GAP: no row maps an agent id to its Pi session file; nearest FN23, O57, O48 |
| RP13 | Listed the Pi session files with their first lines, to match them to agents (call 18). | by hand | none | GAP: as RP12; nearest FN23 |
| RP14 | A recursive search of the Paseo data folder for the agent ids timed out at 120 seconds, `osgk-native-timeout` (call 19). | failure code | none | K44 |
| RP15 | Listed the Paseo agent records for the worktree, and read each record's persisted native handle to map agent ids to Pi session files, its own id included (calls 20 to 24). | by hand | none | GAP: the mapping through `~/.paseo/agents/<dir>/<id>.json` has no row; nearest FN23, FN18, O48 |
| RP16 | Counted entry types in one session file, then wrote a throwaway script and computed turn, cache and output totals for each mapped session (calls 25, 26). | by hand | none | GAP: the cost record has no step; nearest FN23, M53 |
| RP17 | Repeated the mapping and totals for the previous change's sessions, for comparison, including the reviewer's wait statuses (calls 27 to 32, 34). | by hand | none | GAP: as RP15 and RP16; nearest FN23, O57 |
| RP18 | Fetched, read the default branch's tip and the merge base with it, and read the origin roadmap item on the tip (call 33). | fact used | `ready-to-archive` | FN12, FN14, M74, O38 |
| RP19 | Checked whether the roadmap file on the default tip differed from the branch, counted the paths changed on the default since the base, and listed any that the branch also changed (call 33). | by hand | `ready-to-archive` | GAP: the drift read of `complete.md:50` and the fact of `complete.md:72` (a spec path changed on the default) have no row; nearest M64, FN14 |
| RP20 | Searched the evidence for the automated evidence results and the owner's acceptance, and read its last section (call 35). | by hand | `owner-acceptance` | M60 |
| RP21 | Listed the Markdown links inside the change folder (call 35). | by hand | `ready-to-archive` | M65 |
| RP22 | Searched the rest of the repository for links into the change folder (call 35). | by hand | `ready-to-archive` | GAP: incoming links (`complete.md:48`) have no row; nearest M65, M71 |
| RP23 | Read the plan's progress through OpenSpec's apply instructions (call 36). | fact used | `ready-to-archive` | FN8, M64 |
| RP24 | Read the change's metadata file, and searched the proposal for links to improvement packets (call 36). | by hand | `ready-to-archive` | GAP: the metadata and spec-impact reads of `complete.md:44-45` have no row; nearest M66, M67 |
| RP25 | Read the publication policy from the instruction file (call 36). | fact used | none (route `archived`) | FN30, M228 |
| RP26 | Checked that the roadmap file was unchanged, changed the origin item's status to Done with a small script, and showed the difference (call 37). | by hand | `record-completion` | M73, M61, FN5 |
| RP27 | Appended the Change Complete section to the evidence: the guards, the cost record, the origin item's status and the run's own agent. Then checked whitespace (call 38). The cost-record part belongs to the missing row of RP16. | by hand | `owner-acceptance`, `record-completion` | M62, M73, M107 |
| RP28 | Used its own session: the agent id written at RP27 came from the agent-record listing of RP15, not from a reading of its environment. | fact used | `record-completion` | FN18 |
| RP29 | Ran the practice archive against the default tip, with the integration check on the merged tree and the roadmap file, and kept the result outside the repository (call 39). This is the pre-integration check before the archive. | helper called | `ready-to-archive` | M66, M227, FN14, FN31, K242, K245, T213 |
| RP30 | Appended the practice-archive section to the evidence, then archived the change through the kit's pinned OpenSpec entry, `openspec-native.mjs archive` (call 40). | helper called | `archive-change` | M69, M115, M116, K222, O73 |
| RP31 | Compared the synced specs with the saved practice result, checked that the change had moved to its archive, and ran strict spec validation (call 41). | helper called | `archive-change` | M70, O74 |
| RP32 | Checked that the roadmap's link to the archived change resolves, and listed the roadmap's item statuses and the uncommitted files (call 42). | by hand | `links-and-integration-check` | M71 |
| RP33 | Appended the archive and strategy-reconciliation sections to the archived evidence (v2 has no strategy step; the item's status is derived, as RP26). Staged the change and the roadmap, checked whitespace against the merge base, and checked that nothing outside the change and the roadmap was staged (call 43). | by hand | `record-completion` | M73, M111, M107; GAP: the check of what the completion commit may contain has no row |
| RP34 | Committed the completion. Counted the first-parent commits since the delivery commit, checked the changed paths again, and checked that the design folder was untouched and the tree clean (call 44). | by hand | none (route `archived`) | M111, M75 |
| RP35 | Fetched again. Checked whether the default tip was an ancestor of the completion commit; it was not, so built the merged tree by hand with `git merge-tree --write-tree` (call 45). | by hand | `links-and-integration-check` | FN14, M72; GAP: building the merged tree after the archive has no row; nearest K245 |
| RP36 | Made a throwaway two-parent commit from the merged tree, with the default tip and the completion commit as parents. Checked that the declared check was the same on both, and ran `./osgk integration-check run --ref` on it (call 46). This is the pre-integration check on the merged tree after the archive. | helper called | `links-and-integration-check` | M72, M113, M114, FN31, FN32, T183 |
| RP37 | Fetched, confirmed the default tip again, and listed the paths to integrate with `./osgk integrate-paths` (call 47). | helper called | none (route `archived`) | M228, K135, FN12, FN14 |
| RP38 | Integrated with `./osgk integrate`, giving the branch, the tip, the base, the expected default tip and the paths (call 48). | helper called | none (route `archived`) | M228, K136, K138, K139, FN30 |
| RP39 | Read the integration result (merge, publication and cleanup, with the retained states and their reasons), the default branch's new log, the current branch and the remote heads (calls 49 to 51). | fact used | none (route `archived`) | M228, M229, K129, O38, FN10, FN12 |

## Counts

- **Rows:** 39, covering 51 tool calls.
- **By kind:**
  - 19 `by hand`;
  - 8 `helper called`;
  - 2 `failure code`;
  - 10 `fact used`.
- **Carried:** 28 rows cite only carrying rows.
- **GAP:** 11 rows hold a `GAP`, which fall into six gaps:
  - **The cost record's session mapping.** Six rows: RP10, RP12, RP13, RP15, RP16 and RP17.
  - **The drift read against the default branch.** RP19.
  - **Incoming links to the change folder.** RP22.
  - **The metadata and spec-impact reads.** RP24.
  - **The check of what the completion commit may contain.** RP33.
  - **Building the merged tree after the archive.** RP35.
- **Facts used:**
  - branch: RP3 and RP39;
  - worktree: RP2;
  - change: RP1 and RP3;
  - plan progress: RP9 and RP23;
  - default branch: RP18, RP37 and RP39;
  - session: RP11 and RP28.
- **Pre-integration check:**
  - before the archive: RP29;
  - on the merged tree after the archive: RP35 and RP36.
