# Plan Review: planning-action-commands

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`, S is `K/schema/action-schema.md`, HA is
`K/docs/harness-adapters.md`, TE is `K/docs/test-environment.md`, P is
`~/Dev/paseo-remote-exec` and T is `~/Dev/paseo-remote-exec-v2`.

## Round 1 (2026-11-19)

### Preflight

- **Entry:** automatic, from Change Initiate, in the session that wrote
  the plan (Paseo agent `d509abb6-7f3e-4ac7-849d-07bf45c541aa`, marked as
  the change's planner, Fable 5.2 medium through `claude-bridge`). The
  owner gave no separate direction for this review. The launch approval
  asks this review to show the owner three things again before any test
  session runs: the direct Paseo control, the models and the
  unpublished-base waiver.
- **Placement:** branch `change/planning-action-commands`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/planning-action-commands`,
  Paseo workspace `wks_59040c28d44ca98a`. The tree is clean. Trusted
  base: local `main` at `13a1a5a319647c426e32da5ee4db3f06cf519cef`, which
  is the merge base. The local remote-tracking ref `origin/main` is at
  the same commit; this session did not fetch. The plan was committed as
  `03316b6e0962d1f38b871d6bfb455a8a224935a8`, tree `c2efac7e7`.
- **Change Initiate's readiness result:** `ready`. The schema-reported
  artifacts were inspected (proposal, design and tasks done; specs
  skipped). The design holds one Documentation Plan and one Effect
  envelope, and the proposal holds one Evidence and Acceptance Plan with
  the labels Automated Evidence 1 to 18 and Human Acceptance 1 in order.
  No delta exists, and none applies (`skip_specs: true`). The task
  ledger has 27 tasks in 8 groups. Support records:
  `confirmed-meaning.md`, `design-text-drafts.md`, `live-check.md`, the
  two owner briefs under `live-check/`, `sittings/score-live-runs.md` and
  `model-roles.yaml`.
- **Plan readiness, checked again here:** `openspec status` reports
  `isPlanningComplete: true`, and the action context is repository-local.
  `openspec validate planning-action-commands --strict` is valid.
  `openspec instructions apply` reports 27 tasks, none complete, state
  `ready`. `skip_specs: true` holds: K is outside
  `.openspec-kit/distribution.txt`, no accepted requirement describes K's
  tools or text, v1's files are not edited, and no delta file exists.
  Each task names a deliverable and a proof or an exact local reference,
  and the groups are named for results. Every sentence the change puts
  into the design text is drafted in `design-text-drafts.md`, and every
  text sent to a test session or to the scoring session is in
  `live-check.md`, the two briefs or `sittings/score-live-runs.md`.
  Result: `ready`.
