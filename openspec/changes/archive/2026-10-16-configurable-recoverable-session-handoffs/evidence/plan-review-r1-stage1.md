# Isolated Plan Review — Stage 1 result

**Target:** change `configurable-recoverable-session-handoffs` at `change/configurable-recoverable-session-handoffs@445709840351306e8e89dbc48780c091b49ad86a`. I read `proposal.md`, `design.md`, `tasks.md`, `plan-review.md` and the three delta specs. I also checked the accepted `governed-work` and `governed-review` specs, the current helper (`paseo.mjs`, `bin/session-handoff.mjs`) and the affected standards.

**Rigor applied:** Deep challenge, as recorded in Preflight.

No human Feedback Items were supplied. None of these findings grants or keeps any permission; each is advisory input for Stage 2.

---

## Review Finding 1: Automated Evidence 9 and Task 4.4 cannot pass as planned

- **Source:** Stage 1 (this review).
- **Claim:** Task 4.4 runs one real `start --work` launch through the default tier, with no `--model`, and expects `launched` with `selection.source: profile-default`. The plan, however, says "work-transition launches are not mapped in the starting table, so they keep asking". The design also selects a tier by entry (D3), and a `--work` launch has no entry (`paseo.mjs:53` refuses a work launch that has one). So the planned call would return `model-choice-required`, not `launched`.
- **Affected surface:** `tasks.md` 4.4; `proposal.md` Automated Evidence 9 (which says "lifecycle launch" while the task uses a work launch); `design.md` › *Anticipated permissions and effects*.
- **Evidence:** `proposal.md` › What Changes 1 ("work-transition launches are not mapped"); D2 (only lifecycle entries plus `stage-1-review` appear in `workflows`); `paseo.mjs:48-54`.
- **Confidence:** high.
- **Suggested remedy:** prove AE9 with a mapped lifecycle entry, using a no-op-safe receiver, or state how a work launch maps to a role. Make the AE wording and the task agree, and update the approval request at Execute entry to match.

## Review Finding 2: Several accepted owners and standard passages the change contradicts are not reconciled

- **Source:** Stage 1.
- **Claim:** The *Accepted-owner reconciliation* table and Documentation Plan leave out owners that conflict with the new behaviour:
  - **`governed-review` › "Review and launch start from one derived command"** says the caller supplies "the model and reasoning". That becomes optional.
  - **`governed-work` › "Paseo launches are Linux-local only and fall back to the manual handoff"** says a "refused or ambiguous start … SHALL … return the same manual handoff". The change now corrects and retries instead.
  - **`governed-work` › "Launch approval comes from a named owner source"** names "the local-or-external choice" as the approval for isolated review. That choice is now answered by a profile file (see Finding 3).
  - **`governed-work` › "The recorded approval is owner direction for one handoff only"** and the packet header record only the requested pair. They do not record the new selection role, tier or source.
  - **`isolated-agent-profiles.md` › *Select an isolated lifecycle reviewer*** says "This standard is the sole model-selection authority. … structured profile data must not implement another procedure or a second model ladder" and "Do not infer a choice from … defaults". The new `agent-profiles.yaml` tiers are exactly such a ladder. D5 adds a precedence step only and leaves these sentences as they are.
  - **`harness-workspaces.md`:** the *Work transitions inside a stage* command block still shows `--model/--thinking` as required, and it is not in the Documentation Plan. Task 5.1 requires that no "ask for it before every lifecycle or work launch" text remain. Since work launches still ask, removing that text would make the rule wrong for them.
- **Affected surface:** `design.md` › *Accepted-owner reconciliation* and *Documentation Plan*; the `governed-work` and `governed-review` deltas; `tasks.md` 5.1–5.2.
- **Evidence:** `openspec/specs/governed-review/spec.md:2247-2252`; `openspec/specs/governed-work/spec.md:6843-6852, 6870-6876, 6947-6953`; `.openspec-kit/standards/isolated-agent-profiles.md:15-36`; `.openspec-kit/standards/harness-workspaces.md:212-218, 258-268`.
- **Confidence:** high.
- **Suggested remedy:** add each owner to the table with a disposition. Add MODIFIED deltas where meaning changes. Extend D5 and the Documentation Plan to cover the "sole authority / no second ladder" text and the work-transition block. Fix Task 5.1 so that work-launch asking is kept.

## Review Finding 3: Letting the reviewer profile answer local-or-external is a protected-meaning change the proposal does not disclose

