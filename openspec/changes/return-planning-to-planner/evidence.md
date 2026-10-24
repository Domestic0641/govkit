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
