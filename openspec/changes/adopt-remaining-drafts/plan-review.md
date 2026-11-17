# Plan Review: adopt-remaining-drafts

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder, and N is
`W/conversion/adoption/`.

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in this planner session
  (checkpoint `71a7436c`, `initiate: adopt-remaining-drafts first plan
  (roadmap action-framework-conversion item A4b)`).
- **Placement:** branch `change/adopt-remaining-drafts`; base `03d40b79`
  (merge base with `main`); tip `71a7436c`; worktree clean. `main` and
  `origin/main` are both at `03d40b79`. Governance frame: GOVERNED, target
  `adopt-remaining-drafts`, entry `osgk-change-initiate`.
- **Planner mark:** `session-handoff.mjs mark-planner` returned `marked`
  for agent `ebba8614-8e40-4979-9aa7-fe9a2d870fba`.
- **Readiness:** `ready`.
  - `openspec status`: `isPlanningComplete: true` (proposal, design and
    tasks done; specs skipped).
  - `skip_specs: true`, with no delta files.
  - `openspec validate --strict` passes.
  - The CLI tracks 25 tasks.
  - One Evidence and Acceptance Plan, in the proposal, with labels
    Automated Evidence 1 to 11 and Human Acceptance 1 in order. One
    Documentation Plan and one Effect envelope, in the design.
  - Delta applicability: no delta. The change edits `openspec-kit2/`,
    which is non-normative and outside the release payload, and
    conversion workspace files; no accepted requirement changes.
  - Delivery tasks: nine groups, each named for a result, each task with
    its check and expected result or an exact design or sitting reference.
- **Practice archive:** `passed`; no paths; whitespace checks
  `synchronized-specs` and `prospective-integration` both 0 with no
  findings; spec combination `passed` (source `71a7436c`, target `main`
  at `03d40b79`).
- **Count:** round 1 of the current count.
- **Coverage and rigor:** `new`; Deep.
  - *Scope:* the remaining draft text adopted into K, the drafts and the
    `/drafts` page retired, the six ledgers brought up to date, and
    change-local records and one change-local script.
  - *Risk and reversibility:* no runtime, permission or distributed-kit
    effect. Every write can be reverted. The adopted text is what later
    conversion items build on, so a wrong placement costs later work.
  - *Complexity:* sittings on three model pairs, a planned owner
    stop before any adoption, live proofs of the always-on set, and an
    independent audit.
  - *Uncertainty:* how much drift the sweep finds, and so the size of the
    owner sheet. The plan records it as a risk.
  - *Alternatives:* the owner settled one change with a mid-change stop,
    the page's retirement and the models. The adapter sections' home is
    left as an open point for the stop.
- **Stage 1:** isolated and read-only, on the change overlay's
  `plan-reviewer` pair (Opus 5.5 high).

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `c2f39395-dae6-483d-b06f-ac879ada296e`, title `Review #1 [722cd00a]`.
- **Selection:** role `plan-reviewer`, layer `change`. Requested and
  observed: `pi-reviewer`, `claude-bridge/claude-opus-5-5`, thinking
  `high`. One attempt, `started`.
- **Helper result:** `completed` (`review-collected`); cleanup done;
  repository post-check `completed`. The post-check cannot detect pushes,
  writes outside the reviewed worktree, or changes to other branches,
  worktrees or the stash. Validation: markers and Limitations found,
  12,488 bytes, no problems. The result is usable as returned.
- **Reviewed checkpoint:** `71a7436c`.
- **Reviewer's limitations:** it ran nothing; it read `s2-placing.md` and
  `l1-live-proofs.md` in full and not the other seven sittings; it did not
  read the six mapping files in full, the transcripts or the A6a
  apparatus.
- **Findings,** in the reviewer's labels:
  1. Some final checks run only after K is written, and one will fail:
     the drafted templates carry pointers to draft files, the pointer
     rewrite covers `framework.md` only, some pointer forms are never
     caught, and the Paseo check runs only after adoption.
  2. The adapter-file decision is knowable now but is left to the stop.
     The roadmap calls `framework.md` "the one design text"; the plan
     puts the adapter sections in two new files under `K/docs/`.
  3. The live-proof clone still holds expected-behaviour text (the A6a
     archive, the roadmap, the mapping files, STATUS, HANDOFF, one
     improvement packet); and the normal extensions are disabled without
     the owner's waiver.
  4. The probes run on Opus 5.5 low; the owner's table says "live-proof
     runs: Opus 5.5 medium".
  5. Nobody is assigned to write the state-line text that F1 needs.
  - Minor, not raised as findings: `verify` compares `K/README.md` with
    the build though D6 step 4 edits it by hand; the second residue grep
    depends on the layout of `check-server.mjs`; this record said "seven
    sittings".

### Stage 2

Checks made here: `grep` confirms the pointers in eleven drafted template
files and four lines of `K/framework.md` that name Paseo outside Kit
source and Notes (2411, 2684, 2718, 2721). On a build of the base text,
the new `verify --candidate` reports exactly those four lines and no
pointer.

