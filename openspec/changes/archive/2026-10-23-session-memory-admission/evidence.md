# Evidence

## 1.1 Archive assumption (design D4)

- **Claim:** `paseo stop` plus `paseo archive` ends a Pi agent's process and returns its memory.
- **Method:** scratch agent `67bd8938` (title `OSGK scratch D4 archive check`, started with `paseo run -d`, prompt "Reply only ready.", idle after one turn). Pi process 112852 (RSS 173 MiB at stop time) with three MCP child servers, 112868/112869/112875 (RSS about 150–180 MiB each). Raw output: `evidence/1.1-run.txt`, `evidence/1.1-stop-archive.txt`.
- **Result:**
  - Before stop: all four processes alive; `MemAvailable` 13,396,116 kB.
  - After `paseo stop`: all four still alive (the MCP children had shrunk to about 150 MiB); agent status `INTERRUPTED`; `MemAvailable` 13,359,684 kB.
  - After `paseo archive`: no process remained (Pi and all three children gone); status `closed`, `Archived: true`; `MemAvailable` 13,599,660 kB.
- **Conclusion:** the D4 pass condition holds for the process. `stop` alone does not end the process; `archive` does. Stop then archive is therefore the used means for task 3.
- **Limitation:** `MemAvailable` rose by about 240 MB, less than the roughly 700 MB summed RSS of the four processes. The host was also running other sessions, so the reading is noisy and shared pages are counted once. The rise is directionally consistent but not exact. Total RSS here is lower than the 1–1.5 GiB estimate because the session had run only one turn.

## 2.1–2.3 Admission check (D1)

- **Claim:** the shipped config holds the D1 defaults and `parseReadableYaml` reads it; `checkAdmission` admits or refuses per D1; both launch paths call it before any start.
- **Command:** `node --test tests/session-handoff.test.mjs` (50 pass, 0 fail). New cases: shipped config, trigger table with boundaries, unreadable/PSI-unavailable, env overrides and malformed values, non-Linux skip, refusal-starts-nothing on `startLifecycle` (real check, `OSGK_SESSION_RESERVE_MIB=999999`; the only call is `ls --json`) and `startReview` (injected refusal; zero calls), skip reported in the result.
- **Existing cases:** the tests that count Paseo calls take an injected admitting reading (`checkAdmission: admit`), so they do not depend on the host's memory.
- **Superseded in part by 2.4:** the session-cap cases and the `ls --json` call counted here were removed; see "2.4 Remove the session cap".
- **Limitation:** the lifecycle refusal case reads the host's real `/proc` under the forced reserve; it refuses on any host with less than about 1 TiB available.

## 3.1–3.2 Source close (D2, D3)

- **Claim:** the lifecycle packet carries "Source session close" only for this change's live executor in its worktree; `close-source` follows D3 and never sends, deletes, or stops/archives on a refusal.
- **Command:** same test file. Packet cases cover an executor (section present) and absence for plan-review and initiate planners, a hand-started session, another change, another cwd, an archived agent, a failed inspect, no agent ID, an Initiate entry and a work packet. `close-source` cases cover closed, self, unknown (failed inspect and mismatched ID), already archived, not-executor (planner, initiate, other change, other cwd), still running (not idle and wait failure), ambiguous, non-Linux, and the CLI route. The updated "exposes only start and close-source" test still refuses wait, collect, end and detach.
- **Design note:** the CLI uses the existing `paseo-start-only` reason for refused operations, so that reason's name is unchanged.
- **Means used:** `stop` then `archive`, as task 1.1 verified.

## 4.1 Documentation (D5)

- **Edits:** `.openspec-kit/standards/harness-workspaces.md`: launch step 2 sentence, step 4 packet sentence, new `### Host memory admission` subsection (triggers, settings table, per-host overrides, Linux-only, receiver paragraph), and both helper-operations sentences. `.openspec-kit/config/session-admission.yaml` header links to `#host-memory-admission` and lists the variables. No rule outside D5 changed.
- **Same-context rewrite (execution-owned reconciliation):**
  - *Host memory admission subsection:* rewritten once. The opening sentence ("Before any Paseo start, lifecycle, work or isolated review …") was hard to read, so it became "Before the helper starts any Paseo session (lifecycle, work or isolated review), it refuses …". Otherwise materially simplified from the D5 outline into a bullet list, a table and two short paragraphs.
  - *Step 2, step 4 and operations sentences:* substantially retained. Each is one sentence from D5, and the command names, reason names and anchors must stay exact.
  - *Config header comment:* substantially retained. It is a link plus the variable list, which are identifiers.
  - No meaning change found, so nothing returns to Update.
