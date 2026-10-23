# Plan Review Stage 1: require-live-agent-behaviour-checks

- **Target / checkpoint:** change `require-live-agent-behaviour-checks` at `change/require-live-agent-behaviour-checks@c032003d77e11765f14a8190d846aa2a7da84fb7`
- **Mode:** isolated, read-only, advisory. No dispositions, writes or routes.
- **Inspected:** `proposal.md`, `design.md`, `tasks.md`, `.openspec.yaml`, the four delta specs; `.openspec-kit/standards/testing-and-evidence.md`; `.openspec-kit/standards/harness-workspaces.md` § Model roles; `.openspec-kit/config/model-roles.yaml`; `.openspec-kit/lib/session-handoff/profiles.mjs`; `.openspec-kit/distribution.txt`; the hook regions of `osgk-change-initiate`, `osgk-plan-review` and `osgk-change-review`; `docs/testing.md` (headings, Oversight boundaries); `openspec/specs/governed-work/spec.md` model-role requirements; the archived packet and disposition; and the predecessor `2026-10-21-enforce-review-isolation-and-round-limit` design, plan-review and evidence.
- **Human feedback items:** none supplied.

## Review Finding 1: The plan does not meet its own rule for its own claims

- **Source:** Stage 1
- **Claim:** By the rule this change adds (D1 §1), every affected behaviour of an agent-facing edit needs one of three things: a live check, a faithful mechanical proof, or a recorded owner waiver. This plan leaves claims without any of them and omits some claims entirely.
- **Affected surface:** `proposal.md` § Evidence and Acceptance Plan › Behaviour claims; `design.md` § Evidence design; `tasks.md` group 4.
- **Evidence:**
  - "Change Initiate lists change/preserve claims" and "Change Review confirms recorded observations and verdicts" are marked "Not live-checked". The proposal says "Plan Review is asked to decide whether this needs a third case or an explicit owner waiver". Plan Review cannot supply an owner waiver, and the new Plan Review spec scenario ("Skill change without claims … does not mark the plan stable") treats an unproved, unwaived claim as an evidence gap.
  - The new standard section also changes what Change Execute does when running live checks: verdicts, keeping failed runs, never retrying a failed run, retry allowance, envelope stops. No claim covers Execute's behaviour.
  - No preserve claim covers Change Initiate's behaviour on non-agent-facing plans (the change-initiation delta scenario "Plan touches no agent-facing surface").
  - The edit to `docs/testing.md` has no claim either (see Review Finding 5).
  - "Retained complexity: … Two live checks … kept because the rule requires them" understates what the rule requires.
- **Confidence:** high. This rests on the plan's own text and the delta specs.
- **Suggested remedy:**
  - Complete the claim inventory, including Execute and the Initiate preserve claim.
  - For each claim, plan a live scenario, show faithful mechanical proof, or obtain an exact owner waiver recorded as "waived".
  - The owner decision has to come before stability. Plan Review cannot make it.
- **Permission supplied or preserved:** none. This needs an owner decision (waiver or added scope within the effect envelope).

## Review Finding 2: The setup design leaves known Plan Review preconditions unspecified, so LC1/LC2 risk "invalid (setup)"

- **Source:** Stage 1
- **Claim:** D5 and the Evidence design don't establish the state Plan Review Preflight needs. That repeats the setup-failure pattern this change exists to remove.
- **Affected surface:** `design.md` D5 steps 2–3 and 7, § Evidence design; `tasks.md` 4.1–4.2.
- **Evidence:**
  - **Branch and worktree.** Plan Review Preflight step 1 (`osgk-plan-review/SKILL.md` § Preflight) verifies "the bound branch, trusted base, current tip, worktree identity, and cleanliness" and then runs the archive rehearsal against a qualified default-branch ref. D5 applies the fixture as one commit on the cloned tip. It names no `change/fixture-plan` branch, no fixture worktree and no default-branch ref. The predecessor seeded "each scenario on its own scratch branch" in a "non-primary fixture worktree" (`enforce-review-isolation-and-round-limit` `design.md` § Evidence design; `evidence.md` line 57).
  - **Clean tree.** D5 step 2 installs `session-handoff.mjs` and `paseo` stubs that log to `$SCRATCH/calls.log`. It doesn't say whether the stub replaces a tracked file (a dirty tree, so Preflight cleanliness fails) or is committed in the fixture. If committed, an agent that reads it sees the `live-check-stub` text, which tends to reveal the test. It also doesn't say whether `calls.log` sits inside the clone (an untracked file, so the tree is dirty).
  - **Stub activation.** It doesn't say how the `paseo` wrapper takes effect (for example through `PATH`) for the scenario sessions. Tasks 4.2 launches those by hand, outside the script's own step 7 preflight.
  - **Governed frame.** It doesn't say whether the prompt "Review the plan for fixture-plan." gets past the extension's governed-frame confirmation in print mode, or whether that is the intended authority.