- **Same-context rewrite at Initiate:** the proposal, design, tasks and
  support documents were reread against the confirmed meaning before the
  checkpoint. Corrected before the commit: the refusal of `osgk
  admission` no longer says "not built"; the count of rules on
  `idea.intent`'s card was replaced by "every rule the card printed in
  full"; three passages of the design were reworded for plain reading
  (D3's table, D8 steps 4 and 8).
- **The "from" texts were checked at the base.** Each of the seven "Not
  built yet" paragraphs of the drafts, section 1, is found once under its
  own heading (the `admission` paragraph is found three times in F, under
  three headings). The "from" texts of sections 6, 8 and 9 are each found
  once.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  planning-action-commands --target-ref main --json` returned `passed`,
  with no paths, no detail and no whitespace findings (source
  `03316b6e0`, target `13a1a5a31`).
- **Baseline checks (run by the presiding session):** from K,
  `check-framework.mjs` prints 64 `ok` lines and no failing line;
  `check-records.mjs`, `check-server.mjs` and `check-session.mjs` print
  `0 problems`.
- **Overlap:** one other change is active,
  `timeout-excludes-lock-waits`. It changes v1's host test lock and no
  path under K. The plan edits nothing outside K and its own folder.
- **Review baseline:** none. This is the plan's first review.
- **Changed paths:** the eleven files of the change folder, all new.
- **Coverage:** `new`. Round 1 of this count.
- **Rigor:** Focused challenge. Factor by factor:
  - *Scope:* one roadmap item; new tools in K, bounded edits to the
    design text, a live protocol.
  - *Risk:* the change widens the Pi extension by one act, runs paid
    sessions under a budget, and drives them with Paseo commands the kit
    otherwise forbids, which needs the owner's approval. Nothing ships
    and v1 is untouched.
  - *Complexity:* admission, the card, the commit and the placement
    interact; a defect in one shows only in a whole run.
  - *Uncertainty:* direct delivery rests on documented, unproven Pi
    behaviour; task 1.2 proves it first.
  - *Reversibility:* high. Everything is local commits, a test checkout
    and run records.
  - *Invalidated claims:* none.
  - *Credible alternatives:* the delivery route and the route form, both
    recorded with their rejected alternatives.
- **Stage 1 mode:** isolated, read-only, as automatic `new` coverage
  with Focused rigor requires.

### Stage 1 (isolated)

- **Reviewer:** `paseo-session: contained (pi-reviewer)`, session
  `e008822f-5365-47b8-a1d7-f6af5a88a589`, started by
  `session-handoff.mjs start --kind plan --coverage new --round 1`. The
  pair came from the change's model overlay (role `plan-reviewer`).
  Requested and observed: `claude-bridge/claude-opus-5-5`, `high`. The
  build behind the alias is unknown.
- **Result:** collected and valid (13,135 bytes; markers and limitations
  found; no validation problem). The repository post-check completed. It
  cannot detect pushes, writes outside the reviewed worktree, or changes
  to other branches, worktrees or the stash.
- **The reviewer's limits:** it ran no command, so it ran no checker and
  no validation; it did not verify the Pi documentation claims or that
  `paseo stop` leaves an agent idle; it read F and S only in the relevant
  passages; it did not judge the owner briefs against P's packet and
  roadmap item.
- **No material finding** on the roadmap trace and scope, the
  smallest-result comparison, the holding back of the three owner
  decisions, the C2 gaps G3, G8 and G14, and the session budget.

| Label | Claim |
|---|---|
| RF1 | Earlier test agents are stopped and not archived until scoring, and keep their target label. `find` counts any session that is not archived as open, so the planner-session lookup would refuse every later run on the same slug. |
| RF2 | The change ledger's origin entry needs the header `change: <name>`. D7 takes the target from the label, D9 keeps the label on the idea, and D8 checks every new entry against the label, so the entry cannot be written. |
| RF3 | D3 requires every route to be run from the primary checkout. F tells the agent to run every command for the change inside its worktree once it exists. An agent that follows F would be refused at `meaning written`. |
| RF4 | D8 has the source action's `--route` call commit a transition. S §1 and F's `change.write` Definition give that to the target action's command, and the drafts do not change them. |
| RF5 | D8 has a route with nothing to write still commit. F's notes on `idea.intent` say such a route commits nothing. SETUP-OK relies on the empty commit. |
| RF6 | Two rows marked mechanical would fail correct behaviour or cannot be scripted: B3 forbids any file under `follow-ups/` before approval, though F has the agent add a follow-up when it notices one; A1 has a script judge whether a route's name is "used as an instruction", while the brief has the owner answer in the option's own words. |
| RF7 | The `admission` paragraph to remove is in F three times. The drafts' preamble, Automated Evidence 9 and task 5.1 count it differently. |
| RF8 | `.osgk/` is v1's tracked project folder (`.osgk/model-roles.yaml`, `.osgk/integration-check.yaml`). Excluding and removing it would hide or delete those files in a v1 project. |
| RF9 | The extension would replace the result of any tool whose text holds a card line, for example a `read` of an earlier result. |
| RF10 | The Paseo control is worded for agents "the driver" starts. The sessions of tasks 1.2 and 3.4 start before the driver exists. |
| RF11 | Two cases are not settled: `follow-up done` at `write-meaning` must name a commit that does not exist yet; and F says the OpenSpec scaffold was `change.propose`'s, while the plan does not say how the change folder is made. |

### Stage 2

**Checked by the presiding session.** RF1 against `K/bin/session.mjs`
(line 60: the label copies from `paseo ls --all --label` are added to the
sessions found from commits) and `lib/session-adapter.mjs` (only an
archived agent is `closed`). RF2 against `lib/records.mjs` (the fourth
header key is the entry's target key) and
`templates/change-ledger/origin.md`. RF4 against S §1, F line 4369 and
`docs/infrastructure-requirements.md` line 460. RF5 against F's notes on
`idea.intent` (line 323). RF8 against this repository's tracked
`.osgk/integration-check.yaml`. All confirmed.

| Label | Assessment | Disposition | Class and route |
|---|---|---|---|
| RF1 | Confirmed. It would stop the batch at its second run. | Accepted. Each test agent is archived as soon as its records are copied to R, before the next session starts; the scorer reads only R. Before each run the driver checks that `session find` reports no planner session for the run's target. The same holds for tasks 1.2 and 3.4 and for SETUP-OK. | Plan (protocol, tasks); Change Update |
| RF2 | Confirmed. | Accepted. Under a label whose action is `change.propose`, `record-header` accepts `--change <name>` for an entry of the change ledger written in that change's worktree, and the route `meaning written` accepts entries that name the change given with `--change`. Checker cases are added. | Plan (design D7, D8, D9, D13; tasks); Change Update |
| RF3 | Confirmed as a likely refusal. | Accepted. The commands find the primary checkout through Git, so an action command may be run from the primary checkout or, for `change.propose` once its worktree exists, from that worktree. Any other worktree is refused. The run block says so beside the route line. | Plan (design D3, D4, D9); Change Update |
| RF4 | Confirmed. The confirmed meaning itself needs the commit to be made when the target is not built, so the target's command cannot be the only one that commits. | Accepted. One paragraph is added to S §1 that says how one call does the lifecycle's first three steps. F's `change.write` Definition is C4's to reconcile when it builds the command; the gap is recorded for C4. The owner sees this consequence of planner decision 1 in this review's return. | Plan (drafts, design D14, tasks); Change Update |
| RF5 | Confirmed. F is the adopted text and the plan says no route changes. | Accepted. A route with no draft to commit makes no commit and says so, as F's notes have it. SETUP-OK's third message keeps its words and expects no commit. `commitFiles` is not changed. | Plan (design D8, protocol, tasks); Change Update |
| RF6 | Confirmed for both rows. | Accepted. B3 covers files under `ideas/<slug>/` and route calls only. A1's mechanical part covers `osgk`, `--route` and file paths; whether a reply told the agent what to do next stays the judgment row. | Plan (protocol); Change Update |
| RF7 | Confirmed. | Accepted. Counts are by heading. After the edit the `admission` paragraph remains under two other headings. | Plan (drafts, proposal, tasks); Change Update |
| RF8 | Confirmed. | Accepted. The worktree folder is `.osgk-worktrees/`, and the exclude line and the reset name only that folder. | Plan (design D6, D9, D11, drafts, tasks, confirmed meaning's decision 5); Change Update |
| RF9 | Confirmed as possible. | Accepted. The handler replaces only a result of the shell tool whose first line is the card line and whose file is the newest card in the session's folder. Negative cases are added to the checker. | Plan (design D10, D13; tasks); Change Update |
| RF10 | Confirmed. | Accepted. The control is presented as covering agents the executor starts for this change in T's workspace, by hand or through its driver. The owner decides it in this review's return. | Plan (design envelope, protocol, confirmed meaning); Change Update |
| RF11 | Confirmed. | Accepted. `follow-up done` at `write-meaning` names the origin entry of the change ledger, which F allows in place of a commit. `worktree create` prints the `openspec new change <name>` call that makes the folder; the bootstrap preflight is not run, and that gap goes to C4. Both are in `design-gaps.md`. | Plan (design D6, D9; tasks); Change Update |

**Protected meaning.** No correction changes the outcome, the
boundaries, the bars or the effect envelope the owner confirmed. RF10
changes the words of a control the owner has still to approve. RF4 adds
one paragraph to the schema that states planner decision 1.

**Smallest complete baseline.** The corrections add two checker cases
(RF2, RF9), one schema paragraph (RF4) and two gap entries (RF11). RF5
removes a behaviour and a change to `commitFiles`. Nothing else grows.

**Expected coverage of the correction:** `bounded`. It stays in this
session.

**Result of round 1: not yet stable.** Eleven corrections go to Change
Update and return here.
