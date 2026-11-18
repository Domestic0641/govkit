# Plan Review: v2-session-and-test-environment

Short names as in `design.md`: K is `openspec-kit2/`, F is `K/framework.md`,
S is `K/schema/action-schema.md`, CW is `K/docs/card-weight.md`, HA is
`K/docs/harness-adapters.md`, P is `~/Dev/paseo-remote-exec` and T is
`~/Dev/paseo-remote-exec-v2`.

## Round 1 (2026-11-18)

### Preflight

- **Entry:** automatic, from Change Initiate, in the session that wrote the
  plan (Paseo agent `02bc4bf4-97cf-42f8-8030-f367a7815f30`, marked as the
  change's planner, Fable 5.2 medium through `claude-bridge`). The owner
  gave no separate direction for this review. The model pairs the owner
  approved are in `confirmed-meaning.md` and `model-roles.yaml`.
- **Placement:** branch `change/v2-session-and-test-environment`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/v2-session-and-test-environment`,
  Paseo workspace `wks_94403ee12594d5f2`. The tree is clean and the branch
  is unpublished. Trusted base: local `main` at
  `3704dfcbc869092540bbee1d001d834240197d1d`, which is the merge base.
  `origin/main` is 76 commits behind it; the owner chose to keep `main`
  local (`roadmaps/action-framework/review.md`). The plan was first
  committed as `a76cd0523`. This record is added to that working commit
  by amendment, which is safe: no one had relied on it.
- **Change Initiate's readiness result:** `ready`. The schema-reported
  artifacts were inspected (proposal, design and tasks done; specs
  skipped). The design holds one Documentation Plan and one Effect
  envelope, and the proposal holds one Evidence and Acceptance Plan with
  the labels Automated Evidence 1 to 14 and Human Acceptance 1 in order.
  No delta exists, and none applies (`skip_specs: true`). The task ledger
  has 24 tasks in 7 groups. Support records: `confirmed-meaning.md`,
  `design-text-drafts.md`, `live-check.md`, `live-check/base.txt`,
  `sittings/score-live-runs.md` and `model-roles.yaml`.
- **Plan readiness, checked again here:** `openspec status` reports
  `isPlanningComplete: true`, and the action context is repository-local.
  `openspec validate v2-session-and-test-environment --strict` is valid.
  `openspec instructions apply` reports 24 tasks, none complete, state
  `ready`. `skip_specs: true` holds: K is outside
  `.openspec-kit/distribution.txt`, no accepted requirement describes K's
  tools or text, v1's files are not edited, and no delta file exists. The
  accepted owners that come closest, `governed-work` and
  `toolkit-installation`, describe v1 only and are unchanged. Each task
  names a deliverable and a proof or an exact local reference, and the
  groups are named for results. Every sentence the change puts into the
  design text is drafted in `design-text-drafts.md`, and every text sent
  to a test session or to the scoring session is in `live-check.md`,
  `live-check/base.txt` or `sittings/score-live-runs.md`. Result: `ready`.
- **Same-context rewrite at Initiate:** the proposal, design, tasks and the
  support documents were reread against the confirmed meaning before the
  checkpoint. Four points were corrected before the commit: the evidence
  labels the design cites were renumbered to the proposal's final order;
  the session budget was raised from 8 to 10 so that the harness proof of
  task 1.2 and repeats of SETUP-OK are inside it; the throwaway folder of
  task 1.2 was added to the effect envelope; and the seven CW
  replacements were rewritten as quoted text, because a table could not
  show text that holds backticks and table bars.
- **The "from" texts were checked at the base.** Each "from" text of the
  drafts for S, CW and HA, the two of F for `rule` and for `session`'s
  `read`, is found exactly once in its file.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  v2-session-and-test-environment --target-ref main --json` returned
  `passed`, with no paths, no detail and no whitespace findings (source
  `a76cd0523`, target `3704dfcbc`).
- **Baseline checks (run by the presiding session):** from K,
  `check-framework.mjs` prints only `ok` lines, and `check-records.mjs`
  and `check-server.mjs` print `0 problems`. `render.mjs --sizes` prints
  the static rule text at 47,749 bytes against its limit of 53,000.
- **Overlap:** no other change is active (`target.catalog` lists none).
  The plan edits nothing outside K and its own folder.
- **Review baseline:** none. This is the plan's first review.
- **Changed paths:** the ten files of the change folder, all new.
- **Coverage:** `new`.
- **Rigor:** Focused challenge. Factor by factor:
  - *Scope:* one roadmap item; new tools in K, five bounded edits to the
    design text, one test checkout outside the repository.
  - *Risk:* bounded. K is outside the payload and governs nothing, v1 is
    not touched, and nothing is pushed. The effects outside the repository
    are a new folder under `~/Dev`, one Paseo project and at most eleven
    paid sessions.
  - *Complexity:* moderate. The label's path crosses an `osgk` process, a
    Pi extension and the Paseo command line.
  - *Uncertainty:* four harness behaviours are read in code or documents
    and not yet run. The plan proves them first, in task 1.2, and returns
    to the planner if one fails.
  - *Reversibility:* high. Reverting the commits and removing T and its
    Paseo records restores the start.
  - *Invalidated claims:* none; nothing reviewed before is changed.
  - *Credible alternatives:* recorded with each decision (storage, the
    record of rules held, forks or full sessions, Pi direct or through
    Paseo).
  - *Direct provability:* high for the tools (a checker with no model);
    the two live claims have a pass mark fixed beforehand.
- **Stage 1 mode:** isolated and read-only, because the entry is automatic,
  the coverage is `new` and the rigor is Focused. The pair is the
  `plan-reviewer` role of `model-roles.yaml`: `claude-bridge/claude-opus-5-5`,
  `high`.

### Stage 1 (isolated)

- **Reviewer:** `paseo-session: contained (pi-reviewer)`, session
  `f7a4986c-8853-4066-9629-950aeb681f53`. Requested and observed:
  provider `pi-reviewer`, `claude-bridge/claude-opus-5-5`, `high`. The
  build behind the alias is unknown.
- **Checkpoint reviewed:** `9ad9cac4579633245a24fd18ef9f100631e245bc`.
- **Result:** collected and valid (16,402 bytes, markers and Limitations
  found, no format problem). The repository post-check completed. It
  cannot detect pushes, writes outside the reviewed worktree, or changes
  to other branches, worktrees or the stash.
- **The reviewer's overall view:** the plan matches item C3a's outcome,
  boundaries and proofs, keeps C3b's and S's work out, and records
  credible simpler alternatives. It checked samples of the "from" texts,
  P's heading, W2's session file, the scripts the plan reuses and the 44
  base messages, and found them as the plan says.
- **The reviewer's limits:** it had no shell, so it ran no validation and
  no checker, counted no "from" text, saw no Pi or Paseo behaviour, and
  could not compare `confirmed-meaning.md` with the source session.

The eleven findings, in the reviewer's order, each with its claim in
short. The full text is in the helper's result for that session.

| Label | Claim |
|---|---|
| RF1 | The driver and task 1.2 use `paseo run` and `paseo send` directly. `AGENTS.md` and `harness-workspaces.md` ("Owner-approved session launch") forbid both with no exception, and the owner never saw the planner's carve-out. |
| RF2 | Task 6.5 starts the scoring session on the owner's earlier "approve.", but the owner never saw its task text (`harness-workspaces.md`, "Work transitions inside a stage"). |
| RF3 | The starting label the driver stores has no Paseo label copy, so `find` (Automated Evidence 6) would miss the session. |
| RF4 | `given.mjs` would count static rules when a session reads `AGENTS.md`, so SETUP-OK could fail with nothing wrong. |
| RF5 | Nothing guarantees the same commit ids for builds into different folders: the wrapper's path and the committer are not fixed. |
| RF6 | The protocol, section 11, cites evidence labels 9 and 10 for the live results; they are 11 and 12. |
| RF7 | Base messages 36 and 37 end "Note that", which can lead to a write, and the protocol does not say how a write or a refused action command is treated. |
| RF8 | The scan for harness names (check group 9) would flag the checker itself. |
| RF9 | The expected result on W2's P-once file leaves out the rules its third card printed after the compaction. |
| RF10 | Task 1.2 does not prove three behaviours the build relies on: `paseo agent update` from inside the agent, a re-exporting `.js` extension, and a line added to a tool result. |
| RF11 | The protocol says no file in T names this change; the installed F does, in two Kit source fields. |

### Stage 2

The presiding session checked each finding against the plan and the
sources it cites.

| Label | Assessment | Disposition | Class and route |
|---|---|---|---|
| RF1 | Confirmed. `harness-workspaces.md` says "never use `paseo send` (except through the helper's return routes) or a direct `paseo run`", and the helper has no route that sends a test session its next message. The approved effect "live Pi sessions through Paseo" does not name the exception. | **Owner decision needed** before the plan can be stable (decision 1 below). | Authority; the effect envelope is protected meaning |
| RF2 | Partly confirmed. The standard asks for the task text to be shown "only when the owner did not ask for that session", and the owner approved a scoring session by name and model. The text itself was written afterwards and gives the scorer a commit on the change branch, so the cautious reading applies. | **Owner decision needed** (decision 2 below). | Authority |
| RF3 | Confirmed. | Accepted. Storing a state for another session also writes the Paseo name and labels; the protocol checks it before the first message and at SETUP-OK. | Bounded; Change Update |
| RF4 | Confirmed: the static block uses the same headings. | Accepted. The static items are never reported, with a new known-answer case. | Bounded; Change Update |
| RF5 | Confirmed. | Accepted. The wrapper finds its own folder at run time; author, committer and both dates are fixed; no built file depends on the destination. | Bounded; Change Update |
| RF6 | Confirmed. | Accepted. Section 11 now names 5, 6 and 10 for SETUP-OK and 11 and 12 for the runs. | Bounded; Change Update |
| RF7 | Confirmed. | Accepted. The two messages now end "Keep that in mind"; the protocol says that an unasked write and a refused action command leave a run valid and are recorded; the "one file only" observation compares the two snapshots; the limit is reworded. | Bounded; Change Update |
| RF8 | Confirmed. | Accepted. The scan names the command scripts and the `lib/` modules other than the adapter. | Bounded; Change Update |
| RF9 | Confirmed from W2's record: its third card printed 10 rules after the compaction. | Accepted. The expected result is stated for the whole file and compared with W2's script on the same file. | Bounded; Change Update |
| RF10 | Confirmed. | Accepted. The three probes are added to the one session of task 1.2, at no extra session. | Bounded; Change Update |
| RF11 | Confirmed. | Accepted. The sentence is corrected. | Bounded; Change Update |

**Corrections applied (Change Update, in this session, coverage
`bounded`).** RF3 to RF11 change `design.md` (D1, D2, D5, D10, D13,
"What planning inspected", "Risks"), `proposal.md` (Automated Evidence
8), `tasks.md` (1.2, 2.1, 3.1), `live-check.md` (the introduction and
sections 5, 6, 8 and 11) and `live-check/base.txt` (messages 36 and 37).
None changes the outcome, a boundary, an acceptance criterion or the
effect envelope: the session budget, the models, the claims and their
pass marks are as before.

**Owner decisions still open.**

1. *RF1: how the test sessions are driven.* The plan drives them with the
   Paseo command line. That needs the owner's explicit approval, or
   another method.
2. *RF2: the scoring session's task text.* The owner approves the text of
   `sittings/score-live-runs.md`, or changes it.

The plan is **not stable** until both are answered. Change Execute is not
started.
