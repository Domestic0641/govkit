# Plan Review

## Round 1 — automatic entry from Change Initiate

- **Entry provenance:** automatic, from Change Initiate's `initiate:`
  checkpoint `a9d457e84df6d804cf43d3d66583780c09a8daa8` on
  `change/return-planning-to-planner`, base `main`
  `74e199188af8b5742f9e0a2ed1d76c42c84b92ee`, clean worktree.
- **Complete-plan readiness:** passed. Status reports
  `isPlanningComplete: true`; proposal, design, five capability deltas and
  `tasks.md` (16 open tasks) exist; `openspec validate --strict` passed.
- **Practice archive:** `specs-invalid`. Paths:
  `openspec/specs/{change-execution,change-review,governed-work,plan-review}/spec.md`.
  Detail: seven merged requirements over the 500-character body limit
  (governed-work 372, 417, 418; plan-review 101, 102; change-execution 77;
  change-review 35). `main`'s specs have no such issues, so all seven come
  from this change's MODIFIED blocks.
- **Stage 2 disposition (PR1-1, plan defect, blocking-now):** the archive
  would fail strict validation. Correction within protected meaning, routed
  to Change Update in this session; expected coverage `bounded`. Edit: shorten
  each body to 500 characters or less by moving detail into scenarios; the
  requirement meaning is unchanged. No owner question.
