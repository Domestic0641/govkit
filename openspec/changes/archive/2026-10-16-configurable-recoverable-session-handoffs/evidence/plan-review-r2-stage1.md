# Isolated Plan Review: Stage 1 result (round 2)

**Target:** change `configurable-recoverable-session-handoffs` at `change/configurable-recoverable-session-handoffs@d156021c9274b23b4f51a9239b2b5d9875984ea9`.

**What I read:**
- `proposal.md`, `design.md`, `tasks.md`, `plan-review.md` and the round 1 Stage 1 evidence
- the three delta specs
- the accepted `governed-work` requirements around launch approval and the helper (`openspec/specs/governed-work/spec.md:6834-6955`)
- the accepted `governed-review` reviewer precedence and records (`openspec/specs/governed-review/spec.md:2008-2060`, `:2136`)
- `.openspec-kit/lib/session-handoff/paseo.mjs`
- the Plan Review and Change Review skills

**Rigor:** Deep challenge, as recorded in Preflight.

**Round 1 corrections:** F1–F8 were broadly applied:
- AE9 now uses a mapped entry.
- The missing owners were added.
- The unclassified retry was removed.
- Task 1.2 was extended.
- Triggers are defined.
- *Model roles* is the canonical section, and the files were renamed.

The findings below are new, or are defects introduced by the round 1 Change Update.

No human Feedback Items were supplied. No finding grants or keeps any permission; each is advisory input for Stage 2.

---

## Review Finding 1: `always-ask` contradicts the approval scenarios the change keeps and does not reconcile them

- **Source:** Stage 1.
- **Claim:** The new requirement "The agent states the launch before it starts" makes the source session wait for the owner's yes under `always-ask`. It also makes the helper refuse a profile-selected launch without `--confirm <owner words>` (`launch-confirmation-required`, D3 gate table).

  The MODIFIED requirement "Launch approval comes from a named owner source" keeps two scenarios unchanged that say the opposite:
  - **"Owner asks for a new session":** the agent launches "without asking a further confirmation question".
  - **"Approved Initiate meaning launches the continuation":** the producing session launches "without a separate launch question and terminates".

  The planner role maps `osgk-change-initiate`. So under the Kit default, an Initiate continuation, or an owner request that names no pair, needs both no further question and the owner's yes with recorded confirmation words. Neither the plan nor the helper says which rule wins, or what words `--confirm` should carry in those cases.

  The owner's round 1 words ("the agent should say what they are going to do first and seek a yes") point to always asking. If so, the automatic Initiate continuation changes, and that is protected meaning. Neither the BREAKING note nor the reconciliation table discloses it: "Launch approval…" is marked only "Modified (setting as a review approval source)".
- **Affected surface:**
  - `governed-work` delta: "Launch approval comes from a named owner source" and its two scenarios; "The agent states the launch before it starts".
  - `design.md` D3 gate table and *Accepted-owner reconciliation*.
  - `proposal.md` BREAKING.
  - `tasks.md` 3.2 and 4.1 tests.
- **Evidence:** `openspec/specs/governed-work/spec.md:6846-6852`; the delta's MODIFIED "Launch approval…" keeps both scenarios verbatim; D2 planner `workflows` lists `osgk-change-initiate`.
- **Confidence:** High that the specs contradict each other. Medium on which behaviour the owner intends.
- **Suggested remedy:** Decide whether a launch request or an Initiate-meaning approval also confirms a profile-selected pair under `always-ask`.
  - If it does, say so in the requirement and define the `--confirm` source for those cases.
  - If it does not, change the two scenarios and disclose the change to the automatic Initiate continuation as protected meaning.

## Review Finding 2: An owner-named pair bypasses `always-external`

- **Source:** Stage 1.
- **Claim:** D3 says owner-named pairs skip the gate "because naming the pair is the approval". The gate table includes the `always-external` row, so a named pair would launch a local session under `always-external`. That contradicts the ADDED requirement "Always-external never launches locally" ("the helper SHALL start no local session"). Tasks 3.2 and 4.1 test "owner pair skips the gate" and "`always-external` → manual packet" separately, never together, so tests would not catch the conflict.
- **Affected surface:** `design.md` D3; `governed-work` ADDED "Always-external never launches locally" and "An owner-named model overrides the profile"; `tasks.md` 3.2 and 4.1.
- **Evidence:** D3 sentence before the gate table; delta requirement text.
- **Confidence:** High.
- **Suggested remedy:** State which wins. The likely intent is that a named pair overrides only the model and approval questions, not the route. Add a test for a named pair under `always-external`.

