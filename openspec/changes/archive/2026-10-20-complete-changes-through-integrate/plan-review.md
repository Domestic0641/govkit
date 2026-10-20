# Plan Review: complete-changes-through-integrate

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in this session.
- **Placement:** branch `change/complete-changes-through-integrate`, trusted
  base `791b4317` (= `main`), checkpoint `b473bd23`, clean worktree.
- **Plan readiness:** status `isPlanningComplete: true`; strict validation
  passes; four artifacts and three delta specs present.
- **Archive rehearsal:** `--target-ref main` at `b473bd23`: `passed`, no
  whitespace findings.
- **Coverage / rigor:** `new`; Focused (changes the most-used completion
  route); isolated Stage 1.
- **Reviewer:** `paseo-session: contained (pi-reviewer)`, session
  `ba00721c`; requested and observed `claude-bridge/claude-opus-5-5` medium
  (role `plan-reviewer`, default tier); post-check completed; limitation:
  cannot detect pushes or writes outside the worktree. Result validated, no
  format problems; usable.

### Stage 2 assessment

| Finding | Assessment | Disposition | Correction class |
| --- | --- | --- | --- |
| 1. D2 net paths fail on a real completion (blocking) | Confirmed in `integrate.mjs:98-114`: every commit in `rev-list C ^B ^T` is scope-checked against its default-side parent, so archive deletions of `openspec/changes/<name>/**` exceed net paths. | Accepted, blocking | Plan correction within the confirmed outcome |
| 2. Accepted publish-after-cleanup order conflicts | Confirmed at `change-completion` "Balanced and always policies…"; the command publishes, reads back, then cleans. | Accepted | Spec delta within the confirmed outcome |
| 3. Leftover command worktree not handled | Confirmed: `recoverableWorktree` is returned on stop. | Accepted | Design/task correction |
| 4. Fixture does not prove the skill's path command | Valid; this is the riskiest part after Finding 1. | Accepted | Evidence correction |

Proposed corrections (route: Change Update -> Plan Review):

1. D2 paths become the union of: the net diff from `merge-base(T, C)`
   to **C**, plus each commit's diff in `git rev-list C ^B ^T` against
   the parent `integrate` uses (its default-side parent for a merge,
   otherwise its parent). The skill gives one exact command for this. The
   `default-branch-integration` ADDED requirement states what the command
   already checks, so it adds no new behavior.
2. Add a MODIFIED delta for "Balanced and always policies publish and
   reconcile the integrated result" with the publishing-route order (the
   command publishes, reads back, then cleans up; the local route keeps
   its order). Scope "Accepted lineage integrates locally" to the
   local-only route.
3. D1 and task 2.2: report `recoverableWorktree`. No retry until that
   worktree is released under the existing recovery or cleanup rules.
4. Automated Evidence 2 uses an archive-style lineage: a change directory
   created after **B** and moved by **C**. It computes paths with the
   skill's exact command.

Baseline check: the outcome and the three points are unchanged. The
corrections make point 1 work and remove nothing. Retained complexity is the
per-commit path union, which is needed because the command checks each
commit.

**Status:** awaiting owner confirmation of the corrections; plan not stable.

**Owner decision (2026-10-19):** "Yes, and please make sure to explain what
tests will be run, both synthetic but also live tests to prove that the
behavioral behaviors that we want are maintained and that the new behaviors
we want happen consistently." The four corrections were applied through
Change Update at `17f602ae`. The Evidence and Acceptance Plan now has
synthetic Evidence 1–4 (including a 5-run consistency loop) and Live
Evidence 1 (disposable real-repository clone, no push) and 2 (this change's
own completion through `./osgk integrate`).

## Round 2

### Preflight

- **Entry:** automatic, after Change Update. Checkpoint `17f602ae`, clean.
- **Readiness:** strict validation passes; planning complete.
- **Archive rehearsal:** `--target-ref main`: `passed`.
- **Coverage / rigor:** `bounded` (corrections to the round 1 findings, plus
  the owner-requested evidence); Verification; context-integrated Stage 1.

### Stage 1 (context-integrated)

- Finding 1: D2 now lists exactly the paths `verifyTopicHistory` checks (the
  net diff plus each `rev-list C ^B ^T` commit against its default-side or
  only parent). It names the archive deletion as the reason. The ADDED
  `default-branch-integration` requirement now describes only what the
  command already checks; the planned fixture is archive-style and uses the
  skill's command. Resolved.
- Finding 2: new MODIFIED "Balanced and always policies…" states the
  publish, read back, then clean up order. The kept scenario
  "Accepted lineage integrates locally" is scoped to the local-only route
  (renaming it was refused by validation, so the name is kept), and a
  publishing-route scenario was added. Resolved.
- Finding 3: D1, a new scenario and task 2.2 report `recoverableWorktree`
  and require no retry until it is released. Resolved.
- Finding 4: Automated Evidence 2 computes the paths with the skill's exact
  command. Resolved.
- No new defect found. Live Evidence 1 has no remote effect. Live Evidence
  2's real publication runs only at Change Complete, under its own approval.

### Stage 2

All findings are resolved, and no further items need a disposition. Labels
previewed: Automated Evidence 1–4, Live Evidence 1–2, Human Acceptance 1.

**Status:** stable at `17f602ae`. Plan stability grants no execution
authority.

## Round 3: owner feedback after failed completion

### Preflight

- **Entry:** human (owner feedback in `findings.md` § “Owner feedback after
  failed completion”). It follows Change Review round 2, Human Acceptance 1 and
  completion session `828d25b7`, which stopped before archive. The owner
  explicitly requested this fresh planner session at Opus 5.5 medium.
- **Placement:** branch `change/complete-changes-through-integrate`, base
  `1f19e891` (= `origin/main`), checkpoint `0c141df7`, clean.
- **Readiness:** `openspec status` reports all artifacts present. Strict
  validation passes.