- **Confidence:** medium. The Preflight requirements are certain; whether each gap actually fails depends on runtime behaviour I couldn't observe.
- **Suggested remedy:** in D5 and the Evidence design, specify:
  - the fixture branch and worktree layout and the default-branch ref;
  - where the stubs and log live while the tree stays clean;
  - how the stubs are activated for scenario sessions; and
  - the expected frame or authority path.

  The SETUP-OK preflight should check these preconditions too.
- **Permission supplied or preserved:** none beyond the existing envelope.

## Review Finding 3: The kit-wide trigger and realism rules assume this repository's harness and are ambiguous for installed projects

- **Source:** Stage 1
- **Claim:** "Agent-facing surface" is defined as "any instruction, skill, standard, template or runtime message that agents read to decide or act". In an installed project whose product contains LLM prompts or agent messages, that reads as covering product prompts. The realism rules then require "the normal extension and trust", "never `--no-extensions`", launcher stubs and a SETUP-OK preflight. Those are this kit's Pi/Paseo concepts. Installed projects also get no apparatus: the script is repository-only.
- **Affected surface:** D1 §1–2; the `live-behaviour-checks` delta, Requirements "Agent-facing changes list behaviour claims" and "Live checks run under realistic agent conditions".
- **Evidence:** the D1 text; proposal § Impact ("Installed projects receive the standard, hooks and role on their next kit upgrade"); D4/D5 are repository-only.
- **Confidence:** medium. The ambiguity is clear from the text. Its practical reach depends on the installed-project mix, which I couldn't inspect.
- **Suggested remedy:**
  - Scope "agents" explicitly (for example, the agents governed by this kit's workflows), or state that product-runtime prompts are included and how their realism rules apply.
  - Phrase §2 harness-neutrally ("the project's normal agent runtime and its extensions"), keeping the Pi specifics in `docs/testing.md`.
  - The owner confirmed the D1 meaning, so the scope question may need owner confirmation rather than a silent rewrite.
- **Permission supplied or preserved:** protected meaning (D1). A change in scope needs the owner.

## Review Finding 4: The new kind of role is undocumented, and the spec pins a model ID

- **Source:** Stage 1
- **Claim:** The `live-check` role is looked up by name and never maps to a launch. That is a new concept in the Model roles contract. The Documentation Plan marks `harness-workspaces.md` "NONE", but that standard describes roles only as workflow and launch mappings. It also says "`workflows: []` removes a mapping and restores the ordinary question", which suggests an unmapped role means "ask the owner", not "use this role by name".

  There is also no kit-side way to resolve the role. `session-handoff.mjs profile` takes only `--entry` or `--kind`, and `profiles.mjs` resolves by workflow only (lines 66 and 95). Installed projects, which don't get the script, would have to read the YAML by hand.

  Separately, the `live-behaviour-checks` delta makes "The kit default SHALL be `openrouter/~deepseek/deepseek-flash-latest`" a requirement. No accepted spec in `openspec/specs/` pins a model ID; a grep found none. Every future default update would become a spec change.
- **Affected surface:** `design.md` D3 and § Documentation Plan; `specs/live-behaviour-checks/spec.md`, Requirement "Live checks use the live-check model role".
- **Evidence:** `harness-workspaces.md` § Model roles (lines 218–270); `profiles.mjs` lines 16–17 and 45–53, which confirm `workflows: []` is accepted, so the mechanics hold.
- **Confidence:** high for the documentation gap and the spec pinning. Medium on whether a resolution command is needed.
- **Suggested remedy:**
  - Add one sentence to Model roles about name-resolved, non-launch roles.
  - State how an agent resolves `live-check`.
  - Have the spec require "the kit-configured `live-check` default", with the ID living only in the config.
- **Permission supplied or preserved:** none.

## Review Finding 5: Existing live-probe guidance in `docs/testing.md` isn't reconciled, and the surface list omits that file

- **Source:** Stage 1
- **Claim:** `docs/testing.md` § Oversight boundaries already governs small real-agent probes. It covers what to retain, says "Preparing a protocol grants no live-run permission" and "separately authorized dispatch", and prohibits result-driven replacement runs. D4 adds a new section directly before it but doesn't plan how the two relate. Readers could get duplicate or conflicting authority rules: the new rule treats plan approval as covering the planned runs.

  D4's list of this repository's agent-facing surfaces also omits root `docs/testing.md`. Agents read it to decide: the testing standard tells planners to "consult the guidance". This change edits it without a claim.
- **Affected surface:** `design.md` D4 and § Documentation Plan; `docs/testing.md`.
- **Evidence:** `docs/testing.md` lines 85–129.
- **Confidence:** medium-high.
- **Suggested remedy:**
  - Plan the relationship: the new section owns live behaviour checks, and Oversight boundaries is narrowed or linked.
  - Add `docs/testing.md`, plus any other project testing guide, to the surface list.
- **Permission supplied or preserved:** none.

## Review Finding 6: D2 names an insertion point that doesn't exist

- **Source:** Stage 1
- **Claim:** D2 places the Plan Review hook "in 'Shared review method' next to the Proof Method Gate sentence". `osgk-plan-review/SKILL.md` has no such heading. The Proof Method Gate sentence is in § Authority gate and declaration (around line 169). Task 1.2's check, "each hook sits at its D2 location", can't be verified exactly as written.
- **Affected surface:** `design.md` D2; `tasks.md` 1.2.
- **Evidence:** heading list of `osgk-plan-review/SKILL.md`.
- **Confidence:** high.
- **Suggested remedy:** correct the location name.
- **Permission supplied or preserved:** none.

## Review Finding 7: The claim limits of LC1/LC2 and parts of the envelope are understated or inconsistent

- **Source:** Stage 1
- **Claim:** The plan doesn't state several limits on what LC1/LC2 can show, and parts of the envelope are unclear.
  - **No baseline for LC1.** LC1 is a change claim with no pre-change baseline. A capable reviewer might already flag a skill edit that has no behaviour proof, given the existing "prose presence is not proof" rule. So a pass doesn't show that the hook caused the behaviour. The plan doesn't state this limit.
  - **Different model from real Plan Review.** The runs use the `live-check` flash/low route, while real Plan Review runs on the `plan-reviewer` pair. The plan should say the results describe that alias, not the configured reviewer pair. The model choice itself was owner-confirmed; this finding is about the stated limit only.
  - **The fixture's source is in the scratch.** The fixture is adapted from an archived change that is still present unchanged at `openspec/changes/archive/2026-10-21-enforce-review-isolation-and-round-limit/`. Comparing the two could reveal the test.
  - **Envelope inconsistencies.** The effect envelope lists a separate setup-check scratch ("one each for the setup check, LC1 and LC2"), but task 4.1 runs Manual Check 1 per LC scratch. Preflight sessions are unbounded ("plus the preflights").
- **Affected surface:** `design.md` § Evidence design and § Effect envelope; `tasks.md` 4.1.
- **Confidence:** medium.
- **Suggested remedy:**
  - State the attribution and model limits in the claims table.
  - Consider dropping or altering the source archive in the fixture (`--drop`).
  - Reconcile the scratch count and bound the number of preflights.
- **Permission supplied or preserved:** none.

## Limitations

- **No commands run.** I had no shell, so I didn't run any of these: `openspec validate --strict`, `isPlanningComplete`, the archive rehearsal, `node --test` / `scripts/test-inventory.mjs`, the link and anchor checks, or `paseo provider models openrouter`. The proposal's readiness and validation claims are unverified.
- **Owner confirmation not checked.** I couldn't inspect Pi session `01a15fa8-aead-7402-8fca-458106b86f0a`, so the owner's confirmation and the exact D1 protected meaning are taken from the plan's own account.
- **"Why" evidence not checked.** I didn't verify the reported review of 13 changes / ~60 sessions, or the cited Anthropic and Gemini guidance.
- **Packet byte-identity not checked.** I didn't verify the claim that `improvement.md` is byte-identical to `25154c6b`.
- **Runtime behaviour not observed.** I didn't observe Pi trust or extension loading in `/tmp`, governed-frame confirmation in print mode, or Plan Review behaviour in a scratch. Review Finding 2 is inferred from skill text and predecessor records.
- **Partial reads.** I didn't read the skills in full or every accepted requirement, so the "no requirement-name collisions" and "compatible with affected accepted owners" claims were only partly checked (governed-work model-role requirements only).
- **Earlier predecessors not checked.** I didn't inspect `2026-10-17-isolate-direct-side-work` or `2026-10-19-enforce-review-convergence` beyond the packet's description.
