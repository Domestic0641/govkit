# Plan Review

## Round 1

- **Entry:** automatic, from Change Initiate.
- **Baseline:** `change/discontinue-advisory-issue-transport@10da58a12256ad0526599fc6b69a00aefa3a39a7`
  (base `25154c6b`, worktree clean).
- **Complete-plan readiness:** `isPlanningComplete: true`; strict validation
  passed.
- **Practice archive:** `passed` against `main` at `25154c6b`; no paths, no
  whitespace findings.
- **Coverage / rigor:** `new` / Focused. Isolated read-only Stage 1.
- **Reviewer:** `pi-reviewer`, `claude-bridge/claude-opus-5-5` / `medium`
  (model role `plan-reviewer`, default tier, `ask-on-escalation`), session
  `d6d77bd7-82c4-47de-8342-3d8f8841cf8b`. Requested and observed pair match;
  result usable.

### Stage 1 result

Seven findings:

1. The governed-work requirement "Body replacement stops when concurrent
   editing is credible" is Issue-only but was not removed.
2. governed-review "Summary and packet share one finding set and publication
   grants no authority" keeps publication meaning. The new governed-review
   ADDED requirement mostly repeats the existing Executive Summary
   requirement.
3. Missed live references: `documentation.md:200`; the credential scenario in
   "External advisors inspect remote checkpoints with transport-only
   credentials". The planned sweep pattern was too narrow, and its spec target
   was undefined. Impact paths were wrong and omitted `osgk-change-update`.
   The External Advisory intro has no Issue wording to remove.
4. The Evidence and Acceptance Plan was in `design.md` with shorthand labels
   and no Human Acceptance decision.
5. The legacy-Issue check could not find unreferenced unconsumed returns. It
   did not classify Issues, define search formats, or record an observation
   time.
6. The primary-scenario proof used an archived packet that would fail
   applicability, so it could not show complete receipt.
7. A REMOVED reason named a requirement the same delta removes.

Reviewer limitations: no validation or `gh` runs; source session not
inspected; not every non-Issue-worded passage was read.

### Stage 2

The presiding agent checked each finding against the cited files. Findings
1–3 and 7 were confirmed directly. A wider keyword sweep found no further
affected requirements; outbound checkpoint-publication requirements are out of
scope and unchanged. Findings 4–6 were confirmed against
`planning-and-exploration.md` § Complete a governed plan and
`external-advisory.md` § Receive returned advisory work.

| Finding | Disposition | Correction |
| --- | --- | --- |
| 1 | Accepted | REMOVED entry added; counts updated to 17. |
| 2 | Accepted | Executive Summary requirement MODIFIED to forbid duplicating the owner briefing; the redundant ADDED requirement dropped; "share one finding set" replaced without publication wording. |
| 3 | Accepted | `documentation.md` added to Impact and the realization table. Credential scenario MODIFIED. Automated Evidence 1 widened, with a defined spec target. Impact paths corrected and `osgk-change-update` listed. Intro instruction corrected to the Authority boundary sentence. |
| 4 | Accepted | Evidence and Acceptance Plan moved to `proposal.md` with full labels; Human Acceptance 1 added for the pasted-packet journey. No owner answer is recorded or inferred. |
| 5 | Accepted | D3 rewritten: read-only title and body classification, active-target comparison, `#N` / `/issues/N` / comment-ID search, observation time. Reading Issues changes nothing, so it stays within the owner's "leave untouched" decision. |
| 6 | Accepted | Automated Evidence 4 uses a Change Review Stage 1 packet for this change at the delivery checkpoint and defines complete receipt. |
| 7 | Accepted | Reason now names "External advisory work is reusable prior work" and "Packet receipt establishes no lifecycle entry or authority". |

All corrections keep the confirmed meaning: manual-only advisory return,
legacy Issues untouched, plan-only scope. They were routed to Change Update in
this session.

## Round 2

- **Entry:** Change Update return.
- **Coverage / rigor:** `bounded` / Focused, run in this session. The
  corrections are the seven listed fixes. None reframes the plan.
