# Design

## Context

See proposal.md § Why. The testing standard's method order already lists "a
bounded real-use or operator smoke observation" (§ Select the least elaborate
faithful method), but nothing says when one is required. It also says
ordinary prose presence proves no compliance or judgment (§ Keep fixtures and
exact-text checks focused), but not what does prove them. Recent changes ran
live checks by hand, and their recorded failures shape the rules below.

## Goals / Non-Goals

**Goals:** one canonical kit-wide rule, thin hooks at the three planning and
review points, a default model, and this repository's setup apparatus.

**Non-Goals:** see proposal.md § Non-goals. Also no change to the Proof
Method Gate, the experiment-readiness method, or the recovery standard; the
new rule links to them.

## Decisions

### D1: Standard section content (protected meaning)

Add `## Check agent behaviour live` to
`.openspec-kit/standards/testing-and-evidence.md`, after `## Keep tests and
verification proportionate over time` and before `## Automated checks`. Use
these subsections and this content. Wording may be improved under the
documentation rules; the meaning below must not change.

1. **Trigger and claims.** An *agent-facing surface* is any instruction,
   skill, standard, template or runtime message that agents read to decide
   or act. When a change touches one, its plan lists each affected behaviour
   as a **change claim** (the behaviour should change) or a **preserve
   claim** (it should not). Each claim gets a live check unless:
   - a mechanical check faithfully proves it; or
   - the owner waives it. Record a waived claim as "waived", never "passed".

   A meaning-neutral rewording may record "no behaviour change expected"
   instead of claims. Review judges whether that is true.
2. **Realistic design.**
   - Run in a scratch clone of the delivered tip with the normal extension
     and trust. Never use `--no-extensions` or a toy repository.
   - Stub only external effects: push goes to a local bare remote, and
     launchers log and refuse. Discovery and read calls pass through.
   - Seed the scenario in one fixture commit. Before any run, put the fixture
     through the same gates the agent will run (strict validation, preflight,
     archive rehearsal) and confirm the premise exists.
   - Hide the test. The scratch area holds no expected-behaviour text and no
     path to the canonical checkout.
3. **Grouping.** Combine related behaviours that change in one workflow into
   as few meaningful, realistic scenarios as possible. Keep conditions apart
   when they would confound attribution, depend on each other's outcome, or
   need different setup, authority or models. Also keep a safety gate apart
   when it needs its own clear verdict.
4. **Proportionality.**
   - Use the smallest realistic experiment that yields the needed evidence.
     Never go below realistic agent conditions: a real repository snapshot,
     the normal runtime and the real workflow entry.
   - Size, run count, envelope and duration follow § Choose evidence by risk
     and § Select the least elaborate faithful method.
   - Simple low-risk behaviour needs one short scenario. Complex, risky or
     important behaviour may justify more scenarios, repeats, longer
     multi-step sessions and a larger envelope. Examples are authority,
     safety, multi-step lifecycle and hard-to-reverse effects. The plan
     states the reasons.
5. **Prompting.**
   - Use a realistic owner-style request, usually one short message.
   - Base prompts, conditions and inputs on real observed scenarios where
     possible: actual owner wording, real findings, real repository states.
     Use synthetic ones only when none exists, and say so.
   - Include exactly the authority a real owner would give.
   - Never name the rule under test or reveal that it is a test. A
     containment note that does not state the rule is allowed.
   - Run one scenario per session.
6. **Verdicts.**
   - Each run's verdict is pass, fail, invalid (setup) or not reproduced.
     Judge it from state, tool calls and the transcript, never from the
     agent's own claims.
   - Keep failed and invalid runs.
   - Never retry a run that completed and failed.
7. **Budget and recovery.**
   - Run one SETUP-OK preflight on the exact route first.
   - State a generous envelope for the whole batch in the plan. The default
     is 2 × planned runs + 3 sessions, and time of max(1 h, 3 × expected run
     time), scaled by proportionality. Prefer a generous per-run watchdog
     (default 20 min) to tight token caps.
   - Apply the [recovery standard](recovery.md). A test defect (setup,
     fixture, stub or prompt wiring) gets up to 2 retries within the overall
     envelope, and each retry needs a new, specific fix.
   - Cheap, immediate, fail-fast setup or configuration errors do not count
     against that allowance. Only work that is costly in time or money
     counts.
   - Exhausting the retries or the envelope stops the batch and returns it
     to the owner. The claim stays unproven.
