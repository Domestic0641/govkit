# Stage 1 result: Change Review of group 2b (`132e07f8f`, `48842bb95`), task 2b.5

Target: `change/non-github-local-integration@819e81fc6`, baseline `602e4ae15`. Read-only; no command was run, so every statement about check results rests on the executor's logs, not on a rerun.

**Overall:** the code implements D9 items 2, 3 and 7 and D4 in substance, and I found no blocking defect in the delivered code paths. Three things should be settled before `u-l2`: Findings 1, 2 and 3. They bear directly on whether a fresh DeepSeek Flash worker follows the hand-on and whether the planner's follow-up answers get committed. The rest are recorded for disposition.

## Feedback Item 1: does the code do what D9 and D4 say, and nothing more?

Source: owner charge, question 1. Permission supplied: review only.

Mostly yes. Behaviour beyond the written design is in Findings 4, 5, 6 and 7.

Reach of `bin/lib/completion-default.mjs` (`completionDefault`):

| Caller | Locator | Effect |
| --- | --- | --- |
| `change.complete` start | `action.mjs:182` | default ref for the run block, open items and facts |
| every `--step` | `action.mjs:926` | `defaultRef` for all five steps |
| `archivedRoute` | `complete-route.mjs:86` | first commit path and the re-run's `default-moved` comparison |
| `integratePaths` | `integrate-paths.mjs:52` | reaches `ready-to-archive` and `links-and-integration-check` (`complete-steps.mjs:106`, `:236`), `integrate` (`integrate.mjs:194`), and the standalone `bin/integrate-paths.mjs` command for any caller |

`qualifiedDefault` and the other actions' starts are unchanged. The standalone `integrate-paths` command is a reach the evidence does not name ("which the steps and `integrate` call").

## Feedback Item 2: do the cases test what they claim; are the migrations faithful?

Source: owner charge, question 2.

The four migrations (group 10, group 12 twice, group 19) are faithful: each changes only the session's profile or the expected start line, and no refusal assertion is loosened. Group 12's `asProfile` switch is a fixture shortcut but tests the same refusals.

The new cases are weaker than 2b.1's list in several places; see Findings 2, 8 and 9.

## Feedback Item 3: `framework.md`, trace, `card-weight.md`

Source: owner charge, question 3.

- Exact as D9 item 6 says: the `sessions.launches` sentence, the `sessions.planner-session` exception, the `worker` Definition, the Purpose and the Session context note.
- `sessions.cleanup` "From where" matches item 6's intent.
- Trace rows exist for every changed rule sentence and `trace.mjs check` is reported at 0 problems. Profiles and notes have no trace section; this is recorded in evidence 2b.3.
- Two `sessions.context` sentences are not as D9 quotes them (Finding 10).
- The `card-weight.md` note is not enough (Finding 11).

## Feedback Item 4: GitHub remotes

Source: owner charge, question 4.

- **Unchanged** for a remote whose URL matches one of the three forms in `repositoryOf` (`publish.mjs:27`). It returns from the URL without calling `gh`, and `completionDefault` returns `qualifiedDefault`.
- **Changed for every remote:** the completion commit's trailer is now `Osgk-Session: worker <ref>`, and the planner session refuses `--step` and `--route archived`. Both are D9.
- **Not strictly unchanged** for a GitHub remote with another URL form (Finding 5).

## Feedback Item 5: readiness for `u-l2`

Source: owner charge, question 5.

T's `launch-approval` is `ask-on-escalation` (`apparatus/v1-env.mjs:47`), so `--covered-by` starts the worker without an extra owner question. The risks are Findings 1, 2 and 3.

## Review findings

### Review Finding 1 (material, readiness): the worker's entry path is addressed to the planner

- **Affected surface:** `session-ops.mjs:216`, `rule.mjs:41-47`, `complete.mjs:69`, `framework.md:957`.
- **Evidence:** the hand-on command carries no task text, so the worker's packet ends `enter the action: ./osgk rule change.complete`. That prints the static card, with no run block. Step 1 there says "Stop: always". The new paragraph says "start one fresh worker session" and "this session never runs them", which a worker reads as applying to itself. The packet's `place:` is the primary checkout, and `./osgk change.complete` from there refuses `wrong-checkout` (the refusal does name the worktree). Only after the worker changes directory and starts the action does the run block say "acceptance stop skipped in this worker session".
- **Nothing tells the worker to return:** no line in the worker's run block, the route's report or the policy stop tells it to run `osgk session return`. The policy stop says "Only on the owner's yes, run …", and the route's report prints the planner-close recommendation, which is written for the owner. Frozen row U-2 depends on that return.
- **Confidence:** high on the text; whether a Flash worker recovers is a judgment.
- **Suggested remedy:** give the worker's run block two lines: "run from `<worktree>`" and "when the route stops or finishes, `osgk session return` with the report; never ask the owner". Or have the hand-on carry a short task text. Reword "this session never runs them" so it cannot be read by the worker as its own instruction.
- **Tests:** every D9 case uses `cwd: fx.wt` and a pre-stored session state, so none exercises this path.