- **Checks:** strict validation passed; practice archive `passed` against
  `main`; `git diff --check` clean.
- **Stage 1:** each Round 1 correction is present in the artifacts. The deltas
  reconcile with the accepted owners: every removed or replaced requirement
  exists, and the replacements keep the unaffected scenarios word for word,
  generated from the accepted text. Proposal counts match the delta (governed-work: 3
  added, 4 modified, 19 removed including the 2 replaced; governed-review: 1
  added, 1 modified, 2 removed). No new defect found.
- **Stage 2:** no item needs disposition.

### Acceptance preview

- Automated Evidence 1–4: planned and assessable by Change Review from
  `evidence.md`.
- Human Acceptance 1: owner confirmation of the pasted-packet journey at Change
  Review; not yet given.

**Result:** stable. The owner's approval was plan-only, so Change Execute is
not started.

## Round 3

- **Entry:** owner direction on the stable plan: "just remove all the issues.
  dont bother rveivewing htem. approve." then "delete them." when asked to
  choose between closing and deleting.
- **Stage 2:** this changes protected meaning (Issues were to be left
  untouched and reviewed read-only), and the owner confirmed it directly,
  including irreversibility. Accepted. Routed to Change Update in this
  session: D3 now deletes the 30 listed open Issues without review; the
  read-only check, its task and its evidence are replaced by a deletion task
  and Automated Evidence 2; non-goals and risks updated; the spec scenario
  "Legacy return Issues are left unchanged" becomes "Former return Issues
  carry no obligation". Viewer permission on the repository is `ADMIN`, so
  deletion is possible.
- **Coverage / rigor:** `bounded` / Focused, in this session. Strict
  validation and the practice archive pass; no other defect found.
- **Result:** stable. The owner approved Change Execute.

## Round 4 — Change Execute escalation

- **Entry:** automatic, from Change Execute escalation (`evidence.md`
  § Execute escalation to Plan Review Stage 2), owner-approved handoff.
  Execute escalation; not counted toward the round limit.
- **Baseline:** `change/discontinue-advisory-issue-transport@1c333948d2f8b9141676c009cd38c6d854387aa5`.
  Reviewed base `aeb17c6a`. Partial recovery checkpoint `d5243987`. Worktree
  clean. Tasks 2.1–3.2, 5.1 and 5.4 are done; 4.1, 5.2 and 5.3 remain.
- **Coverage / rigor:** `bounded` / Verification, in this session.
- **Blockers:** both are genuinely new. Neither appears in rounds 1–3 or in an
  earlier escalation. Each is at correction cycle 1 of 2.

| Blocker | Assessment | Disposition |
| --- | --- | --- |
| 1. No `## Effect envelope`, so D3 deletion (task 4.1) and the AE4 proof session (task 5.3) have no grant | The owner confirmed both effects in the plan: D3 names the 30 Issues and accepts irreversible loss (round 3). AE4 and task 5.3 name the fresh session. The record was misplaced; no meaning was missing. | Accepted, within protected meaning. Change Update adds `## Effect envelope` entries 1–2. They mirror D3 exactly and keep its list, its no-review direction, its failure rule and its irreversibility disclosure. Entry 2 is limited to the confirmed proof session. No new owner confirmation is needed, and the deletion approval is not asked for again. |
| 2. Pinned `@earendil-works/pi-coding-agent@0.84.4` is not installed, so 1 of 310 tests fails to load | AE3 is a confirmed obligation. It requires the full suite, and the suite needs the project's own declared devDependency. This is environment readiness for a confirmed obligation and adds no new outcome. The install is local, git-ignored and reversible. | Accepted, within protected meaning. Envelope entry 3 adds a project-local install with limits and stops. Task 5.5 checks readiness before task 5.2. The 307 passing and 2 skipped results are reused; the full suite is rerun after the install. |

