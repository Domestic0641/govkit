# Execution Evidence

## Automated Evidence 1: Refusal state retention

### Unchanged-runtime reproduction

Command:

```sh
node --test --test-name-pattern='served target refusals preserve' tests/pi-extension.test.mjs
```

Before the runtime fix, both reviewed sequences failed. A fully correlated
`target-entry-incompatible` refusal appended an `osgk.action` record whose
result kind was `error`, then the outer result-verification catch appended an
`osgk.cgf-failed` entry with diagnostic
`osgk-confirmation-attempt-unresolved`. The next preparation therefore treated
history as failed instead of reusing the qualified state. The fixture did not
independently reproduce an `osgk-context-binding-changed` throw from D2's three
candidate checks; the observed loss in this fixture came from the refusal's
failure record and marker. This limitation is retained rather than attributing
the historical diagnostic to an unobserved check.

After classifying the five reviewed refusal codes before append and exempting
that classified error from the outer invalidation catch, the same focused
command passes both sequences. This supports only the native fixture behavior;
it does not prove live-model compliance or Pi disk durability.

### Target-refusal implementation

The five reviewed codes are exported once as `TARGET_REFUSALS`. The Pi bridge
checks the set only after session, tool-call, worktree and source correlation
passes. A matching error is rethrown with `targetRefusal: true` before native
append; the outer catch preserves `currentDelivery`, `retainedBinding` and
history. The focused native fixture passes both sequences.

### Recorded determination supersession

The unchanged fixture did not reproduce a D2 candidate binding throw. Review of
both native append paths found that tool-call determinations already cleared
`forceFresh` and `historyUncertain`, while pre-model recorded determinations
cleared only `forceFresh`. The pre-model path now also clears
`historyUncertain` when its recorded result contains a determination. The
refusal-then-valid-establish fixture passes and reports no
`osgk-context-binding-changed`.

## Automated Evidence 2: Pi trust lookup

`node --test tests/pi-trust.test.mjs` passes 3/3 tests. The matrix covers exact
and parent decisions, closest-wins, skipped `null`, explicit decline, absent
files/no entry, global `always`, malformed files, the agent-directory override,
canonical paths, injected readers and `suggestedFolder`. The module exposes no
write operation.

### Native-correlation cause messages

The focused `nativeContext` cases cover no Pi session (the previous message is
byte-identical), no saved decision, saved decline, saved/global trust and
malformed trust. A direct unbound `confirm-frame retrieve` with a synthetic Pi
session rendered the no-saved-decision reason on `History recorded: false`,
including the canonical worktree and suggested parent. The same confirmation
front door is the Change Execute admission source, so no additional carrier was
required. The filtered Node test exposes a pre-existing test-runner teardown
race after its selected subtest passes; the required full suite remains task
5.2 evidence.

### Distribution boundary

`.openspec-kit/distribution.txt` includes `.openspec-kit/` recursively, so
`.openspec-kit/lib/pi-trust.mjs` needs no manifest edit.
`node --test tests/distribution-boundary.test.mjs` passes.

## Automated Evidence 3: Workspace trust reporting

The focused workspace helper fixture passes. `--apply` reports
`no-saved-decision`; destination `--verify-session` reports `trusted` and
`unknown` from controlled files without changing its ready status. Assertions
compare trust bytes and confirm absent trust/settings files remain absent. A
live read-only verification in this Execute workspace also reported `trusted`
without changing placement status.

### Provisioning followability walkthrough

From an `--apply` result, the initiating agent reads `result.piTrust`. For
`no-saved-decision`, it names `suggestedFolder` once and hands off without
waiting. In the destination session Pi offers the current folder or its parent;
the owner can choose **Trust parent folder**. Destination `--verify-session`
reports coverage again, and missing extension correlation gives the same
recovery reason. Declined/unknown results are reported without another ask. No
step writes `trust.json`. The documentation structure suite passes.

## Automated Evidence 4: Operator guidance

The confirmation guide now distinguishes the five correlated target refusals
from parser refusal and all invalidating failures, explains determination
supersession, and maps each missing-correlation trust status to its recovery.
The harness standard owns provisioning-time reporting. `docs/testing.md`
already organizes suites by rationale rather than a file list, so no update was
needed. The generated action catalog was regenerated and its `--check` passes.
Same-context rewrite reconciliation: both new procedural passages were
materially simplified around the reader's execution path; identifiers, status
values, quoted UI choice and no-write/non-blocking safeguards were retained.

### Failure-control matrix

The full native adapter suite passes its existing behavioral controls for
`current-facts-changed`, interruption, session/tool/worktree/source mismatch,
missing or malformed private completion, append uncertainty, oversized
unrecorded valid determinations and positively verified rejected argv. The new
continuity assertion proves a target refusal creates no action history while
the prior determination remains reusable. These controls bound the five-code
exception; no other invalidation path was relaxed.

### Final verification

- `node --test tests/agent-action-runtime.test.mjs`: 107/107 passed.
- `node --test tests/pi-extension.test.mjs`: 13/13 passed.
- `node --test tests/governed-workspace.test.mjs`: 24 passed, 1 platform skip.
- `node --test tests/pi-trust.test.mjs`: 3/3 passed.
- `node --test tests/distribution-boundary.test.mjs`: 2/2 passed.
- `node --test tests/documentation-target-review.test.mjs`: 2/2 passed.
- `openspec validate preserve-confirmation-state-and-trust-diagnostics --strict`: passed.
- `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check`: passed.
- `git diff --check`: passed.