- **Change Update result:** the seven bodies were shortened; four scenarios
  were added that carry the moved detail ("Helper addresses a session it did
  not start", "Close the change's planner", "Correction size decides the
  session", "The planner takes the escalation"). `openspec validate --strict`
  passed.

## Round 2 — isolated Stage 1 (coverage `new`, Focused)

- **Stage 1:** `paseo-session: contained (pi-reviewer)`, session
  `14cb8e58-dfcb-4bfe-b8a6-b05b9c7fcf0a`, requested and observed
  `claude-bridge/claude-opus-5-5` medium, at checkpoint `ee34f8c1`. Cleanup
  done and repository post-check completed. The post-check cannot detect
  pushes or writes outside the worktree. Nine findings and a Limitations
  section; validation found no problems.
- **Stage 2 dispositions:** every finding is accepted as a plan defect
  within protected meaning. They are routed to Change Update in this session
  as one `bounded` correction. No owner question is needed: each fix
  carries out direction the owner already gave or removes an internal
  contradiction.
  - **F1 (blocking):** added MODIFIED blocks for "Fresh sessions are
    offered…", "A planner session continues the recorded review", "Change
    Update stays in the confirming session" (with the D3 exception) and
    "Change Review after Execute moves to a planner session…".
  - **F2 (blocking):** `osgk-change-update` joins the planner role in the
    managed `model-roles.yaml`, which is now in Impact, the tasks and the
    envelope. Under `always-ask`, D3 records `launch-statement-yes`.
  - **F3 (blocking):** the return route runs after the identity,
    checkpoint, worktree and workspace checks and before memory admission.
    Step 0 sets how each `launch-approval` value applies. The header becomes
    `Return approval:`. A governed-work scenario and tests were added.
  - **F4 (blocking):** abandonment is no longer a SHALL in the requirement
    body. It is a scenario plus a documented command, because no
    abandonment workflow exists; the risk is recorded in the design.
  - **F5:** added the scratch overlay for the owner's cheap pair, a second
    planted gap, the verbatim feedback that triggers scenario 4, and an
    Initiate start through one owner-approved direct `paseo run`, so that
    scenario 1 tests `mark-planner`. That `paseo run` stays inside the
    approved scratch proof, but it will be asked for before it runs.
  - **F6:** the lookup returns every label match, and D2 classifies the
    cwd, so `planner-wrong-worktree` can now happen. A scenario was added.
  - **F7:** restored "after its correction cycles" as a scenario, and
    restored "Execution SHALL NOT return a decision to the owner directly".
    This corrects Round 1's claim that meaning was unchanged.
  - **F8:** named the Change Update eligibility passage and both
    harness-workspaces sentences in the tasks and the Documentation Plan.
  - **F9:** renamed the two requirements with RENAMED blocks, and renamed
    the parameter to `paseoLabels`.
- **Next round:** coverage `effectively-new` for the governed-work delta,
  which gained four MODIFIED requirements, so Round 3 uses isolated Stage 1.

## Round 3 — isolated Stage 1 (coverage `effectively-new`, Focused)

- **Stage 1:** `paseo-session: contained (pi-reviewer)`, session
  `f976048a-d954-46a9-bbb2-e986374fdc86`, observed
  `claude-bridge/claude-opus-5-5` medium, at checkpoint `c0efca8c`. Cleanup
  done and post-check completed; validation found no problems. Eight
  findings.
- **Stage 2 dispositions (all accepted as plan defects; no edits yet):**
  - **F1 (blocking):** an Update that Stage 2 predicted as `bounded` can
    still turn out effectively new and run unattended. This change's own
    Round 2 did exactly that. Proposed fix: when Preflight classifies an
    Update result as `effectively new` after Stage 2 expected `bounded`,
    stop for the owner before Stage 1. The owner either accepts the result
    or has it redone in a fresh planner. This carries out the owner's
    "no unattended change update which actually rewrites the entire plan".
  - **F2:** `returned` becomes a success status with no `manualHandoff`.
    Add MODIFIED blocks for the launch-report, packet-section, helper
    operation-list and governed-transition requirements, and define the
    manual implementation's result for the new operations.
  - **F3:** add a receiving rule. A returned planner treats the packet as
    an automatic lifecycle handoff, not owner input, re-runs placement and
    the Governance checks, and takes authority only from that handoff's
    recorded approval.
  - **F4 (owner decision):** the D7 toy repository, real launches and
    chained scenarios depart from `testing-and-evidence.md`. The Change
    Review routing line and the abandonment instruction have no live check.
    These need an owner-recorded deviation, scenario additions, or waivers.
  - **F5:** ordinary launches keep their current order (admission and
    selection first). The return path runs its own placement checks before
    the lookup. A supplied owner pair does not bypass `always-external` or
    `always-ask` for a return. Add a test for refusal precedence.
  - **F6:** never name a planner for closing when it was not idle at
    lookup (covers `planner-busy`, and `planner-ambiguous` members that are
    not idle). Add a test.
  - **F7:** name Execute skill lines ~357 and ~417 in task 3.3. Restore
    "SHALL … the originating Change Review".
  - **F8:** scenario 4 precondition: the scenario 3 executor has reached
    its Change Review report and is idle. Its packet then closes it.
- **Round limit:** fixing these needs Round 4, which goes past round 3 and
  needs an owner decision. Control returns to the owner.

## Round 4 — Change Update for the Round 3 findings (coverage `bounded`, context-integrated)

- **Owner decision (continuing past round 3):** "Are these independent
  reviewers again happening over and over? Because these should be bounded
  corrections." … "Like fixing a spec that's too long, that's not … effectively
  new." The owner classifies these corrections as `bounded`. Round 2's
  `effectively-new` classification is corrected: every changed surface was
  known and protected meaning stayed stable. Stage 1 stays in this session
  and no reviewer is dispatched.
- **Change Update applied:** F1 (missed-prediction stop, design D3, scenarios
  in governed-work and plan-review); F2 (four MODIFIED requirements,
  `returned` with no manual handoff, manual `manual-unsupported`); F3
  (receiving rule, ADDED requirement); F4 (stated deviations, scenario 4b
  for Change Review routing, abandonment live check marked waived pending
  owner confirmation); F5 (step order and pair rule); F6 (only idle planners
  named); F7 (Execute lines 357/417; "SHALL … originating Change Review"
  restored); F8 (scenario 4 precondition). Also shortened one plan-review
  body to stay under 500 characters.
- **In-context Stage 1 check:** every Round 3 finding has a matching edit;
  no new surfaces outside the recorded envelope. `openspec validate
  --strict` passed and the practice archive `passed`.
- **Open owner item:** confirm the abandonment live-check waiver and the
  stated proof deviations (F4).

## Round 5 — owner-approved scope addition: isolated-review criteria (coverage `bounded`, context-integrated)

- **Owner direction:** "Returning plan review to the planning context only
  works for me if we are Not constantly invoking isolated reviewers … let's
  really clarify what the criteria for an isolated review should be." "If I
  ask for a review in the planning session, it should be isolated … I'm
  going to be asking in the current session for the review." "All right, I do
  agree with your recommendations." This approves option 1 (fold the criteria
  into this change) and the proposed criteria, plus owner-requested review
  being isolated from the current session.
