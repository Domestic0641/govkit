# Plan Review: weight-design-catalogue

Short names as in `design.md`: K is `openspec-kit2/`, F is `K/framework.md`,
S is `K/schema/action-schema.md`, RM is `K/docs/rule-mechanics.md`, and CW
is the new `K/docs/card-weight.md`.

## Round 1 (2026-11-18)

### Preflight

- **Entry:** automatic, from Change Initiate, in the session that wrote the
  plan (Paseo agent `864c6f27-211c-4c05-a19d-dd62e6bda96c`, planner role,
  Fable 5.2 medium through `claude-bridge`). The owner gave no separate
  direction for this review. The four model pairs the owner named are in
  `confirmed-meaning.md`.
- **Placement:** branch `change/weight-design-catalogue`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/weight-design-catalogue`, Paseo
  workspace `wks_10403093ef5b791c`. The tree is clean and the branch is
  unpublished. Trusted base: `main` and `origin/main`, both at
  `816f086976927a051d39bff9a2fae48609f3e969`, which is the merge base. The
  plan was first committed as `a1229efe9`. This record is added to that
  working commit by amendment, which is safe: no one had relied on it.
- **Change Initiate's readiness result:** `ready`. The schema-reported
  artifacts were inspected (proposal, design and tasks done; specs
  skipped). The design holds one Documentation Plan and one Effect
  envelope, and the proposal holds one Evidence and Acceptance Plan with
  the labels Automated Evidence 1 to 10 and Human Acceptance 1 to 3 in
  order. No delta exists, and none applies (`skip_specs: true`). The task
  ledger has 34 tasks in 10 groups.
- **Plan readiness, checked again here:** `openspec status` reports
  `isPlanningComplete: true`, and the action context is repository-local.
  `openspec validate weight-design-catalogue --strict` is valid.
  `openspec instructions apply` reports 34 tasks, none complete, state
  `ready`. `skip_specs: true` holds: K is outside
  `.openspec-kit/distribution.txt`, no accepted requirement describes K's
  design text, and no delta file exists. Each task names a deliverable and
  a proof, and the groups are named for results. Result: `ready`.
- **Same-context rewrite at Initiate:** the proposal, design and tasks were
  reread against the confirmed meaning before the checkpoint. One
  difference was found and corrected before the commit: an earlier draft
  kept the six preamble topics with the card, and the confirmed meaning
  puts all seventeen universal items in the static file. The design now
  follows the confirmed meaning and records the lighter option as an
  alternative for the owner (design D2).
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  weight-design-catalogue --target-ref origin/main --json` returned
  `passed`, with no paths, no detail and no whitespace findings (source
  `a1229efe9`, target `816f08697`).
- **Baseline checks (run by the presiding session):** from K,
  `check-framework.mjs` prints 41 `ok` lines and no failure, and
  `check-server.mjs` prints `0 problems`.
  `evidence/planning-card-sizes.mjs` reproduces the table in design,
  "Planning measurements".
- **Overlap:** one other change is active, `build-ledger-layer` (item C2),
  in planning on `change/build-ledger-layer`. Its plan edits no file in K
  and waits for this change at its task 9.1.
- **Coverage and rigor:** round 1 of the current count; coverage `new` (no
  earlier review baseline). Factors:
  - Scope: design text in five K files and records in the change folder;
    non-normative; nothing is built.
  - Risk: W2, C2, C3 and C7 build or judge from this text, so an error
    would spread. A wrong delivery design could weaken how agents follow
    the rules.
  - Complexity: nine decisions that interact (delivery, the command
    Definitions, the catalogue, the budget), in a 4,362-line file.
  - Uncertainty: no live run shows how agents behave when a rule was given
    earlier in the session; the session records may not show every v1
    load.
  - Reversibility: fully reversible by revert.
  - Invalidated claims: none; this is the first review.
  - Alternatives: each of D2, D3, D5, D6 and D7 has several credible
    approaches.

  Rigor: **Deep**, because several credible approaches exist for each main
  decision and the decisions interact. Stage 1 is isolated, as the rule
  requires for an automatic `new` Deep review.
- **Isolated Stage 1:** `session-handoff.mjs start --kind plan --coverage
  new --round 1`, on checkpoint `1eb2a0242` (the plan with this record's
  Preflight section).
  - Session `97fe38a7-a97a-4472-a1a0-591a6956d6fe`, "Review #1
    [2559e0f2]", `paseo-session: contained (pi-reviewer)`.
  - Requested and observed: `claude-bridge/claude-opus-5-5`, high; the
    role `plan-reviewer` comes from the change overlay `model-roles.yaml`.
    One start attempt, classified `started`.
  - Status `refused`, reason `review-result-empty`. The session ran from
    12:31 to 12:37 UTC, read the plan and K, and ended without a final
    result. The helper returned the external-reviewer handoff.
  - The repository post-check completed. Its limit: it cannot detect
    pushes, writes outside the reviewed worktree, or changes to other
    branches, worktrees or the stash.
  - **Usability:** no result is admitted. An empty result admits nothing
    in part. The presiding session read the end of the reviewer's activity
    log to find the cause. The log holds the reviewer's working notes, not
    findings, and none of it is used as Stage 1.
  - **Consequence:** Stage 1 has not run. A workflow run dispatches at
    most one isolated Stage 1 for the same target and baseline, so no
    second reviewer was started. The owner chooses how Stage 1 runs:
    another isolated review at the owner's request, Stage 1 in the
    presiding session, or an external reviewer with the handoff packet.
    The plan is not stable.
