# W3b: what mattered in the old kit in practice (facts, with locations)

Old repo: `~/Dev/openspec-governance-kit` (OLD). New kit: `/home/ubuntu/Dev/osgk-minimal/govkit` (NEW). Nothing was changed in either repository. Scripts: `/tmp/final-review/scripts/` (arch.py, diff.py, rev.py, cls.py, and their .json outputs).
Method notes: all counts are from scripts over files and `git log`. Counts marked **heuristic** come from regular expressions over headings and keywords. "Elapsed" is the span between the first and last commit that touches the change's folder, either under `openspec/changes/<name>` or under `archive/<date>-<name>`. It includes the later archive-move commit, so early changes show about 380 to 395 h.

## Part 1

### 1a. Archived changes

- OLD `openspec/changes/archive/` holds **240** changes: first `2026-07-25-establish-governance-core`, last `2026-12-03-testing-standard`. That is 2026-07-25 to 2026-12-03 (Aug 12: 8 changes, the busiest day).
- OLD has **6,509 commits** in total (first 2026-07-24, last 2026-12-03). Commit-subject prefixes (script on `git log --format=%s`): execute 1,982; update 1,063; review 749; complete 369; initiate 364; roadmap 308; improvement 187; "a → b: words" owner-answer commits 170; plan 111; other 1,152. About **80% of commits are lifecycle-step record commits**.
- Per change, over 240: commits touching the change = median **14**, sum 5,296 (overlaps possible). Record lines (every file under the archive folder) = median **1,603**, sum **812,373**.
- Records per change (file counts over 240): proposal.md 240, design.md 240, tasks.md 240, `.openspec.yaml` 240, specs/*/spec.md 558 files, evidence.md 225, plan-review.md 215, findings.md 202, model-roles.yaml 39, ledger.md 14, change-review.md 5.
- Largest outlier: `2026-10-10-confirm-governed-frame`: **593 commits, 982 h, 223 files, 97,784 record lines**. Its evidence.md is 25,022 lines, findings.md 11,658, plus transcripts of 10,425 lines (`evidence/behavioral-transcripts/v7.md`).

Sample of 13: the 4 smallest by diff (git numstat insertions+deletions over commits touching the change's paths) plus 9 spread over time. Findings and rounds are **heuristic heading counts** ("Finding N" headings in plan-review.md, findings.md); a "-" means no such heading, not that the review found nothing.

| Change (archive folder) | Commits | Elapsed | Diff lines | Record lines (files) | Largest records (lines) | Finding headings plan-review / change review | Owner words recorded |
|---|---|---|---|---|---|---|---|
| 2026-07-25-establish-governance-core (first) | 4 | 11.9 h | 1,612 | 1,306 (7) | tasks 523, design 336, 2 specs 171+159, proposal 89 | none (no review files) | none found |
| 2026-08-06-unify-governed-review | 37 | 140 h | 17,418 | 8,792 (16) | evidence 2,067, findings 1,752, plan-review 1,676, design 588 | 18 / 20 | evidence.md:1840 owner "explicitly stated" on HA 1 and 2 |
| 2026-08-08-add-toolkit-installation | 27 | 315 h | 10,563 | 4,321 (10) | plan-review 2,471, design 466, spec 414 | 30 / 5 | not quoted in files I read (inferred) |
| 2026-08-12-streamline-release-readiness | 20 | 5.2 h | 1,853 | 1,571 (8) | findings 447, evidence 443 | 6 / 21 | not read |
| 2026-09-11-correct-governed-branch-publication-and-cleanup | 14 | 6.3 h | 1,757 | 1,443 (11) | evidence 423, findings 260, spec 187 | 3 / 19 | not read |
| 2026-10-10-confirm-governed-frame | 593 | 982 h | 1,572,888 | 97,784 (223) | evidence 25,022, findings 11,658, transcripts 10,425 | 8 / 9 (many more findings use `DFnn` headings, 37 in all archive) | counted 144 owner-approval phrases (heuristic) |
| 2026-10-16-merge-approved-changes-without-pull-requests | 23 | 145 h | 5,227 | 5,091 (16) | evidence 939, spec 730, findings 706, plan-review 549 | 4 / 19 | proposal.md:92 "Approve", then "Use Astra low"; evidence.md:781 "I accept" |
| 2026-11-22-routing-adapter | 21 | 26 h | 2,025 | 1,801 (23) | proposal 156, evidence 133, 12 JSON live records ~50 each | 3 plan rounds / 2 change rounds (headings) | proposal.md:30 "Approve"; findings.md:20 "Approve." |
| 2026-12-03-testing-standard (last) | 42 | 9.9 h | 7,296 | 5,660 (35) | ledger.md 2,986, drafts 590, `evidence/fable-review/review.md` 328 | none by heading; findings are in ledger.md | ledger.md:2184 "Appprve" |
| **small 1:** 2026-11-21-bash-timeout-diagnostics | 11 | 0.7 h | 305 | 253 (8) | evidence 110, proposal 35, design 35, spec 29, plan-review 19, tasks 15 | plan review 2 rounds, 0 blocking; change review 3 findings in evidence.md:55-60, all nonblocking | 3 recorded: proposal.md:20 "Appprve"; evidence.md:84 "Okay, approve"; evidence.md:65 "Appprve and complete" |
| **small 2:** 2026-09-02-change-initiate-roadmap-activation-authority | 5 | 1.2 h | 315 | 301 (6) | evidence 103, design 62, proposal 56, plan-review 41, tasks 36 | none | evidence.md:64 "I approve the change as is. please complete." |
| **small 3:** 2026-10-15-offer-direct-paseo-session-launch | 6 | 1.3 h | 321 | 311 (8) | proposal 74, evidence 73, design 49, findings 36, spec 28, plan-review 26, tasks 23 | plan review 1 round; change review 1 round, no findings | proposal.md:49 "approve. opus 5.5 low."; evidence.md:59 "Ha passes" |
| **small 4:** 2026-09-01-allow-merged-packet-enhancement-intake | 3 | 0.3 h | 329 | 315 (8) | evidence 59, spec 57, plan-review 56, proposal 46, findings 41, design 40, tasks 14 | plan review 1 finding (plan-review.md:25-34); change review 0 | plan-review.md says "The owner approved the exact minimum routing correction"; no quoted words found there (inferred) |

Observed facts on small changes:
- The 4 smallest by diff are 305 to 329 diff lines. Each still has 6 to 8 record files, 253 to 315 record lines, and 3 to 11 commits.
- `2026-11-21-bash-timeout-diagnostics/evidence.md:76-90` records **"Change Complete attempt 1: pre-archive gate stopped"** on this 253-line change. The practice archive `--run-integration-check` returned `integration-check-failed`; the "suite lane was 238.6 s of its 120 s budget" and "run took 272 s". The owner approved the return ("Okay, approve").
- The same change records that the check `tests/governance-fact-catalog.test.mjs` fails on both its branch and the base, so the failure was already there (evidence.md:36 and 59).
- Review isolation: allow-merged-packet-enhancement-intake `plan-review.md:12` records "Automatic new Plan Review at Verification rigor does not dispatch an isolated reviewer". Its delivery review used one isolated read-only reviewer (`findings.md`, Preflight). The reviewer model was selected by the owner (`gpt-5.6-sol`, medium), and the record says the actual runtime identity was "not independently exposed".

Across all 240 (heuristic): "Round N" headings total 512 in plan-review.md and 183 in findings.md (some files use other heading forms, so these are floors). Records whose text mentions "owner approved/confirmed/accepted/selected": 1,142 occurrences, and the heuristic cannot tell approvals from mentions.

### 1b. What the reviews caught

Headings of the form "[Review|Qualification|...] Finding N: title" or "Finding N — title" in plan-review.md and findings.md: **667 headings in 96 of the 240 changes** (plan-review.md 328, findings.md 339). The other 144 changes have no such heading. They may have findings in prose or bullets (for example bash-timeout above), which I did not count.

Grouping is by keyword in the title (**heuristic**; the first matching group wins, order: test/evidence, plan/spec, runtime, scope, other). From the script's output:

| Group | plan-review.md | findings.md (change review) | Total |
|---|---|---|---|
| Test / evidence / proof gap or overstated claim | 67 | 74 | 141 |
| Plan / spec / contract wording (contradiction, ambiguity, missing, stale, circular, impossible) | 77 | 60 | 137 |
| Real runtime or code behaviour (failure, leak, path, Windows, credential, timeout, hidden failure) | 39 | 55 | 94 |
| Scope / authority / ownership / boundary | 30 | 29 | 59 |
| Other (not matched: wording, duplicates, readability, naming) | 115 | 121 | 236 |

Examples (path:line of the heading):
- **Plan/spec defect**
  - `2026-08-06-unify-governed-review/plan-review.md:1381` "The plan defines two incompatible permission identifiers".
  - `2026-09-25-converge-governed-review-corrections/plan-review.md:33` "duplicated active planning objects".
  - `2026-08-13-clarify-review-evidence-traces/plan-review.md:38` "`skip_specs` was not protected against normative drift".
- **Test / evidence / proof**
  - `2026-08-06-unify-governed-review/findings.md:1123` "Automated Evidence 1-2 are not reproducible or currently truthful".
  - `2026-08-08-add-toolkit-installation/findings.md:76` "Completion and test-coverage claims are overstated".
  - `2026-08-10-add-toolkit-upgrade/plan-review.md:480` "Automated Evidence 4 claims human and authority judgments".
- **Real code / runtime**
  - `2026-10-20-complete-changes-through-integrate/findings.md:22` "path-union pipeline hides failure — accepted".
  - `2026-09-19-make-windows-launcher-diagnostics-accurate/findings.md:32` "PowerShell guidance and test fixture require a GNU-only tar option".
  - `2026-10-16-merge-approved-changes-without-pull-requests/findings.md:229` "A leftover predicate call with every input hard-coded true".
- **Scope / authority**
  - `2026-08-08-add-toolkit-installation/plan-review.md:1828` "Keep global package installation outside Toolkit Sync authority".
  - `2026-08-06-unify-governed-review/plan-review.md:822` "The design still grants the review owner adviser-only permissions".
- **Owner-readability / jargon (counted under "other")**
  - `2026-08-06-unify-governed-review/findings.md:1662` "Human Acceptance 1 retained superseded history jargon".
  - `2026-11-17-design-planner-session-and-launches/findings.md:222` "The owner-facing statements of what the owner must still do are inaccurate".
- Reviewer's own disposition of a finding, `2026-11-21-bash-timeout-diagnostics/evidence.md:58`: "Review Finding 1 (`timeoutSource in sources` accepts inherited keys): accepted as a real but unreachable defect ... nonblocking, not corrected".
- Archive validation failures from plan text (the 500-character limit for a modified requirement): archived records in 57 of 240 changes mention such a limit (heuristic; `grep` on "500 char" forms). Recorded cases are `2026-11-21-bash-timeout-diagnostics/plan-review.md:7`, `2026-12-03-testing-standard/ledger.md:2540` and `2026-11-25-pass-offs-proven-live/ceremony.md` (a 577-character delta refused at archive). Commit subjects such as `8208bf7d2` "update: shorten modified integration-check requirement" and `95a15db9e` "shorten added completion and runner requirements for archive validation" also record it.
- OLD follow-up `follow-ups/2026-12-02-plan-review-misses-insensitive-case.md` (summary): "a plan whose live test case was never shown able to fail passed plan review".

### 1c. What went wrong repeatedly

Sources: `follow-ups/` (115 files, dated 2026-11-30 to 2026-12-03; status: open 63, done 46, dropped 4, unconfirmed 2), `improvements/archive/` (104 packets, 2026-08-10 to 2026-11-30), `ideas/` (9 ideas), `roadmaps/archive/` (11), commit subjects. Counts below are keyword matches on each follow-up's `summary:` line or packet name, so groups overlap.

| Theme | Count | Examples (path) |
|---|---|---|
| Command or guard refused or stopped legitimate work (refused, stopped, blocked, cannot, misfire) | 23 follow-ups | `follow-ups/2026-12-01-round-limit-misfires-again.md` ("third change hit"; kit-breaking proposal says "misfired in 5 of 5 changes"); `follow-ups/2026-12-03-completion-without-needless-stops.md` ("three blocked stops, two correction rounds and two owner interruptions, all for false or record-only link problems"); `follow-ups/2026-11-30-evidence-files-refused.md` |
| Review round and dispatch defects (round count, review pair, dispatch, baselines) | 20 follow-ups | `2026-12-01-round-count-not-reset-at-delivery.md`; `2026-12-01-review-pair-not-checked.md`; `2026-12-02-dispatch-large-diff.md` (diff over 1 MiB, spawnSync maxBuffer); `2026-12-03-first-review-counts-undispatched-entry.md` |
| Record or status bookkeeping wrong (sequence status, origin item, ledger, follow-ups) | 28 follow-ups | `2026-12-01-sequence-status-misses-item-1.md`; `2026-12-02-sequence-status-item-1-still-wrong.md` ("still wrong" after a fix); `2026-12-02-origin-item-retitled.md` |
| Session and worker lifecycle (Paseo, planner, workers, returns) | 26 follow-ups | `2026-12-01-research-workers-left-open.md`; `2026-12-02-archived-sessions-keep-running.md`; `2026-11-30-duplicate-late-returns-after-wait.md`; `2026-12-01-stale-return-notices.md`; `2026-12-02-planner-cannot-close-itself.md` |
| Git, branch, merge, archive mechanics | 17 follow-ups | `2026-12-01-local-main-diverges-after-integrate.md`; `2026-12-01-squash-main-copies-local-commits.md`; `2026-12-03-archive-rehearsal-ignored-files.md` |
| Rule and card size, duplication, drift | 17 follow-ups | `2026-12-02-card-growth-after-records-change.md`; `2026-12-03-repeated-sentences-one-home.md`; `2026-12-03-framework-file-split.md` (one 5,594-line framework.md); `2026-12-03-unread-claims-in-framework.md` |
| Cost, time, measurement | 11 follow-ups | `2026-12-01-inner-loop-check-runs.md` (251 of 865 active minutes); `2026-12-01-check-execute-over-time-limit.md` (60 s limit); `2026-12-01-ready-to-archive-exceeds-120s.md`; `2026-12-02-cost-per-unit-difficulty.md`; `2026-12-02-planner-cost-levers.md` |
| Owner stops and approval friction | 8 follow-ups | `2026-12-01-approve-covers-all-recommendations.md`; `2026-12-01-close-on-plain-yes.md`; `2026-12-01-round-limit-continue-needs-second-ask.md` ("owner asked twice") |
| Owner-facing language (codes, item numbers) | 2 follow-ups | `2026-11-30-name-first-not-codes.md`; `2026-12-02-owner-messages-lead-with-words.md` |
| Wrong model or reasoning chosen without the owner | 5 follow-ups | `2026-12-02-session-start-wrong-model.md` ("Sonnet vs Opus"); `2026-12-03-reasoning-level-chosen-without-owner.md` ("launched Fable 5.2 at high reasoning, which the owner had not agreed, and claimed the plan as its source") |
| Live-test method and decision-point tests (a 15-follow-up cluster from change `decision-point-tests`) | 15 follow-ups name that change | `2026-12-02-slot-runs-load-wrong-kit-text.md` ("10 of 16 parallel-slot runs loaded a rules block that did not match their labelled side"); `2026-12-02-excluded-work-detection-not-shown.md` ("inconclusive (control insensitive)") |
| Research stopping short or unchecked | 3 | `2026-12-03-research-review-passes-partial-report.md`; `2026-12-03-research-packet-checked-too-late.md` |

Other facts:
- `follow-ups/` records which changes raised them: `decision-point-tests` 15, `change-measurement-report` 9, `kit-checks-within-limits` 7, `testing-standard` 4, `review-and-readiness-read-facts` 4, `kit-breaking-defect-fixes` 3.
- `openspec/changes/archive/2026-12-01-kit-breaking-defect-fixes/proposal.md` says: "seven kit defects that make governed work fail, be redone or block, in every change since the cutover: the review round limit misfired in 5 of 5 changes; completion left records wrong or unsaved in 3; ... `ready-to-archive` cannot end inside the harness's 120 s command limit (the full check it embeds took 261 s on main on 2026-12-01)".
- Improvement packets (104 archived, by name keyword, overlapping): review, plan, evidence and contract rules 21; Paseo, Windows, worktree and session mechanics 18; "false pass / false failure / premature / drift" 10; writing and owner readability 9; experiments and qualification 9; completion, recovery and git lineage 9; release, install and upgrade 8. Examples: `improvements/archive/2026-09-25-prevent-repeated-contract-closure-false-passes`, `.../2026-09-25-prevent-first-plan-delta-reconciliation-false-passes`, `.../2026-09-21-prevent-paseo-initiation-postcondition-false-failure`, `.../2026-10-15-prevent-premature-change-execute-returns`, `.../2026-10-15-prevent-release-attestation-race-false-failure`.
- Commit subjects (6,509): containing "review" 2,499; "correct" 772; "stop/refus/block" 180; "windows" 106; "repair" 51; "timeout" 41; "fix" prefix 14; "revert" 10; "bypass" 8; "hotfix" 0. Reverts: `61f0e5e8d` 2026-09-10 "revert: undo unauthorized change completion"; `81847d339` "execute: revert delivery to pre-execution checkpoint"; `c6cadf89e` 2026-09-01 "revert: move preflight task contract off main"; `d4d0201c6` 2026-08-12 "revert: remove misrouted improvement refactor". Bypass: `82b6c28eb`..`3f5bb7b90` (2026-09-21/22) change "prevent Change Initiate Paseo provisioning bypass".
- Governance-record commit volume in a hosted project: `follow-ups/2026-11-30-governance-commit-volume.md` "roughly 90% of the month's commits" (4,815 in November 2026; hosted project dagster-etl; the claim comes from `ideas/coding-and-testing-standards/research.md:268`). The same file says "Not checked: whether the commits are redundant, or what they cost in time." Status: done.
- Review-driver classification by hand (hosted project dagster-etl, 14 changes, 352 findings; `ideas/coding-and-testing-standards/research.md:786` and `idea.md:89`): governance rework 21%, plan defects 20%, environment or tooling 15%, test problems 14%, code size or opacity 13%, unclear requirements 12%, scope breadth 5%. The follow-up says "low to medium confidence" (`follow-ups/2026-11-30-review-rounds-plan-and-governance-drivers.md:34`). Owner's concern there (`research.md:25`): "up to about 100 review rounds ... days for small changes".
- Ceremony count from a live run (`openspec/changes/archive/2026-11-25-pass-offs-proven-live/ceremony.md:11-33`): run s-1 used **247 planner tool calls** against a bar of 134 ("Tool calls: not met. 247 against 134, and 55 more than d-l2's 192"). 25 of 49 "card or text unclear" hits recurred, 12 of them "output-cut" (P5).

### 1d. What the owner was shown at approvals (3 real examples)

**Example 1: proposed meaning and its recorded approval** (`2026-11-21-bash-timeout-diagnostics/proposal.md:1-22`, lines cut to 300 characters)
```
## Why
Under the `claude-bridge` provider, `pi-claude-bridge@0.12.0` (`src/index.ts:2351-2360`) sets `timeout = 120` on the execution copy of a bash call when the model sent none ...
## What Changes
- The bash tool's `timeout` parameter description and tool description no longer claim there is no default. ...
- When a call times out, the `osgk-native-timeout` report states the limit that applied, in seconds, and its source: "set by the call" ... "applied by the provider or another extension" ... "source unknown" ...
## Non-goals
- Changing the bridge ... - Adding any kit default timeout. - Changing timeout detection beyond what the report needs. - Any Windows host action.
## Origin
- Discovered in the planner-return-delivery session (Paseo agent `576d123f`), where a long command was killed by the injected 120 s limit.
- Owner confirmation: the owner approved the planning meaning and route ("Appprve") in Pi session `01a1fc86-...` after read-only research at `main@e9df4c4`. The confirmed explanation covered the four points above ...
- Roadmap relationship: standalone owner objective. ...
- Improvement packet scan: no active packet under `improvements/` concerns bash timeouts ...
- Publication policy: `balanced` (recorded in root `AGENTS.md`).
```
Recorded owner words: "Appprve" (proposal.md:20); "Appprve and complete" (evidence.md:65: "The owner accepted the delivery at `5e0cc40` and approved Change Complete ... The minor review findings stay unfixed, as presented."); "Okay, approve" (evidence.md:84, approval of a return after the completion gate failed).

**Example 2: human acceptance after delivery** (`2026-09-02-change-initiate-roadmap-activation-authority/evidence.md:61-72`)
```
## Human Acceptance 1 — passed
On 2026-09-02, after reviewing the exact delivered edits and discussing the roadmap pointer ownership, the owner stated: “I approve the change as is. please complete.” This explicitly accepts the reviewed result that an ordinary eligible roadmap-linked initiation carries its already-owned selected-item activation without a second activation approval, while Change Execute still requires separate owner direction.
The confirmed outcome is achieved: the Initiate skill now carries that bounded authority consistently through confirmation, declaration, plan completion, permitted writes, and checkpointing, and direct tests cover those surfaces. No work was shifted to the owner, no blocking finding remains, and the static-instruction limitation recorded by Change Review remains unchanged.
```

**Example 3: acceptance request with pending live check, and the answer** (`2026-10-15-offer-direct-paseo-session-launch/evidence.md:36-59`; request text, then the answer at :59)
```
## Human Acceptance 1: Unprompted offer in a real session (pending)
After delivery, the owner should use a fresh session on the updated kit where a new session would help and no helper launch fits. Look for these:
1. The agent offers the session without being asked.
2. The offer states the session's purpose and location, the full prompt, and the provider, model and thinking level.
3. Nothing runs before approval.
4. A declined offer produces the prompt instead.
Record the session locator and a short excerpt here. Status: **pending**, not passed.
...
(:57) Limitation: the offer named `openai/gpt-5.4` without first validating availability; ... Decline and approved-launch paths were not observed.
(:59) After that assessment, the owner explicitly confirmed **“Ha passes”**. Human Acceptance 1: **passed by owner**, within these stated observation limits.
```
Also in the same change (`proposal.md:49`): the owner saw "the protected-meaning preview, including the standalone route, the four affected files, the rejected smaller option and the acceptance approach" and answered "approve. opus 5.5 low." Further recorded owner words: "Approve" then "Use Astra low" (`2026-10-16-merge-approved-changes-without-pull-requests/proposal.md:92`); "I accept" (`.../evidence.md:781`); "Approve" (`2026-11-22-routing-adapter/proposal.md:30`). Follow-up (OLD) `follow-ups/2026-12-02-owner-messages-lead-with-words.md`: "agents talk to the owner in item numbers and codes".

### 1e. Measurements of cost, tokens and time per change

- Change `2026-12-01-change-measurement-report` built `osgk measure` (proposal.md "What Changes"). Its recorded outputs are in `evidence/real-use-baseline.txt` and `evidence/real-use-self.txt` (prices estimated, "kit 2026-11-30").
  - **`guard-uncommitted-work-at-ticks`** (`real-use-baseline.txt:4-29`): 6 sessions, 212 requests, tokens in 460 / out 114,655 / cache read 21,754,758 / cache write 728,154, **cost $8.63**, elapsed 1 h 10 min, active 46 min 13 s, 13 owner messages: 3 approval stops, 10 other questions. By action: change.complete $1.76 and 44 requests; change.execute $1.41; review.planning $2.00 (41 requests); change.write $1.40; review.delivery $1.08; review.dispose $0.97.
  - **`change-measurement-report`** itself (`real-use-self.txt:1-27`): 5 sessions, 294 requests, out 185,085, cache read 31,463,928, **cost $12.60**, elapsed 3 h 36 min, active 41 min 56 s, 3 owner messages and 7 approval stops, 4 compactions. By action: change.execute $2.77, review.dispose $3.42 (65 requests), review.delivery $2.17, change.write $2.40, review.planning $1.85.
  - **Idea `guard-bulk-rewrite-commands`** planning (`real-use-baseline.txt:35-52`): 1 session, 58 requests, **$3.19**, active 23 min 44 s, 7 owner messages, 6 approval stops. **Idea `action-framework`** (`real-use-self.txt`, from line 29): 2 sessions, $5.99 + $1.83 for the planner and a worker.
  - Limits stated in the file: unlabelled segments are not counted (20 segments, 78 requests in the baseline; 18 and 76 in the self-measure).
- `follow-ups/2026-12-01-inner-loop-check-runs.md`: "about 251 of 865 active minutes in six kit changes ... 56 runs over 60 s holding about 173 minutes".
- `follow-ups/2026-12-01-ready-to-archive-exceeds-120s.md` and `.../kit-breaking-defect-fixes/proposal.md`: full check "took 261 s on main on 2026-12-01".
- `2026-11-21-bash-timeout-diagnostics/evidence.md:76-90`: practice archive "run took 272 s", suite lane "238.6 s of its 120 s budget".
- Ceremony counts: `2026-11-25-pass-offs-proven-live/ceremony.md:11` 247 tool calls (bar 134, d-l2 192).
- Hosted-project counts: 4,815 commits in November 2026, about 90% governance-step commits (`ideas/coding-and-testing-standards/research.md:268`); 352 hand-classified findings in 14 changes (`research.md:786`).
- Folders `experiments/` and `apparatus/` at the repository root hold **0 files**. Apparatus lives inside change folders (`archive/*/live-check/apparatus/`). `docs/` holds 3 files: README.md, documentation-map.md, testing.md. No token or cost figure was found for changes before 2026-12-01 (searched archive for "tokens"; hits are the measurement change and `2026-11-18-weight-design-catalogue/cutover-cost-recommendation.md`, which I did not read).

## Part 2: how NEW handles each theme

Rows give the NEW location, quoted or described. "Nothing found" names where I looked. NEW has no tests run by me.

| # | Practical theme (OLD evidence) | How NEW handles it |
|---|---|---|
| 1 | Review round limit misfired (5 of 5 changes; follow-ups above) | Prose only: `rules/findings.md:38-42` "A plan, or a delivery, that has been sent back with findings twice is not sent back a third time. Stop and show the owner...". Recommended as a gap at `audit/recommendations.md:178-182`. **No command code counts rounds**: `grep -i round bin/lib/*.mjs` finds no round counter (only unrelated "round-trips", "go round again"). |
| 2 | Findings handled in several records, settled repeatedly | `rules/findings.md:12-20` one line in the raising action's ledger entry, settled once; `constitution.md:205-210` clause 22; `rules/findings.md:36` "No route but `findings` is taken while a line is `open`" (also card step `Blocked if: a finding is open` at `cards/completion.md:19`). |
| 3 | Plan or spec contradictions found by plan review (about 137 headings) | `cards/plan-review.md:20-` steps `read-plan`, `research-sufficient`, `research-covers`, `meaning-sound`; `constitution.md:142-147` clause 11 (the plan is reviewed as a whole). The same-context default is `constitution.md:155-162` clause 13; independence rule `rules/independent-review.md`; step `independence-right` at `cards/plan-review.md:57`. |
| 4 | Overstated or unreproducible evidence (141 headings) | `records/plan-ledger.md:104-106` result words `passed`, `not applicable` with reason, `not verified` with reason, `waived` with the owner's words; "A check that was skipped or could not run is `not verified`, never `passed`". `constitution.md:185-191` clause 18 (observable completion), `:100-103` clause 4 (waivers). `cards/completion.md:19` blocks if a scenario has no evidence. Whether delivery review re-runs checks is judged by the reviewer (prose, `cards/delivery-review.md`, not examined line by line). |
| 5 | Owner approvals: many stops, words paraphrased or lost ("Appprve", "Approve") | Three stops, `constitution.md:90-95` clause 2; owner's words required for a route that stops for the owner: `bin/lib/action.mjs:359-361` refuses with `needs-owner` unless `--owner "<their words>"`. Approval entries in `records/governance-ledger.md:9-18` (kind approval; the approved text "is not repeated here"). PLAN.md:247-250 lists "the approval entries repeat the approved text" as an open item raised by the toy run. |
| 6 | Protected-meaning edits without approval; "unauthorized change completion" revert (`61f0e5e8d`) | `constitution.md:96-99` clause 3; `:216-219` clause 24; `rules/always.md:35-53` "When the kit applies". Completion needs the owner's answer: `cards/completion.md:20-22` `accept` "Stop: always". Command applies Delivered changes: `cards/completion.md:31-33`. |
| 7 | Guard blocked legitimate work (completion stopped 3 times on record-only link issues) | Not carried: the old 370 refusals were listed in `audit/action-guards.md` and NEW keeps few. `cards/completion.md:53-55` "Every check runs before the owner is asked; after the owner's yes the route only applies and merges, and asks nothing more." The link check is gone because OpenSpec was left out (`audit/recommendations.md:141-144`). NEW refusal examples: `worker-out`, `no-such-model`, `needs-owner` (`bin/lib/hand.mjs`, `bin/lib/action.mjs`). I did not measure how often NEW's own guards refuse. |
| 8 | Completion check over the 120 s harness limit | Project's declared check runs before merge: `cards/completion.md:58-59`; `bin/lib/integrate.mjs:94` spawns it with a per-check timeout (default 600 s, `bin/lib/config.mjs:3,34`). It runs in the foreground inside the route command. Nothing found for running it in the background or returning early (looked in `integrate.mjs`, `complete.mjs`, `docs/completion.md`). |
| 9 | Cost and time unmeasured per change; measure command built late | Cost is in the route commit: `docs/completion.md:84-94` ("Every route commit records what its action used ... `govkit status` and completion's inputs show the cost of a plan beside its Budget"); `bin/lib/usage.mjs:1-20`. The full old report (`measure.mjs`: per-action, owner messages and stops, compactions) is **parked**: `audit/recommendations.md:147-148`, PLAN.md:114 ("needs the parked `measure` command"). `PLAN.md:273-275` "Parked" section itself says "Nothing yet". PLAN.md:261-266 lists cost-estimation research as an owner follow-up. Budget "has no unit" (PLAN.md:255). |
| 10 | Governance record commits about 90% of a project's commits | Not reduced: one commit per route, `execute` included (`docs/action-command.md:91-93,185`; PLAN.md:160). Records on three branches (PLAN.md:185-188). Nothing found that measures or limits commit volume. |
| 11 | Wrong model or reasoning level chosen without the owner | `config/model-roles.yaml` sets a model per role "once for the project" (`constitution.md:157-158`); `bin/lib/launch.mjs:13-21` resolves it; `bin/lib/hand.mjs:153` refuses `no-such-model` if the host lacks it. Owner approval of the model at launch: nothing found in the code (grep "approv" in launch.mjs and hand.mjs did not match). Model choice by difficulty is "postponed" (PLAN.md:176). |
| 12 | Isolated review dispatch broke (reviewer pair, diff over 1 MiB) | `bin/lib/git-store.mjs:15` and `launch.mjs:43` use `maxBuffer` of 1<<28 and 1<<26 (so the old 1 MiB limit is not present). The reviewer is independent only when a result was returned: `bin/lib/action.mjs:298` `not-independent`. A delivery review runs on the planner role (PLAN.md:114, owner 2026-12-04). |
| 13 | Workers left open, late returns, stale notices, archived sessions running | `bin/lib/hand.mjs:138-155` a hand whose worker ended unwaited is marked `failed`; `worker-out` refusals when one is still out (`hand.mjs:140-144`); one worker at a time (PLAN.md:271). A worker that never ends is "reported `running` at every wait and nothing stops it" (PLAN.md:114). Closing the planner's own session and killing archived sessions: nothing found. |
| 14 | Follow-ups lost or committed late | `rules/follow-ups.md:14-31` one file, written when noticed through `govkit follow-up`; the command commits it at once (`bin/lib/follow-up.mjs:87` `commitRecords`, message "follow-up: <id> (<target>)"). `constitution.md:211-215` clause 23. |
| 15 | Owner-facing language: codes, item numbers | `rules/always.md:55-60` "Everything has a code or a number ... say what it is in plain words first, and put the code in brackets after it. Never a bare code." Prose only; no command check found. |
| 16 | Questions and directions in the same turn (act before answering) | `rules/always.md:61-63`. Prose only. |
| 17 | Output cut or piped so the agent saw nothing (OLD P5 "output-cut", 12 of 49 hits) | `bin/lib/output-check.mjs` exists (74 lines; I did not read it). PLAN.md:258-259 raises "A piped kit call shows the agent nothing" as open. |
| 18 | Card and rule growth, repeated sentences | `bin/check-cards.mjs` runs `check` from `bin/lib/framework.mjs` (schema checks). Card budget is **parked** (`audit/recommendations.md:147-148`); `docs/placement.md` is the authoring guide (PLAN.md:214). A size limit per card: nothing found in `check-cards.mjs` itself; I did not read `framework.mjs` `check`. |
| 19 | Slow tests (251 of 865 active minutes) | `standards/testing.md:20,34-36` "a slow test or run is reported, never failed"; time targets by level (Start/Growing). Only given to plans whose Tests section is not "none" (PLAN.md:198-201). No command measures test time (nothing found in `bin/lib`). |
| 20 | Live-test method for instructions, decision-point tests (15 follow-ups) | `standards/live-check.md` (21 lines) "is the old roadmap's method" (PLAN.md:214-215). PLAN.md:202-203 "Not carried over: the live-check rules for agent behaviour". The two statements both appear; I did not reconcile them. |
| 21 | Research stopping short or passing partial reports | `rules/research.md:35-40` budget per question and stop conditions; `cards/plan-review.md:20-33` steps `research-sufficient` and `research-covers` judge enough research. A command check that a budget-stopped unit is marked partial: nothing found. |
| 22 | Sequence and status wrong (28 follow-ups about derived state) | PLAN.md:206-207 "Item and plan states are derived from entries, never written". Idea lifecycle and sequence are dropped: `audit/recommendations.md:217-220`. |
| 23 | OpenSpec constraints: 500-character requirement limit, archive rehearsal, spec drift | Dropped with OpenSpec: PLAN.md:157 "No OpenSpec formats"; `audit/recommendations.md:141-144` "Everything OpenSpec". No equivalent limit in NEW: `grep 500` in records, cards and `plan.mjs` finds nothing relevant. |
| 24 | Windows and Paseo mechanics (18 packets, 106 commits mention Windows) | NEW has Paseo launch and a plain command-line fallback (`bin/lib/launch.mjs:117`; PLAN.md:92). "Windows": no mention in NEW outside `audit/`; `grep -il windows` over govkit `.md` and `.mjs` excluding audit returned nothing. |
| 25 | Release, install and upgrade (8 packets, 8 improvement-themes) | Step 9 "Cutover and migration" is only a stub: PLAN.md:151-154. `install.mjs` is parked (`audit/recommendations.md:147-148`); PLAN.md:256-257 notes that kit standards are read from the kit's own folder pending the install step. |
| 26 | Over-building proofs and ceremony (247 calls vs a bar of 134; "prevent-proof-system-overbuild") | `constitution.md:117-120` clause 7 minimum sufficiency; `:155-162` clause 13 start simple. PLAN.md:253-254 records a toy-run observation: "On a very small change, the two same-context reviews restated the plan and found nothing". |

Not found anywhere in NEW (searched constitution, PLAN.md, cards, rules, records, bin/lib): a limit on how many files or lines one small change's records may reach (the OLD smallest changes had 6 to 8 record files); a count of owner stops per change.