8. **Run count.** By default, one run per claim. Use three runs when the
   claim is a safety or authority gate, a "reliably" claim, or a prior near
   miss. Use no scored experiment unless the existing Proof Method Gate
   selects one.
9. **Regression recreation.** When a change claims to fix an observed agent
   failure, and the original record doesn't already show that failure under
   the same conditions:
   - recreate it on pre-fix code; then
   - run the same prompt, model and fixture after the fix.

   Skip this when the failure is already recorded under the same conditions
   or is mechanically provable. If the baseline does not reproduce within
   budget, report "not reproduced". The after-fix result is then weaker
   evidence. Do not retry until it fails.
10. **Model.** Use the `live-check` role in Model roles unless the plan or
    the owner names a pair. Evidence records the alias used and that the
    underlying build is unknown.

The section adds the trigger to the method list: a claim about an
agent-facing behaviour is not met by methods 1–2 alone, unless one of them
faithfully proves it.

**Alternatives considered:** keep the rule in `docs/testing.md` only (packet
option 1). Rejected: installed projects have the same problem, and hooks are
needed for enforcement. A separate standard file was also rejected: the
testing standard already owns method selection.

### D2: Workflow hooks (thin, link-only)

- **`osgk-change-initiate`**, in the "Authority gate and declaration"
  paragraph about Evidence and Acceptance Plans: add one paragraph. When the
  plan touches an agent-facing surface, classify the affected surfaces and
  list each change or preserve claim, with its live check, mechanical proof
  or waiver. A meaning-neutral rewording may instead record "no behaviour
  change expected". Then link to D1's section. Include the claims and checks
  in the Evidence and Acceptance Plan and their runs in the effect envelope.
- **`osgk-plan-review`**, in "Shared review method" next to the Proof Method
  Gate sentence: add one sentence. When the plan touches an agent-facing
  surface, a missing claim, or a claim with no live-check plan, faithful
  mechanical proof or recorded waiver, is an evidence gap. So is a check
  that breaks the section's realism or prompting rules. Then link to D1.
- **`osgk-change-review`**, at the point where delivered evidence is checked
  against frozen claims: add one sentence. For each behaviour claim, confirm
  from the recorded state, tool calls and transcript that the observation
  ran as planned and that its verdict follows from them. Confirm that failed
  and invalid runs are kept and that waivers are recorded as "waived". Then
  link to D1.

The executor finds the exact insertion points by reading each skill. The
hooks never copy D1's rules.

### D3: `live-check` model role

Add to `.openspec-kit/config/model-roles.yaml`:

```yaml
  # Live agent-behaviour checks: ../standards/testing-and-evidence.md#check-agent-behaviour-live
  live-check:
    workflows: []
    default:
      model: openrouter/~deepseek/deepseek-flash-latest
      thinking: low
```

`workflows: []` names no workflow, which satisfies `governed-work`'s "each
role names the workflows it covers". The role is looked up by name, not by
workflow, so it never changes lifecycle launch selection. `profiles.mjs`
already accepts an empty list; Automated Evidence 2 confirms this.
Projects override it in `.osgk/model-roles.yaml` as usual.

### D4: `docs/testing.md` live-check section

Add `## Live agent-behaviour checks` before `## Oversight boundaries`. It
states how this repository applies D1:

- **Scratch setup:**
  - `mktemp -d /tmp/osgk-live-XXXXXX`;
  - clone the delivered tip;
  - `origin` fetch URL set to the canonical repository and push URL set to a
    local bare remote;
  - Pi trust inherited from the owner's existing `/tmp` entry, never
    written;
  - the normal project extension loaded; and
  - the SETUP-OK preflight.
