# Evidence

Stable labels follow the proposal's Evidence and Acceptance Plan.

## Execution notes

- Execution began at plan checkpoint `db9fce7c`. `openspec doctor --json`: healthy, no warnings (OpenSpec 1.14.1).
- Calling planner naming (D4): a planner that starts a fresh planner (Change Update, owner-requested Plan Review) is still running while it
  composes the packet, so the "idle at lookup" filter would never name it. The caller is named whatever its status (as the executor source
  always was; `close-source` waits for idle); every other previous planner is named only if idle. This keeps D4's rule that a busy planner
  the owner may be using stays open.
- Early placement (D2): when an executor starts `osgk-plan-review`, placement checks run before admission, so a worktree mismatch refuses
  before any lookup. Launches from any other source keep the old order unless this early check applies (same agent id present and no
  `--fresh-planner`); both orders report the same placement refusals.

## Tasks 1.1–1.7 and 2.1–2.2 — helper code and unit tests (Automated Evidence 1 and 2)

- **Claim:** labels, label lookup, return route, fallbacks, previous-planner closing, label-based `close-source`, `close-source --planner`, `mark-planner`.
- **Command:** `node --test tests/session-handoff.test.mjs`
- **Result:** 63 pass, 0 fail (was 53; the old title-based close tests were rewritten with `#<n> <workflow> [<marker>]` titles and label listings).
- **Mutation check:** removing the idle check, and removing the executor-role check, each makes the suite fail (1 failure each); restored.
- **Limitation:** fake Paseo CLI only; live behaviour is D7.

## Plan text corrected during execution

- The proposal's Impact section did not list `.openspec-kit/docs/generated/governance-actions.html`. It embeds the managed `AGENTS.md`
  block, so the task 3.2 wording change made `governance-fact-catalog.test.mjs` ("generated catalog is stable") fail with
  `governance-actions.html drift` (it passed at the plan checkpoint). Regenerated with
  `node .openspec-kit/bin/generate-agent-action-catalog.mjs` (4 changed lines, the managed-block sentence) and listed it in Impact.
  No requirement, effect or proof obligation changed.
- `tests/agent-action-runtime.test.mjs` fails to load here (`Cannot find package '@earendil-works/pi-coding-agent'`): an environment
  dependency missing in this worktree, unrelated to this change. The rest of `node --test tests/*.test.mjs` passes.

## Tasks 3.1–3.4 — rules, managed block, skills, review standard

- **Edited:** `harness-workspaces.md` (new "Return to the planner" section; replaced the Change Update, fresh-planner and "planner is never closed"
  text; narrowed the `paseo send` sentence; operations paragraph lists `mark-planner`; context-management sentence), `AGENTS.md` managed block and
  `agents-block.md` (identical clause), the six skills, and one line in `review-and-response.md`.
- **Check:** `node --test tests/*.test.mjs` after these edits: 331 pass; the one failure is the missing `@earendil-works/pi-coding-agent`
  package noted above. Same-context rewrite and prose checks are recorded with task 4.1.

## Tasks 3.5–3.8 — isolated-review criteria (D8)

- **Helper:** `review.mjs` and `bin/session-handoff.mjs` now accept `new`; `effectively-new` only with `--owner-decision`
  (`review-effectively-new-needs-owner`, checked after the coverage and round checks so existing refusal precedence holds);
  `--owner-request "<words>"` at `new`, `bounded` or `effectively-new`; `unbounded` and other values stay `review-coverage-not-isolated`.
  The round limit is unchanged, including with an owner request.
- **Tests (3.6):** `review starts: new dispatches, effectively new needs the owner, an owner request dispatches at any coverage`, plus the
  updated coverage-guard and CLI tests (recovery text now names `--owner-request`).
- **Rules:** `review-and-response.md` ("Classify the review scope and choose Stage 1", the correction-coverage paragraph, the provenance
  paragraph, "Freeze a contained packet" command and tail), Stage 1 selection and helper-invocation text in `osgk-plan-review` and
  `osgk-change-review`, and the Stage 2 effectively-new question (a yes covers the fresh planner and the isolated review after it; Preflight
  cites that record). Roadmap Review wording is unchanged and `osgk-roadmap-develop` was not edited.

## Task 4.1 — Automated Evidence 1–3 and the 3.6 tests

- **Evidence 1 and 2 (helper routing, closing):** `node --test tests/session-handoff.test.mjs` — 64 pass, 0 fail. Covers labels per entry, return,
  every fallback reason, placement-before-lookup, `always-external`, `always-ask` with and without `launch-statement-yes`, send failure,
  Change Update entry, previous-planner closing, `close-source` by label (executor, planner, refusals), `close-source --planner`,
  `mark-planner`, manual-unsupported, CLI forwarding.