| Finding | Disposition | Class and route |
|---|---|---|
| 1 | Accepted. The script rewrites pointers in every K file an operation wrote, including the form after a path. New command `verify --candidate <dir>` runs the Paseo, duplicate-id and drafts-pointer checks on a build. Tasks 4.2 and 6.3, the closing checks of S2, S3, F1 and F2, and audit part 5 run it. A pointer to `drafts/templates/` is a failure until P1 or S2 writes an operation for it. The first residue grep is replaced by the script's check | Proof method and task steps, within protected meaning. Change Update, bounded, this session |
| 2 | Accepted as a question for the owner now. The parser limit was known at planning, and every sitting before the stop builds on the choice | Protected meaning (where the roadmap's "one design text" holds the adapter sections). Owner decision Q1 below |
| 3, clone contents | Accepted. The clone also loses `roadmaps/action-framework-conversion/`, the archived A6a and A6b changes and the `live-check-design-lessons` packet, and a `grep` must find no `H-A4b-` or `probes.txt` left. Limit recorded: the clone's Git history still holds them | Test method. Change Update, bounded |
| 3, extensions | For the owner. The reason stands (today's extension delivers today's rules, which the adopted set replaces), and A6a did the same; but the standard gives no exception | Owner decision Q2 below |
| 4 | For the owner. Low matches the recorded misses, so the results compare; the owner's table did not separate the driver from the probes | Owner decision Q3 below |
| 5 | Accepted. The planner writes the question and the exact text in a subsection "State line" of the escalation section; task 6.1 checks and copies it; F1 writes the operation from it; L2 proves it | Task steps, within protected meaning. Change Update, bounded |
| Minor 1 | Accepted: `verify` checks `K/README.md` for presence only | With finding 1 |
| Minor 2 | Accepted: that grep now reads `K/README.md` only; `check-server.mjs` proves the page | With finding 1 |
| Minor 3 | Corrected in this record | None |

**Minimum-sufficiency after the corrections.** One command added to the
existing script (about 15 lines), and no new sitting, launch or file
kind. Nothing is removed. The added check moves three failures that
adoption would have shown to before the stop.

**Expected coverage of the correction:** `bounded`.

**Owner decisions pending** (asked in this round's return):

- **Q1.** Where the `# Adapter` and `# Harness adapters` sections go.
- **Q2.** Whether the live probes may run with the Claude bridge as the
  only extension.
- **Q3.** Whether the probes run on Opus 5.5 low.

The plan is not stable while these are open.

## Round 2

### Preflight

- **Entry:** automatic, the Change Update return of round 1.
- **Coverage and rigor:** `bounded`; Verification; Stage 1 in this
  session. Round 2 of the current count.
- **Changed paths:** `bin/adopt.mjs`, `design.md` (D3, D4, D5, D6 step 7,
  D7 step 2), `proposal.md` (Automated Evidence 4 and 10), `tasks.md`
  (4.2, 6.1, 6.3, 9.1), and the sittings `s2-placing`, `s3-open-points`,
  `s4-audit`, `l1-live-proofs`, `f1-apply-answers`, `f2-fix`.

### Stage 1 (this session)

- `openspec validate --strict` passes; `isPlanningComplete: true`; 25
  tasks.
- `node --check` passes on the script. `units`, `build` and `verify
  --candidate` run on the base text as stated above.
- A trial clone with the five removals leaves no file that holds
  `H-A4b-` or `probes.txt`.
- Each accepted disposition is carried by exact text in the design, a
  task and the sitting that acts on it. No finding.

### Stage 2

No new item. Stability waits for Q1 to Q3.

## Round 3

### Preflight

- **Entry:** human. The owner answered the round 1 decision packet (Q1 to
  Q3, each with a recommended option A) with "approve." on 2026-11-17.
  This starts a new count; round 1 of it.
- **Placement:** branch `change/adopt-remaining-drafts`; base `03d40b79`;
  tip `d1cf7456`; worktree clean.
- **Practice archive:** `passed`; no paths (source `d1cf7456`, target
  `main`).
- **Coverage and rigor:** `bounded`; Verification; Stage 1 in this
  session. The answers change no plan text.

### Stage 2

**Owner's answers.** The owner's words: "approve."

| Question | Answer | Effect on the plan |
|---|---|---|
| Q1 | A: the `# Adapter` and `# Harness adapters` sections go to `openspec-kit2/docs/cutover-adapter.md` and `openspec-kit2/docs/harness-adapters.md` | None; the plan already places them there. The sheet at the stop presents this as decided, not as an open question |
| Q2 | A: the live probes run with the Claude bridge as the only Pi extension | None; recorded in `C/live-check/results.md` as a stated limit of LC1 to LC4 |
| Q3 | A: the L1 driver runs on Opus 5.5 medium and the probe sessions on Opus 5.5 low | None; the plan already says so |

**Acceptance preview.**

- Automated Evidence 1 to 3: the script's `check register`, `check sweep`
  and `check ops`. Runnable; the script ran at the base.
- Automated Evidence 4: `check-framework.mjs` and `verify --candidate` on
  the candidate, before the stop and after the answers.
- Automated Evidence 5: LC1 to LC4, three runs each, on the always-on set
  whose sha256 equals the adopted one. A failed claim goes to the owner
  at the stop.
- Automated Evidence 6 and 7: the audit's commit and the Git history up
  to `A4b decisions`.
- Automated Evidence 8 to 11: `verify`, the kit's checks and front end,
  the path list and records, and the sitting table.
- Human Acceptance 1: the owner reads the adopted text and the records
  after Change Review. Not inferred here.

**Result:** stable at `d1cf7456` plus this record. The owner's
confirmation of the plan covers execution; no plan-only choice or unmet
dependency is recorded. Change Execute starts in a fresh session through
the session-handoff helper.
