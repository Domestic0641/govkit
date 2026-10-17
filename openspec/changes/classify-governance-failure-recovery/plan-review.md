# Plan Review: classify-governance-failure-recovery

## Round 1 at `454fdc9c`

### Preflight

- Entry: automatic handoff from Change Initiate; the owner said "Proceed".
- Placement: branch `change/classify-governance-failure-recovery`, tip
  `454fdc9c`, clean. Base `c424fb5c` = `main` = `origin/main`.
- Readiness: `isPlanningComplete: true`; strict validation passes.
- Archive rehearsal (`--target-ref main`): `passed`, no paths.
- Coverage: `new`. Rigor: Focused. Stage 1: isolated, `pi-reviewer`,
  `claude-bridge/claude-opus-5-5` / medium (configured `plan-reviewer`
  default). Requested equals observed. Session
  `ca5cd9b9-a557-45bd-aed2-1f06f5fe372d`. Validation: no problems.

### Stage 2 dispositions

| Finding | Disposition | Correction class |
| --- | --- | --- |
| RF-1: `prepareDelivery` catch swallows the mismatch cause, so the agent sees `receipt-uncertain` | Accepted. The design must carry `osgkCause` through the `prepareDelivery` catch and must say which failure is agent-visible | Plan correction |
| RF-2: Evidence 4 "unchanged" conflicts with D3 string removal | Accepted. Keep fail-closed meaning per edited assertion and list the edited tests | Plan correction |
| RF-3: `lastFailure` reset too narrow | Accepted. Clear it wherever `historyUncertain` is cleared, and add a test | Plan correction |
| RF-4: mismatch trigger is template versus loaded prompt, not an `AGENTS.md` edit | Accepted. Fix text checks template/`AGENTS.md` sync first, and the reload behaviour must be verified | Protected meaning (fix text; possible class) |
| RF-5: advised recoveries unproven; `>4096` and `native-interruption` misclassed | Accepted. Requires restoration proof per `re-establish` cause; `>4096` becomes `stop`; `native-interruption` becomes `stop` with its existing inspect fix | Protected meaning (classes) |
| RF-6: spec cause clause covers receipt codes too | Accepted. Limit the cause requirement to binding-changed and reference the existing privacy requirement | Plan correction |
| RF-7: Documentation Plan names a non-durable source and a wrong regeneration step | Accepted | Plan correction |
| RF-8: no per-site cause proof | Accepted. Extend the table-driven variants | Plan correction |

The minimum-sufficiency comparison is unchanged. The corrections add proof and
fix the propagation path; they add no component, store or counter.

Plan not stable. RF-4 and RF-5 change previewed class assignments and fix
meaning, so owner confirmation is required before Change Update.

### Owner decision and correction

The owner questioned the instructions-changed failure: why it isn't
recoverable, the risk of ignoring it, and the 4096 limit. The agent
recommended continuing under older complete loaded rules with a notice,
keeping the failure only when the rules are missing, and the round-1 class
changes. The owner replied "Agree". Change Update applied:

- design D0 (new) and D1–D4 corrections for RF-1, RF-3, RF-4, RF-5 and RF-8;
- RF-2 in Automated Evidence 4;
- RF-6: a delta restructured into MODIFIED "Generated stable rules preserve
  complete effective instructions" (the A≠B scenario now continues with a
  notice) plus three ADDED requirements;
- RF-7 in the Documentation Plan;
- tasks re-sequenced to match.

Minimum sufficiency: D0 reuses the existing `instructionSection` on the
loaded prompt. It adds no store or controller, and the retained complexity is
the owner-decided recovery behavior.