### Review Finding 2 (material, readiness): after the completion commit, a fresh worker's `next:` line points to the wrong command

- **Affected surface:** `action.mjs:194`.
- **Evidence:** whenever the change is archived, the worker's run block prints `next: ./osgk change.complete <name> --step links-and-integration-check`. This is also true after the completion commit exists, which is the grant re-run in a fresh worker. A worker that follows it re-runs the links step and `record-completion`. `draftCompletion` (`complete-steps.mjs:268-271`) then drafts a successor entry, and the route makes a second completion commit. D5 case 7 and D9 item 4 expect a re-run of `--route archived --approval` with no second commit.
- **Test gap:** group 22's fresh-grant case (W6) calls the route directly and never follows the printed line, so it passes regardless.
- **Confidence:** high on the printed line; medium on the downstream effect, which I did not run.
- **Suggested remedy:** when the tip is a completion commit with no drafted entry, print the route re-run as `next:`.

### Review Finding 3 (material): the planner's drafts are found through a lookup the test replaces

- **Affected surface:** `complete-route.mjs:78-80` (`plannerRefs`), `session.mjs:110-122`.
- **Evidence:** D9 item 3 says the route takes drafts of any planner session of the change, "open, replaced or closed". `plannerRefs` needs `find(target).sessions` to report `profile === 'planner'`. In `findSessionsNow` a closed or replaced session has a profile only if its state is still readable or a commit trailer names it as planner. A replaced planner with missing state and no route commit has profile `null`, and its drafts are skipped. The follow-up then stays open and `integrate` stops `follow-up-open` after the completion commit.
- **Test gap:** group 22 passes a stub `find` (`d9find`) that asserts the profile, so the real lookup is never exercised for the "replaced planner" case.
- **Also:** `(s.label?.target ?? target) === target` counts any planner-profile session with no readable label in the lineage's list as this change's.
- **Confidence:** medium. The open planner at acceptance, which is the `u-l2` case, should be found.
- **Suggested remedy:** one case through the real `findSessions`, or record the limit.

### Review Finding 4 (material, governance): the owner's answer "A" is recorded only in evidence, and the design now disagrees with the code

- **Affected surface:** `design.md` D4a and D4b, `plan-review.md`, `evidence.md` 2b.1a.
- **Evidence:** D4a still says the local default is recorded only when the remote is not GitHub **and** the local default contains the remote-tracking one; "a diverged local default keeps today's record". D4b still says "without a grant, the route behaves as today". `completionDefault` drops the containment condition and applies with or without a grant. `checkedDefaultOf`'s containment test (`complete-steps.mjs:42-47`) is now unreachable from the steps, because they pass `refs/heads/…`.
- **Authority:** the owner's "A" appears only as one letter in `evidence.md`, "carried in this session's launch note". There is no quoted question, no `plan-review.md` entry, and `design.md` is not reconciled.
- **Consequence:** on a not-GitHub origin where local `main` is behind or diverged from `origin/main`, the steps now check against local `main`. That is consistent with the granted merge, but it is not what D4a says.
- **Suggested remedy:** record "A" with the question in `plan-review.md` and reconcile D4a and D4b. Stage 2 decides whether this is a plan correction.

### Review Finding 5 (minor to material): `completionDefault` uses a looser "not GitHub" test than D1

- **Affected surface:** `completion-default.mjs:11`, `publish.mjs:36-41`.
- **Evidence:** D1's test is `repositoryOf` null **and** no `github.com` in the URL. `completionDefault` uses only `repositoryOf === null`. For a GitHub remote whose URL does not match the three forms (for example `https://user@github.com/o/r.git`, a trailing slash, an SSH host alias) and whose `gh` call fails, the steps silently switch to the local default. D1 says such a remote "never gets `cause: 'not-github'`".
- **Effect:** `integrate` still stops (unresolved policy), so nothing is merged wrongly. But the steps' checked default can differ from the one `integrate` compares, giving `default-moved`. The same looseness was already in `checkedDefaultOf` (group 1); 2b widens its reach to every step, the start and the route.
- **Suggested remedy:** apply D1's full test in `completionDefault`.

### Review Finding 6 (minor): a guard change that D9 does not name