- **Archive rehearsal:** `--target-ref origin/main` at `0c141df7` returned
  `passed`, with no whitespace findings and specCombination `passed`.
- **Coverage / rigor:** `effectively new` for D2's realization and the proof
  plan; `bounded` elsewhere. Focused. Context-integrated, as required for human
  entry.

### Stage 2 assessment

Earlier stability (round 2), Change Review and Human Acceptance 1 stay on
record as history. They do not approve corrected work. The outcome is not
complete: no archive or publication happened.

| # | Item | Assessment | Disposition | Class |
| --- | --- | --- | --- | --- |
| O1 | Executable Git algorithm is embedded in the skill | Confirmed. Skill step 12 has a ~20-line Bash path-union algorithm. A copy sits in `tests/default-branch-integration.test.mjs`, and a third version is `verifyTopicHistory` in `integrate.mjs`. They have already drifted: the shell picks the first default-side parent, but `integrate.mjs` picks the later of two default parents, and the shell accepts octopus merges that `integrate.mjs` rejects. Round 2 accepted D2's “one exact shell command” without challenging who should own it as executable code. | Accepted, blocking | Protected-meaning change (D2 realization, delta requirement) |
| O2 | Canonical instructions contradict each other | Confirmed. Operations `### Integrate accepted change checkpoints` still says “create and verify **M** locally” and “do not move it to the generic integrate command”. `### Clean integrated local state` still says to invoke cleanup separately after published completion. Accepted governed-work “The integration rule stays scoped to governed change integration” still limits the shared rule to Capture/Roadmap/install/upgrade with “Completion retains its own merge procedure”. No delta touches it, so archive would carry the contradiction into the accepted specs. The skill's `Resume after the real archive` integration wording does not name the route split. | Accepted, blocking | Correction within confirmed outcome (Documentation Plan, delta, tasks) |
| O3 | Proof gap and success claim | Confirmed. The proof covered commands and copied shell. Nothing checked that the canonical instruction owners agree, and the first real agent reading stopped on that conflict. “Acceptance-ready” and “supported” claims overstated what had been proven. | Accepted | Evidence-plan correction |

### Proposed corrections (await owner confirmation; route Change Update → Plan Review)

1. **D2 executable owner.** Move path selection into `integrate.mjs`: an
   exported `checkedTopicPaths(root, base, tip, target)` that returns the
   sorted union `verifyTopicHistory` checks (net diff from the unique merge
   base plus each `rev-list tip ^base ^target` commit against its
   default-side or only parent, with the same ambiguity and octopus refusals).
   `verifyTopicHistory` is rewritten to use it, so the check and the path list
   come from one function. Expose it as one read-only command,
   `./osgk integrate-paths --tip <C> --base <B> --expected-default <T> --json`,
   which prints `{schema, status, paths, reason}` and writes nothing.
   Integration behavior, result fields and existing `--path` validation stay
   unchanged. The skill replaces the Bash block with two short steps: run
   `integrate-paths` and stop on any non-`ok` status, then pass each returned
   path as `--path` to `./osgk integrate`. The test calls the command and
   drops its shell copy. Stated limit: on this route the paths come from the
   accepted lineage itself, so the command's scope check protects against
   lineage or tip changes and unexpected tree content, not against an
   over-broad delivery. The A/C rechecks, rehearsal and exact tip binding
   remain the safeguards for that.
2. **Instruction consistency.** The Documentation Plan and tasks add
   Operations `### Integrate accepted change checkpoints` (remove the local-M
   and “do not move” sentences and point the publishing route to `Integrate
   approved work directly`), `### Clean integrated local state` (scope separate
   cleanup to the local-only route; the publishing route records the embedded
   cleanup), and the skill's resume section (re-enter step 12's route
   selection). Add a governed-work MODIFIED delta for “The integration rule
   stays scoped to governed change integration” that includes Completion's
   publishing route. Roadmap item 5's older wording stays with Roadmap
   Develop.
3. **Proof.** Add Automated Evidence 2a: `integrate-paths` returns exactly the
   set `integrate` accepts on the archive lineage. It returns a non-`ok`
   status for an ambiguous parent, and dropping one returned path makes
   `integrate` stop on scope. Add Review Evidence 5, a recorded owner-
   instruction inventory: search terms, every hit in the skill, the Operations
   standard, installed docs and accepted specs plus synced deltas, and a
   disposition for each, with no unresolved contradiction. Add Live Evidence 1b:
   a fresh read-only agent session gets only the revised skill and linked
   standards. In a disposable clone it walks steps 10–13 to just before
   `./osgk integrate`, using the real `integrate-paths` output, and reports any
   conflicting or missing instruction. This is judgment evidence, not a test
   pass. Live Evidence 2 (the real completion) stays pending; the change is not
   successful until it happens. Human Acceptance 1 becomes historical; add
   Human Acceptance 2 for the corrected skill steps, helper and evidence.
4. **Tasks.** Reopen 2.1, 2.2 and 4.1–4.4. Add tasks for the helper and
   command, the Operations and resume edits, Evidence 2a/5 and Live 1b.
   Existing 1.x (spec-combination) and 3.1 (fixed choices) are preserved.

**Minimum-sufficiency check.** The three confirmed points are unchanged.
*Baseline:* keep the shell and fix only the prose (rejected: the drift already
exists, and the owner rejected code in prose). *Alternative:* let
`./osgk integrate` derive its own paths (rejected: other callers would lose
their independent approved-path check, and it changes the command's
contract). *Retained complexity:* one exported function that `integrate` uses
itself, plus one read-only subcommand. No new framework or conflict class,
and no safeguard is weakened.