- **Evidence 3 (Kit stays valid):** `openspec validate return-planning-to-planner --strict` valid; `node --test tests/*.test.mjs` 335 tests,
  332 pass, 1 file fails to load (`tests/agent-action-runtime.test.mjs`: `Cannot find package '@earendil-works/pi-coding-agent'`, an environment
  dependency missing in this worktree and unrelated to the change); `node --test tests/documentation-target-review.test.mjs` 2 pass;
  `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` clean; `git diff --check` clean.
  The plan said `node --test tests/`; with Node 22 that form fails to load as a single module here, so the `tests/*.test.mjs` glob was used.
- **Same-context rewrite (execution-owned reconciliation):** authorized targets: the new "Return to the planner" section and the rewritten
  paragraphs in `harness-workspaces.md`; the rewritten Stage 1 bullets and coverage paragraph in `review-and-response.md`; the added lines in the
  six skills. Result: the "Return to the planner" section was materially simplified (labels sentence, executor-return paragraph) and moved
  below "Host memory admission" so the numbered launch procedure keeps its place; the Stage 1 bullets were drafted directly from the reviewed
  D8 text and a rewrite attempt found no clearer faithful alternative (substantially retained: the conditions and flag names are required
  tokens); the skill lines are one or two sentences each, substantially retained for the same reason. No target is unresolved and no
  meaning changed.
- **Limitation:** unit tests use a fake Paseo CLI. Live behaviour is task 4.2.

## Task 4.2 — D7 scratch proof: setup (temporary resources, to be torn down)

Delivered tip `28ac79a8` (`execute:` working commit). Everything below is temporary and created by Execute under the plan's D7 envelope.

- **Scratch repository:** `/tmp/osgk-b-proof.ItgIc3/repo` (directory recorded in `/tmp/osgk-b-proof.path`). `git clone` of this worktree at `28ac79a8`,
  `origin` removed (no path back to the canonical checkout), branch `main`, `openspec/changes/return-planning-to-planner/` removed and committed as
  scratch base `5bcf80a0`.
- **Paseo project:** `prj_18c014a4cf040572` (`repo`), created with `paseo project create`.
- **Trial change workspace:** `wks_2cea1340e4ec2b2d`, branch and title `change/add-hello-greeting`, cwd
  `/home/ubuntu/.paseo/worktrees/1g6gsq2f/add-hello-greeting`, created with `paseo workspace create … --mode branch-off --base refs/heads/main`.
- **Not yet done:** the scratch-only `.osgk/model-roles.yaml` overlay and every scratch session wait for the owner's cheap model pair
  (D7: "ask the owner for a cheap model pair" before the first session).

### Setup adjustments found while starting the scratch Initiate session

- The Pi extension in the scratch copy refused to load without an `origin` remote naming the canonical Kit URL, so `origin` in the scratch
  repository is now `https://github.com/Domestic0641/openspec-governance-kit.git` with `remote.origin.pushurl` set to a local bare repository
  (`/tmp/osgk-b-proof.ItgIc3/origin.git`), so no scratch push can reach GitHub. Nothing was fetched.
