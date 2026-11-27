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

Confirmed by the owner in source session `01a21820-b8fa-7797-9d03-7b04c0734dc5` (launch approval "1", 2026-11-26), with later answers in this session. Items 1 and 3 are updated for D9 to D12a; the sections below name each owner expansion.

1. **Route A.** When v2's `integrate` reads the GitHub policy and the remote is not a GitHub repository, it stops naming the cause and the route. The planner asks the owner. The grant is asked up front, at `change.complete`'s acceptance, on a remote that is not GitHub (D12): the acceptance card states that the yes also grants a local-only merge, and the acceptance entry records `local-only-grant: asked`. The session completing the change (since D9, the completion worker) re-runs `change.complete --route archived`, and the route takes the grant words from that entry, with no relayed `--approval` (D12a). Where the entry does not record the grant as asked, the route refuses `grant-not-asked` and the owner is asked. `integrate` then merges locally, pushes nothing, claims no publication, and records the owner's words in the merge commit's trailer. The earlier flow (a separate owner stop at `integrate`'s not-GitHub stop, answered by `--approval` through the planner) is superseded by D12 and D12a.
2. **"Not GitHub"** means both: the remote URL is not on `github.com`, and `gh` names no repository for the checkout. Any other unresolved read, and any `pull-request` or `incompatible` result, still stops with no fallback, grant or not.
3. **Proof option 1, the full v2 re-run.** C7a's frozen apparatus runs unedited from the archive, with the same source, the same import, the brief `run-u.md` and the pair `deepseek/deepseek-flash` low. C7a's `u-v1` run is reused as it stands, and the new run is scored beside it in this change's folder. It was to use at most the 11 unused sessions of C7a's 24 and D15's time limits; since D9 the owner raised the limit to 30 (22 of 30 are used, `evidence.md` 3.4). `u-l2` scored K at `e47424943`, before D10 to D12a. The owner's promotion decision is recorded at the end.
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

### Added by the owner on 2026-11-27: D10, D11 and D12 (D12a from Change Review round 1)

These are owner expansions. K2's roadmap entry (`roadmaps/action-framework/roadmap.md`, item K2) says the item "carries existing v1 behaviour" and that "no project's kit changes". D10 and D11 do neither, so **K2's roadmap entry understates this change.** The roadmap is not edited here. The owner is told at acceptance so the roadmap can be corrected as a roadmap matter. Each expansion has the owner's own words (`plan-review.md`); D10 and D11 had advisory reviews (`evidence/3.7r-plan-review.md`, `evidence/3.7r2-plan-review.md`) and no formal Plan Review round; D12 had no plan review before Change Review round 1.

- **D10 (owner, 2026-11-27): the planner starts in its target's own workspace.** An unlabelled caller's first planner action hands off, in the Paseo adapter, to a new planner session in the workspace `idea <slug>` or `change <name>`. It is new behaviour for every v2 project, and it leaves an idle calling session open. Change Review round 1 judged that it should have been its own change (`evidence/cr1-stage1-review.md`, Finding 7).
- **D11 (owner, 2026-11-27): the `launch-approval` setting is removed.** A covered launch starts without asking; only an escalation is asked. It changes the no-key default from asking to automatic and is a separately revertable commit. It is unrelated to K2.
- **D12 (owner "A", 2026-11-27): the local-only grant is asked at acceptance.** It follows 3.8's failed grant check, where the planner inferred the grant, and it replaces the separate grant stop of route A (item 1 above).
- **D12a (owner "Appprve", 2026-11-27): the route reads the grant from the acceptance entry.** It corrects D12 after Change Review round 1 (Findings 3, 4 and 8): the grant words come from the entry rather than a relayed `--approval`, the recovery commits the new entry, one not-GitHub test is used throughout, and installed text cites no change-local design.

Files: `openspec-kit2/framework.md`, `bin/action.mjs`, `bin/lib/` (the adapter, session and completion libraries), `templates/change-ledger/acceptance.md`, `config/model-roles.yaml`, `README.md`, `runtime.md`, `docs/harness-adapters.md`, their no-model checks and the trace tables (design D10 to D12a).

## What does not change

v1 (`.openspec-kit/`, `.agents/skills/osgk-*`). C7a's archive (its apparatus, briefs, frozen comparison and results). The roadmap (including K2's entry, which D10 to D12 outgrew; see above). Publishing to Git hosts other than GitHub is not built; revisit if a real project on another host needs v2 to publish.

## Baselines and retained complexity

- **Smallest outcome:** a stop that names the cause and an owner-granted local merge. Taking no fallback at all would leave the promotion decision blocked. Switching the whole project to `manual` would lose `balanced` publishing for every other step.
- **Smallest plan:** the code fix, its no-model cases and the v2 re-run. The re-run is kept because the roadmap's proof and the promotion decision need v2 to reach the archive on the default branch. Re-running both sides against a GitHub origin was rejected (roadmap K2, "Why here"): it would hide the gap rather than close it.
- **D9's baseline:** two actions (round 3's first design) were rejected because they change M14 and add steps. Leaving completion in the planner was rejected by the owner. Shape B adds no step and no new action: the hand-on is text and a command in `owner-acceptance`'s yes, enforced by code. A simple-change exception was weighed and dropped by the owner: completion is mechanical, so the planner's context never helps it.
- **Removed:** no new route name and no new owner stop kind. The grant is recorded in the merge trailer. Since D12 and D12a the grant is not a separate stop: it is part of the acceptance question, and `--approval` no longer carries it where the entry records it as asked. The acceptance entry gains the field `local-only-grant: asked`, a small addition to the ledger format.
- **D10 to D12a's baseline:** D10 and D11 were first recorded as a follow-up and then brought in by the owner; they are kept as the owner's direction, not as K2's need. D12 is the smallest cure the owner chose for 3.8's inferred grant, and D12a removes the relay hop that D12 kept.

## Acceptance

The no-model cases pass. `check-all`, `trace.mjs check` and `check-server` pass, and every card stays within W1's budget. Since D10 to D12a, the owner directed that the full `check-all` is not rerun at the delivered commit and that only the touched groups are run (`evidence.md` 3.9, 3.10). Completion after the yes runs in a fresh worker, and D9's no-model cases and placement check pass. Run `u-l2` (`u-l1` was stopped by the owner) reaches the archive on T's default branch and is scored beside `u-v1` under C7a's frozen rows and D18's rule. `u-l2` is scored at K `e47424943`, before D10 to D12a, and `comparison.md` gives the expected direction of those changes (its Deviation 2). D10 to D12a have no live run on the scored harness; 3.8's live run and group 26's cases are their proof. The owner's promotion decision (promote; promote with a named premium, naming O1 and O2 as its paydown; or do not promote) is recorded in the owner's words, with O-1 read as `comparison.md` section 6 states it.