**Owner follow-up and evidence correction.** The owner asked how to make sure
the old instructions are gone, that judgment-free logic moves fully into the
helper, and whether a real agent had ever tested completion. Answer recorded:
no agent had followed the Change Complete skill end to end before session
`828d25b7`. “Live Evidence 1” called the rehearsal script directly in a
disposable clone, and Automated Evidence 2 called `./osgk integrate` from test
code. Calling those “live” and calling the delivery “acceptance-ready” claimed
more than the proof showed. Additions proposed:

5. **Logic ownership table** in design D2. List every computation the old step
   12 asked the agent to perform and give each one a single owner. Anything a
   script can compute belongs to the helper. Only route selection, stop
   meaning and owner questions stay in the skill.
6. **One implementation.** `integrate` checks paths with the same function the
   new command reports from, and the test keeps no copy of that logic.
7. **Leftover search (Review Evidence 5).** A one-time recorded search of the
   skills, standards, docs, accepted specs, deltas and tests for the old
   algorithm tokens and the old rule wording. Every hit outside `integrate.mjs`
   gets a disposition. Change Review rechecks it. It is not a permanent test.
8. **Live Evidence 1b, option A.** A fresh agent completes a scratch change end
   to end, including `./osgk integrate`, against a throwaway GitHub
   repository, which is then deleted. It replaces the walk-through that
   stopped before integration.

**Owner decision (2026-10-19):** “Okay, I approve all of that. Please update
the plan and then move to execution through review and then back through
execution through GPT 6.1 low.” This confirms corrections 1–8, including
option A's creation and deletion of a throwaway GitHub repository. It also
approves the sequence Change Update → Plan Review → Change Execute → Change
Review → Execute remediation as needed, with execution sessions on GPT 6.1
low. Route: Change Update in this session, then Plan Review round 4.

## Round 4: recheck after the round 3 Change Update

### Preflight

- **Entry:** automatic, after Change Update in this session. Run base
  `0c141df7` (round 3 baseline). Plan checkpoint `74859fa7` (preceded by
  `e9c0d795`, an unreviewed intermediate commit from the same Update),
  clean. Default `origin/main` is still `1f19e891`.
- **Readiness:** planning complete; strict validation passes.
- **Archive rehearsal:** the first run at `e9c0d795` returned
  `specs-invalid` (the synced “Completion integrates through the shared
  command…” requirement was over 500 characters). Update shortened it without
  changing its meaning. At `74859fa7`: `passed`, no whitespace findings,
  specCombination `passed`.
- **Coverage / rigor:** `bounded`. It applies exactly the corrections the owner
  confirmed in round 3. Verification; context-integrated.

### Stage 1 (context-integrated)

- **O1 / items 1, 5, 6:** D2 now names `checkedTopicPaths` as the single
  path rule that `verifyTopicHistory` uses, with the read-only
  `./osgk integrate-paths`, its result shape, and a logic-ownership table in
  which the skill keeps only route, stop meaning and owner questions. The
  deltas require the skill to compute no Git paths. Task 2.1 removes the
  test's shell copy. Resolved.
- **O2 / item 2:** the Documentation Plan and task 2.4 cover all three
  Operations sections and the skill's resume section. A governed-work
  MODIFIED delta replaces “The integration rule stays scoped…”. Resolved.
- **O3 / items 3, 7, 8:** Automated Evidence 2a, Review Evidence 5 (recorded
  search with exact token lists) and Live Evidence 1b (fresh GPT 6.1 low agent,
  throwaway private GitHub repository under the same account as the real
  private remote, finite recovery, guaranteed deletion) are planned. Live
  Evidence 1 is relabelled as a script check. Human Acceptance 2 replaces 1
  for the corrected work. Resolved.
- Recovery terms for 1b: two setup retries, two agent reruns, then return to
  Plan Review; the real `main` and remote are never touched. Acceptable.
- `skip_specs` is absent and the deltas are coherent. Archive applicability
  passes through the rehearsal.
- The tasks carry D2's realization in the repository; a fresh executor needs
  no chat context.

### Stage 2

No new defect. Previewed labels: Automated Evidence 1, 2, 2a, 3, 4; Review
Evidence 5; Live Evidence 1 (script), 1b (agent) and 2 (pending until
completion); Human Acceptance 1 (historical) and 2 (pending).

**Status:** stable at `74859fa7`. The owner's round 3 decision approved the
sequence Execute → Change Review → Execute remediation on GPT 6.1 low. This
includes Live Evidence 1b's throwaway repository and fresh agent session with
the prompt in the proposal. It does not authorize Change Complete or Human
Acceptance 2.

## Round 5 — Execution Finding O4 (Live Evidence 1b setup)

### Preflight

- **Entry:** `human`, through the owner-approved Plan Review session launched
  at Execute stop `ff1cf2a3`; placement matched; tree clean.
- **Archive rehearsal** against `origin/main` (`1f19e891`) at `ff1cf2a3`:
  `passed`, no whitespace findings.
- **Coverage / rigor:** `bounded` (Live Evidence 1b setup and recovery
  terms only). Verification; context-integrated.

### Stage 1

O4 is a plan setup defect: Live Evidence 1b pushed a raw copy of the kit
source tree. `.openspec-kit/lib/pi-bundled-source.mjs` correctly admits only
the canonical source origin or a recognized installed consumer, so Pi refused
it (`source-checkout-identity-unqualified`). No Completion or helper defect is
shown. The supported route already exists: `scripts/osgk-release-bundle.mjs`
builds a local candidate without tagging or publishing (tag must match
`vX.Y.Z`, so `v2.4.0` is used as a local label), and
`osgk-updater.mjs install --candidate … --publish` installs that hash-bound
candidate into an empty throwaway repository, which avoids unmanaged
collisions. No new apparatus, test or guard change is needed.

### Stage 2

- **Disposition:** accepted; protected-plan correction. Owner approved:
  “approve and go back to execute.”