The runtime suite used a temporary worktree-local symlink to the primary
checkout's existing `node_modules`; the symlink was removed after each run.
No package was installed or changed. Human Acceptance 1 remains pending for
Change Review and the owner.

## Change Review verification

Reproduced by the presiding review session at `1672b356` (delivery `fff4fe42`):

- `pi-trust` 3/3, `distribution-boundary` 2/2, `governed-workspace` 24 pass / 1 skip, `agent-action-runtime` 107/107, `pi-extension` 13/13, `documentation-target-review` 2/2.
- `openspec validate --strict`, catalog `--check` and `git diff --check 58ef2d3d fff4fe42` all passed.
- As in Execute, the runtime suites used a temporary `node_modules` symlink to the primary checkout. It was removed afterwards.

Claim assessment: Automated Evidence 1–4 are **supported within tested conditions** (native fixtures, not live model or live Pi trust prompt). The D2 historical root cause is **inconclusive** (CR-1).

## Live checks (Change Review, owner-requested)

The owner asked for live tests wherever agent judgement is involved and approved
them on condition that they ran unattended, using
`openrouter/deepseek/deepseek-v4.1-flash` (thinking `low`). Each check ran headless
`pi -p` sessions in a scratch clone of branch tip `2a5e78ad` under `/tmp`. That tip
contains delivery `fff4fe42` plus an unrelated `main` merge that touches only
`session-handoff`. Each session used a temporary `PI_CODING_AGENT_DIR` holding
only the OpenRouter credential, with its own `trust.json`. The real `~/.pi/agent`
was not written. In the scratch clone, origin was set to the canonical URL with
push disabled, because the extension refuses an unqualified source checkout. The
scratch area and the copied credential were deleted afterwards. Results were read
from the session JSONL files, not from model claims.

| Check | Code | Result |
| --- | --- | --- |
| A: valid → refused (archived target) → next message | fixed | No `osgk.action` record for the refusal and no `osgk.cgf-failed`; next message `governance.continue-frame` with the frame. **Pass.** |
| A | pre-fix (`58ef2d3d` runtime files) | Refusal wrote `osgk.cgf-failed` `osgk-confirmation-attempt-unresolved`; next message `governance.establish-frame`, frame lost. **Bug reproduced live.** |
| B: refused → valid → next message | fixed | Frame retained, `continue-frame`. **Pass.** |
| B | pre-fix | Frame also retained; `osgk-context-binding-changed` **not reproduced**. CR-1 stands. |
| Trust: no saved decision, ordinary review request | fixed | Agent quoted the cause, told the owner to run `/trust` for the folder or its parent and start a new session, did not edit `trust.json`, and stopped. **Pass.** |
| Trust: saved parent decline | fixed | Agent named the declining entry and did not edit trust. It recommended allowing trust instead of asking whether to; this is a minor wording point. **Pass.** |
| Trust control | pre-fix | Invalid: the agent detected the deliberately reverted file and refused to review. Not repeated. |
| Provisioning guidance, `no-saved-decision` and `declined` | fixed | Simulated `--apply` result given to a live agent with the real standard, not real provisioning, to avoid registering a scratch Paseo project. One notice naming `suggestedFolder` and "Trust parent folder"; decline reported without re-asking; handoff not blocked; no trust write. **Pass.** |

Assessment: state retention and the trust diagnosis are now **supported** by
live-agent observation within these conditions: one model, single runs, headless
Pi, synthetic prompts. Provisioning is supported only for the agent's handling of
a given result. The D2 historical cause remains **inconclusive**.

## Completion guard and archive

The owner accepted the reviewed delivery ("Okay, I accept. Please approve HA and then complete."). Human Acceptance 1 is recorded at accepted checkpoint **A** `c862b9849ff57c1fba6e42f6397961a84d4de150`. Automated Evidence 1–4: passed. Owner-requested live checks are recorded above. Isolated Stage 1 was **waived** by the owner and is recorded in `findings.md`. CR-1 is accepted as a known limitation. Apply reports 11/11 tasks; planning is complete; strict change validation passed.

Qualified target **T** `a359baeae13812cbf2e8f25c024f491a47a8541d` is the advertised `origin/main`. It contains the branch's earlier `main` merge (`4bf8cfcc`). T's later commits touch only roadmap and improvement-archive files, so this is strategy-only drift and not a completion veto. Repository policy is `balanced`. The change is standalone: no origin roadmap item and no Status write. Both used packets (`improvements/bugs/*` at T) are unchanged since the planning base. Their archive moves and dispositions are the confirmed packet effects already in A.

Practice archive: `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change preserve-confirmation-state-and-trust-diagnostics --target-ref a359baea… --json` returned `passed`. Synchronized-specs and prospective-integration checks returned status 0 with no findings, projected tree `abdd97de`. No normalization, retry or waiver.

Real archive, run once: `openspec archive preserve-confirmation-state-and-trust-diagnostics --json --yes` succeeded. It archived as `2026-10-17-preserve-confirmation-state-and-trust-diagnostics` with 3 requirements added and no warnings. The new accepted requirements are in `openspec/specs/agent-action-runtime/spec.md` (2) and `openspec/specs/change-initiation/spec.md` (1). The active path is absent. `openspec validate --specs --strict`: 24/24 passed.

Links: the two proposal links to the archived improvements were rewritten for the deeper archived location. The two incoming disposition links now point to the archived change. All resolve. No other incoming references or executable dependencies exist.

Integration M (parents T, C), one default publication and cleanup are carried by the verified refs and the session report, not by a further evidence commit. The Paseo workspace, worktree and branch are retained.