- **Change Update:** proposal item 7, design D8, tasks 3.5–3.8, a new
  `governed-review` delta (four renamed requirements, five modified), plus
  modified human-entry and automatic-coverage requirements in `plan-review`
  and `change-review`. Coverage is `bounded`: every changed surface is known,
  and the meaning change has the owner's approval.
- **In-context Stage 1:** checked the accepted specs for every requirement
  that says human entry is presided or bounded, that sends the owner to a
  fresh session, or that isolates `effectively new` automatically. Each is
  now modified: governed-review 745, 857, 905, 938, 974 and 2302;
  plan-review "Human Plan Review entry…", "Human plan entry…" and "Automatic
  plan coverage…"; change-review 656, 900, 963, 1242, "Human Change Review
  entry…" and "Human delivery entry…".
  `openspec validate --strict` passed.
- **Still open:** the F4 abandonment live-check waiver and the stated proof
  deviations.

## Round 6 — owner direction: one approval for an effectively new correction (coverage `bounded`, context-integrated)

- **Owner direction:** "Once the agent proposes in stage 2 effectively new
  correction and that gets approved by the owner (effectively new corrections
  must always be approved) that should serve also as approval for isolated
  plan review following that correction. Can we streamline approvals like
  this please."
- **Change Update:** the Stage 2 yes covers the correction, the fresh
  planner and the isolated Plan Review after it, recorded once and cited as
  the `--owner-decision`. Accepting a missed prediction works the same way.
  Edited the governed-work, governed-review and plan-review deltas, design
  D8 and task 3.8.
- **In-context Stage 1:** each place that asks for the owner's yes before an
  isolated review now accepts the earlier Stage 2 yes. No other approval
  changed. Validation and the practice archive were run after this record.

## Round 6 owner answer — abandonment waiver

- **Owner:** "Ok waive abandonment". The live check for the abandonment
  command is recorded as **waived**, not passed. The owner asked for an
  explanation before deciding on the proof deviations.

## Round 7 — owner decision on proof deviations; stability

- **Owner:** "I approve all of those. Thanks." The owner accepts deviation
  1 (real launches and sends) and deviation 2 (chained scenarios), and
  approves replacing the toy repository with a scratch copy of the delivered
  tip, with this change's directory removed to hide the test. Design D7 was
  updated as a `bounded` Change Update and checked in context.
- **Evidence and acceptance preview:** Automated Evidence 1–4 are previewed
  as planned (unit tests, live scratch proof D7 with scenarios 1–5 and 4b,
  the D8 review checks, archive validation). The abandonment live check is
  **waived**. Human Acceptance 1 (the owner judges whether the planner kept
  its context) is previewed for Change Review; no acceptance is recorded.
- **Execution authority:** the owner confirmed the protected-meaning
  corrections in Rounds 5–7 ("I do agree with your recommendations", the
  streamlining direction, "I approve all of those") and withheld nothing.
  Under Plan Review's rule, confirming a protected-meaning correction also
  confirms execution.
- **Result:** stable. `openspec validate --strict` and the practice archive
  results are recorded in this commit's check. Next: Change Execute in a
  fresh session through the helper.

## Round 8 — Change Execute escalation: scratch project removed during D7 (blocker new, cycle 1)

- **Entry:** owner-approved handoff "route to plan review for diagnosis"; escalation in `evidence.md`
  § Escalation to Plan Review Stage 2. Not counted toward the round limit (per-blocker rule).