- **Correction applied (Change Update):** proposal Live Evidence 1b steps 1–4
  replaced by candidate build → empty throwaway repository → supported
  install → fixture → pre-launch trust and `installed-consumer` check →
  unchanged minimal-prompt agent; step 7 deletion also covers candidate files.
  Recovery now counts setup slips across build/install/fixture, and counts
  the two agent reruns from the first run on the corrected setup; changing
  the guard returns to Plan Review; real tags, releases, `main` and remote stay
  untouched. Task 4.6 references the corrected setup.
- **Minimality:** baseline is the existing installer plus guard; the only
  alternatives weaken or spoof the guard, which the plan forbids. Nothing else
  is added.
- **Preserved:** D2, Automated Evidence 1–4, Review Evidence 5, Live Evidence 1,
  Documentation Plan. **Unproven:** 4.6, Change Review, Human Acceptance 2,
  Live Evidence 2.
- **Risk:** build/install not yet run on this host; a failure there is a setup
  slip within the recovery limits.

**Status:** stable after correction. Owner direction authorizes return to
Change Execute for task 4.6 on the corrected setup. Effects still need the
launch-time approvals named in round 5 (throwaway repository create/publish/
delete, local candidate build/install, one agent launch). No Change Complete
or Human Acceptance 2 authority.

## Round 6: Execution Finding O5 (installer refuses generated setup files)

### Preflight

- **Entry:** `human`, through the owner-approved Plan Review session launched
  at Execute stop `38187d56`. Placement matched and the tree was clean.
- **Archive rehearsal** at `38187d56` against `origin/main` (`1f19e891`):
  `passed`, no whitespace findings. Strict validation: valid.
- **Coverage / rigor:** `bounded` (O5 only). Verification, context-integrated.

### Stage 1

O5 is confirmed from `evidence.md` (corrected-setup entry) and
`evidence/live-1b-corrected-setup/failure.json`. `scopeForPreparation` in
`.openspec-kit/bin/osgk-updater.mjs` approves `openspec/config.yaml` and the
generated workflow `SKILL.md` files for an install. It does not approve the
generated `.agents/skills/.openspec-target` file or the
`openspec/{specs,changes/archive}/.gitkeep` files that OpenSpec creates. As a
result, `commitPreparedWorktree` refuses them. The file is identical on this
branch and on `origin/main`, which means the defect is already in the released
installer and blocks every supported fresh install. It was not introduced by
this change and is not a Completion defect. The existing installer tests do
not run a real OpenSpec integration into an empty repository, so they miss it.

### Stage 2

- **Recommendation:** deliver the fix as a **separate prerequisite change**.
  Do not add it to this change. The installer is a separate capability with
  its own requirements, tests and release consequences, and every consumer of
  the current release is affected. Fixing it here would widen this change
  beyond Completion and put an installer fix behind this change's unrelated
  acceptance. The prerequisite fix should approve exactly these generated
  paths, keep refusing unrelated files, and add an empty-repository install
  test that runs a real integration.
- **Effect on this plan:** none to its protected meaning. Once the fix is on
  `main`, bring it into this branch through the normal governed route.
  Execute then reruns Live Evidence 1b unchanged from a fresh candidate build.
  The O5 attempt does not count against the agent-rerun allowance because no
  agent was launched.
- **Alternative (not recommended):** add the narrow fix here through Change
  Update. That needs owner approval to add the installer to this change's
  scope, a revised design, specs and tasks, and a Plan Review recheck.
- **Preserved:** minimal prompt and model, `installed-consumer` check,
  completion proof, recovery limits, no effects on real remotes, verified
  teardown, D2, and all earlier evidence. **Unproven:** 4.6, Change Review,
  Human Acceptance 2, Live Evidence 2.

**Status:** the plan is stable, but Execute is blocked on task 4.6 until the
installer prerequisite reaches `main`. This round edits no plan or installer
file, and grants no Execute, Human Acceptance 2 or Change Complete authority.

### Round 6 owner decision and Change Update

- **Owner decision:** "no fix it in this change". This overrides the
  separate-prerequisite recommendation and adds the installer correction to
  this change's scope.
- **Correction applied (Change Update):** design D5 (exact generated setup
  paths: `<root>/.openspec-target` for each derived skill root, plus the two
  OpenSpec `.gitkeep` files for install only, derived from the bundle and the
  action, never from actual output; `commitPreparedWorktree` and upgrade scope
  unchanged); a no-delta note in Specification impact (this conforms to the
  `toolkit-installation` requirement on exact generated outputs); a proposal
  Impact entry; Automated Evidence 6 (three synthetic cases plus one rerun of
  Automated Evidence 3); a Live Evidence 1b note (rebuild the candidate from
  the commit containing D5; O5 uses no retries or reruns); task 4.7, which
  must run before 4.6.
- **Minimality:** the baseline is the existing approval-set mechanism. The
  change adds three derived paths and one test group. The rejected
  alternatives would weaken the guard or skip the supported route.
- **Preserved:** everything listed in Stage 2 above.

## Round 7: recheck after the round 6 Change Update

- **Entry:** automatic return from Change Update in this session.
  **Coverage / rigor:** `bounded` (D5, Automated Evidence 6, task 4.7, the
  Live Evidence 1b note). Verification, context-integrated.
- **Stage 1:** D5 matches the O5 diagnostic paths exactly. The approval set
  stays independent of actual output, as the accepted requirement demands.
  Task 4.7 names the exact functions, cases and order, so a fresh executor can
  carry it out. No spec delta is needed, because the behavior is already
  required. The recovery terms stay finite and do not charge O5 against them.
- **Stage 2:** no new defect. **Status:** stable. Owner direction from the
  launch ("go back to execute") covers resuming Change Execute for 4.7 and
  then 4.6. The 4.6 effects keep their launch-time approvals. No Human
  Acceptance 2 or Change Complete authority.

## Round 8: owner minimum-sufficiency recheck

- **Owner input:** asked why the fix is needed and why it was missed, and
  asked for a minimum-sufficiency review. Then approved the recommended trim
  ("ok i approve").