- **Source:** Stage 1.
- **Claim:** Under the new ADDED requirement "A usable reviewer profile answers the local-or-external question", a usable reviewer default always picks local and dispatches without asking. That has three effects:
  - It removes the accepted "with no default between them" property from the owner's local-or-external question.
  - The owner's answer to that question was the launch approval for the review session. The approval now comes from a configuration file.
  - With the starting table, external review would never be offered unless a plan or Direction asks for it.

  The proposal's BREAKING note covers only "OSGK never chooses the model". What Changes 1 says only that the reviewer "uses the planner role". The effect appears only in the design's Risks. The recorded owner words ("Include reviewer. Reviewer is the planner profile and the agent can assess if it should be escalated") clearly cover which pair is used. They do not clearly cover dropping the external option from the question. Human Acceptance 1 does not ask the owner about this either.
- **Affected surface:** `proposal.md` What Changes 1 and BREAKING; the `governed-review` ADDED and MODIFIED requirements; HA1.
- **Evidence:** `openspec/specs/governed-review/spec.md:2135-2137` (accepted wording); delta `governed-review/spec.md` ADDED requirement 1; `design.md` › Risks, fourth bullet.
- **Confidence:** medium. The owner may well have intended this, but the plan does not say so.
- **Suggested remedy:** disclose it in the proposal's protected-meaning statement and confirm it with the owner, or keep the local-or-external question and use the profile only for the local pair.

## Review Finding 4: The shipped Kit default selects models for every Kit consumer, and its effects are not disclosed

- **Source:** Stage 1.
- **Claim:** `.openspec-kit/config/agent-profiles.yaml` is managed payload (`distribution.txt` ships all of `.openspec-kit/`) and is replaced on upgrade. It holds this owner's personal table, for example `openai-codex/gpt-5.6-sol` and `claude-bridge/claude-opus-5-5`. Three consequences follow:
  - Any project that upgrades without an overlay moves from "ask every time" to automatic launches.
  - The REMOVED reason ("the owner writes the profile … OSGK still chooses nothing the owner has not configured") holds only for this Kit owner.
  - Changing the table, for example when models are renamed, now needs a governed Kit change and a release. That is a new routine operating burden which the plan does not state.

  The design's Migration section (opt out with `workflows: []`) assumes consumers know about the change. The upgrade note planned for `install-or-upgrade.md` does not tell them that behaviour changes. The owner's decision to use a Kit default plus overlay is authentic and is not being challenged here. The gap is the missing disclosure of effects.
- **Affected surface:** `proposal.md` BREAKING, *Roadmap relationship* (disclosed effects) and the removed-requirement reason; `design.md` › *Migration Plan* and *Documentation Plan*.
- **Evidence:** `.openspec-kit/distribution.txt`; `install-or-upgrade.md:170` (managed drift stops the updater, so consumers cannot edit the file locally).
- **Confidence:** medium. Whether other projects adopt this Kit was not verified (see Limitations).
- **Suggested remedy:** state the consumer impact and the maintenance route in the BREAKING note and the upgrade note. Confirm with the owner that a default which takes effect immediately is intended for every consumer.

## Review Finding 5: The "never create a duplicate session" outcome is not delivered, because of the unchanged retry after an uncertain start

- **Source:** Stage 1.
- **Claim:** D4 step 6 sends "anything else, including timeout" to one unchanged retry when reconciliation finds no match. The design admits that a session created after the `ls` call is missed ("accepted residual risk"). So an uncertain start can still produce two live sessions:
  - This contradicts the proposal's outcome ("never create a duplicate session").
  - For review, it contradicts the accepted "start exactly one new `pi-reviewer` session".

  The owner-approved minimum was "retry after a confirmed rejection", and the plan baselines keep reconciliation to make retries safe. Retrying after an unconfirmed failure goes beyond both. A simpler complete alternative exists: after an uncertain start with no match, stop as `ambiguous` and report the marker. That keeps the duplicate guarantee, needs fewer tests, and matches today's accepted rule.
- **Affected surface:** `design.md` D4 steps 6–7 and Risks; the `governed-work` ADDED requirement "Uncertain launch outcomes are reconciled before any retry" (its "none after an unclassified failure SHALL allow at most one unchanged retry"); `tasks.md` 2.2.
- **Evidence:** `design.md` › Risks, second bullet; `proposal.md` Outcome; `openspec/specs/governed-review/spec.md:2181-2183`.
- **Confidence:** high on the contradiction.
- **Suggested remedy:** drop the unclassified retry, or weaken the outcome claim and get explicit owner approval for the duplicate risk.

## Review Finding 6: The recovery design rests on CLI facts nobody has checked, and adds corrections with no observed need

