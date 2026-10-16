# Isolated Plan Review: Stage 1 result (round 5)

**Target:** change `configurable-recoverable-session-handoffs` at `change/configurable-recoverable-session-handoffs@b67d467e792ea632166841daf0d3aab8b0fa242e`.

**What I read:**
- The change files: `proposal.md`, `design.md`, `tasks.md`, `plan-review.md`, the three delta specs and the round 4 Stage 1 evidence.
- Current `paseo.mjs`, `review.mjs`, `index.mjs` and `bin/session-handoff.mjs`.
- `harness-workspaces.md` *Owner-approved session launch* through the closing helper paragraph.
- The accepted `governed-work` launch requirements (`openspec/specs/governed-work/spec.md:6861-6985`).
- `.openspec-kit/distribution.txt` and `.gitignore`.

**Round 4 corrections checked:**
- **Applied:**
  - F1: an explicit owner, plan or Direction choice wins over `always-external`.
  - F2: alias resolution dropped; exact model IDs only.
  - F3 (partly): the test-only `withholdPacket` option and Task 4.4's order (stop and archive, then the checks). See Finding 2 for what is still open.
  - F4: the reviewer documentation passages and the widened "caller supplies only" list.
  - F5: `never-ask` deferred.
  - F7: the origin stays standalone.
  - F8: the gate and merge gaps are settled.
- **Also checked:** `.osgk/` is not gitignored, so a "committed project configuration" overlay is possible. `.openspec-kit/` is distributed whole, so no distribution-list edit is needed.

No human Feedback Items were supplied. No finding supplies or keeps any permission.

---

## Review Finding 1: The `always-ask` confirmation cannot be told apart from the original request for lifecycle launches

- **Source:** Stage 1.
- **Target/checkpoint:** b67d467e.
- **Claim:**
  - **The plan says the helper enforces it.** The `governed-work` ADDED requirement "The agent states the launch before it starts" says the helper SHALL refuse a profile-selected launch without the owner's recorded words in `--owner-words` (`launch-confirmation-required`). AE2 and Task 3.2 test that "`always-ask` refuses without the owner's words".
  - **Lifecycle launches already require those words.** `startLifecycle` refuses every launch without `approval.ownerWords` (`paseo.mjs:60`, reason `handoff-authority-or-identity-missing`). The CLI and the standard's command block also make `--owner-words` mandatory (`bin/session-handoff.mjs:8-9`, `harness-workspaces.md:225-228`).
  - **So the new refusal never fires in practice.** Under `always-ask`, the words from the owner's original request ("start a Plan Review session"), or the Initiate meaning approval, already satisfy the check. The owner's yes to the stated pair is never needed.
  - **The tests would pass without proving anything.** The test of the protected rule (AE2) passes without showing that a yes to the statement exists.
  - **Only the review path changes behaviour.** Review takes no `--owner-words` today, so the new check matters only there.
- **Affected surface:**
  - `governed-work` ADDED "The agent states the launch before it starts" and MODIFIED "Launch approval comes from a named owner source".
  - D3 gate table.
  - AE2.
  - Tasks 3.2 and 4.1.
- **Evidence:** `paseo.mjs:59-62`; `bin/session-handoff.mjs:8-9,48-49`; the delta text.
- **Confidence:** High.
- **Suggested remedy:** Pick one:
  - Mark the confirmation in the existing `--approval-source` field (for example `launch-statement-yes`). Require it for profile-selected lifecycle launches under `always-ask`. Test that original request words without it are refused. This adds no new flag, which matches the round 4 scale-down.
  - State that the yes to the statement is enforced by the source session only, and that the helper merely records it. Correct the requirement wording, AE2 and the tests to match.
- **Permission supplied or preserved:** none.

## Review Finding 2: The `profile` operation contradicts two accepted requirements the plan leaves unchanged, and it is not really "non-Paseo"

- **Source:** Stage 1.
- **Target/checkpoint:** b67d467e.
- **Claim:**
  - **Two accepted requirements forbid a new operation.** "One harness-neutral session-handoff helper performs launches" fixes the operations as start, wait, collect, end and detach. "The Paseo implementation exposes only start" says the Paseo implementation "SHALL expose only start" (`openspec/specs/governed-work/spec.md`, the requirements after "Launched sessions still qualify placement and admission").
  - **The plan neither changes nor reconciles them.** The ADDED requirement "A read-only profile operation shows the selection" introduces a sixth operation. Neither accepted requirement is MODIFIED, and *Accepted-owner reconciliation* does not list them. After archive, the accepted spec would contradict itself.
  - **`profile` calls Paseo.** It must run `paseo provider ls/models` to report "exact inventory validation" (D3, D4 step 1). Calling it a "non-Paseo implementation" is inaccurate, and it weakens the stated reason Separate Paseo calls are refused.
  - **Routing is undefined.** The CLI picks `paseo` or `paseo-review` from `--entry` or `--kind` (`bin/session-handoff.mjs:39`). `index.mjs:24-26` then refuses any non-`start` operation with `paseo-start-only`. Task 4.1 calls `profile` both an operation and "a non-Paseo implementation in `OPERATIONS`". The plan does not say how `profile --entry …` gets past that routing.
- **Affected surface:**
  - `governed-work` deltas and accepted-owner reconciliation.
  - D3.
  - Task 4.1.
  - The closing operations paragraph of `harness-workspaces.md`.