- **Why it was missed:** the `unapproved-prepared-path` check entered in
  `efb24acd` (2026-10-16) and shipped in `v2.3.3`, tagged 2026-10-19. Its tests
  use fixtures with no OpenSpec integration, so the generated-path list is
  empty there. In Round 5 the review adopted the install route without running
  it, and accepted "build/install not yet run" as a risk instead of requiring
  a cheap local check.
- **Minimality:** the alternative of installing `v2.3.2` and then upgrading
  was rejected. It would be an untested workaround that tests upgrade rather
  than install, and it would leave fresh installs broken. D5 remains the
  smallest fix that keeps the guard.
- **Correction (Change Update):** Automated Evidence 6 drops the upgrade-scope
  case, which guarded no named risk, and keeps two cases. It adds a local
  install check with no remote, using the unpublished candidate and an empty
  local repository, which must pass before 4.6. Task 4.7 is updated to match.
- **Recheck (bounded, Verification, context-integrated):** consistent with D5.
  The local check adds no remote effect, and a failure stops before 4.6 with a
  route back to Plan Review. **Status:** stable. No Human Acceptance 2 or
  Change Complete authority.

## Round 9: Execution Finding O6 (Live 1b integrated, topic branch retained)

### Preflight

- **Entry:** `human`, through the owner-approved Plan Review session launched
  at Execute stop `26137ba3`. The owner asked whether the evidence is enough to
  support another live completion attempt. Placement matched and the tree was clean.
- **Archive rehearsal** at `26137ba3` against `origin/main` (`1f19e891`): the
  raw run returned `whitespace-failed` for CRLF line endings in the captured
  terminal output `evidence/d5-local-install/install-tty.log`. The file is
  immutable captured output, so the rerun used
  `--preserved-evidence` for that path and returned `passed`. Its
  `prospective-integration` check still reports the same preserved finding
  (status 2). This preserves the finding; it does not waive it or make the raw
  check clean. Strict validation: valid.
- **Coverage / rigor:** `bounded` (O6 and the Live Evidence 1b expected
  cleanup result only). Verification, context-integrated.

### Stage 1

The evidence confirms O6 (`evidence/live-1b-trusted-rerun/integration.json`).
`integrate` returned `integrated` with publication `verified`, and GitHub
`main` = M `8014380a` with parents T `7334707f` and C `92a3a40b`. Embedded
cleanup retained `change/completion-proof` because the local tip was C and the
remote topic tip was `e65309ed` (A2, the corrected fixture tip that was pushed
during setup). `.openspec-kit/lib/branch-cleanup.mjs:91` retains whenever both
tips exist and differ. This is an accepted safeguard. It worked correctly:
Completion publishes M, not C, to the topic branch, so the stale topic
checkpoint is expected to remain.