- **Source:** Stage 1.
- **Claim:** Several design choices are fixed before the facts behind them are known:
  - **Title cap:** the 200-character cap is not tied to any observed Paseo limit. The improvement packet has no record of the original title rejection, and Task 1.2 tests only a 300-character title, so a lower real limit would go unnoticed.
  - **Reconciliation by marker:** this assumes `paseo ls --json` `name` equals the `--title` passed in. Nothing verifies that.
  - **`argument-format` correction:** this assumes a `--provider <p>/<m>` form exists. No task confirms it.
  - **Alias correction after rejection:** pre-launch validation already requires an exact or uniquely resolved inventory ID, so this path covers a case with no evidence.
  - **Which failures count as confirmed rejections:** this depends on Task 1.2 confirming that invalid invocations fail before a session is created. Task 1.2 plans to use an invalid workspace ID, which may fail first and hide the targeted errors.

  The added correction classes increase the complexity of the classification table and its tests without demonstrated value.
- **Affected surface:** `design.md` D4 steps 3, 5 and 6; `tasks.md` 1.2 and 2.2; the `governed-work` ADDED requirement "Launch corrections never change approved meaning" (its list of allowed corrections).
- **Evidence:** `design.md` › Host facts (no title limit or name/title relation recorded); `improvements/archive/2026-10-16-configurable-agent-model-profiles/` (no title-limit evidence); `tasks.md` 1.2.
- **Confidence:** medium.
- **Suggested remedy:**
  - Extend Task 1.2 to record the actual title limit, the name/title relation and whether the alternate argument form exists.
  - Make the cap and each correction class depend on those findings.
  - Drop the corrections that have no observed failure behind them.

## Review Finding 7: Escalation triggers refer to markers and counts that do not exist

- **Source:** Stage 1.
- **Claim:**
  - The trigger "the plan is marked high-risk or cross-cutting" refers to a plan marking that no standard defines. The only related text is the Adversarial rigor wording in `review-and-response.md:259`.
  - "A review returns the same change once/twice" does not say where the count comes from or what counts as a return.

  Agents may apply these triggers inconsistently, or claim a trigger without evidence.
- **Affected surface:** the `governed-work` ADDED requirement "Escalation follows written triggers"; D5 (wording of the launch rule).
- **Evidence:** a search of `.openspec-kit/standards` for "high-risk" or "cross-cutting" finds only `review-and-response.md:259`.
- **Confidence:** medium.
- **Suggested remedy:** define the evidence for each trigger, such as an existing rigor or label source and the review records it counts. Otherwise reduce the triggers to owner request plus rigor.

## Review Finding 8 (documentation, planning target): role-profile semantics have no canonical owner, and the "profile" name is reused for something else

- **Source:** Stage 1.
- **Claim:**
  - **No canonical owner:** tier meaning, the merge rule, triggers and the approval rule are spread across three places: comments in the managed YAML file, `harness-workspaces.md` step 3, and `isolated-agent-profiles.md`. The Documentation Plan names no single owner for them, which risks duplication and drift.
  - **Name collision:** `agent-profiles.yaml` and its "role profiles" share a name with `isolated-agent-profiles.md`, whose "profiles" are semantic reviewer profiles and the `pi-reviewer` Paseo provider profile. Readers, including Human Acceptance 1, may confuse the two.
  - **Format detail only in comments:** the reader of the managed file has no way to discover the overlay format details (tier shapes, `role:` references, the `stage-1-review` reserved name) apart from the comments.
- **Affected surface:** `design.md` › *Documentation Plan* and D5.
- **Evidence:** D5 bullets; `isolated-agent-profiles.md:1-13`.
- **Confidence:** medium.
- **Suggested remedy:** name one canonical owner section for role-profile semantics and have the other surfaces link to it. Consider distinct naming, for example "model roles".

---

## Limitations

- **Read-only review.** I ran no git, Paseo or OpenSpec commands. I assumed the worktree content matches checkpoint 445709 and did not verify it, and I did not re-run strict validation or the practice archive.
- **Paseo CLI not checked.** Host facts stated in the design (inventory fields, `inspect`/`ls` fields, title limits) were not independently verified.
- **Consumers not checked.** I did not determine whether projects other than this owner's consume the Kit, which affects how much Finding 4 matters.
- **Partial code read.** I did not read `review.mjs`, `index.mjs` or `tests/session-handoff.test.mjs` in detail. Effects on the review helper's existing ceiling, finish and post-check behaviour are judged from the design text only.
- **Source sessions not inspected.** Owner decisions are taken as quoted in `proposal.md`; I did not inspect source sessions a72d4d5 or cc0d9b9, so Finding 3's reading of owner intent depends on those quotes.
- **Preflight gap already known.** The broken link to the sibling Windows proposal is already recorded by Preflight and is not repeated here.
