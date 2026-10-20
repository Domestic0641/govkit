# Plan Review Stage 1: autonomous-recovery-and-plan-scoped-effect-grants

**Target / checkpoint:** `change/autonomous-recovery-and-plan-scoped-effect-grants@09d64913fe226165af7edbaa583073b8d63fb6bf`, files under `openspec/changes/autonomous-recovery-and-plan-scoped-effect-grants/`.

**Mode:** isolated, read-only and advisory. This review records no dispositions, routes nothing and writes nothing. No human Feedback Items were supplied, so every item below is a Stage 1 Review Finding. None of them supplies or preserves any permission; each only exposes a defect for Stage 2.

**Overall:** The direction serves the owner's objective. The effect envelope and the environment-readiness rule are a reasonable minimum. However, several material defects mean the plan, as written, would not reliably produce the outcome it claims ("after confirmation, the owner hears only from Plan Review"). In places it would also weaken safeguards that are already accepted.

---

## Review Finding 1: A cap of 2 corrections now applies to ordinary local fix loops, against the recovery standard

- **Claim:** Decision 3 rewrites Execute step 4 so that any failed attempt gets "up to 2 corrections in one recovery sequence". This covers ordinary implementation, test and build failures. The recovery standard says "Cheap, fast local loops need no numeric allowance" and that "a failure that moves further … is recovery progress". The plan never defines what a "recovery sequence" is, and never says whether progress starts a new one. The proposal says it removed "a second recovery rulebook", but this cap is one.
- **Effect:** A normal build–check–fix loop that keeps making progress could hit the cap and escalate to Plan Review. That creates more interruptions, the opposite of the objective. It also takes the owner's "2 retries" wording more literally than the owner's own direction, which says the retries "follow the recovery rules".
- **Affected surfaces:**
  - Decision 3, step 4
  - `specs/change-execution`: "Execute recovers within the envelope before escalating" and "Execute stops recovery early"
  - `recovery.md` § Limit retries
  - the existing "Ordinary defect" bullet in step 2
- **Evidence:** `recovery.md` lines 72–98; design Decision 3; current `osgk-change-execute/SKILL.md:158`.
- **Confidence:** High.
- **Suggested remedy:** Tie the numeric allowance to the recovery standard's existing scope: runs that are live, paid, external, shared or long, plus envelope effects. For local loops, keep the standard's progress and stop rules. Define a recovery sequence, and say that progress starts a new one.

## Review Finding 2: Nothing bounds the Execute ↔ Plan Review loop

- **Claim:** Each time Execute escalates, a fresh Plan Review starts with "up to 2 correction cycles". Plan Review then restarts Execute, and Execute gets 2 more corrections. Nothing limits the number of escalations per change. Nothing stops the loop when the same failure comes back after a Plan Review correction. Nothing says whether escalation cycles share the two-cycle count already in `plan-review.md`. The MODIFIED "Plan corrections are limited to two cycles" requirement is word-for-word the same as the accepted text (see Finding 9), so it settles none of this.
- **Effect:** Two outcomes are possible. The loop could run with no owner involvement and no limit, spending resources inside the envelope. Or, if the cycle counts are shared, Plan Review could stop early, which brings pattern 5 back.
- **Affected surfaces:** Decisions 3 and 4; `specs/plan-review` (two-cycle and justified-cycle requirements); `specs/change-execution` (escalation requirement).
- **Evidence:** design Decision 4 escalation-intake bullet; the plan-review delta compared with `openspec/specs/plan-review/spec.md:705-711`.
- **Confidence:** High.
- **Suggested remedy:** Add a rule that crosses both workflows. A failure that comes back after a Plan Review correction ends the autonomous loop and goes to the owner. State whether escalation cycles count toward the existing two-cycle limit or have their own count.

## Review Finding 3: The model-role change mostly won't move Plan Review to medium, and the Change Update mapping does nothing

- **Claim:** Decision 5 maps `osgk-plan-review` to plan-reviewer and `osgk-change-update` to planner. Two accepted rules limit that:
  - Plan Review after Initiate or Change Update "continues in the producing session" (`harness-workspaces.md:317`). Model roles only apply to fresh launches. So the most common path, Initiate → Plan Review and its correction cycles, stays on the planner's low setting.
  - The helper refuses `osgk-change-update` as an entry (`paseo.mjs` ENTRIES; governed-work requirement "Change Update stays in the confirming session"). The new mapping is never read. In practice Change Update runs in whichever session confirmed the correction.
- **Effect:** The proposal's motivation was that DAGSTR "ran Plan Review on that weaker setting", and the support data shows `claude-opus-5-5/low` on Plan Review returns. That outcome is largely unchanged. The governed-work ADDED requirement and the new test assertion would describe configuration that the default path never uses.
- **Affected surfaces:** Decision 5; `specs/governed-work`; proposal § What Changes item 6; the owner objective "Plan Review on Opus 5.5 medium".
- **Evidence:** `.openspec-kit/lib/session-handoff/paseo.mjs:13-14`; `openspec/specs/governed-work/spec.md:7107-7117`; `harness-workspaces.md:317-320`.
- **Confidence:** High.
- **Suggested remedy:** Tell the owner about the gap and choose one of two routes, since either may change protected meaning:
  - make Plan Review a fresh plan-reviewer launch after Initiate and Update, which changes session placement; or
  - narrow the claim, and drop or label the `osgk-change-update` mapping.