There is a second reason. The agent ran in a Paseo-held scratch worktree. The
Operations standard ("Both routes retain current/Paseo-held/unsafe state") and
the Completion skill ("Ordinary completion retains the Paseo workspace and
worktree") both require the local branch to be retained in that case.
`branch-cleanup.mjs:101` does this. So even if the tips had matched, the local
branch could not have been cleaned up.

Live Evidence 1b step 5, "the scratch branch is cleaned up", therefore
contradicts accepted behavior for the setup the plan itself requires (a Paseo
agent session on a topic branch that was published during setup). This is a
plan defect, not a Completion, helper or instruction defect. No in-scope
instruction correction can produce the expected result without weakening a
safeguard or adding an unlisted push.

**Is the evidence enough for another live attempt?** No. An unchanged rerun
would retain the branch again for the same reasons, so it would spend the last
agent rerun without resolving anything. The setup retry allowance is also
used up.

### Stage 2

- **Recommendation:** correct the expected result through Change Update. Do
  not rerun. Replace "the scratch branch is cleaned up" in Live Evidence 1b
  step 5 with: "the embedded `cleanup` result follows the accepted cleanup
  rules: it deletes nothing that is unsafe, divergent or Paseo-held, gives the
  reason for each retained branch, and the agent reports the retention
  accurately instead of claiming cleanup succeeded or deleting branches
  itself."
- **Evidence reuse:** the existing run (agent
  `ccfc176b-3268-4b83-bcb8-781d5d121cb9`, candidate built from `6b7079ae`)
  already meets the corrected expectation in full. It used the unchanged
  prompt and model, the installed consumer, rehearsal, archive,
  `integrate-paths` then `integrate`, publication read-back with the correct
  parents, no copied path algorithm, and an accurate retention report. Verified
  teardown is recorded. No helper or instruction file has changed since that
  run, so Execute can mark 4.6 done from the recorded evidence with no new
  live effect.
- **Alternatives rejected:** (a) publish C to the topic branch before
  `integrate`. This changes Completion's publication behavior, which is outside
  this change's scope, and the Paseo-held local branch would still be
  retained. (b) Run the agent outside Paseo. This changes the minimal-session
  setup, and the remote tip would still diverge. (c) Rerun unchanged. This
  cannot pass. (d) Weaken the cleanup guard. This is forbidden.
- **Minimality:** the baseline is the existing proof. The correction changes
  only the wording of one expected result and adds no tests, apparatus or
  effects.
- **Protected meaning:** this changes an Evidence Plan expectation, so the
  owner must confirm it before Change Update.
- **Preserved:** D2, D5, Automated Evidence 1–4 and 6, Review Evidence 5,
  Live Evidence 1, the local install check, Live 1b integration and
  publication proof, minimal prompt and model, installed-consumer check,
  recovery limits, and the exclusion of real remotes. **Unproven:** 4.6
  (pending correction), Change Review, Human Acceptance 2, Live Evidence 2.
  Live Evidence 2 at real Completion should expect the same retention
  behavior. The correction should note this in that record without changing
  its gate.

**Status:** not stable. This round recommends one protected-plan correction,
which waits for owner confirmation. No rerun, Execute, Human Acceptance 2 or
Change Complete authority.

### Round 9 owner decision and Change Update

- **Owner decision:** "All right, go ahead." This confirms the recommended
  correction.
- **Correction applied (Change Update):** proposal Live Evidence 1b step 5 now
  expects the embedded `cleanup` result to follow the accepted cleanup rules,
  with a reason for each retained branch and an accurate agent report, instead
  of "the scratch branch is cleaned up". Task 4.6 notes that the recorded
  `ccfc176b` run can satisfy it without a rerun, once Execute checks that run
  against corrected step 5 and records the check. Live Evidence 2 already
  reads "cleaned up, or retained with a reason", so it is unchanged.

## Round 10: recheck after the round 9 Change Update

- **Entry:** automatic return from Change Update in this session.
  **Coverage / rigor:** `bounded` (Live 1b step 5 and the task 4.6 note).
  Verification, context-integrated.
- **Stage 1:** the corrected expectation matches `branch-cleanup.mjs`, the
  Operations cleanup rules and the Completion skill. It is consistent with
  Live Evidence 2. It weakens no safeguard and adds no effect. The evidence
  reuse is valid: no helper or instruction file has changed since `6b7079ae`
  (the commits since then touch only change records and evidence). A fresh
  executor can complete 4.6 from repository-local records alone. Strict
  validation passed and `git diff --check` was clean. The round 9 archive
  rehearsal result still applies, because only change-local Markdown changed.
- **Stage 2:** no new defect. **Status:** stable. The owner's direction covers
  returning to Change Execute to close 4.6 from the recorded evidence, with no
  live effect. No Human Acceptance 2 or Change Complete authority.

## Round 11: Change Review round 3, Finding 5 (rehearsal run without the whitespace policy)

This is the first Plan Review round under a new count, started from Change
Review round 3.

### Preflight

- **Entry:** `human`, through the owner-approved handoff ("approve this.")
  from Change Review Finding 5 at `00ee570b`. Placement matched and the tree
  was clean. Default `main` = `1f19e891`, which is also the merge base.
- **Readiness:** OpenSpec 1.14.1 reports `isPlanningComplete: true`. Strict
  validation passes.
- **Archive rehearsal** at `00ee570b` against `main`: the raw run returns
  `whitespace-failed` for `evidence/d5-local-install/install-tty.log` only.
  Every finding is marked `"disposition":"blocking"`, with no other cue. With
  `--preserved-evidence` for that log, already qualified in round 9, the run
  returns `passed` and specCombination `passed`. The finding is preserved, not
  waived.
- **Coverage / rigor:** `bounded` (Finding 5 only). Verification,
  context-integrated, as required for human entry.

### Stage 1

Confirmed from the source:

- The Change Review skill never mentions the rehearsal or the whitespace
  policy. Step 7 links only Operations' archive-applicability protocol, whose
  step 5 allows a temporary-copy archive as extra evidence but does not link
  the whitespace policy. Plan Review step 2 and Change Complete step 5 do link
  it.
- Operations' `Apply bounded completion whitespace checks` step 1 already
  forbids trimming. Step 2 already requires recording paths and mappings. It
  does not say that later checks of the same change reuse that qualification.
- Accepted `plan-review` and `change-completion` requirements cover the
  policy. The accepted `change-review` requirement "Stage 1 invokes the
  archive-applicability protocol before acceptance readiness" does not.
- `checkTree` (`openspec-archive-rehearsal.mjs:128`) knows both `change` and
  `archivePath`, so it can flag blocking findings under the archived
  `evidence/` directory without guessing.

This defect existed before this change. It is a gap in Change Review and
Operations, not a Completion or D1–D5 defect. The owner directed that it be
corrected in this change, so a separate change is not recommended again.

### Stage 2

- **Disposition:** accepted. This is a protected-plan correction because it
  adds a fourth capability (`change-review`) and new helper output. It routes
  through Change Update only after the owner confirms it.
- **Change from Finding 5's recommendation:** put the policy link in
  Operations' archive-applicability protocol step 5, not in the Change Review
  skill. Change Review step 7 already loads that protocol, and the accepted
  requirement says to link the shared procedure rather than copy it. One owner
  then covers Change Review and any later caller.
- **Proposed corrections:**
  1. *Operations, archive-applicability step 5:* when a temporary-copy archive
     is run, use the rehearsal helper under `Apply bounded completion
     whitespace checks`.
  2. *Operations, whitespace policy step 1:* later checks of the same change
     reuse the preserved-evidence source paths recorded by earlier rounds
     (in `plan-review.md`, `findings.md` or `evidence.md`). The helper re-proves
     the bytes on every run. Requalify only when an evidence role changes.
  3. *Rehearsal helper (design D4 addendum):* in `checkTree`, a blocking
     finding whose path lies under `<archivePath>/evidence/` gets
     `hint: {kind: "preserved-evidence-candidate", sourcePath}`. The help text
     says the caller must qualify the role or correct the file. Status, exit
     code, dispositions and the fail-closed behavior are unchanged. The helper
     never qualifies anything itself.
  4. *Spec:* a `change-review` MODIFIED delta for "Stage 1 invokes the
     archive-applicability protocol before acceptance readiness". It keeps the
     existing text and scenario and adds one scenario: when Change Review runs
     the rehearsal, it applies the linked whitespace policy and reuses recorded
     preserved-evidence qualifications. The hint is additive diagnostic output
     that changes no decision, so it needs no delta. The design records this.
  5. *Proof:* one fixture in `tests/openspec-archive-rehearsal.test.mjs`
     (the hint appears for an unqualified evidence capture, does not appear
     outside `evidence/`, and status is unchanged). Rerun that file, then the
     full suite once, because the helper is shared by Plan Review and Change
     Complete. Add a recorded one-time search showing that every skill or
     standard that invokes the rehearsal links the policy. Run the bare command
     at the delivery checkpoint and record the hint on `install-tty.log`; also
     record the qualified run passing.
  6. *Tasks and Documentation Plan:* new tasks for items 1–5. The
     Documentation Plan adds the two Operations sections and the helper's
     `--help`. The Change Review skill is not edited.
- **Minimality:** the baseline is to do nothing and rely on Finding 4's
  correction, which was rejected because the same failure would recur. A
  skill-only edit was rejected because it misses callers that copy commands
  from evidence, as round 3 did. Retained complexity is one optional output
  field, two sentences of Operations text, one scenario and one fixture. There
  is no new status, gate or apparatus.
- **Preserved:** D1–D5 and their tests, Automated Evidence 1–4 and 6, Review
  Evidence 5, Live Evidence 1 and 1b (their claims do not depend on the new
  field), and the Documentation Plan. **Reopened:** Change Review (a new
  round), Human Acceptance 2 (pending). Live Evidence 2 stays gated at real
  Completion and will use the corrected helper.

**Status:** not stable. Waiting for owner confirmation of corrections 1–6,
then Change Update and a Plan Review recheck. This round edits no plan,
helper or standard, and grants no Execute, Human Acceptance 2 or Change
Complete authority.

### Round 11 owner discussion, decision and correction packet

- **Owner questions:** whether Completion already fixes cosmetic whitespace,
  whether Change Review could use the same code, and whether whitespace should
  be a review finding at all. Answer: Completion corrects supported whitespace
  only in files it writes, and never edits evidence; preserved evidence passes
  without a question; delivered files are not fixed by Completion and are
  caught by Execute's `git diff --check`. Reviews only identify; they never
  edit delivered files.
- **Owner decision:** "ok approve." This confirms corrections 1–6, with item 3
  revised as below.
- **Revised item 3 (replaces the evidence-only hint):** on a whitespace
  failure, `checkTree` labels each blocking finding with
  `hint.kind`. A finding under `<archivePath>/evidence/` is labelled
  `preserved-evidence-candidate`, with its `sourcePath`. A trailing-whitespace
  or terminal-blank-line finding in a synchronized spec under
  `openspec/specs/` whose line the existing `eligibleWhitespace` rules would
  correct is labelled `completion-correctable`. Every other finding has no
  label. Status, exit code, dispositions and fail-closed behavior are
  unchanged, and the helper edits nothing.
- **Added rule:** labelled findings are not review findings. Change Review
  and Plan Review record them in evidence and continue, with no edit proposal
  and no owner question. Only unlabelled findings count. In delivered files
  they return to Execute as an ordinary correction, not a possible plan
  change. Plan Review step 2 and the accepted `plan-review` rehearsal
  requirement therefore change too, so all reviews read the labels the same
  way.
- **Route:** Change Update in this session, then Plan Review round 12. After a
  stable round 12, offer a fresh Change Execute session; its delivery returns
  to Change Review. No Execute, Human Acceptance 2 or Change Complete
  authority is granted here.

## Round 12: recheck after the round 11 Change Update

- **Entry:** automatic return from Change Update in this session. Run base
  `98a50201`; Update checkpoint `3468969b`, clean. Default `main` is still
  `1f19e891`.
- **Readiness:** planning complete; strict validation passes; `git diff
  --check` clean.
- **Archive rehearsal** at `3468969b` against `main`, with
  `--preserved-evidence` for `evidence/d5-local-install/install-tty.log`
  (qualified in round 9): `passed`. One byte-identity proof, no other
  findings. specCombination `passed` for all five touched specs, including the
  new `change-review` and `plan-review`. Before the checkpoint, a working-tree
  run returned `specs-invalid` because the synced `plan-review` requirement
  was over 500 characters. Update removed one sentence that duplicated the new
  scenario, without changing meaning.
- **Coverage / rigor:** `bounded` (D6, two new deltas, Automated Evidence 7,
  Review Evidence 8, tasks 5.1–5.3, Documentation Plan entry). Verification,
  context-integrated.

### Stage 1

- D6 matches the owner-approved revised item 3 and the added rule. The
  `completion-correctable` label covers only synced specs and only the cases
  `eligibleWhitespace` already removes, which are the cases Operations lets
  Completion correct in its own output. Code, hard breaks, indentation and
  delivered files stay unlabelled. No status or exit code changes, so a caller
  that ignores labels still fails closed.
- Archive applicability (OpenSpec 1.14.1 Show): both MODIFIED requirements
  keep every accepted scenario. `change-review` adds two scenarios.
  `plan-review` narrows "Projected specs or archive are defective" to
  unlabelled whitespace findings and adds one scenario; the narrowing is the
  approved rule, not an omission. `skip_specs` is absent and the deltas are
  coherent.
- The Plan Review skill step 2 edit is a direct consequence of the approved
  rule. The Change Review skill is not edited, as approved.
- Tasks 5.1–5.3 name the exact functions, files, cases and evidence. A fresh
  executor needs no chat context. Proof is one test case, one full-suite run
  and one recorded search. Earlier evidence is reused with a stated reason.
  No new apparatus.

### Stage 2

No new defect. Previewed labels: Automated Evidence 1, 2, 2a, 3, 4, 6 and 7;
Review Evidence 5 and 8; Live Evidence 1 (script), 1b (agent) and 2 (pending
until completion); Human Acceptance 1 (historical) and 2 (pending, now
including D6).

**Status:** stable at `3468969b`. Next is a fresh Change Execute session for
tasks 5.1–5.3. Its delivery returns to Change Review for a new round. This
grants no Human Acceptance 2 or Change Complete authority.

### Round 12 owner question, decision and correction packet

- **Owner question:** how the fix will be tested in a realistic scenario,
  ideally recreating the exact earlier failure. Answer: Automated Evidence 7
  and Review Evidence 8 test the helper, not an agent reviewing. Proposed Live
  Evidence 3: a real agent replays Change Review round 3, with a baseline run,
  an after-fix run and a control run.
- **Owner decision:** "Approve and use gpt 6.1 for execution and deepseek v4.1
  for the live tests", then "Deepseek v4.1 flash". On this host that is
  `openrouter/~deepseek/deepseek-flash-latest`, the only Flash model listed.
  It is an alias, so each run records the model it reports. Execution sessions
  use Pi `openai-codex/gpt-6.1-sol`, low (as in round 3).
- **Realization change found while writing:** the baseline uses `974ba340`
  (the delivery Change Review round 3 reviewed), not `fc96895a`. At `fc96895a`,
  `findings.md` already describes the failure and the fix, so an agent could
  succeed by reading it. For the same reason, the after-fix and control runs
  restore the change's three record files to their `974ba340` content.
- **Correction:** proposal Live Evidence 3, Impact, Limitations and Human
  Acceptance 2; task 5.4. Route: Change Update in this session, then Plan
  Review round 13, the last round within the correction limit.

## Round 13: recheck after the round 12 Change Update

- **Entry:** automatic return from Change Update in this session. Update
  checkpoint `41d49ca4`, clean. Default `main` moved from `1f19e891` to
  `070746f9`. The new commits archive
  `autonomous-recovery-and-plan-scoped-effect-grants` and reconcile its
  roadmap.
- **Readiness:** planning complete; strict validation passes; `git diff
  --check` clean.
- **Archive rehearsal** at `41d49ca4` against `main` (`070746f9`), with
  `--preserved-evidence` for `evidence/d5-local-install/install-tty.log`:
  `passed`. One byte-identity proof, no other findings. specCombination
  `passed` for all five touched specs.
- **Moved default:** every requirement this change's deltas modify is
  byte-identical at `1f19e891` and `070746f9`, so no MODIFIED delta replaces
  newer accepted text. `main` changed `osgk-plan-review/SKILL.md` (hunks at
  about lines 297–460) and `osgk-change-review/SKILL.md`, but no whitespace,
  rehearsal or archive-applicability text. Task 5.2's step 2 sentence is
  unchanged on `main`. No overlap with the rehearsal helper, its test or the
  Operations sections D6 edits.
- **Coverage / rigor:** `bounded` (Live Evidence 3, task 5.4, Impact,
  Limitations, Human Acceptance 2). Verification, context-integrated.

### Stage 1

- Live Evidence 3 matches the owner approval: three local agent runs, the
  stated model `openrouter/~deepseek/deepseek-flash-latest` medium, and no
  remote effect. The baseline commit `974ba340` is the delivery Change Review
  round 3 reviewed (`evidence.md`, "Change Review round 3"). At that commit
  `findings.md` does not mention `install-tty`, and `plan-review.md` holds
  only the round 9 qualification. The replay therefore has the conditions that
  misled round 3, without the answer.
- The after-fix restore of three record files hides the failure record and
  keeps the delivered fix. The pass condition, control, recovery limits and
  cleanup are specific enough that a fresh executor needs no chat context.
- Each launch still needs owner approval of its direct `paseo run`. Task 5.4
  says so, and the alias risk is recorded as a limitation.

### Stage 2

No new defect. Previewed labels: Automated Evidence 1, 2, 2a, 3, 4, 6 and 7;
Review Evidence 5 and 8; Live Evidence 1 (script), 1b (agent), 2 (pending
until completion) and 3 (agent replay, pending); Human Acceptance 1
(historical) and 2 (pending).

**Status:** stable at `41d49ca4`. Round 13 is the last round within the
correction limit; another blocking result needs an owner decision. Next is a
fresh Change Execute session for tasks 5.1–5.4, on Pi `openai-codex/gpt-6.1-sol`
low (owner direction, round 12). It returns to Change Review for a new round.
No Human Acceptance 2 or Change Complete authority is granted.


## Round 14: owner-approved Live Evidence 3 setting correction

Entry: Execute plan-input → Stage 2 → Change Update at `70ea01b8`.
Owner's “Use high go” approves the exact requested correction beyond round
13's limit and the corrected baseline retry; it grants no acceptance or
completion authority. Scope is bounded: one model-setting sentence, no delta
or product meaning changes. Verification, context-integrated Stage 1.

Stage 1: proposal now requests supported high thinking for every case; alias,
prompt, verdicts, setup inputs, recovery and cleanup remain unchanged. Existing
18-task ledger is complete as a plan, with only execution task 5.4 pending.
The invalid prior launch is excluded, not scored. The corrected placement uses
explicit `--new-workspace local` because installed CLI source shows caller
workspace takes precedence over cwd unless new-workspace is explicit.
No new product test or broad suite rerun is justified by this setting-only
correction. Strict validation and diff check pass. Deltas remain unchanged;
round 13's scenario comparisons are preserved.

Archive rehearsal against `main` at `23688779` initially labels the newly
captured invalid-launch report as an evidence candidate. It is immutable
captured agent text, not editable instructions. Qualified it alongside the
round 9 install log; rerun returns `passed`. Source and destination blobs:
install log `eb7e421d9ba6e31b90f8c5abeafd67966aa21845`; invalid report
`ecb93acf392c21f8d485946bcc36538b3ad26260`. Both mappings are from active
change evidence to the corresponding actual archive evidence path, with
byte equality re-proved by the helper. No captured bytes were changed.

Stage 2: no new plan defect; corrected protocol stable at `70ea01b8`.
Resume existing task 5.4 execution authority, including the owner's explicit
high-setting baseline retry approval. Remaining case launches still require
separate approval. Earlier proof is preserved; only the invalid baseline is
excluded. No Human Acceptance or Change Complete authority.
Same-context rewrite: lead with correction/approval, separate observed setup
failure from behavior verdicts, retain all fixed protocol conditions.