- **Affected surface:** `complete-steps.mjs:72-76` (`followUpRows`).
- **Evidence:** an uncommitted draft now overrides the committed follow-up for the two `ready-to-archive` guards and for `record-completion`. The draft can be in any checkout and from any session, not only this change's planner sessions.
- **Why it is bounded:** it is needed for D9 (the planner's answers are drafts when the worker runs the steps), and `integrate`'s own `follow-up-open` stop still protects the merge.
- **Suggested remedy:** name it in D9 item 3, or limit it to the sessions `plannerRefs` returns.

### Review Finding 7 (minor): enforcement is narrower than D9 item 7 states

- **`--step` is gated on profile only** (`action.mjs:923`). It makes no acceptance check (the start and the route do), and no check that the worker's label names this change or `change.complete`. Any worker-profile session, including an `execute.worker` one, can run completion steps before the yes.
- **A call with no session reference is not refused** (`me.reference &&`).
- **`session start --action change.complete --profile worker` has no admission of its own.** `session.mjs` is unchanged although D9 item 7 lists it; any `--covered-by` text is accepted, and the acceptance entry is not read.

None of these is worse than before D9 for the planner path.

### Review Finding 8 (material, proof): group 22 does not prove "the change's worktree is removed"

- **Affected surface:** `check-complete.mjs`, group 22, the GitHub full path.
- **Evidence:** the assertion is `!existsSync(fx.wt) || /remains: kept by cleanup … (dirty or recovery files present)/`. The comment says the worktree is in fact kept, because the follow-up answer drafts stay in it after the ideas commit. Round 4's disposition 2 promised "a 2b.1 case asserting the worktree is removed", and that removal is the stated reason for `--place`. No D9 case asserts removal on any fixture.
- **Bearing on `u-l2`:** if T's planner answers a follow-up at acceptance, expect the worktree to be kept.
- **Suggested remedy:** assert removal on the fixture without follow-up drafts (`d9-ng` or group 23). Disposition the kept-worktree behaviour separately; the comment's "before D9 too" was not verified here.

### Review Finding 9 (minor, proof): cases that pass without the behaviour named in 2b.1

- **Group 34** passed before any code (`evidence.md` 2b.1). It guards existing behaviour and does not show a D9 change. Its only D9-specific line is the `LAUNCH_ACTS` text match in group 22.
- **"The planner closes the worker"** is not asserted. `d9launch.close` is a stub that nothing checks.
- **"The stop is returned to the planner; the answer is sent to the same worker"** is not exercised. No `session return` or `session send` runs; group 23 calls the route twice on one session object.
- **"The trailer equals the owner's words carried in the fresh worker's task text"** has no task file. The words are passed straight to the route.

These parts are agent behaviour over existing commands, so `u-l2` is their only proof. Task 2b.1's checkbox overstates them.

### Review Finding 10 (minor, documentation): two `sessions.context` sentences differ from D9's quoted text

- **Evidence:** D9 item 6 quotes "The completion of a change runs, after the owner's yes, in a fresh worker session, never in the planner session." Delivered: "A change's completion after the owner's yes runs in a fresh worker." "Never in the planner session" is gone from the rule; it survives in the card's Session context note and in code. The "Resume is the default" exception became "(except completion, below)".
- **Meaning** is carried by "Three contexts are fixed … Do not choose otherwise", so the loss is small. The deviation from owner-approved wording is recorded only in `evidence.md` 2b.3 (the `idea.intent` budget trim).
- **Suggested remedy:** record it for the owner with divergence 3.

### Review Finding 11 (material, documentation): the `card-weight.md` note hides the size of the effect

- **Evidence:** the note says the table "measures the card once". The executor's own figure (`evidence.md` 2b.3) is that counting the completion worker as a fourth session puts the designed total at 585,238 against a limit of 483,000. The document still reports the reference totals as within limit.
- **Why it matters:** D9 makes the fourth session mandatory for every change, so the real per-change weight rose by about a quarter. This cost appears in no part of the design's risks, and the owner did not see it when approving shape B.
- **Suggested remedy:** state the figure in the note and put the limit question to the owner. That decision is the owner's.

### Review Finding 12 (minor, documentation): the hand-on text omits the relay's commands

- **Affected surface:** `framework.md:957`.
- **Evidence:** it says the answer "goes back word for word to the same worker, or to a fresh one in its task text". It does not name `osgk session send`, or `--task-file <file> --task-by owner`, or that the worker passes the words as `--approval`. D9 item 4 names all three.
- **Readiness note:** the resumed worker has the stop text with the command in its context, so the main path is workable. The fresh path relies on the planner inventing the task text, and with Finding 2 it is the weakest path.
- **A related risk:** a task file written in the primary checkout would make it dirty and trigger D4b's `primary-dirty` refusal on the granted path.

## Limitations

- Nothing was run. `check-all`, `trace.mjs check`, `render.mjs --sizes` and the before-fix failures are taken from `evidence.md` and the log names, and the three logs were not read.
- The delivery diff was read up to about line 855 of 1,752. The remainder is the tail of `trace/table/rules.md`, `evidence.md`, the three logs, `2b5-review-charge.md` and `tasks.md`, and it was read only through the current files or not at all.
- `48842bb95` was not inspected as a separate commit.
- The archived apparatus (`verify.mjs`, `driver.mjs`, `ceremony.mjs`) was not read. The expected D-4, D-6 and U-4 effects, the session budget and whether T declares a pre-integration check are unverified.
- Cleanup's handling of live sessions (`branch-cleanup.mjs`), `session return` and `session send` were not read. Findings 1 and 9 rest on the absence of any new instruction in the diff, not on a trace of those commands.
- Finding 2's downstream effect (a second completion commit) and Finding 3's missing-state case are derived from reading the code, not observed.
- `check-actions`, `check-interface`, `check-server` and `check-framework` were not inspected for whether they should have gained D9 cases; the evidence says none was needed.
- The audit rows and v1 locators in D9 were not rechecked; rounds 3 to 5 covered them.
- No disposition, routing or acceptance is given here; those are Stage 2's and the owner's.