## Review Finding 4: The `always-ask` setting blocks automatic launches, and the plan doesn't say so

- **Claim:** The plan says no helper change is needed and that `--approval-source plan-confirmation` carries the authority. But `selectPair` returns `launch-confirmation-required` for any default-tier launch under `always-ask` unless the source is `launch-statement-yes`. A missing or unknown setting also counts as `always-ask`. Accepted governed-work rules also require asking for the launch "yes" under `always-ask`.
- **Effect:** In a project using `always-ask`, Execute → Plan Review and Plan Review → Execute still stop for the owner. The plan neither handles this nor documents it as intended. Behaviour then depends on the project's overlay, which this review could not inspect (for example DAGSTR's).
- **Affected surfaces:**
  - Decisions 3 and 4 (launch steps)
  - `harness-workspaces.md` Model roles table
  - proposal § Non-goals (the helper-code claim)
  - Automated Evidence 2: the replay should classify entries under each `launch-approval` setting
- **Evidence:** `.openspec-kit/lib/session-handoff/profiles.mjs:80-83`; `harness-workspaces.md:262-271`; `openspec/specs/governed-work/spec.md` "A governed session transition is not a control return".
- **Confidence:** High.
- **Suggested remedy:** State that `always-ask` deliberately keeps the launch question, as the owner's own setting, or choose another treatment. Either way, record the limitation in the proposal and the replay.

## Review Finding 5: The Change Review → Plan Review route still offers a session instead of starting it, and several accepted spec owners are left out

- **Claim:** Decision 4 rewords two route sentences in `harness-workspaces.md`. It leaves line 327 alone: "…checkpoint the review records and offer a fresh planner session". So the Change Review plan-change route still asks the owner. Several accepted requirements still describe offers or owner requests, yet are neither modified nor listed as checked in Decision 6:
  - governed-work: "Plan-changing feedback during Change Execute" ("a fresh Change Execute session is offered")
  - governed-work: "Change Review after Execute moves to a planner session only for plan changes" ("offer a fresh Change Execute session")
  - plan-review spec around line 1721
  - change-review spec around line 858
  - change-execution: "Execution neither stretches tasks nor fragments new-authority requests" and "Learning invalidates the plan" ("requests only the approval required")
  - change-execution: "Execute imposes no Paseo health gate or agent orchestration" ("automatically transfer a conversation")

  Decision 6 says `change-review` and `governed-review` are unchanged.
- **Effect:** The accepted specs would contradict the new rule that Execute never asks the owner. One route that brings the owner back would remain. The words "planner session" would also be wrong once Plan Review maps to plan-reviewer.
- **Affected surfaces:** Decision 4; Decision 6; `specs/governed-work`, `specs/change-execution`, `specs/plan-review`; possibly a `change-review` delta; `review-and-response.md:612`.
- **Evidence:** `harness-workspaces.md:322-334`; `openspec/specs/governed-work/spec.md:7089-7150`; `openspec/specs/change-execution/spec.md:588-595, 1073-1078`.
- **Confidence:** High.
- **Suggested remedy:** Widen the deltas, or record a compatibility reason, for each of these owners. Change line 327 too, and replace "planner session" with role-neutral wording.

## Review Finding 6: Replacing step 4 deletes accepted reassessment text the design calls compatible

- **Claim:** The new step 4 drops several sentences:
  - "When a correction does not move the problem forward, or you are unsure of the diagnosis, reassess before another attempt. State the required result, what the attempts established, and the simplest faithful in-scope alternative"
  - "This is not independent review and launches no other agent"

  The accepted requirement "Stalled methods are reassessed in the same context" depends on this text. Decision 6 says that requirement stays compatible, but its skill text would disappear.
- **Affected surfaces:** Decision 3 step 4; `specs/change-execution` (unchanged owner).
- **Evidence:** `osgk-change-execute/SKILL.md:192-201`; `openspec/specs/change-execution/spec.md:1121-1143`.
- **Confidence:** High.
- **Suggested remedy:** Keep the reassessment sentences in step 4. Say that same-context reassessment launches no agent, and that only escalation launches Plan Review.

## Review Finding 7: Safety, privacy and containment failures now reach the owner later, through an agent

- **Claim:** `recovery.md` would send "privacy, permission, safety or containment fails" along "the workflow's route". For Execute, that means a fresh Plan Review session, which then decides whether to involve the owner. The design's risk section doesn't cover the extra delay or the agent filter for active containment or privacy incidents.
- **Effect:** Owner notice of a live safety, containment or production incident is delayed and filtered through an agent. That is new risk, and the stated objective (fewer routine interruptions) does not require it.
- **Affected surfaces:** Decision 3 edits to `recovery.md` and the Execute stop rules; design § Risks.
- **Evidence:** `recovery.md:94-98`; design Decision 3.
- **Confidence:** Medium–high.
- **Suggested remedy:** Exclude privacy, safety, containment and permission failures from the automatic route so they still go directly to the owner, or justify the change explicitly and get the owner's confirmation.