- **Practice archive:** `passed` against `main` (`25154c6b`), no paths. The 12 trailing-whitespace findings are labelled preserved bytes in `evidence/full-tests.log` (raw check not clean; not waived). Strict validation and `git diff --check` pass.
- **Result:** stable after Change Update. Execution authority is the owner's
  round 3 approval. Change Execute resumes at tasks 5.5, 4.1, 5.2 and 5.3.

## Round 5 — Change Execute escalation (AE4 admission conflict)

- **Entry:** automatic, from Change Execute escalation (`evidence.md`
  § Execute escalation — AE4 admission conflict), owner-approved handoff.
  Not counted toward the round limit.
- **Baseline:** `change/discontinue-advisory-issue-transport@c8b98edec7475ee408daf372a29955ad16f0429c`,
  clean. Tasks 10/11 done; only 5.3 remains. Strict validation passes;
  practice archive `passed` against `main` (`25154c6b`) with the same 12
  preserved log-whitespace findings (not waived).
- **Coverage / rigor:** `bounded` / Verification, in this session.
- **Blocker:** genuinely new (not in rounds 1–4 or the earlier escalation);
  cycle 1 of 2. Not a safety escalation.

| Item | Assessment | Disposition |
| --- | --- | --- |
| AE4 needs a fresh session to qualify Change Review, but Change Review admits only completed delivery, and task 5.3 (AE4) is part of delivery | The plan is contradictory. No correction to tasks alone can fix it: any faithful route either moves the proof into Change Review or changes entry 2 of the effect envelope. | Owner decision required (protected meaning: effect envelope / evidence timing). |
| No approved work-launch task text or model/thinking pair for the proof session | This approval is real but secondary. It goes away if the proof session becomes the normal Change Review launch. | Folded into the decision above. |

**Options**

1. **Recommended: make the real Change Review session the AE4 proof session.**
   Task 5.3 becomes: Execute writes the Change Review Stage 1 packet for this
   change at the delivery checkpoint, with at least one finding, and pastes it
   as the input to the normal Execute → Change Review handoff. AE4 is then
   observed and recorded in `evidence.md` by that Change Review session:
   session ID, workflow qualification, applicability check, Stage 2
   disposition of each finding, and no Issue step. Envelope entry 2 is
   replaced, not widened in cost: there is no separate throwaway session, and
   the session has Change Review's normal record writes instead of
   evidence-only writes. Still no Issue access, push or publication. AE4 stays
   pending until it is observed, and Human Acceptance 1 is unchanged.
2. **Keep a separate throwaway proof session, launched only after Change
   Review admits delivery,** with AE4 recorded as pending at handoff. This
   costs an extra session and needs its own approved task text and
   model/thinking pair.

Preserved: all 30 deletions (AE2), the full-suite and rehearsal evidence
(AE3, checkpoint `9a2f348d`), AE1 and the HA1 preview. None is repeated.

**Owner decision:** "approve option 1".

**Change Update (this session):** proposal AE4 now names the Change Review
session started by the normal handoff as the observing session, pending at
handoff. Design envelope entry 2 is replaced by the option 1 terms: no separate
session; Change Review's normal record writes; no Issue access, push or
publication; one relaunch; 60 minutes; same stops. Task 5.3 now writes and
saves the packet, pastes it into the handoff, and records AE4 as pending.
Specs, other evidence, HA1 and deletions are unchanged.

**Plan Review re-entry:** `bounded` / Verification. Minimum-sufficiency check:
this removes one paid session and one launch approval, and keeps the same
evidence obligation. No added complexity. Strict validation and
`git diff --check` pass.

**Practice archive:** `passed` at `8e5a32c2` against `main`; the 12 preserved log-whitespace findings are unchanged.

**Launch fix (same cycle):** Change Review normally stays in the Execute
session, so design entry 2 and task 5.3 now name the explicit fresh-session
launch the owner approved, with the packet as its feedback file.

**Result:** stable. Execution authority: the round 3 approval plus "approve option 1". Change Execute resumes at task 5.3 only.