- **Blocker:** genuinely new (no earlier escalation); correction cycle 1 of 2.
- **Diagnosis (question 1):** `~/.paseo/daemon.log` line 5080 shows one `project.remove.request` for
  `prj_c55a8f6eb7b5ce4e` over the `relay` transport from client `cid_ec7be219…` (app 0.11.4). In the minutes
  before, the same client was polling `fetch_agent_timeline_request` every ~30 s, which is what an open app view
  does. Kit and helper commands use the local loopback socket; run 1's own teardown removal (line 4714,
  `prj_18c014…`) shows as `direct`/`loopback`. A different relay client also removed a project on 2026-10-22.
  Conclusion: a person removed the project in the Paseo app, most likely while tidying the unfamiliar `repo`
  project. Nothing in the Kit or the close capability caused it. Confidence high; not proven who acted.
- **D7 still stands (question 2):** the cause was outside the run, not the chain design, so splitting
  (option c) would undo the owner-approved chained deviation for no gain. Option (b) leaves Automated Evidence 2's
  scenarios 3–5 and 4b unproven.
- **Disposition:** accepted; correction within protected meaning (setup and retry limits inside the envelope).
  `bounded` Change Update in this session: D7 gains *Scratch naming and owner notice* (directory and project
  `osgk-proof-temporary`; tell the owner before the first session) and *Recovery from outside interruption*
  (record, rebuild, rerun from scenario 1; at most two rebuilds; third stops for the owner). Task 4.2 points to
  both and names scenario 4b. Outcome, requirements, specs, acceptance and effect envelope unchanged; the run 1
  defect fix and its evidence are kept.
- **Checks:** `openspec validate --strict` valid; practice archive `merge-conflict` on
  `.agents/skills/osgk-plan-review/SKILL.md` against `main` (reported only; Change Complete stops on it).
- **Preflight of the Update (context-integrated, `bounded`, Verification):** edits match the disposition;
  no other surfaces affected. Evidence and acceptance preview unchanged from Round 7.
- **Result:** stable. Execution authority from Round 7 still covers it. Next: Change Execute resumes task 4.2.

## Round 9 — Change Review round 1, Finding 1 (idle unnamed executor stays open)

- **Entry:** helper return route from Change Review round 1 (checkpoint `def174ea`); authority from the recorded plan confirmation. Starts a new round count (1).
  Source close for executor `bfa4d178…`: `closed`.
- **Assessment:** confirmed (see `findings.md` Finding 1). Delivered: executors close only when a packet names them; Complete closes planners only.
  This contradicts D7 row 5 and the proposal's motivation (idle executors keep using memory).
- **Options:** (A) Complete's `close-source --planner` also stops and archives every other **idle** labelled executor of the change (running ones are left
  and reported); adds one effect and one `change-completion` requirement. (B) Narrow D7 row 5 to "executors named by a packet are closed" and record the
  leak as accepted. Both change protected meaning.
- **Recommendation:** A. It delivers the stated motivation, reuses the existing label lookup and close code, and limiting it to idle executors avoids
  stopping work in progress.
- **Expected coverage if approved:** `bounded` (adds to the result; does not replace it or its framing). Route: Change Update in this session →
  Plan Review → fresh Change Execute.
- **Status:** awaiting the owner's choice.

### Round 9 owner answer and Change Update

- **Owner:** "ok i choose a." This approves option A and its protected-meaning change; under this skill's rule it also confirms execution.
- **Change Update (`bounded`, this session):** D4 `close-source --planner` paragraph and D7 row 5 updated; `change-completion` delta requirement
  extended with two scenarios (idle executor closed, running executor reported); tasks 3.9–3.11 and 4.4 added. Minimum sufficiency: reuses the
  existing label lookup and per-agent close; only idle executors are closed, so no work in progress is stopped; no new command or flag.
  Proof: unit tests; the live D7 run is not repeated (one added lookup in a live-proven command). Human Acceptance 1 unchanged.
- **Plan Review of the Update (context-integrated, `bounded`, Verification):** edits match the disposition; validation and the practice archive below.
- **Checks:** `openspec validate --strict` valid; `git diff --check` clean; practice archive `merge-conflict` on
  `.agents/skills/osgk-plan-review/SKILL.md` against `main` (reported only, as in Round 8).
- **Result:** stable. Next: fresh Change Execute for tasks 3.9–3.11 and 4.4, then Change Review round 2.

