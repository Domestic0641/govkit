# Proposal: reduce session-launch friction

## Why

Starting a session through the kit fails far more often than it should, and the
owner ends up approving the same launch several times. A scan of agent sessions
from 19 October to 9 November 2026 found 491 refused `--help` calls, 32
`handoff-authority-or-identity-missing` refusals, refusals for an unset
`origin/HEAD`, a workspace title mismatch, duplicate workspaces and short commit
IDs, and six owner complaints about being asked for a model or an approval they
had already given. On 9 November, a launch in another project was refused twice
in a row and then stopped under the once-only retry rule. The owner wants three
things: approve once and the session starts; the helper fails fast and recovers;
a session the owner asked for always starts unless a documented limit applies.

## Origin

- **Owner direction:** the owner asked for the simplest set of fixes, then
  added: "it should fail fast and be recoverable … retry up to three times …
  it always can start a session if I've asked it to". The owner then corrected
  the model rule and asked for a thorough minimum-sufficiency pass.
- **Confirmation:** "Okay, I approve this." (2026-11-09), given to the revised
  plan in the source session (Pi session `01a1bd9b-f12f-7534-acbb-73528482caa6`).
  It covers this plan, the standalone route, the four live launches and
  Change Execute once Plan Review finds the plan stable.
- **Live-check correction:** after Change Review round 2 the owner approved
  replacing the Opus live launches with standard live checks on the
  `live-check` role ("All right. Please make the change and then run it.",
  2026-11-09).
- **Roadmap relationship:** standalone. The closest strategy,
  `owner-configured-models-toward-automated-lifecycle-handoffs`, and the
  action-framework roadmaps put launch automation after the cutover. The owner
  accepted the disclosure that the post-cutover runtime will later replace
  these mechanics, so part of this work is temporary. No roadmap is written and
  no active change overlaps.
- **Evidence corpus:** `~/.cache/osgk-handoff/reduce-session-launch-friction/`
  (`refusals.json`, `assistant_fail.txt`, `owner.txt`, `calls.jsonl`). This is
  host-local, owner-private evidence; the counts above are the durable summary.
- **Improvement packet scan:** `improvements/bugs/persist-isolated-review-results`
  is related but routed: lost review results stay with that packet, which this
  change leaves unchanged. The feature packets (`add-bounded-cheap-classifier`,
  `area-based-test-selection`, `cross-platform-line-endings`, `domain-packs`,
  `guard-bulk-rewrite-commands`, `optimize-harness-context-compaction`) are
  unrelated. No packet is adopted or written.
- **Predecessor:** archive `2026-11-06-fix-session-launch-placement`, decision
  D3, introduced the "hold message" rule for direct `paseo run` after a direct
  run started in the wrong project's workspace with its prompt already sent.

## What Changes

1. **Model choice.** Governed workflow sessions use the workflow's configured
   role without asking. Other sessions (work or ad-hoc) take either an
   owner-given model and reasoning level, or a role name through a new
   `--role <name>` option. When neither is clear, the agent asks once. This
   replaces "ask for the model/reasoning pair before every work launch".
2. **One launch path.** `start --work` accepts `--workspace <path>`, meaning any
   existing registered Paseo workspace, and uses the helper's existing order:
   start, inspect identity, then send the packet. The "Offered direct launch"
   procedure, its hold-message rule and its approval question are deleted.
3. **Documented limits.** One section lists everything that stops a launch:
   Linux and the local Paseo host only; existing workspaces only; memory
   admission (the agent first closes its own finished sessions); a model or
   provider that is not installed; the unchanged bounded-review and round-4
   rules; owner approval for higher tiers; Paseo unavailable, which returns
   the packet.
4. **Simpler CLI.** **BREAKING** for callers: one `--approval "<owner words>"`
   replaces `--approval-source`, `--owner-words` and `--handoff`, with an
   optional `--note`. The helper expands short commit IDs, reads the default
   branch from the remote when `origin/HEAD` is unset (by recording it with
   `git remote set-head origin --auto`), matches the default
   workspace by the primary checkout's path instead of its title, and resolves
   duplicate workspaces to the change's project (or refuses with the exact
   fix). It validates the whole call before any Paseo effect. Every refusal
   lists every missing or invalid field and a corrected command. `--help`
   prints usage in every form.
5. **Recovery.** When nothing launched (`attempts: []`), the agent corrects the
   call and retries, up to 3 attempts in total under the same authority. When a
   start may have happened, the agent waits and checks the session list for
   the attempt's marker before any rerun.
   After 3 attempts the agent reports the cause and the packet. This replaces
   the once-only retry rule.
6. **Rules.** Plan confirmation covers the launches the plan names. An owner
   request to start a session covers that launch, including its command and
   task text. `harness-workspaces.md` gets one approval table. The managed
   `AGENTS.md` block, its template and the skills and standards that cite the
   changed rules are updated. The standard and the helper both get shorter.

## Not included

- `review-identity-missing`, `review-diff-unavailable` and
  `review-cleanup-failed` refusals: one each, all in October, none since.
- Lost isolated-review results: owned by the existing packet
  `improvements/bugs/persist-isolated-review-results`, unchanged.
- The harness's parallel-Bash guard (21 hits): harness-owned and retry-safe;
  the 3-attempt rule covers it.
- A `reconcile` command, Pi-native sessions, a new launcher: oversized; the
  post-cutover roadmap owns them.
- Escalation-tier policy, and the authority boundaries for protected
  meaning, acceptance, completion and publication: unchanged. Launch-approval
  coverage does widen, as the owner directed in item 6: a confirmed plan
  covers the launches it names (including non-change launches it names), and
  an owner request covers task text the agent writes from it, labelled as
  agent-written in the packet.
- Delivery to hosted projects: through a separate kit release and upgrade.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: launch approval sources, model choice for work launches,
  the helper's CLI, validation, help and derivations, agent retry limits, the
  single launch path into a named workspace, and the documented limits. The
  direct-launch requirements are removed.

## Impact

- Code: `.openspec-kit/bin/session-handoff.mjs`,
  `.openspec-kit/lib/session-handoff/{paseo,profiles,review}.mjs`.
  `.openspec-kit/lib/governed-workspace.mjs` and provisioning are unchanged.
- Tests: `tests/session-handoff.test.mjs`; testing guidance `docs/testing.md`.
- Agent-facing text: `.openspec-kit/standards/harness-workspaces.md`,
  `.openspec-kit/standards/review-and-response.md`, the managed block in
  `AGENTS.md` and `.openspec-kit/templates/agents-block.md`, and the
  `osgk-change-initiate` and `osgk-change-execute` skills.
- Callers that pass `--approval-source`, `--owner-words` or `--handoff` get a
  refusal naming `--approval` and a corrected command.
