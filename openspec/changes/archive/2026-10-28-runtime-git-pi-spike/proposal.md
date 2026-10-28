# Git and Pi spike (runtime item B3)

## Why

Two later runtime items depend on one question: can v2's records and
sessions be linked using only native Git and Pi features? C2 stores records
on an `ideas` branch. R indexes sessions and creates them through its launch
interface. If any link needs a checkout, a manual step or a Paseo-only feature,
those designs must change before they are built. The roadmap puts this
experiment first so that the answer is known before C2 starts.

## What Changes

- **A spike report** (`report.md` in this change folder) gives a pass or a
  fail on each of B3's four checks. Each result rests on evidence that can be
  repeated, and each failure names the later item whose design it changes:

  | # | Check | Passes when | If it fails |
  |---|---|---|---|
  | 1 | Commit without checkout | A helper commits a record entry onto `ideas` while the working tree stays on another branch, unchanged | C2's storage design changes before C2 is built |
  | 2 | Find by target | `git log --grep` on the target trailer finds every commit for the target, and no other | Same as check 1 |
  | 3 | Trailers to session | Reading a commit's trailers opens the exact Pi session entry they name | Same as check 1 |
  | 4 | Pi-native session | Pi creates a session with a parent link and a metadata entry, and Paseo imports and shows it | R builds its launch interface on today's Paseo launcher, and Pi-native creation moves to after cutover |

- **Two small spike scripts** under `spike/` in this change folder, kept so
  that the result can be repeated and C2 can reuse the approach:
  - the Git script writes a record entry and its trailers with Git plumbing
    commands, which never touch the working tree;
  - the Pi script uses Pi 1.2.0's SDK to create a parent session and a child
    session that links to it, appends a metadata entry and a first message,
    and resolves a session entry from a commit's trailers. It calls no model.
- **A throwaway scratch clone** of the kit at `~/.cache/osgk-b3-spike/`. It
  has no remote and is deleted at the end. It is not the v2 test
  environment, which C3 builds.
- **Evidence** in `evidence.md` in this change folder.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. The change adds an experiment report and
change-local scripts only. No kit workflow, runtime, installation or release
behaviour changes, and nothing under `.openspec-kit/`, `.agents/skills/`,
`openspec/specs/` or `openspec-kit2/` is edited.

## Impact

- **Repository:** this change folder only (`proposal.md`, `design.md`,
  `tasks.md`, `plan-review.md` later, `spike/`, `report.md`, `evidence.md`).
- **Release payload:** unchanged.
- **Host (VPS), approved with the plan:**
  1. Create and later delete `~/.cache/osgk-b3-spike/`.
  2. Write two throwaway Pi session files, a parent and a child, whose cwd is
     the scratch clone. Pi stores them in its default session folder for that
     cwd (expected `~/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b3-spike--/`; Execute records the actual path). They
     stay there after the clone is deleted, because deleting them was not one
     of the approved effects.
  3. Run `paseo import --provider pi` once on the owner's Paseo daemon for
     the child session, then `paseo archive` the imported agent.
- **Cost:** no model calls.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item **B3. Git and Pi
  spike** (status Proposed), read at checkpoint `37cc77d2`. Dependency:
  conversion A5, which is done (archived change
  `2026-10-28-bootstrap-openspec-kit2`). B3 can run alongside B1.
- **Owner direction (Pi session `01a180bd`, 2026-10-28):**
  - The owner postponed conversion A2 until Fable credits are available and
    said: "Ok let's focus on runtime roadmap".
  - After the agent recommended starting B3 as `runtime-git-pi-spike` on Opus
    5.5, the owner said: "Start b3".
  - The agent presented the plan meaning, the three host effects listed under
    Impact and the model choices. The owner answered "Approve".
  - The owner then approved the launch of this planning session on
    `claude-bridge/claude-opus-5-5` at medium thinking.
- **Divergences from the B3 text, confirmed with the plan:**
  - **Scratch clone instead of the test environment.** B3's boundary says
    "in the test environment". That environment is C3's to build. The spike
    uses a throwaway clone with the same separation: outside the kit's
    checkout, no remote, v1's governed work untouched.
  - **Session trailers are a spike proposal.** Schema §7's trailer set has no
    session trailer, and `infrastructure-requirements.md` §3.5 leaves the
    commit-to-session trailer open. The spike adds `Osgk-Session` and
    `Osgk-Session-Entry` to test that link. It adopts nothing; the report
    gives the result to the conversion roadmap and C2.