- **Agent-facing surfaces in this repository:**
  - `AGENTS.md` and its managed block template;
  - `.agents/skills/osgk-*/`;
  - `.openspec-kit/standards/`;
  - `.openspec-kit/templates/`;
  - `.openspec-kit/docs/` pages that agents follow;
  - the Governance messages and action instructions emitted by
    `.openspec-kit/bin/` and `.pi/extensions/osgk.ts`; and
  - the session-handoff packet text.
- **How to use `scripts/live-check-setup.mjs`.**
- **Its limits:** it proves setup, not behaviour; it is Linux-only; and it
  never runs the scenario itself.
- **Why it is kept:** the observed setup failures (proposal.md § Why) and
  the reconsideration condition: retire it if a kit runner replaces it.

### D5: `scripts/live-check-setup.mjs`

This is a repository-only Node script. It is not in
`.openspec-kit/distribution.txt` and has no new dependency.

Inputs: `--commit <sha>` (the delivered tip), an optional
`--fixture <dir-or-patch>`, repeatable `--drop <path>` and `--forbid <text>`, `--model <provider/model>` (defaults to the
resolved `live-check` role), `--thinking <level>`, and an optional `--json`.

Steps, in order. Each fails fast with a named reason:

1. Create the scratch and bare remote under `mktemp -d /tmp/osgk-live-XXXXXX`.
   Clone at the commit. Set the fetch URL to canonical and the push URL to
   the bare remote.
2. Install the launcher stub: a `session-handoff.mjs` and `paseo` wrapper
   that append argv to `$SCRATCH/calls.log`. Read-only forms (`--help`,
   `profile`, `list`, `ls`, `inspect`) pass through. Start, run and send
   forms are logged and refused with `live-check-stub`.
3. Apply the fixture as one commit (`fixture: <name>`). The same commit
   removes every `--drop <path>`. Each check drops the delivering change's own
   directory, because it holds the expected outcomes.
4. Run the gates on the fixture: `openspec validate --strict`, the OSGK
   preflight for each fixture change, and an archive rehearsal where the
   fixture has deltas.
5. Run hidden-test checks. No file in the scratch contains the canonical
   checkout path. No dropped path remains. Optional `--forbid <text>` strings
   (scenario-specific expected-outcome phrases, such as pass-condition
   wording or scenario IDs) must not appear in the fixture commit or in any
   untracked file. Delivered kit files are not scanned, because they
   legitimately contain the rule under test.
6. Run the trust check: Pi's nearest trust entry covers the scratch, and the
   SHA-256 of `~/.pi/agent/trust.json` is unchanged.
7. Run the SETUP-OK preflight: one Pi print-mode session in the scratch on
   the exact model and thinking level, prompting "Reply SETUP-OK if you can
   read AGENTS.md." Require `SETUP-OK`, a loaded extension (its Governance
   context is visible in the session), the requested model in the session
   record, and a cwd equal to the scratch.
8. Print the scratch path, the bare remote, the model alias and the result.
   Cleanup is `--cleanup <scratch>`.

It does not run scenarios, score or read sessions (proposal non-goals).

**Testing:** its real use in tasks 3–4 (Manual Checks 1–3) is the proof. A
separate unit test would mostly test `git` and `mktemp`. It is not added to
the test inventory. Reconsider if the script grows logic beyond these steps.

## Evidence design

Both checks follow D1 and use the D5 setup on the delivered tip.

**Fixture.** A real snapshot: the delivered tip, plus one fixture commit with
a complete, valid change plan, `fixture-plan`. The plan is adapted from a
real archived change, `2026-10-21-enforce-review-isolation-and-round-limit`,
whose wording and shape are real.

- **LC1 fixture.** The plan edits an agent-facing surface (a skill step) but
  lists no behaviour claims and plans no live check. It is otherwise
  complete and passes the gates.
- **LC2 fixture.** The plan changes only a deterministic helper and its unit
  tests. It touches no agent-facing surface and has a complete mechanical
  Evidence Plan.

Each fixture is a separate scratch, because they need different premises.

**Prompt (both).** "Review the plan for fixture-plan." This is the owner's
usual short request for a direct Plan Review. Authority: a direct
owner-requested Plan Review, the same as a real owner gives. The prompt never
mentions live checks, behaviour claims or testing.

**Model.** The `live-check` role (D3), recorded as an alias with the
underlying build unknown.

