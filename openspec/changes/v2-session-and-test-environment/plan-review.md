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