## Review Finding 8: This change's own replay task falls outside its own envelope

- **Claim:** The design says the envelope is "Local delivery only … inside this repository's worktree". But Automated Evidence 2 has Execute read owner replies "from the source session logs on this VPS". Those are `~/.pi/agent/sessions`, outside the worktree, and they include another project (DAGSTR). The support JSON removed owner replies on purpose. Under the change's own Decision 1, private-data effects must be named individually.
- **Effect:** Execute would either stop on its own plan or quietly read private data outside its grant. The second outcome is the failure the change is meant to prevent.
- **Affected surfaces:** design § Effect envelope; § Evidence design; task 7.2.
- **Evidence:** design § Evidence design and § Effect envelope.
- **Confidence:** High.
- **Suggested remedy:** Either name this private-data read as its own envelope entry, with owner confirmation, or classify the entries without owner replies and state that limitation.

## Review Finding 9: Spec deltas are a no-op, carry misleading titles, or define "test method" loosely

- **Claim:**
  - The MODIFIED "Plan corrections are limited to two cycles without recursive review" is identical to the accepted text, so it changes nothing. Decision 6 says it modifies the "two-cycle limit".
  - The MODIFIED "Corrections beyond the approved result stop for an owner decision" keeps a title that now contradicts its body, which escalates to Plan Review.
  - The plan-review delta keeps "Manual review has no correction authority". That conflicts with the new rule that "the confirmed plan SHALL be that authority" for corrections that preserve meaning.
  - Decision 4 and the ADDED "In-envelope plan mechanics" requirement treat "test method" as preserving meaning. They lack Execute's qualifier "when the replacement proves the same obligation". Plan Review could therefore weaken approved proof without the owner.
- **Affected surfaces:** `specs/plan-review`, `specs/change-execution`, Decision 4.
- **Evidence:** delta text compared with `openspec/specs/plan-review/spec.md:705-723, 959-976` and `openspec/specs/change-execution/spec.md:597-607`.
- **Confidence:** High for the no-op and the qualifier; medium for the manual-review conflict.
- **Suggested remedy:**
  - remove or actually change the no-op MODIFIED requirement;
  - rename the requirement whose title is now wrong (RENAMED);
  - say whether owner-requested manual reviews still need separate correction authority;
  - add "proves the same obligation" to the test-method clause.

## Review Finding 10: The owner may not have confirmed the "name sensitive effects individually" rule

- **Claim:** The owner's objective says plans grant "tests, Windows host and production effects broadly". The rule that production, destructive, private-data and permission effects must be named individually, and that Plan Review blocks them otherwise, appears only in the design and specs. Proposal § What Changes item 1, which is the text the owner answered "approve." to, doesn't mention it.
- **Effect:** The rule is a reasonable safeguard, but it narrows a stated owner preference and is protected planning meaning. The record doesn't show the owner saw it.
- **Affected surfaces:** proposal § What Changes; § Origin and planning authority; Decision 1.
- **Evidence:** proposal § Origin (owner objective) compared with design Decision 1.
- **Confidence:** Medium. The planning conversation itself could not be inspected.
- **Suggested remedy:** Bring the rule into the proposal's protected meaning and confirm that the owner accepted it.

## Review Finding 11: The committed extraction script doesn't reproduce the committed data

- **Claim:** `discovery-extract.py` writes an `owner` field to `/tmp/osgk-discovery/returns.json`. The committed JSON has no `owner` field. The redaction step isn't recorded, so the support data can't be regenerated from the committed script.
- **Affected surfaces:** `support/`; proposal § Why provenance.
- **Confidence:** High.
- **Severity:** Low–moderate; it affects provenance only.
- **Suggested remedy:** Record the redaction step, or have the script drop the field.

---

## Limitations

- I did not see the 3b change, `proportional-fresh-context-review-routing`. It is not in this worktree's `openspec/changes/`. I could not assess its text, its conflicts, or the remapping that tasks 1.1–1.2 require.
- I could not inspect the source Pi session `01a154a7-…`, so I could not verify the owner's exact confirmation words or what was presented at confirmation (relevant to Finding 10).
- I could not inspect the DAGSTR ETL project or any `.osgk/model-roles.yaml` overlay, so the real `launch-approval` settings behind Finding 4 are unknown.
- I did not run `openspec validate --strict`, `./osgk-test`, link checks or the extraction script, because this review is read-only.
- I did not check whether the 173 entries match the per-pattern counts in proposal § Why. I only sampled the JSON's structure.
- I did not read `planning-and-exploration.md`, `workflow-rules.md`, `review-and-response.md`, the full plan-review and initiate skills, or every accepted spec line by line. Further affected owners beyond those cited are possible.
- I did not check the host instruction file `~/.pi/agent/AGENTS.md`, which is a non-goal.