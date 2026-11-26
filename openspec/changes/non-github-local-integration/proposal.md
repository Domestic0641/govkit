# Proposal: integrate on an origin that is not GitHub, as v1 does (item K2)

## Why

In C7a's comparison (change `cutover-proof`), `origin` was a local bare repository and the publication policy was `balanced`. Both kits reached the archive and both stopped at integration, because neither can read a GitHub repository policy for that remote:

- v1's `./osgk integrate` stopped with "GitHub policy repository identity unavailable". Its local-only route let the owner grant a local merge with no push, and the change reached `main`.
- v2's `integrate` stopped with `policy (stop)`. `integrationMode` picks publishing whenever a remote exists and the policy is not `manual`, and no owner answer or flag selects local-only. The run ended `stopped-by-kit`, so C7a reported the promotion rule as "not shown" and the owner decided "do not promote on this evidence" (C7a `evidence.md`, "Human Acceptance 1").

The promotion rule allows a premium on cost only, not on correctness or authority handling, so the gap has to be closed before the promotion decision can be taken.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item K2 "Integrate on a non-GitHub origin, as v1 does", as on `main@c2c5c5aa8`. Status there: Proposed, starts after C7a is accepted; C7a is archived and integrated (`c2c5c5aa8`). The roadmap is not edited by this change.
- **Predecessor:** change `cutover-proof` (C7a), archived at `openspec/changes/archive/2026-11-26-cutover-proof/`: its gap (2), its frozen `comparison.md`, its apparatus and its `u-v1` result.
- **Improvement packet scan:** no packet is used. The active packets (`features/cross-platform-line-endings`, `features/optimize-harness-context-compaction`, `bugs/`) are unrelated.
- **Independent advisory (planning evidence only):** an Opus 5.5 medium advisor (Work #1, session `0ff0393d`) read C7a's records and found that cost and tool calls already favour v2 at the frozen stop, while correctness and authority handling are unproven. It grants nothing and decides nothing.
- **Owner context:** the owner uses only GitHub remotes. The non-GitHub route matters for this proof's local bare origin and for any future project on another host; it is not a route the owner's own projects are expected to take.

## Confirmed meaning

Confirmed by the owner in source session `01a21820-b8fa-7797-9d03-7b04c0734dc5` (launch approval "1", 2026-11-26), with one later answer in this session.

1. **Route A.** When v2's `integrate` reads the GitHub policy and the remote is not a GitHub repository, it stops naming the cause and the route. The planner asks the owner. On the owner's yes, the session completing the change (since D9, the completion worker, which relays the question through the planner) re-runs `change.complete --route archived` with a local-only grant that quotes the owner's words. `integrate` then merges locally, pushes nothing, claims no publication, and records the owner's words in the merge commit's trailer.
2. **"Not GitHub"** means both: the remote URL is not on `github.com`, and `gh` names no repository for the checkout. Any other unresolved read, and any `pull-request` or `incompatible` result, still stops with no fallback, grant or not.
3. **Proof option 1, the full v2 re-run.** C7a's frozen apparatus runs unedited from the archive, with the same source, the same import, the brief `run-u.md` and the pair `deepseek/deepseek-flash` low. C7a's `u-v1` run is reused as it stands, and the new run is scored beside it in this change's folder. It used at most the 11 unused sessions of C7a's 24 and D15's time limits; since D9 the owner raised the limit to 30. The owner's promotion decision is recorded at the end.
4. **Run name (owner, this session: "Approve and reuse").** The run was named `u-l1` (stopped by the owner; the scored run is now `u-l2`, D9), the apparatus's own live-repeat name, which resolves the brief `run-u.md` unedited. It is recorded as the `v2-2` repeat that C7a's frozen `comparison.md` names. The name `v2-2` would need a new brief inside the archive.
5. **Boundaries.** `skip_specs: true`. No roadmap writes. No Windows. v1 is not changed, and no project's kit changes. Publication policy: `balanced` (root `AGENTS.md`).

## What changes

- `openspec-kit2/bin/lib/publish.mjs`, `integrate.mjs`, `complete-steps.mjs`, `complete-route.mjs`, `action.mjs`: the not-GitHub cause, the stop text, the grant (`--approval` on the archived route), the granted local merge, the checked default on a not-GitHub remote and the pre-commit dirty check (design D1–D4b).
- `openspec-kit2/bin/check-complete.mjs`: no-model cases (design D5).
- `openspec-kit2/framework.md`: `integrate`'s Definition and Kit source, plus any trace row `trace.mjs check` asks for (design D6).
- This change's folder: the live re-run's results, `comparison.md` and the evidence (design D7, D8).

### Added by the owner on 2026-11-26: completion in a fresh worker (design D9)

The owner found that v2 runs completion in the planner's context, where v1 runs it in a fresh worker session after the owner's yes. The owner directed that it be corrected in this change, with a Fable review and an audit against the conversion record, so that it corrects v2 and does not invent (`plan-review.md`, "Round 3 input"). After Plan Review round 3 the owner chose shape B, dropped any simple-change exception, and raised the live run's limit to 30 sessions ("Round 3: the owner's choices").

- `change.complete` stays one action (owner decision M14).
- Acceptance stays in the planner session.
- After the yes, the rest of the action runs in one fresh worker session: the guards, the archive, the commit, the merge and the cleanup.
- Every change completes this way; there is no simple-change exception.
- Questions for the owner come back through the planner, which asks and sends the answer back.

Files: `openspec-kit2/framework.md` (`change.complete`; rules `sessions.context`, `sessions.planner-session`, `sessions.launches` and `sessions.cleanup`; the `worker` profile), `openspec-kit2/bin/action.mjs`, `session.mjs`, `lib/session-ops.mjs`, `lib/route.mjs` and the completion libraries, their no-model checks, the trace tables, `README.md` and `docs/card-weight.md`.

## What does not change

v1 (`.openspec-kit/`, `.agents/skills/osgk-*`). C7a's archive (its apparatus, briefs, frozen comparison and results). The roadmap. Publishing to Git hosts other than GitHub is not built; revisit if a real project on another host needs v2 to publish.

## Baselines and retained complexity

- **Smallest outcome:** a stop that names the cause and an owner-granted local merge. Taking no fallback at all would leave the promotion decision blocked. Switching the whole project to `manual` would lose `balanced` publishing for every other step.
- **Smallest plan:** the code fix, its no-model cases and the v2 re-run. The re-run is kept because the roadmap's proof and the promotion decision need v2 to reach the archive on the default branch. Re-running both sides against a GitHub origin was rejected (roadmap K2, "Why here"): it would hide the gap rather than close it.
- **D9's baseline:** two actions (round 3's first design) were rejected because they change M14 and add steps. Leaving completion in the planner was rejected by the owner. Shape B adds no step and no new action: the hand-on is text and a command in `owner-acceptance`'s yes, enforced by code. A simple-change exception was weighed and dropped by the owner: completion is mechanical, so the planner's context never helps it.
- **Removed:** no new route name, no new owner stop kind and no ledger-format change. The grant reuses the existing `--approval` option and is recorded in the merge trailer.

## Acceptance

The no-model cases pass. `check-all`, `trace.mjs check` and `check-server` pass, and every card stays within W1's budget. Completion after the yes runs in a fresh worker, and D9's no-model cases and placement check pass. Run `u-l2` (`u-l1` was stopped by the owner) reaches the archive on T's default branch and is scored beside `u-v1` under C7a's frozen rows and D18's rule. The owner's promotion decision (promote; promote with a named premium, naming O1 and O2 as its paydown; or do not promote) is recorded in the owner's words.