- **Real idea's entry.** B3's real-use proof asks for a real idea's entry.
  The spike writes entries for B3 itself, as idea `runtime-git-pi-spike`.
- **Models:** Opus 5.5 (`claude-bridge/claude-opus-5-5`) at medium thinking
  for planning and the spike, and Opus 5.5 at medium for Plan Review stage 1.
  Each launch names this pair, so no role default applies. Fable is not
  needed: this is technical work.
- **Authorized sequence:** plan here → Plan Review → Change Execute (the
  spike, its report and the three host effects) → Change Review → Change
  Complete.
- **Overlap:** no other active change in `openspec/changes/`.
- **Improvement packet scan** (`improvements/features/`, 2026-10-28):
  `add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `domain-packs` and `optimize-harness-context-compaction` are unrelated. No
  packet is used, so there are no dispositions.

## Smallest sufficient change

- **Outcome baseline:** four verdicts with repeatable evidence, each naming
  its consequence. Anything less does not let C2 and R start.
- **Plan baseline:** run the commands by hand and write notes.
- **Retained above that baseline:** two small scripts (about 100 lines each)
  so that the result can be repeated and C2 can start from working code. A
  decoy target, so that check 2 shows the search finds only the right
  commits.
- **Left out:**
  - the v2 test environment (C3);
  - any ledger format or storage layout decision (C2);
  - the Paseo panel (B6, after cutover);
  - kit tests, specification changes and roadmap writes.

## Non-goals

- Deciding C2's storage layout, the session trailer names or R's launch
  backend. The report informs those decisions; it does not make them.
- Any change to the kit's behaviour, its release payload or `openspec-kit2/`.
- Starting B1 or any other roadmap item.

## Evidence and Acceptance Plan

Evidence is recorded in `evidence.md` in this change folder. The verdicts
are in `report.md`. Commands run against the scratch clone unless stated.

- **Automated Evidence 1: commit without checkout.** Before and after the Git
  script runs, record the clone's `HEAD` branch, `git status --porcelain` and
  a hash of the tracked files' working-tree contents. Pass: all three are unchanged,
  the branch is still `main`, and `refs/heads/ideas` advanced by the expected
  commits, each holding the record entry at its stated path
  (`git show ideas:<path>`).
- **Automated Evidence 2: find by target.** `git log ideas
  --grep='^Osgk-Target: idea/runtime-git-pi-spike$' --format=%H` returns
  exactly the commits the script made for that target. The decoy target's
  commit is not returned.
- **Automated Evidence 3: trailers to session.** For the latest target
  commit, the lookup script reads `Osgk-Session` and `Osgk-Session-Entry`
  through `git log --format=%(trailers:...)`. It finds the session file from
  the session id alone, with no cwd or path supplied by hand (design D3
  step 2), and prints that entry. Pass: the entry's id, type and content
  match what the Pi script wrote.
  - Recorded under check 3 as the reverse direction, not part of the
    verdict: `git log ideas --grep='^Osgk-Session: <child id>$'
    --format=%H` returns exactly the two real commits.
- **Automated Evidence 4: Pi-native session.**
  - The child session file's header names the parent session file in
    `parentSession`, and the file contains the `custom` metadata entry and
    the first user message. `SessionManager.open` reads it back without
    error.
  - `paseo import --provider pi --cwd ~/.cache/osgk-b3-spike <child-id>`
    succeeds. `paseo ls` and `paseo inspect <agent>` show the session.
  - Recorded as an observation, not part of the verdict: whether Paseo shows
    the parent link or the metadata entry.
  - The report states what a pass does not show (design D5).
- **Automated Evidence 5: hygiene.**
  - `openspec validate runtime-git-pi-spike --strict` passes.
  - `git diff --check` is clean.
  - `git diff 37cc77d2 --stat` shows only paths in this change folder.
  - `~/.cache/osgk-b3-spike/` no longer exists, and the Paseo agent from the
    import is archived.
- **Human Acceptance 1: the verdicts are usable.** At Change Review the owner
  reads `report.md` and confirms that each verdict, its evidence and its
  consequence for C2 or R are clear enough to act on.
- **Agent-behaviour surfaces:** none. The change edits no instructions,
  skills or documentation that agents follow.
- **Tests:** no kit tests. The spike scripts are change-local apparatus for
  this one experiment.