## Review Finding 3: Escalation authority under `never-ask` conflicts with kept reviewer rules, and triggers map to no tier

- **Source:** Stage 1.
- **Claim:**
  - **Rigor selects a tier under `never-ask`.** The governed-work trigger "the latest review recorded Deep challenge or Adversarial premise review rigor" lets an escalation "proceed after the statement" under `never-ask`. The plan-review delta says "Rigor SHALL NOT select a pair or a tier". Under `never-ask` with no owner present, the rigor trigger does select the tier.
  - **The agent selects the reviewer.** The governed-review MODIFIED "Only the owner selects reviewer configuration…" keeps "No agent recommendation … SHALL select a reviewer". But the ADDED "Reviewer escalation needs owner approval" lets the agent's judgment plus a written trigger dispatch an escalated reviewer under `never-ask`.
  - **Triggers have no tier.** Only the return-count trigger names one: once means first-line, twice means extraordinary. "The owner asks" and the rigor trigger name none. Under `never-ask` the agent would choose between `first-line` and `extraordinary` with no rule. The helper's `--trigger` is free text and is not checked.
- **Affected surface:** `governed-work` ADDED "Escalation follows written triggers" and "Escalation above the default tier…"; `governed-review` ADDED "Reviewer escalation needs owner approval" and MODIFIED "Only the owner selects…"; `plan-review` MODIFIED; *Model roles* (D5).
- **Evidence:** the three delta texts cited.
- **Confidence:** Medium-high.
- **Suggested remedy:**
  - Map each trigger to a tier. For example: rigor and one return mean first-line; two returns mean extraordinary.
  - Reword the "no agent recommendation selects" and "rigor SHALL NOT select" sentences so a project's `never-ask` setting is recognised as the owner's standing delegation, or exclude reviewer escalation from `never-ask`.

## Review Finding 4: The reviewer precedence text lets the profile answer local-or-external without the `always-ask` question

- **Source:** Stage 1.
- **Claim:** The MODIFIED "Only the owner selects reviewer configuration by precedence" orders the steps plan → Direction → "the reviewer profile's default tier" → "one exact owner question". Its scenario "No applicable pair exists" asks only when no usable reviewer profile "supplies the local-or-external choice". The MODIFIED "Isolated Stage 1 asks local or external…" asks only when "no earlier precedence step answers".

  Read together, a usable reviewer profile answers the route and the pair, and no question is asked. The ADDED "The reviewer role makes local the stated default" says the opposite: under `always-ask` (the Kit default) review states local, offers external and waits for a yes. That second reading matches the owner's round 1 decision. The precedence wording reproduces the round 1 F3 problem the owner rejected.
- **Affected surface:** `governed-review` MODIFIED "Only the owner selects…" and "Isolated Stage 1 asks local or external…"; D3 *Reviewer route*; Task 5.2 expected result.
- **Evidence:** delta text cited.
- **Confidence:** Medium-high.
- **Suggested remedy:** Make step 3 "the reviewer role's default tier under the `launch-approval` setting". State in both MODIFIED requirements that under `always-ask` the question is still asked, with local stated and external offered.

## Review Finding 5: AE9 / Task 4.4 delivers a live Plan Review packet into the worktree that Execute is using

- **Source:** Stage 1.
- **Claim:** Task 4.4 runs a real `start --entry osgk-plan-review` for this change into this workspace. The helper sends the full routing packet after the identity check, and the packet's recorded approval is "authentic owner direction" for that handoff. The receiving session will therefore start Plan Review:
  - Preflight;
  - possibly writing `plan-review.md` or committing;
  - possibly launching its own Stage 1 reviewer or asking the owner.

  All of this would happen in the worktree that Execute is changing, until the session is stopped "immediately after the result". The plan names no check that the worktree, branch and session list are unchanged after the stop. The packet also records an approval for a Plan Review the owner does not actually want. The round 1 suggestion of a "no-op-safe receiver" was not carried forward.