- **Anchor check:** `#host-memory-admission` is the heading `### Host memory admission` added in the same file. The existing anchors used are unchanged.

## 5.1 Automated evidence 2

- `openspec validate session-memory-admission --strict`: valid.
- `git diff --check`: clean.
- Diff-stat paths (`git status --short`): every changed path is in design § Effect envelope (`bin/session-handoff.mjs`, `lib/session-handoff/{admission,index,paseo,review}.mjs`, `config/session-admission.yaml`, `harness-workspaces.md`, `tests/session-handoff.test.mjs`, this change's `tasks.md`, `evidence.md`, `evidence/**`). A first draft also exported a helper from `launch.mjs`, which is outside the envelope; it was reverted and the helper is local to `paseo.mjs`.
- Full suite (rerun after 2.4, same result as the first run): `node --test "tests/*.test.mjs"` (Node 22 does not accept the bare directory form `tests/`): 320 tests, 317 pass, 2 skipped, 1 fail. Raw output: `evidence/5.1-full-tests.txt`; checks: `evidence/5.1-checks.txt`.
- **Limitation, not met literally:** the one failure is `tests/agent-action-runtime.test.mjs`, which cannot load because this worktree has no `node_modules` and the file imports `@earendil-works/pi-coding-agent`. It fails identically on the plan base `fe979660` (extracted with `git archive` into a temporary directory: `ERR_MODULE_NOT_FOUND`, 0 pass), and it does not touch session-handoff code. I did not install the package, because installing is outside the envelope. Change Review should judge whether this pre-existing environmental failure satisfies "all pass".

## 2.4 Remove the session cap

- **Claim:** the delivered work has no session cap, open-agent count or `ls --json` call; admission is by reserve and pressure only.
- **Changes:** `admission.mjs` (no `session-cap` setting, `OSGK_SESSION_CAP`, `openAgents`, `ls --json`, cap trigger, or `run` parameter), `session-admission.yaml` (key and header line), `harness-workspaces.md` (cap trigger, table row, cap-at-least-1 clause; added "no limit on the number of sessions"), and the cap cases in `tests/session-handoff.test.mjs`. Added: "500 agents open, memory sufficient → admitted, no call made" and "`MemAvailable` unreadable or absent → refused". The lifecycle refusal case now expects zero Paseo calls.
- **Checks:** `grep -rn -i -E 'session-cap|OSGK_SESSION_CAP|openAgents'` over the four paths finds nothing; `node --test tests/session-handoff.test.mjs` 50 pass; full suite as in 5.1 (317 pass, same single pre-existing failure); strict validate and `git diff --check` clean.
- **Same-context rewrite:** the `harness-workspaces.md` trigger paragraph was shortened and rewritten once; no meaning change beyond the owner decision.

## 6.1–6.2 Real-use refusal and admission (this host)

- **6.1:** withdrawn with the cap; nothing archived before launching.
- **Claim:** admission refuses on memory with measured values and starts nothing, and admits with many agents open.
- **Refusal:** `OSGK_SESSION_RESERVE_MIB=999999 node .openspec-kit/bin/session-handoff.mjs start --work --task-file <"Reply only ready."> ...` returned `host-memory-insufficient`, `failed: ["memory"]`, `measured: { memAvailableMib: 15845, pressure: 0 }`, `thresholds` with `reserveMib: 999999`, and the manual packet. Open agents: 23 before, 23 after. Raw: `evidence/6.2-refusal.txt`, `evidence/6.2-agents-before.txt`.
- **Admission:** the same launch without the override, with 23 agents open, started scratch agent `ce73c1fa` (`OSGK work session-memory-admission [eec4e17e]`, count 23 → 24). It replied "ready" and went idle. Raw: `evidence/6.2-admission.txt`.
- **Close by the D4 means:** `paseo stop` then `paseo archive`; `inspect` shows `closed`, `Archived: true`; count back to 23. Raw: `evidence/6.2-close.txt`.
- **Limitation:** the scratch task was trivial; the 23-agent figure shows the removed cap no longer refuses, not a stress test.

## 6.3 Real-use `close-source` (design § Evidence design)

- **Claim:** `close-source` closes an executor-titled agent of this change and refuses a planner-titled agent without touching it.
- **Method:** scratch agent `4cfe28ce` started with `paseo run -d` in this change's workspace, title `OSGK osgk-change-execute session-memory-admission [5c7a7c40]`, prompt "Reply only ready."; idle after one turn. Then `node .openspec-kit/bin/session-handoff.mjs close-source --agent <id>` from this Execute session. Raw output: `evidence/6.3-run.txt`, `evidence/6.3-close-source.txt`.
- **Result (executor):** status `closed`, reason `source-closed`. The Pi process 355343 and its three MCP children (RSS 212 MiB plus about 180 MiB each) were running before and gone after; `inspect` shows `closed`, `Archived: true`. The helper's own `MemAvailable` reading went from 13,328 MiB to 13,764 MiB (+436 MiB); an outside reading went from 13,779,476 kB to 14,201,688 kB (+412 MiB). Both are consistent with the roughly 750 MiB of resident memory freed, allowing for shared pages and other host activity.
- **Result (planner):** `close-source --agent fb1720cb` (this change's Initiate planner, title `OSGK osgk-change-initiate session-memory-admission [654908c1]`, same worktree) was refused with `close-source-not-executor`, exit 1. It was still `idle` and `Archived: false` afterwards.
- **Limitation:** the scratch agent had run one trivial turn, so its footprint is smaller than a long working session's.

## Escalation to Plan Review Stage 2: remove the session-cap trigger

- **Source:** the owner, after the 6.1 report that 22 open agents exceed the default cap of 10: "why is there a default cap. the cap should be memory capacity based on absolute number of sessions" and then "approve removing the cap. update the plan."
- **Blocker:** tasks 6.1 and 6.2 cannot run, because the cap trigger refuses every launch on this host while the memory check alone would admit.
- **Finding:** the cap is protected plan meaning (proposal item 1 and 2, D1 table and triggers, D5, spec scenario "Session cap reached", tests, config, standard, the 10-vs-20 risk, task 6.1). Removing it is a plan change, not an Execute correction.
- **Owner decision:** remove the cap trigger and its `session-cap` setting and `OSGK_SESSION_CAP` variable entirely. Admission is by memory capacity only: reserve and pressure.
- **Options:** (1) remove entirely [owner chose this]; (2) keep it optional and off by default.
- **Recommendation:** option 1, as chosen. After Update, task 6.1 needs no archiving, and delivered code, tests and docs for the cap must be removed in Execute.
- **Delivered work to revisit:** `admission.mjs` (cap setting, trigger, `openAgents` count, `ls --json`), `session-admission.yaml`, the harness-workspaces table and trigger list, and the cap and open-agent cases in `tests/session-handoff.test.mjs`. Task 6.1's evidence is not yet recorded.

## Change Review round 1 — Preflight

- **Provenance:** automatic (Execute frozen result at `048994d0`, all 12 tasks done).
- **Review baseline:** none independently reviewed for delivery; plan base `fe979660` (last stable plan before delivery). Round 1 of at most 3.
- **Coverage:** new. Factors: scope (new module, two launch paths, new operation with a destructive-adjacent stop/archive, standard edits); risk (stops and archives live agents, so a wrong match would end a planner); complexity moderate; reversibility good for code, none for an archived session; invalidated claims none; directly provable (unit cases plus real use in 6.2 and 6.3).
- **Stage 1 mode:** isolated, read-only, through the session-handoff helper.
- **Scope packet:** paths are exactly the design § Effect envelope writes (`admission.mjs`, `index.mjs`, `paseo.mjs`, `review.mjs`, `bin/session-handoff.mjs`, `session-admission.yaml`, `harness-workspaces.md`, `tests/session-handoff.test.mjs`, this change's `tasks.md`, `evidence.md`, `evidence/**`). Completed labels 1.1, 2.1–2.4, 3.1, 3.2, 4.1, 5.1, 6.1 (withdrawn), 6.2, 6.3. Known limitation: `tests/agent-action-runtime.test.mjs` fails to load without `node_modules`, identically on the plan base.

## Change Review round 1 — Stage 2 corrections

- CR-1 to CR-3 corrected in Execute (see `findings.md`). `node --test tests/session-handoff.test.mjs`: 50 pass, 0 fail. Strict `openspec validate` valid; `git diff --check` clean. The `session-cap|OSGK_SESSION_CAP|openAgents` grep is still empty. The full suite was not rerun: the change touches only the admission module, the two callers (which the session-handoff tests exercise) and a spec word.
- Preserved: all earlier real-use proof (1.1, 6.2, 6.3), which does not depend on the changed lines except that the 6.2 launch passed `run`, now unused.
- Human Acceptance 1 (owner reviews the real-use proof) is pending.

## Human Acceptance

- **HA 1 (owner reviews the real-use proof and accepts it): passed.** Source: owner, "pass ha and complete." after the evidence summary and the stated limitations (CR-4 `node_modules` failure, trivial scratch turns, simultaneous-launch race). The same words approve the transition to Change Complete.

## Change Complete

- **Guards:** all 12 tasks done; Human Acceptance 1 passed; Change Review round 1 findings CR-1 to CR-3 corrected, CR-4 disclosed (see `findings.md`); no recorded review blockers, so no waiver. **A** = `e733572b`; **T** = `dcd9b07b` (`main` = `origin/main`); policy balanced.
- **Origin item:** roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`, item A. Status edit prepared from **T** (file identical on **T** and the branch): `- **Status:** Done; [session-memory-admission](../../openspec/changes/archive/2026-10-23-session-memory-admission/).` Preparation-entry bytes: unmodified file at **T**.
- **Rehearsal 1:** `whitespace-failed` on five raw captured outputs (`evidence/1.1-run.txt`, `1.1-stop-archive.txt`, `5.1-full-tests.txt`, `6.2-close.txt`, `6.3-run.txt`: trailing whitespace from CLI table and test-runner output). The Done edit was left in place; it is the identical edit from the same **T**.
- **Rehearsal 2:** same arguments plus `--preserved-evidence` for those five files; `passed`. Each finding has disposition `preserved-evidence` with equal source and destination blobs. The raw whitespace is retained, not cleaned.
- **Archive:** `openspec-native.mjs archive session-memory-admission --json --yes` once: archived as `2026-10-23-session-memory-admission`; `governed-work` spec updated (added 5, modified 3, removed 0, renamed 1).
- **Compare-synced:** `passed` against rehearsal 2's JSON; no archive divergence.
- **Links:** no repository-relative Markdown links in the archived change outside evidence text, and no incoming references to the active path; no rewrites.
- **Strategy reconciliation:** the Done edit only; no priority, sequence, dependency or boundary change. Item B ("after A") is unaffected. No Roadmap Develop input.

## Completion stop: integration helper reports an ambiguous merge base

- **State:** archive, spec sync and Done status are committed as **C** = `d1eafaf7e5e70d819c9c1a6c8546f88d1ea0e938`, a first-parent descendant of unchanged **A** = `e733572b`. **T** = `dcd9b07b8edc0459cf406fc99fca9a3417975cbd`. Strict spec validation passed, the session-handoff tests pass (50), and `git diff --check` is clean outside preserved evidence.
- **Failure:** `./osgk integrate-paths --tip <C> --expected-default <T> --json` returned `status: stopped`, reason `ambiguous source/default merge base`, for each candidate base (full SHAs `482dea2e…`, `37bb6004…`, `e09c164b…`). `git merge-base --all C T` returns two bases, `37bb6004` and `e09c164b`. Cause: the branch's planning base `482dea2e` merged `origin/main` `37bb6004` with the local commit `e09c164b`, and `main` took the same content by a different merge; `482dea2e` is not an ancestor of `main`.
- **Not run:** `./osgk integrate`, any merge, push or cleanup. No state outside this worktree changed.
- **Judgment:** protected meaning is not affected; this is a history-shape problem. The skill permits one merge of **T** only for a conflict proven mechanical, and none exists, so completion cannot add that merge without the owner's grant.
- **Options:** (1) merge **T** into this branch as a single owner-granted reconciliation merge, then rerun `integrate-paths` and `integrate` (recommended: it makes **T** an ancestor, so the base is unambiguous, and it is the only content-neutral route; the prospective merge already passed rehearsal with the T-side `harness-workspaces.md` changes); (2) integrate by hand outside the helper; (3) leave **C** as is.
- **Resumption:** Change Complete "Resume after the real archive", from this checkpoint.