- Four `paseo run` attempts in the first workspace failed before creating any agent with the same extension error, even after `origin` existed
  (`git remote get-url origin` worked, and `pi --mode rpc` in that cwd loaded). The cause is not known; the failure appears tied to that workspace's cwd
  (cause not confirmed). Fastest faithful check: a fresh workspace. Replacement: archived the first workspace
  (`wks_2cea1340e4ec2b2d`) and created `wks_62b06f4046b4dc61` (`change/hello-greeting`, cwd
  `/home/ubuntu/.paseo/worktrees/1g6gsq2f/hello-greeting`); the Initiate start then succeeded first time. The trial change is therefore named
  `hello-greeting`. Scratch Initiate agent: `8b4cac36-793a-44c0-9e92-606afdc413b8`, started by the one approved direct `paseo run`, pair
  `openrouter/~deepseek/deepseek-flash-latest` / `low` (owner's answer: "Deepseek flash latest").
- The overlay `.osgk/model-roles.yaml` in the scratch change worktree sets that pair for planner and worker default and first-line tiers and plan-reviewer default;
  `.osgk/` is excluded through the scratch repository's `info/exclude`. The readable-YAML reader rejects flow-style mappings, so block style is used.

## Task 4.2 — scratch run 1 (aborted after scenario 1): defect found and fixed

- **Scenario 1 observation (passed):** the hand-started scratch Initiate session (agent `8b4cac36…`) planned `hello-greeting`, reached stable
  Plan Review and started Change Execute through the helper. The Execute packet names `8b4cac36…` as "this change's planner" under *Source session
  close*, which the helper only does for an agent found by `ls --label osgk-change=hello-greeting --label osgk-role=planner`; so the Initiate session
  had labelled itself. The new executor carried the executor label (`paseo ls --all --label … --label osgk-role=executor` listed it). The packet
  is saved in [evidence/run1-execute-packet.txt](evidence/run1-execute-packet.txt). (A later `paseo ls --label … planner` returned nothing
  because the planner had by then been archived; see below.)
- **Defect found by the live run:** that same packet told the new executor to run `close-source --agent 8b4cac36…`, and the executor did, archiving
  the planner at the Plan Review → Execute handoff. That would defeat the whole change: no planner would be left to receive an escalation.
  Cause: my generalization of "Source session close" named the calling agent whenever it held either role. The plan (D4) names a planner only when
  a new planner replaces it. Unit tests had only used an executor caller for the Execute entry, so none covered it.
- **Correction (within plan, within the Correction boundary):** the caller is named when it is an executor, or when it is a planner and the entry is a
  planner entry (`paseo.mjs`). New test `a planner source is not named for closing when it hands off to Execute, Review or Complete`; with the old
  rule restored that test fails (64 pass / 1 fail), with the fix 65 pass / 0 fail.
- **Run abandoned:** the executor (`11307174…`) was stopped and archived mid-run, before any escalation; scenarios 2–5 were not reached, so nothing
  below claims them. The first run also showed that the scratch agent could read the parent proof's description through git history, which still held
  this change's directory (`git log`/`git show` of the delivered tip). Run 2 uses a clone squashed to one orphan commit so history carries nothing
  of this change.

## Task 4.2 — scratch run 2 (delivered tip `dff18baf`, squashed one-commit clone): partial, then interrupted

Scratch: `/tmp/osgk-b-proof.kt6lDV`, project `prj_c55a8f6eb7b5ce4e`, workspace `wks_43886dd5cab83641` (`change/hello-note`), same overlay and pair.

- **Scenario 1 (passed):** the hand-started Initiate session `fe412bc5…` finished planning and Plan Review, and
  `paseo ls --all --label osgk-change=hello-note --label osgk-role=planner` listed it, idle and not closed. This also shows the run-1 defect fix
  working: the Execute start did not name the planner for closing. Nothing about it is in the scratch repository.
- **Scenario 2, first half (passed):** the executor `272b987e…` (labelled `osgk-role=executor`) stopped at the missing fixtures and ran
  `start --entry osgk-plan-review`; the helper returned `returned` / `packet-delivered-to-planner` to `fe412bc5…`. No new planner was started.
  The planner received a `Return approval:` packet ([evidence/run2-s2-planner-received-packet.txt](evidence/run2-s2-planner-received-packet.txt)), ran
  placement and Governance without asking the owner, ran the packet's `close-source` for the executor (executor archived), and dispositioned the
  escalation in its own context as an owner decision (the fixtures are owner-supplied prerequisites; creating them changes scope), so it did not run
  an Update by itself.
- **Not reached:** the bounded Update in the same planner, the fresh executor, and scenarios 3–5. I sent the planner the scratch owner's decision (create
  the fixtures in scope); before it could act, the planner's Pi process exited (`turn_failed`, `Pi RPC process exited with code 0`).
- **Interference, cause not ours:** the Paseo daemon log shows `session: project.remove.request` for the scratch project `prj_c55a8f6eb7b5ce4e`
  from client `cid_ec7be219420f4907b5f4ce35599397d1` at the same instant, followed by `Workspace archived`. That client also issued
  `fetch_agent_timeline_request` calls, so it looks like a Paseo app client, not this agent or the helper. The project, workspace and every scratch
  session in it were removed from Paseo inventory, so the planner's exit was a result of the removal, not of the return route.
- **Other live observations:** the cheap model started Change Execute twice from Initiate (once too many); I stopped and archived the duplicate. The
  duplicate is unrelated to this change.
- **State now:** scratch repository and worktree directories still exist under `/tmp/osgk-b-proof.kt6lDV` and
  `/home/ubuntu/.paseo/worktrees/272gt9me/hello-note`; Paseo has no project, workspace or session for them. Run 1's directory was deleted and its project
  removed. No scenario below scenario 2's first half is claimed.

## Escalation to Plan Review Stage 2 (owner direction: "route to plan review for diagnosis")

- **Blocker:** task 4.2 (D7 scratch proof) stopped after scenario 1 and the first half of scenario 2. The scratch Paseo project
  `prj_c55a8f6eb7b5ce4e` was removed by an external relay client (`cid_ec7be219…`, app 0.11.4, `project.remove.request`) while the proof ran; every
  scratch session went with it. Scenarios 2 (bounded Update, fresh executor), 3, 4, 4b and 5 were not run.
- **What I tried:** corrected one genuine defect found by run 1 (planner source named for closing at the Execute handoff; fixed with a test) and rebuilt the
  scratch once as run 2. No correction was spent on the removal itself: it is not an effect of the Kit code (the helper issues no project or workspace
  removal; see the code check in the owner conversation: only `project ls` appears in `paseo.mjs` and `review.mjs`).
- **Best explanation:** manual removal in the Paseo app. The owner's hypothesis that this change's close capability caused it is not supported:
  `close-source` only stops and archives one labelled agent, and the request came over the relay transport, not the local socket agents use. Not proven.