## Round 10 — Change Review round 2, Finding 3 (owner: planners stay open)

- **Entry:** helper return route from Change Review round 2 (`d0f64ad0`); round count 2 of the count started in Round 9. Source close for executor
  `14c7b2d3…`: `closed`.
- **Owner direction (verbatim):** "planner should stay open. isolated sessoins can be auto archived. complete can be a separte frehs ession if we tink
  that is more effiecnt than adding it to planner. but only exeucttion and isolated revie ssessions sshould get cleaned up"
- **Assessment:** accepted. The Kit closes planners in three places: Complete's `close-source --planner`, the "Source session close" naming of a previous
  idle planner when a new planner starts (D4), and the abandonment command. Isolated reviewers already archive themselves after one result (helper `end`;
  observed in Change Review round 1). Complete already runs as a fresh worker session, so that part needs no change.
- **Consequence found:** if an earlier planner stays open with its label, the return lookup sees two planners and falls back (`planner-ambiguous`), starting
  a fresh planner every time. The fix that keeps the route working: when a new planner starts, the helper relabels the earlier one
  `osgk-role=former-planner` (existing `paseo agent update --label`) instead of naming it for closing.
- **Proposed correction (protected meaning):** (1) Complete's close command closes idle executors only and is renamed `close-source --executors`; the
  `--planner` form, its abandonment use, and the planner scenarios in the `change-completion` delta are removed. (2) D4: the previous planner is
  relabelled `former-planner`, not closed. (3) Executors and isolated reviewers are the only sessions the Kit closes. Unit tests replace the planner-close
  tests; no live rerun (same close code, one label call already live-proven by `mark-planner`).
- **Expected coverage:** `bounded`. Route: Change Update here → Plan Review → fresh Change Execute.
- **Status:** awaiting the owner's yes.

### Round 10 owner answer — rule restated; revised proposal

- **Owner (verbatim):** "i think the current/latest planner should stay open. older planners can close. i think the rule is that we hsuold keep open the
  latest planner/executor .at any given time."
- **Revised proposal (replaces the relabel proposal above):** keep the latest planner and the latest executor of the change open; close older ones.
  (1) New planner start: older idle planners are closed, as D4 already does; no relabel needed, so the return route stays unambiguous.
  (2) New executor start: the helper names older idle executors of the change for closing (same "Source session close" mechanism).
  (3) Handoffs no longer close the latest executor: an Execute/Change Review handoff to the planner keeps it open until a newer executor starts.
  (4) Change Complete closes no planner or executor; `close-source --planner`, its abandonment use, the Round 9 idle-executor closing and their delta
  scenarios are removed. (5) Isolated reviewers keep archiving themselves. Unit tests replace the affected close tests; no live rerun.
- **Expected coverage:** `bounded`. **Status:** awaiting the owner's yes.

### Round 10 owner addition — Change Review moves to the planner

- **Owner (verbatim):** "the execution session launched the isolated change review. and then disposed the findings in the execution session itself.
  change review should happen in planning agent . stage 1 may or may not be isolated, but stage 2 should be in a planning agent, which then may edit the
  plan or dispatch a new execution agent." (cited session `01a16bc6…`).
- **Assessment:** the executor followed current Kit rules: `harness-workspaces.md` ("After Execute checkpoints delivery, Change Review runs in the
  Execute session") and this plan's D7 rows 4/4b assume it. Not a delivery defect; a new owner direction that fits this change's outcome (planning
  decisions belong to the planner).
- **Proposed addition (protected meaning):** (6) When Execute checkpoints delivery, it hands off to the change's planner through the helper's return route
  with entry `osgk-change-review` (fallback: fresh planner, as for escalations). (7) The planner runs Change Review Preflight and Stage 2; Stage 1 is isolated
  or in context under the existing selection rules. (8) From Stage 2 the planner routes: plan correction → Change Update → Plan Review → new executor;
  implementation correction → new executor (Change Execute); accepted → Change Complete in a fresh session. Executors never run Change Review.
  Affects `harness-workspaces.md`, `osgk-change-execute`, `osgk-change-review`, the helper's entry→role map (Change Review becomes a planner entry),
  the `change-review`/`change-execution` deltas, D4/D7 (rows 4, 4b) and tests.
