# Plan Review: runtime-git-pi-spike

## Round 1 (automatic entry from Change Initiate)

### Preflight

- **Entry provenance:** `automatic`. The first complete plan from Change
  Initiate, at checkpoint `67ccff711c7d9f94965c9591ac8de9448eb51c28`.
- **Placement:**
  - branch `change/runtime-git-pi-spike`;
  - worktree `~/.paseo/worktrees/2zzjpg1o/runtime-git-pi-spike`
    (Paseo workspace `wks_fb3e800725c7fa08`; `--verify-session` returned
    `ready-for-scaffold` before the scaffold);
  - trusted base `37cc77d2` (equal to `main`);
  - clean.
- **Review baseline:** none, because this is the first review of the plan.
- **Complete-plan readiness: `ready`.**
  - Status: `isPlanningComplete: true`; proposal, design and tasks are done;
    specs are skipped (`skip_specs: true`, no delta files).
  - One Evidence and Acceptance Plan, in `proposal.md`, with sequential
    labels Automated Evidence 1–5 and Human Acceptance 1.
  - One Documentation Plan, in `design.md`.
  - Delta applicability: no deltas. No accepted requirement owner is
    affected; the change writes only inside its own folder, so
    `distribution-boundary` and every other accepted capability stay
    unchanged.
  - Task ledger: 10 tasks in four groups, each with its check; host effects
    sit inside the design's effect envelope.
  - `openspec validate runtime-git-pi-spike --strict` passes;
    `git diff --check` is clean.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref
  refs/heads/main` returned `passed`, with no paths and no whitespace
  findings.
- **Coverage:** `new` (round 1 of the count).
- **Rigor:** Focused. The plan writes outside the repository (a scratch clone
  and two Pi session files) and imports and archives an agent on the owner's
  Paseo daemon. It makes no model calls and no production, publication or
  permission changes.
- **Stage 1:** isolated read-only, on the pair the owner confirmed with the
  plan: `claude-bridge/claude-opus-5-5` at medium thinking (proposal,
  "Models").

### Stage 1 (isolated)

- **Reviewer:** Paseo session `65faafcb-6973-4631-9156-6104d8178108`
  ("Review #1 [9dfe984b]"), `paseo-session: contained (pi-reviewer)`.
  Requested and observed: `pi-reviewer` / `claude-bridge/claude-opus-5-5` /
  medium. Pair source: owner-named. Reviewed checkpoint `6f2b3291`.
- **Repository post-check:** completed. Limitation as the helper reports it:
  it cannot detect pushes, writes outside the reviewed worktree, or changes
  to other branches, worktrees or the stash.
- **Usability:** usable. The result is complete, labelled and within the
  reviewed target.
- **Findings:**
  - RF1: check 3's lookup takes the session's cwd as a separate input, so it
    may not test the real trailer-to-session link.
  - RF2: "found from either side" is tested only from the Git side.
  - RF3: check 4's pass proves import and display, not a launchable session,
    yet it decides R's launch backend.
- **Limitations the reviewer reported, resolved here:** the canonical checkout
  `~/Dev/openspec-governance-kit` exists, and Git's global author identity is
  set, so `commit-tree` in the clone has an author. The reviewer could not
  check the owner's approvals; the proposal's origin section cites the source
  session, where the preview listed both divergences and all three host
  effects before the owner's "Approve".

### Stage 2

- **RF1: accepted. Bounded correction.**
  - **Verified:** `SessionManager.findById(cwd, id)` reads only
    `getDefaultSessionDir(cwd)` (`dist/core/session-manager.js`, `findById`).
    Pi names session files `<timestamp>_<session id>.jsonl` inside one folder
    per cwd under `~/.pi/agent/sessions/`.
  - **Correction:**
    1. The lookup takes only the repository and the commit:
       `lookup <clone> <commit>`. It finds the session file from the
       `Osgk-Session` trailer alone by searching every folder under
       `~/.pi/agent/sessions/` for a file named `*_<session id>.jsonl`. It
       reads file names only, plus the one matching file's header, and
       checks that the header `id` equals the trailer. It then opens the file
       with `SessionManager.open(path)`.
    2. Check 3 passes only when no cwd or path is supplied by hand.
    3. The report records the cost of that search: one directory listing per
       session folder.
  - **Why it stays within confirmed meaning:** check 3's confirmed meaning
    is "reading a commit's trailers opens the exact Pi session entry they
    name". Supplying the cwd by hand would be the manual step B3's fail
    condition rules out. The sessions stay in the approved folder, and no new
    effect is added.
- **RF2: accepted. Bounded correction, as an observation.**
  - **Correction:** add the reverse lookup to Automated Evidence 3 and task
    3.4. `git log ideas --grep='^Osgk-Session: <child id>$' --format=%H`
    should return exactly the two real commits. The report records the result
    under check 3, labelled "reverse direction (session to commits)".
  - **Why it does not change the verdict:** the confirmed check table and
    B3's Pass list define check 3 as commit to session. B3's Question asks
    about both directions, and R needs both, so the report answers it. A
    failure here would be a stated consequence for R, not a check 3 fail.
    The command is read-only on the scratch clone.
- **RF3: accepted. Bounded correction.**
  - **Correction:** design D5 and task 4.1 require check 4's verdict to state
    what it does not show:
    - the imported agent was not continued;
    - no model was chosen or run;
    - whether Paseo keeps or shows the parent link and the metadata entry is
      only observed.
    The report lists these as open items for R's launch interface.
  - **Not taken:** sending one prompt to the imported agent. That would add a
    model call, which the owner's approved effects exclude.
  - **Why it stays within confirmed meaning:** it changes only how the report
    words a verdict. The check, its pass rule and the effects are unchanged.
- **Route:** Change Update in this session, expected coverage `bounded`,
  then Plan Review round 2 in this session.
- **Affected paths:** `proposal.md` (Automated Evidence 3 and 4), `design.md`
  (D3 step 2, D3 step 3, D5), `tasks.md` (3.4, 4.1).
- **Preserved:** the outcome, the four checks and their pass rules, the
  effect envelope, `skip_specs: true`, the Documentation Plan targets and
  every other task.

## Round 2 (return from Change Update)

### Preflight

- **Entry:** automatic return from Change Update at `912e9472`, which applied
  round 1's RF1–RF3.
- **Placement:** branch `change/runtime-git-pi-spike`, same worktree, base
  `37cc77d2`, clean.
- **Complete-plan readiness: `ready`.** `isPlanningComplete: true`;
  `openspec validate --strict` passes; `git diff --check` is clean; one
  Evidence and Acceptance Plan and one Documentation Plan, labels unchanged;
  still 10 tasks.
- **Practice archive:** `passed`, no paths, no whitespace findings.
- **Coverage:** `bounded` (round 2 of the count). The corrections change one
  lookup method and two report duties; they do not replace the result or
  its framing.
- **Rigor:** Verification. **Stage 1:** in this session.

### Stage 1 (in this session)

Inspected `git diff 0a63f470..912e9472`:

- **RF1 resolved.** D3 step 2 and task 3.4 take no cwd. The lookup searches
  `~/.pi/agent/sessions/*/` by file name and checks the header `id`.
  Automated Evidence 3 requires that no cwd or path be supplied by hand.
- **RF2 resolved.** D3 step 4, Automated Evidence 3 and task 3.4 add the
  anchored `Osgk-Session` search as a recorded observation that does not
  change check 3's verdict.
- **RF3 resolved.** D5, Automated Evidence 4 and task 4.1 require check 4's
  verdict to state what it does not show, as open items for R.
- **Effects:** unchanged. The search lists file names in other Pi session
  folders and opens only the matching file; it writes nothing. No model call
  is added.
- **No newly introduced defect** found. Proposal, design and tasks agree.

### Stage 2

- No item needs disposition or correction.
- **Acceptance preview:**
  - Automated Evidence 1 and 2: tasks 1.2 and 3.3.
  - Automated Evidence 3: task 3.4.
  - Automated Evidence 4: tasks 3.2 and 3.5.
  - Automated Evidence 5: task 4.2.
  - Human Acceptance 1: the owner, at Change Review; Execute only prepares
    `report.md`.
- **Result: stable.** Execution authority: the owner's "Approve" of the plan
  meaning and its three host effects (proposal, "Origin and roadmap trace"),
  which covers Change Execute of the stable reviewed plan. Change Execute
  starts in a fresh session on the owner-named pair
  `claude-bridge/claude-opus-5-5` at medium thinking.
