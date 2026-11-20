# Change Review findings: card-delivery-design

## Round 1

- **Provenance:** automatic, from Change Execute's delivery handoff at
  `change/card-delivery-design@cbd9f1e8c8d1a0ff753b0ec708564d6810712408`
  (owner's return approval for `osgk-change-review`). Baseline
  `f9c466b705defbc432388b517e5c812857468157` (`git merge-base HEAD main`).
- **Coverage:** `new` (first complete delivery). **Round:** 1 of the count.
- **Stage 1:** isolated, read-only, `pi-reviewer` session
  `b2751bf1-b687-4756-bac9-c8f07803d40a` ("Review #1 [79235988]"),
  `claude-bridge/claude-opus-5-5` at `medium` (the configured
  `stage-1-change-review` pair).
- **Result usability:** the helper refused the result,
  `review-result-empty`. The reviewer wrote its complete result after
  one opening marker, then wrote a second, empty marker pair, and the
  helper read the empty pair. The full result (no-defect checks, four
  findings, Limitations) is in the reviewer's log. **The owner admitted
  it** ("Admit it", 2026-11-20). The helper's result check is recorded
  as **waived**, not passed. The result is not changed here; its
  findings are summarised below with the reviewer's evidence.
- **Presiding checks (planner, at `cbd9f1e8c`):** `check-framework`,
  `check-records`, `check-server`, `check-session` and `check-actions`
  exit 0 with no problems; `render.mjs --sizes` every item `ok`;
  `openspec validate card-delivery-design --strict` passes; 49 of 49
  tasks complete. `paseo workspace ls` still lists V
  (`~/Dev/paseo-remote-exec-v1`), N (`~/Dev/paseo-remote-exec-nokit`),
  the worktree `~/.paseo/worktrees/374punay/add-one-call-output-compression`
  and the probe directory `/tmp/w3-probe-fFkf88`.

### Review Finding 1: schema §8b calls `fc-1` the live test of reprinting, but `fc-1` showed nothing

- **Claim:** the last sentence of §8b, "Once per session, where the
  runtime can tell", ends "its `fc-1` run is the live test". `fc-1` was
  "not shown": the agent re-read card 1 before the route, as in C3b's
  C-2. A reader would take reprinting as tested live.
- **Evidence:** `evidence.md` 8.3, 8.4, 8.5; `live-check.md` §11a item 5;
  `openspec-kit2/schema/action-schema.md` line 669. Confirmed by the
  planner.
- **Disposition:** a **possible plan change**. The sentence is D13's
  drafted text, approved word for word, and was written before the run.
  It goes to Plan Review Stage 2.

### Review Finding 2: the research arms' Paseo workspaces, worktree and clones are missing from the final cleanup record

- **Claim:** `evidence.md` 6a.4 and 7.0 say `v-1` and `v-2` created Paseo
  workspaces and a worktree under `~/.paseo/worktrees/374punay/`,
  "left for cleanup (§13)". 8.5 names only the probe workspace. Nothing
  records whether V and N, or their Paseo registrations, are kept.
- **Evidence:** `evidence.md` 6a.4, 7.0, 8.5; `live-check.md` §13; the
  planner's `paseo workspace ls` above.
- **Disposition:** a **possible plan change**. §13 names only T and R as
  kept, and gives V and N no end state. It goes to Plan Review Stage 2
  with Finding 3. Removing or archiving any workspace needs the owner's
  approval; none is given.

### Review Finding 3: the Known faults row for escalation 2 gets its scope and fix wrong

- **Claim:** the row's fix reads "Nothing in an environment without the
  kit; the kit's guard is absent there, so the task text forbids it and
  the owner approves each run". This implies that T, with v2, has a
  guard. No v2 guard exists. The row's own cause applies to T as well.
  "The task text forbids it" was not true for `k-1`.
- **Evidence:** `openspec-kit2/docs/test-environment.md`, Known faults,
  last row; `plan-review.md`, Escalation 2. Confirmed by the planner:
  the only guard the file names is v1's `BASH_ENV` runtime guard.
- **Disposition:** a **possible plan change**. The wording follows
  §13's planned text ("an environment without the kit has no guard").
  It goes to Plan Review Stage 2.

### Review Finding 4 (low): an inserted sentence in §8b, "The static text", makes "Their" ambiguous

- **Claim:** D13's sentence about the two lines that are not rules sits
  before "Their full text is not on a card.", so "Their" now reads as
  the two lines. The inserted line also breaks the paragraph's wrapping.
- **Evidence:** `openspec-kit2/schema/action-schema.md` lines 598 to 599.
  D13 said "After its first sentence, add", and the executor did that.
- **Disposition:** a **possible plan change** (D13's placement). It goes
  to Plan Review Stage 2.

### Limitations the reviewer listed

It did not run the checkers (the planner did, above), open the run
records in R, read the score files, check Paseo or outside state, read
the roadmap, or test `rule.mjs` edge cases. Another installation of K
that has not rewritten its `AGENTS.md` block would fail
`agents-block check`; only T was rebuilt.

### Stage 2

All four findings are possible plan changes and go to Plan Review
Stage 2 in this planner (`plan-review.md`, "Change Review round 1").
No finding is an implementation-only correction. The rest of the
delivery stands, and acceptance waits for the correction.

## Round 2

- **Provenance:** automatic, Change Execute's return for task group 9 at
  `change/card-delivery-design@06e33fd80af6423d1d1938800cae4ce369378cb9`,
  on plan base `c42df2874`.
- **Coverage:** `bounded` (a delivery returned after review corrections).
  **Round:** 2 of the count. Stage 1 runs in this planner session and
  covers the changed surfaces and the proof that depends on them.
- **Checked:**
  - `git diff c42df2874 06e33fd80` touches only `schema/action-schema.md`
    (two §8b passages), `docs/test-environment.md` (one row replaced, one
    added), `evidence.md` and `tasks.md`.
  - Finding 4: the static-text sentence now follows "Their full text is
    not on a card.", and the paragraph is rewrapped.
  - Finding 3: the escalation-2 row matches live-check §13.
  - Finding 2: the new row and the 8.5 list are present. Nothing was
    removed. `v-1`'s workspace is recorded as no longer listed.
  - Findings 1 to 4 are addressed in substance.

### Review Finding 5: the reprinting sentence is not D13's text, and 9.1 says it is

- **Claim:** §8b, "Once per session, where the runtime can tell", reads
  "(owner, 2026-11-20); Its compaction run `fc-1`, …". D13 drafts
  "(owner, 2026-11-20). Its compaction run `fc-1`, …". `evidence.md` 9.1
  says both passages "read as D13's text word for word".
- **Evidence:** `openspec-kit2/schema/action-schema.md` line 670 at
  `06e33fd80`; `design.md` D13, "The design text".
- **Disposition:** an **implementation correction**, inside this change.
  The meaning is unchanged. The approved text was written with one
  wrong mark. Route: Change Execute, under the change's execution
  authority:
  - replace "; Its" with ". Its" in that sentence;
  - make 9.1's check in `evidence.md` truthful;
  - rerun the checkers and `openspec validate --strict`;
  - commit and return for round 3 (`bounded`).
  Nothing else changes.

## Round 3

- **Provenance:** automatic, Change Execute's return for Finding 5 at
  `change/card-delivery-design@990d952f08bb54655c4ee88497e1558a47d0a17c`.
- **Coverage:** `bounded`. **Round:** 3 of the count. Stage 1 runs in this
  planner session.
- **Checked:**
  - `git diff 3f4cdeb71 990d952f0` touches only the reprinting sentence
    in `schema/action-schema.md` and `evidence.md` (9.1 corrected, 9.5
    added).
  - The sentence now reads "(owner, 2026-11-20). Its compaction run",
    which is D13's text; no "; Its" remains.
  - The five checkers exit 0; `render.mjs --sizes` reports every item
    `ok`; `openspec validate card-delivery-design --strict` passes; no
    task is open.
- **Findings:** none. **Stage 2:** Finding 5 is resolved; Findings 1 to 4
  were resolved in round 2. The delivery is ready for Human Acceptance 2.

## Human Acceptance

The one authoritative acceptance entry for this change.

- **Human Acceptance 1 (the owner chooses the design): passed.** The owner
  approved it with "Approve" on 2026-11-20 (design D13; `plan-review.md`,
  "The owner's choice").
- **Human Acceptance 2 (the owner accepts the delivery): passed.** The
  owner replied "Accept." on 2026-11-20 at `2f308e1dc`. That accepts the
  built design and the final proof: `f-1` and `f-2` met the bar.
  - **Limitations accepted with it:**
    - `fc-1` did not show reprinting, so reprinting has no live proof.
    - The roadmap's "with and without refusal" was waived by the owner's
      confirmed meaning.
    - The round 1 Stage 1 result check was waived.
- **Completion:** not yet approved. Acceptance alone does not approve
  Change Complete.