- **Affected surface:** `proposal.md` AE9; `tasks.md` 4.4; `design.md` › *Anticipated permissions and effects*.
- **Evidence:** `paseo.mjs` sends the packet after the HOLD prompt; the D4 step 8 send path; Task 4.4 text.
- **Confidence:** Medium-high. How quickly the receiver acts was not checked.
- **Suggested remedy:** Pick one of:
  - prove AE9 up to the observed-identity check without sending the packet (a test-only no-send switch);
  - target a disposable workspace.

  In either case, record a post-stop `git status`/`git log` and a `paseo ls` check as part of the evidence, and state the leftover effect in the Execute-entry approval request.

## Review Finding 6 (documentation): The plan says no lifecycle skill changes, but the Plan Review skill text becomes inaccurate

- **Source:** Stage 1.
- **Claim:** The Documentation Plan says no lifecycle skill needs an edit and that "`osgk-plan-review` step 8 stays accurate", based on a grep that "finds no ask instruction". That grep does match step 8: `osgk-plan-review/SKILL.md:324-326` says a missing `Isolated Stage 1 reviewer` choice "means ask only if a later automatic Preflight selects isolation". Under the new precedence, a missing plan choice means the reviewer role under `launch-approval`, which is not an unconditional ask. Step 4 in both review skills (`osgk-plan-review/SKILL.md:248`, `osgk-change-review/SKILL.md:205`) still says "owner-selected local/external route". Under `ask-on-escalation`, `never-ask` and `always-external` the setting selects the route.
- **Affected surface:** `design.md` › *Documentation Plan* (the closing claim) and D5 ("Lifecycle skills: unchanged").
- **Evidence:** the cited skill lines.
- **Confidence:** Medium. Step 4 links to the planned *Freeze a contained packet* edit, which softens its impact; step 8 is plainly inaccurate.
- **Suggested remedy:** Add step 8 of `osgk-plan-review` to the Documentation Plan, or show why it stays accurate. Correct the grep claim. Decide whether the "owner-selected" wording in step 4 needs a link-only adjustment.

## Review Finding 7: Correction classes are set during Execute rather than in the reviewed plan, and the title retry may be unreachable

- **Source:** Stage 1.
- **Claim:**
  - **Correction classes:** the allowed-corrections requirement and D4 step 6 ship "any other observed expression-only rejection from Task 1.2" with "its one recorded correction". Which corrections ship is therefore decided by the Execute agent, after Plan Review. Only the label "expression-only" bounds it, and Plan Review cannot assess classes that are not yet named.
  - **Title retry:** titles are capped before launch at min(200, the observed limit). Once Task 1.2 finds the limit, the title-rejection retry (truncate to 40) only matters if the limit later drops. That is a reasonable defensive path, but the plan presents it as the main recovery case.
- **Affected surface:** `governed-work` ADDED "Launch corrections never change approved meaning"; D4 step 6; `tasks.md` 1.2 and 2.2.
- **Confidence:** Low-medium. The owner approved bounded retry after confirmed rejection, and the spec forbids meaning changes.
- **Suggested remedy:** Require that any class other than title shortening is recorded in `evidence.md` and named for Change Review, or route it through Change Update before it ships. State that the title retry protects against a future limit change.

---

## Limitations

- **Read-only review.** I ran no git, Paseo, OpenSpec or test commands. I assumed the worktree matches checkpoint d156021c and did not re-run strict validation or the practice archive (Preflight records both as passing).
- **Paseo facts not checked.** The host facts in the design (inventory fields, `ls`/`inspect` fields, title limits, receiver timing for Finding 5) were not independently verified.
- **Partial code read.** I read only `paseo.mjs`, partly. I did not read `review.mjs`, `index.mjs` or the existing tests. Effects on the review helper's ceiling, finish and post-check behaviour are judged from the design text.
- **Owner words taken as quoted.** Owner intent is read from the decisions quoted in `proposal.md` and `plan-review.md`; I did not inspect source sessions a72d4d5 or cc0d9b9. Findings 1 and 4 depend on those quotes.
- **Consumers not checked.** I did not determine how many projects consume the Kit. That affects how much the shipped `always-ask` default matters, which round 1 F4 already disclosed.
- **Known gap not repeated.** Preflight already records the broken sibling Windows proposal link.