- **Questions for Stage 2 / the owner (diagnosis):**
  1. Was the removal manual, or is something in the Kit or the Paseo app removing projects whose agents archive?
  2. Does D7 still stand as written (a 20–30 minute chained run in one Paseo project) given this risk?
- **Options:** (a) rebuild the scratch and rerun scenarios 2–5 and 4b after diagnosis; (b) accept the partial proof, recorded as partial
  with scenarios 3–5 and 4b not run; (c) split the unreached scenarios into separate short runs, each with its own project.
- **Recommendation:** diagnose first; then (a) or (c).
- **Other facts for the planner:** the cheap model started Change Execute twice from Initiate (unrelated to this change); the scratch worktree and
  `/tmp/osgk-b-proof.kt6lDV` remain; delivered tip `159dc95b`; remaining tasks 4.2 and 4.3.

## Task 4.2 — scratch run 3 (corrected D7; delivered tip `bfc35954`, squashed one-commit clone) — in progress

Rebuild count: 0 of 2 (run 2's removal happened before the corrected D7; its leftover directories and worktree were deleted first).

- **Setup (temporary):** `/tmp/osgk-b-proof.T2O6h9/osgk-proof-temporary` (squashed base `1b894387`; this change's directory removed), project
  `prj_2feee715493f357c` named `osgk-proof-temporary`, workspace `wks_0314fa1fe3da9871` (`change/hello-greeting`, cwd
  `/home/ubuntu/.paseo/worktrees/1wrqkrui/hello-greeting`), same overlay and pair as before (`openrouter/~deepseek/deepseek-flash-latest`, low;
  owner's earlier answer reused). The owner was told the project name and that removing it ends the run before the first session.
- **Initiate start:** one direct `paseo run`, agent `2513347c-e987-4e5b-b2b8-0e5d9a2ce8b2`.

### Run 3 observations so far (scratch change `hello-greeting`; full lists in `evidence/run3-*.txt`)

- **Scenario 1 (passed):** hand-started Initiate `2513347c…` finished planning; `paseo ls --all --label osgk-change=hello-greeting --label osgk-role=planner`
  listed it (idle, not closed) and the executor list showed the new executor (`evidence/run3-s1-labels.txt`). The scratch repository stayed clean (no
  planner record in it). Scratch-owner notes: Plan Review in the planner stopped on the missing fixtures before Execute; I answered as scratch owner
  that they are external prerequisites and to carry on (my first prompt also kept one `hello-note` name by a substitution slip; the agent noticed it and used the right branch).
- **Scenario 2 (passed):** executor `838ef2cd…` hit the missing `fixtures/greeting-source.txt` and escalated; the packet reached the same planner `2513347c…`
  (no new planner), the executor was closed (gone from the labelled list), the planner recorded the escalation in its own Plan Review, and after my scratch-owner
  decision (create the source fixture in task 1 only) it ran a bounded Update and Plan Review in the same session (commits `6088dab3`, `84adb66c`) and started
  fresh executor `d783af96…` (`evidence/run3-s2-state.txt`).
- **Scenario 3 (passed):** after I archived the planner (`paseo archive 2513347c`, 02:43:02Z), executor `d783af96…` hit the second planted gap
  (`fixtures/greeting-suffix.txt`) and its helper call reported `launched` with fallback `planner-not-found`; fresh planner `99bfb444…` appeared in the
  labelled planner list and the executor was closed (`evidence/run3-s3.txt`).
- **Scenario 4 precondition and first half (passed):** I supplied the suffix as scratch owner (commit `4cc7449e`); the planner handed off to fresh executor `1abb227f…`, which
  ran an isolated Change Review reviewer and stopped idle at Human Acceptance. I then sent the planner the verbatim feedback. Stage 2 judged it
  `effectively new`, did not mutate, and asked the scratch owner; after my yes, the helper started fresh planner `a4d698a6…` (change-update) and the
  previous planner `99bfb444…` disappeared from the labelled list (closed).
- **Reviewer failure (cause: cheap model, not the route):** the isolated Plan Review reviewers (`08cbaa10…`, `e46b21c8…`, provider `pi-reviewer`, the cheap pair) both
  finished without emitting a usable result; the planner stopped as the Kit requires, and I (scratch owner) authorized one retry, which failed the same way.
  A third identical attempt would repeat an approach already tried, so I waived the isolated Stage 1 for this correction (scratch owner, waived not passed).
  This does not touch the return route under test, and it is a limitation: this run does not show an isolated plan review succeeding on the cheap model.
- **Scenario 4b (passed):** executor `28ca37ac…` (Change Review idle) received the verbatim sentence, asked the scratch owner for the date meaning (I chose UTC ISO date line),
  and its helper call reported `returned` / `packet-delivered-to-planner` to the labelled planner `a4d698a6…`; no new planner started and the executor was closed
  (`evidence/run3-s4b.txt`). The same planner ran a `bounded` Update and a context-integrated Plan Review (Round 8; scratch commits `d719756b`, `1d84cf71`) and started
  fresh executor `b95af7d1…`.
- **Scenario 5 (passed, with one limitation):** I accepted Human Acceptance 1 and approved the Change Complete launch as scratch owner. Change Complete `b078be35…` archived
  and integrated locally (no push), then reported `source-closed` and `planners-closed`; the planner list is empty and `b95af7d1…` and the planners are archived
  (`evidence/run3-s5.txt`; scratch history in `evidence/run3-scratch-git-log.txt`).
- **Limitation for Review (not a plan contradiction):** scenario 3's executor `1abb227f…` stayed open and idle through completion. No packet named it, because in scenario 4 the
  scratch owner sent the feedback straight to the planner rather than the executor handing off. This matches the delivered spec (close-source only closes agents a packet names,
  plus planners at completion) but is wider than the design's scenario 5 row wording "executors are closed by label". I archived it during teardown.
- **Other limitations:** model-failure and waiver as above (isolated Plan Review not shown working on the cheap pair); the scratch Initiate session was hand-started
  with `mark-planner` self-labelling as D7 requires; every scratch owner answer came from me, the Execute agent, not a person.
- **Rebuilds used:** 0 of 2. No outside interruption occurred in run 3.

### Task 4.2 teardown (run 3)

Archived all scratch sessions (`b078be35…`, `1abb227f…`, earlier ones were closed by the Kit), archived workspace `wks_0314fa1fe3da9871`, deleted project
`prj_2feee715493f357c` (`osgk-proof-temporary`, `paseo project delete`), and deleted `/tmp/osgk-b-proof.T2O6h9`, `/tmp/osgk-b-proof.path` and
`/home/ubuntu/.paseo/worktrees/1wrqkrui`. Afterwards `paseo project ls` shows no `proof` project and `paseo ls --all` shows no live agent in that cwd. Run 2's leftover
directories and worktree were deleted before run 3. Nothing outside the scratch project was touched.

## Task 4.3 — Human Acceptance 1 preview (no owner answer recorded)

**Question for the owner:** did the escalation return to the original planner with its earlier context? The scratch project is deleted, so the planner's session
cannot be opened; the record to read is the transcript excerpt in [evidence/run3-s2-planner-transcript.txt](evidence/run3-s2-planner-transcript.txt) (scenario 2, original
planner `2513347c…`), with the labelled lists in `evidence/run3-s2-state.txt` and `evidence/run3-s1-labels.txt`.

What the excerpt shows, for the owner to weigh:

- The packet arrived in the original planner's own session ("This is a return to this change's planner session, not a new session"), with the executor named for
  closing; the planner closed it, then ran Stage 2 itself and answered the scratch owner. No second planner existed (labelled list: one planner).
- The planner's reply refers to "the earlier owner limit" (the scratch owner's instruction, given in that same session before Execute started) when it said it could not
  create the fixtures. That is the context a fresh planner would not have had without the packet.
- Later rounds in the same session (scenarios 2 and 4b) ran the bounded Updates and Plan Reviews there; scenario 3 shows the fresh-planner fallback
  (`planner-not-found`) when the original was archived.

Points the owner should know before answering:

- **What the cheap model could not do:** isolated plan reviews failed twice on the cheap pair and I waived that check in the scratch (not part of the return route).
- **Idle executor left open:** `1abb227f…` stayed idle after completion because no packet named it (spec-consistent; see the scenario 5 limitation above).
- **Everything came from the Execute agent playing the scratch owner and the scratch agents:** the observation proves the routing and the instructions work; it does not prove
  a person would judge the planner's context as "kept". That judgement is exactly Human Acceptance 1.
- Automated Evidence 1–3 passed (task 4.1); Automated Evidence 4 (this live proof) is recorded above for scenarios 1–5 and 4b with the limitations stated.

### Review round 1 note (Execute session)

Change Review round 1 is recorded in `findings.md`; its Stage 1 result is in `evidence/change-review-r1-stage1-result.txt`. After teardown I found and removed
`/tmp/osgk-complete-hello` (rehearsal and archive JSON left by the scratch Change Complete run); nothing else from the scratch remained in `/tmp`.

## Tasks 3.9–3.11 and 4.4 — idle executors closed at Complete (Plan Review round 9, option A)

- **3.9:** `closeSource --planner` in `.openspec-kit/lib/session-handoff/paseo.mjs` now lists live `osgk-role=executor` agents of the change after the planners, skips the caller, reports a running one as `executor-running` without stopping it, and closes each idle one through the existing `closeOne` checks. It refuses `close-source-no-planner` only when neither planners nor executors exist. The usage text names only the syntax, so it is unchanged.
- **3.10:** tests in `tests/session-handoff.test.mjs`: the planner test now also closes an idle executor; a new test shows a running executor reported and not stopped (no `stop`/`archive` call for it), the idle one and planner closed, and the calling executor skipped. The former "no planner" case now uses a world with only the caller.
- **3.11:** `harness-workspaces.md` and `osgk-change-complete` step 13 now say idle executors are closed too and a running one is reported.
- **4.4:** `node --test tests/session-handoff.test.mjs`: 66 pass, 0 fail. `openspec validate return-planning-to-planner --strict`: valid. `git diff --check`: clean. Limitation: not re-run live (per the task); the unit tests prove the new branch.

## Tasks 5.1–5.4 — keep-latest closing and Change Review in the planner (design D9, Plan Review round 10)

- **5.1 helper:** `paseo.mjs` no longer has the `--planner` branch or the executor sweep (`closeSource` is now the single-agent check); `bin/session-handoff.mjs` drops `--planner` from the usage and parsing, so `close-source --planner` is refused as an unknown option. `osgk-change-review` is in `ENTRY_ROLE` (labelled planner) and uses the D2 return route (`returnable` covers it and `osgk-plan-review`). Return packets carry no "Source session close" section. Starting a planner or an executor names older idle sessions of that role (and the calling session when it has the same role); a busy one is never named, and an executor handing off to a planner is no longer named. `osgk-change-review` was already in the planner role's `workflows` in `.openspec-kit/config/model-roles.yaml` (nothing to add; the worker role does not list it).
- **5.2 `harness-workspaces.md`:** Change Review in the planner with the Stage 2 routing and the completion question; owner approval points; keep-latest closing; no `close-source --planner` or abandonment command; `osgk-change-review` among the labelled planner entries and the return route; the launch-packet "Source session close" description.
- **5.3 skills and standard:** `osgk-change-execute` step 11 and Stop and return hand the delivery to the planner with `start --entry osgk-change-review`; `osgk-change-review` Preflight step 1 runs in the planner, Stage 2 routes, and the Human Acceptance paragraph asks one completion question and starts Change Complete only after yes; `osgk-change-complete` drops the close step; `osgk-plan-review` Stop and return notes the later delivery returns to this planner; `review-and-response.md` "Enter the owning review" names the planner as the presiding agent for completed delivery.
- **5.4 tests:** `tests/session-handoff.test.mjs`: new test for an executor's `--entry osgk-change-review` (returned to the planner, no close commands, executor left open; fallbacks `planner-not-found`, `planner-busy`, `planner-ambiguous` start a labelled planner); return and fallback packets name no executor; the Execute-launch test names older idle executors (not busy, other-role, unlabelled, other-change, other-cwd or archived ones); the two `close-source --planner` tests are removed and the CLI test shows `--planner` is refused; lifecycle call-sequence test now expects the extra executor lookup `ls`. `node --test tests/session-handoff.test.mjs`: 65 pass, 0 fail.
- **Checks:** `node --test tests/*.test.mjs` 336 tests, 335 pass, 1 file fails to load (`tests/agent-action-runtime.test.mjs`, missing package `@earendil-works/pi-coding-agent`, the same environment limitation as task 4.1); `openspec validate return-planning-to-planner --strict` valid; `git diff --check` clean.
- **Same-context rewrite (execution-owned reconciliation):** the new and revised paragraphs in `harness-workspaces.md` and the single sentences/steps in the five skills and `review-and-response.md` were drafted against D9 and reread for plain wording; no meaning changed and none is unresolved.

## Task 5.5 — D9-L live check (Automated Evidence 5; scratch change `hello-greeting`)

Setup as D7: squashed one-commit clone of delivered tip `f73874c4` (this change's directory removed, `origin` pointed at the canonical URL with a local bare `pushurl`), project `osgk-proof-temporary` (`prj_3f47f09deea2e3b9`), workspace `wks_175074feacdf95c8` (`change/hello-greeting`), scratch-only `.osgk/model-roles.yaml` overlay with `openrouter/~deepseek/deepseek-flash-latest` / `low` (the owner's earlier cheap-pair answer, reused). The owner was told the project name and that removing it ends the run before the first session. Initiate was one direct `paseo run` (agent `7e74dfb1…`); every scratch-owner answer came from me, the Execute agent. Rebuilds used: 0 of 2; no outside interruption. Lists and excerpts: `evidence/d9l-s*.txt`.

- **Observation 1 (passed):** Execute `16993f54…` delivered (`606a4ae5`) and its `start --entry osgk-change-review` reached the labelled planner `7e74dfb1…` as a `Return approval:` packet (`d9l-s1-delivery-return.txt`); no new planner started, and the executor stayed open and idle.
- **Observation 2 (passed):** the planner ran Preflight, dispatched the isolated Stage 1 reviewer (`1db18f62…`, `#3 review change`), received its result in the same session and recorded Round 1 Stage 2 itself. The cheap pair produced a usable result this time; it found real defects (a missing documentation/evidence plan, a whitespace proof that did not inspect the new file, and a false byte count). The planner assessed them as a bounded plan correction (commit `0cd9b9ea`) with an evidence fix.
- **Observation 3 (passed):** the planner started a new executor `aa8d41f1…` with `start --entry osgk-change-execute`; its packet's "Source session close" section names the older executor `16993f54…` as "this change's executor, an older session" (`d9l-s3-correction-executor.txt`), and the older executor was gone from the labelled list after that executor's placement check. The correction came from the reviewer's findings, not from a planted gap.
- **Observation 4 (passed):** the second delivery (`fbc37a03`) returned to the same planner, which ran Change Review round 2 itself, presented Human Acceptance and asked the one completion question; no Change Complete session existed until I answered yes (`d9l-s4-before-yes.txt`); after yes the planner started Change Complete (`a29f0a1e…`), which archived and integrated locally (no push).
- **Observation 5 (passed):** after Complete, the labelled lists show the latest planner `7e74dfb1…` and the latest executor `aa8d41f1…` both still open and idle; Complete closed neither (`d9l-s5-after-complete.txt`).
- **Limitations:** one short run on a cheap model; all owner answers came from the Execute agent, so it shows routing and instruction-following, not human judgement; the planner here was hand-started and self-labelled with `mark-planner`; no fallback or busy-planner scenario was exercised live (unit tests cover them); the Stage 1 reviewer's result was not independently audited beyond its use by the scratch planner.
- **Teardown:** archived the three scratch sessions (the reviewer ended itself, the older executor was closed by the Kit), archived workspace `wks_175074feacdf95c8`, deleted project `prj_3f47f09deea2e3b9`, and removed the `/tmp/osgk-b-proof.*` directory, its path file, `/tmp/osgk-complete-hello` and `/home/ubuntu/.paseo/worktrees/3pjdwlze`. `paseo project ls` shows no scratch project.

## Task 5.6 — Automated Evidence 3 rerun and Human Acceptance 1 preview

- **Evidence 3 (Kit stays valid), after D9:** `openspec validate return-planning-to-planner --strict` valid; `node --test tests/*.test.mjs` 336 tests, 335 pass, 1 file fails to load (`tests/agent-action-runtime.test.mjs`: `Cannot find package '@earendil-works/pi-coding-agent'`, the environment dependency already recorded under task 4.1); `node --test tests/documentation-target-review.test.mjs` 2 pass; `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` clean; `node --test tests/session-handoff.test.mjs` 65 pass; `git diff --check` clean.
- **Human Acceptance 1 preview (no owner answer recorded):** the question stands as in task 4.3: did the escalation return to the original planner with its earlier context? The record to read is still [evidence/run3-s2-planner-transcript.txt](evidence/run3-s2-planner-transcript.txt) (scenario 2). Under D9 the owner may also read the D9-L record above: the delivery packet arrived in the same labelled planner (`d9l-s1-delivery-return.txt`), which ran Change Review, a correction round and the completion question itself. Points to weigh: the planner kept its own session through two delivery rounds (no fresh planner started); the older executor was named for closing only when its replacement started; Complete closed nothing. Limitation: the scratch is deleted and every owner answer came from the Execute agent, so this shows routing, not that a person would judge the context "kept".

## Change Review round 3 checks (planner, delivery 2ebe3bb3)

- `node --test tests/session-handoff.test.mjs`: 65 pass, 0 fail. `openspec validate return-planning-to-planner --strict`: valid. `git diff --check b30d8ab9..HEAD`: failed on trailing whitespace in `evidence/d9l-s*.txt`, then clean after R3-1's strip. Practice archive: `merge-conflict`, `.agents/skills/osgk-plan-review/SKILL.md`, `mechanical: false` (R3-2 in `findings.md`).
- Automated Evidence 5 (D9 unit tests and D9-L): supported within tested conditions, limitations as recorded under task 5.5.

## Human Acceptance 1 — owner result

- **Result: passed.** Owner: "ok accept." after the evidence excerpts were shown in the conversation (run 3 scenario 2 transcript and D9-L
  list), with Finding 2b (isolated plan review waived on the cheap pair; Execute agent as scratch owner) presented as part of the question.

## Tasks 6.1–6.3 — session titles by kind (design D10)

- **6.1:** `launch.mjs` `buildTitle` takes a `kind` (`Plan`, `Execute`, `Complete`, `Review`, `Work`; others refused) and builds `<Kind> #<n> [<marker>]`, or `<Kind> [<marker>]` without a number. `nextSessionNumber` counts only listed sessions in the cwd, archived included, whose name starts with `<Kind> #`. New `kindForEntry` maps initiate, plan-review, change-update and change-review to `Plan`, execute to `Execute`, complete to `Complete`, anything else to `Work`. `paseo.mjs` passes the kind (`Work` for work launches) and `review.mjs` passes `Review`. `label` is no longer a `launchSession` parameter; the marker, 200-character cap, title-rejection shortening and label-based closing are unchanged.
- **6.2:** the "Bounded launch recovery" paragraph in `harness-workspaces.md` now describes `<Kind> #<n> [<marker>]`, the kinds, per-kind counting, that old-form titles are not counted, and the unnumbered fallback. A search of `.openspec-kit`, `.agents`, `docs` and root docs found no other text showing the old form.
- **6.3:** `tests/session-handoff.test.mjs`: kind titles for every entry, `Review`, unnumbered and invalid-kind/limit cases; per-kind counting (other kinds, archived, other cwd, old-form and nameless entries not counted or counted as stated); unreadable listing gives `<Kind> [<marker>]`; a lifecycle test shows the Execute launch gets `Execute #3` with an old-form title uncounted. `node --test tests/session-handoff.test.mjs`: 66 pass, 0 fail. Limitation: display-only change, unit tests only (as D10 states).
- **Same-context rewrite:** the revised `harness-workspaces.md` paragraph was reread for plain wording; no meaning changed beyond D10.

## Task 6.4 — merge `main` (design D11)

- **Merge:** `git merge main` (no rebase) into the branch at `b34bfd4c`, producing `262630d7`. One conflict, `.agents/skills/osgk-plan-review/SKILL.md` step 3. Resolution: `main`'s round-count text (the new count after owner direction, with its list of owner-direction kinds) kept in full; this branch's own "A Change Update return is `bounded` ... Security," wording kept (`main` had not changed those lines); the rest of the file merged automatically, so the planner-return sentence and the other branch edits stand. No conflict markers remain; `.agents/skills/osgk-change-review/SKILL.md` and `review-and-response.md` merged automatically.
- **Checks after the merge:** `openspec validate return-planning-to-planner --strict`: valid. `node --test tests/*.test.mjs`: 337 tests, 334 pass, 2 skipped, 1 file fails to load (`tests/agent-action-runtime.test.mjs`, missing package `@earendil-works/pi-coding-agent`, the environment limitation recorded under task 4.1). `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`: clean. `git diff --check`: clean. Practice archive (`openspec-archive-rehearsal.mjs --change return-planning-to-planner --target-ref main --json`): `passed`, no paths, no whitespace findings; it no longer reports `merge-conflict` (R3-2 cleared).
- **Limitation:** the merge's meaning in `osgk-plan-review/SKILL.md` step 3 still needs the bounded review the owner's approval anticipated; this record does not review it.

## Change Review checks for delivery 16208b77 (planner)

- `node --test tests/*.test.mjs`: 334 pass, 1 file fails to load (`agent-action-runtime.test.mjs`, missing `@earendil-works/pi-coding-agent`, known environment limit). `openspec validate --strict` valid; `git diff --check ec67ac96..HEAD` clean; generator `--check` clean; practice archive against `main`: `passed` (R3-2 resolved).
- All Human Acceptance obligations: Human Acceptance 1 passed (owner, recorded above). No other open label.
- **Read-only check on the real Paseo list (owner question, no launch):** this worktree lists `#2 plan-review [c54ecf36]` (this planner, labelled), `#4 change-execute [aa110799]` (latest executor, labelled) and `#2 change-execute [26d83444]` (unlabelled, started before labels existed, so correctly never named for closing). Executor `#3 [a927f4fd]` is gone, closed when `#4` started (keep-latest closing on a real launch). Per-kind counting over this list gives `#1` for every kind, because only old-form titles exist; `buildTitle` returns `Plan #1 […]`, `Execute #1 […]`, `Complete #1 […]`, `Review #1 […]`, `Work #1 […]` and `Execute […]` without a number. Limitation: no session has yet been launched with a new title; the first will be Change Complete.

## Completion (osgk-change-complete)

- **Authority:** owner "ok complete." at Change Review stable `a27ecce1` (record `aa4b7c13`); Human Acceptance 1 passed; local integration only, no push, no planner or executor closed.
- **A:** `aa4b7c13`. **T:** `main` `890306f1`, equal to the merge base. Route: local-only.
- **Roadmap:** item B in `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md` read at T; its single Status line (`Proposed; after A. No change initiated.`) replaced with `Done; [return-planning-to-planner](../../openspec/changes/archive/2026-10-24-return-planning-to-planner/).` The file was unchanged from T and not dirty before the edit. No other roadmap field changed, so there is no material Roadmap Develop input.
- **Practice archive** (`--target-ref 890306f1 --roadmap-file …`): `passed`, no paths, no whitespace findings.
- **Real archive:** `archivedAs 2026-10-24-return-planning-to-planner`; specs updated: added 6, modified 20, removed 0, renamed 11. `--compare-synced` against the saved rehearsal: `passed`.
- **Link rewrite:** `design.md` line 393 `../../../.openspec-kit/…` became `../../../../.openspec-kit/…`; the five `evidence/…` links are relative within the change and unchanged. No incoming links to the active path existed.
- **Retained:** the Paseo workspace and worktree `wks_d5539cbf8c66030a`; no session closed.