- **Expected coverage:** `bounded` (extends the same return-to-planner result). **Status:** awaiting the owner's yes for points 1–8.
- **Owner clarification (verbatim):** "now change review RETURNS to the plannign session . if change review stage 1 is isolated, then it opens an isolated
  change review stage 1 session, but the stage 2 return is back to the continuous planning session." Point 7 now reads: the planner dispatches any isolated
  Stage 1 itself, and that one-shot result returns to the same planner for Stage 2. Still awaiting a yes for points 1–8.
- **Owner addition (verbatim):** "afters uccessful change review the planner has to ask for approval to complete. the required points for opwnera pproval
  are - proposed protected meaning; excute; and complete. thats assuming new review issues/changes etc."
- **Point 9:** after a successful Change Review the planner asks the owner to approve completion (together with Human Acceptance), and starts Change
  Complete in a fresh session only after that yes. Owner approval is needed only for proposed protected meaning, execution and completion (plus any new
  review issue or change that needs the owner); every other transition routes automatically. A protected-meaning yes continues to cover execution when the
  question states both. Still awaiting a yes for points 1–9.

### Round 10 owner approval and Change Update

- **Owner (verbatim):** "please make thse chnages." This approves points 1–9 and their protected-meaning change, and confirms execution.
- **Change Update (`bounded`, this session):** design D9 added (keep latest, close older; no close at Complete; Change Review returns to the
  planner; planner presides and dispatches isolated Stage 1; completion approval; owner approval points; live check D9-L); D1 table, D2 entries,
  D4, D5, D7 rows 4b/5, Risks, Live behaviour checks and Documentation Plan aligned; proposal item 8, items 2 and 5, capabilities and Automated
  Evidence 2 and 5 updated; deltas: `governed-work` (packet closing, receiving close, fresh-session entries, planner continues the review,
  renamed "Change Review runs in the change's planner"), `change-completion` (replaced), `change-execution` (delivery handoff to the planner),
  `change-review` (ADDED "Change Review presides in the change's planner"); tasks 5.1–5.6.
- **Minimum sufficiency:** reuses the D2 return route, the D4 naming mechanism and the existing isolated-review call; removes
  `close-source --planner`, the abandonment command and the Round 9 sweep. Retained: one short live check D9-L, because the routing of a
  whole lifecycle stage changes in agent-facing instructions and unit tests cannot show agents following it. Its effects are of the same kind as
  D7's approved scratch effects and reuse D7's recovery limits.
- **Plan Review of the Update (context-integrated, `bounded`, Verification):** artifacts consistent; no remaining `close-source --planner`
  behaviour outside removal text; the abandonment waiver is retired with the command.
- **Checks:** `openspec validate --strict` valid; `git diff --check` clean; practice archive below.
- **Practice archive:** first run `specs-invalid` (new `change-execution` requirement over 500 characters); shortened in this Update; rerun
  `merge-conflict` on `.agents/skills/osgk-plan-review/SKILL.md` against `main` (reported only, as before).
- **Result:** stable. Next: fresh Change Execute for tasks 5.1–5.6; its delivery returns to this planner for Change Review round 3.

### Round 11 (from Change Review round 3): session titles and `main` merge

- **Owner (verbatim):** "ok accept. and i approve the merger. plese update the plan w the latest feedback." Interpreted with the open questions:
  Human Acceptance 1 including Finding 2b accepted; `main` merge approved; title change approved with its execution, as the question stated.
- **Change Update (`bounded`):** design D10 (titles by kind) and D11 (merge `main`), `governed-work` ADDED "Helper session titles name the
  session kind", tasks 6.1–6.4. Minimum sufficiency: unit tests only for titles; the merge is checked by the existing archive rehearsal.
- **Plan Review (context-integrated, `bounded`):** consistent; labels still decide closing; no new effects beyond the approved merge.
- **Result:** stable. Next: fresh Change Execute for tasks 6.1–6.4; its delivery returns here for Change Review round 4 of the old count (new count after owner direction: round 1).