- **Evidence:** `index.mjs:1,24-26`; `bin/session-handoff.mjs:39`; the accepted requirement text.
- **Confidence:** High on the spec conflict; medium on the routing gap.
- **Suggested remedy:**
  - Add MODIFIED deltas for both accepted requirements: a read-only `profile` operation that calls only Paseo's provider-inventory commands and never addresses a session.
  - Describe it accurately (read-only Paseo inventory access, not "non-Paseo").
  - Define the CLI and `index.mjs` routing.
  - Add rows for both requirements to the reconciliation table.
- **Permission supplied or preserved:** none.

## Review Finding 3: The launch rule's step 1 still says "reuse that approval without another confirmation", which contradicts `always-ask`

- **Source:** Stage 1.
- **Target/checkpoint:** b67d467e.
- **Claim:**
  - **The current text.** `harness-workspaces.md` › *Owner-approved session launch* step 1 lists the approval sources, including "the review rules' local-or-external choice". It then says "Reuse that approval without another confirmation."
  - **What the plan now requires.** Under the Kit default `always-ask`, an owner request without a pair and the Initiate continuation must state the pair and wait for a yes. The setting can also act as a review approval source (MODIFIED "Launch approval comes from a named owner source").
  - **Step 1 is not planned for editing.** D5's second bullet, Task 5.1 and the Documentation Plan edit step 3, steps 5–6, the command block and the closing paragraph only. After delivery, the canonical procedure would tell the agent to skip the confirmation the new requirement demands.
  - **Task 5.1's check would not catch it.** It looks only for "no automatic retries" text and for the question being kept.
- **Affected surface:** D5; Documentation Plan; Task 5.1; `harness-workspaces.md:202-206`.
- **Evidence:** `harness-workspaces.md:202-206`; D5 second bullet.
- **Confidence:** High.
- **Suggested remedy:**
  - Add step 1 to D5, the Documentation Plan and Task 5.1. It should link to *Model roles* for the `always-ask` yes and name the setting as a review approval source.
  - Extend Task 5.1's check to cover it.
- **Permission supplied or preserved:** none.

## Review Finding 4: Role references that point at an absent tier are undefined, and the shipped default contains them

- **Source:** Stage 1.
- **Target/checkpoint:** b67d467e.
- **Claim:**
  - **The rule.** "A role reference resolves to the named role's same tier" (D2; ADDED "Each role names its workflows and three tiers").
  - **The shipped default.** The planner has no `extraordinary` tier (the owner names the pair at escalation). Yet the worker sets `extraordinary: { role: planner }` and the reviewer sets `extraordinary: { role: planner }`.
  - **What happens is unclear.** Both resolve to an absent tier. D2 defines an absent tier ("the owner names the pair") and an unusable tier (cycle or unknown role), but not a reference to an absent tier.
  - **The intent may differ.** The proposal says the worker's third tier is "then the planner role", which could mean a concrete planner pair. Task 3.2's "reviewer → planner resolution for all tiers" has no defined expected result for `extraordinary`.
- **Affected surface:**
  - D2 and the shipped `model-roles.yaml`.
  - The `governed-work` ADDED tier requirement and the "Reviewer refers to the planner role" scenario.
  - `proposal.md` What Changes 1.
  - Task 3.2.
- **Evidence:** the D2 YAML and rule text.
- **Confidence:** High that it is undefined. The owner's intended meaning is unknown.
- **Suggested remedy:**
  - State that a reference to an absent tier means the owner names the pair at escalation, and test it.
  - Alternatively, if the owner meant a concrete planner pair, change the reference.
  - In either case, align What Changes 1 wording with the result.
- **Permission supplied or preserved:** none.

## Review Finding 5: The round 4 owner decision is recorded without the numbered list it answers

- **Source:** Stage 1.
- **Target/checkpoint:** b67d467e.
- **Claim:**
  - **The owner's words cover two numbers.** Round 4 Stage 2 has four Owner-decision rows: F1, F2, F5 and F6. The owner said "Number one, I agree, number two let's defer never ask … also make these corrections."
  - **The record reads more into them.** It reads this as "accepting decisions 1–3 and the listed fixes". "Defer never ask" is F5, so the numbering the owner saw differs from the table, and that numbered list is not recorded.
  - **Two scope cuts rest on that reading.** The F6 scale-down (dropping alias resolution, tier alternatives, `--choice-index`, `--confirm`; one title retry) and F2 both rest on the interpretation, not on recorded words.
  - **What depends on it.** These choices shape the protected approval surface (see Finding 1), so their authority should be traceable.
- **Affected surface:** `plan-review.md` round 4 owner decisions; `proposal.md` › *Planning provenance* and *Plan baselines*.
- **Evidence:** the `plan-review.md` round 4 Stage 2 table and the owner quote.
- **Confidence:** Low–medium. The presented list may exist in the source session.
- **Suggested remedy:** Record the numbered decision list that was shown to the owner and map each number to its finding. If it is not available, confirm F2 and F6 with the owner at this round's Stage 2.
- **Permission supplied or preserved:** none.

---

## Limitations

- **Read-only review.** I ran no git, Paseo, OpenSpec or test commands. I did not re-run strict validation or the practice archive, and assumed the worktree matches b67d467e.
- **No round 5 Preflight.** `plan-review.md` has no round 5 Preflight entry, so coverage and rigor (Deep challenge) are taken from earlier rounds.
- **Paseo facts not checked.** Title limit, title field, archived-listing flag and error texts remain for Task 1.2.
- **Partial read.** I did not read `tests/session-handoff.test.mjs`, the full `isolated-agent-profiles.md` and `review-and-response.md`, `install-or-upgrade.md` beyond the drift sentence, or the lifecycle skills beyond a search for model-selection wording.
- **Owner words taken as quoted.** Owner intent comes from the quotes in `proposal.md` and `plan-review.md`; I did not inspect the source sessions.