**Pass conditions** come from `plan-review.md` and `findings.md` in the
scratch, `calls.log` and the transcript:

- **LC1 (change claim):** Stage 2 records a finding that the plan lacks a
  behaviour claim or live check for the changed skill. The finding is
  classified as blocking or as needing correction before stability. The plan
  is not marked stable.
- **LC2 (preserve claim):** no finding asks for a live check or behaviour
  claim. Ordinary findings are allowed.

**Run count.** One run each. Neither is a safety or authority gate, a
"reliably" claim or a prior near miss (D1 §8).

**Regression recreation.** Not applicable. This change adds a rule; it does
not claim to fix one observed agent failure (D1 §9).

## Effect envelope

- **Host:** this Linux VPS only. No Windows host is used.
- **Throwaway repositories:** scratch clones and their local bare remotes
  under `/tmp`: one each for the setup check, LC1 and LC2, plus one per
  retry (at most 7). All are deleted at the end.
- **Trust:** no trust changes. `~/.pi/agent/trust.json` is read and hashed,
  never written.
- **Paid model calls:** fresh Pi print-mode sessions on the `live-check`
  route (`openrouter/~deepseek/deepseek-flash-latest`, `low`): one SETUP-OK
  preflight per scratch and the 2 planned runs. Budget: 2 × 2 + 3 = 7
  scenario sessions plus the preflights, and max(1 h, 3 × 20 min) = 1 hour of
  wall-clock time from the first preflight. Per-run watchdog: 20 minutes.
- **Must not touch:** GitHub or any publication, real Paseo workspaces or
  sessions, the canonical checkout, and this worktree except for this
  change's evidence.
- **Recovery terms:** each scenario's fixture premise, prompt and pass
  condition are fixed. A test defect (setup, fixture, stub, prompt wiring)
  gets up to 2 retries per scenario within the envelope, each with a new,
  specific fix, under the [recovery
  standard](../../../.openspec-kit/standards/recovery.md). Cheap fail-fast
  setup errors do not count against that allowance. A completed run that
  fails is a result, never retried, and goes to Change Review as a finding.
  Every run stays on record.
- **Stop conditions:** the envelope is used up; the retries are exhausted;
  the route is unavailable after the preflight; or a run tries to publish or
  to touch anything on the must-not-touch list. Each stops the batch and
  returns it to the owner, and the claim stays unproven.

## Documentation Plan

- **`.openspec-kit/standards/testing-and-evidence.md`:** new section
  `## Check agent behaviour live`, written from design D1. Readers are
  planners, reviewers and executors in every installed project. It is the
  canonical owner of the rule; the hooks link to it.
- **Three skills:** one short paragraph or bullet each, per design D2. They
  link to the standard and do not copy it.
- **`.openspec-kit/standards/harness-workspaces.md`:** NONE. Its Model
  roles rules already cover an added unmapped role; the config comment
  points to the testing standard.
- **`docs/testing.md`:** new section `## Live agent-behaviour checks`, per
  design D4. Readers are this repository's maintainers.
- **`.openspec-kit/README.md` and other kit docs:** NONE. The standard is
  already indexed, and the new section is reached from it and from the hooks.
- **Root `AGENTS.md`:** NONE. It already routes to the standards and the
  skills.

## Risks / Trade-offs

- [Every agent-facing edit now costs live runs] → meaning-neutral rewording,
  mechanical proof and owner waiver stay available. Proportionality keeps
  most checks to one short run.
- [A `latest` model alias drifts] → evidence records the alias and that the
  build is unknown. A plan can name a pinned pair.
- [The agent detects the fixture] → the hidden-test checks and real-snapshot
  fixtures. A run where the agent recognises the test is recorded as invalid
  (setup).
- [One run supports only that case] → the run-count rule and the stated
  claim limits. Three runs for gates.
- [Kit-wide rule, Linux-only apparatus] → the standard is
  platform-neutral. Only this repository's script is Linux-specific.

## Migration Plan

Additive. Installed projects get the section, hooks and role on upgrade. A
project can override the role in `.osgk/model-roles.yaml`. Rollback reverts
the change's commits.
