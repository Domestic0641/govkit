# Prove end-to-end loop convergence in a bounded live trial

## Why
Today, an agent can settle an unresolved evidence-only delivery finding as accepted so no verification follows it, and scratch live trials leak tool output outside their disposable checkout or inherit the caller's workspace. Because of those two gaps, the mechanical execution loop and end-to-end delivery convergence have still not been proved in a clean live run.

## Contributes to
- review: ensures unresolved evidence-only delivery findings stay distinct from accepted decisions and reach re-verification.
- sessions: confines disposable scratch live trials to their own workspace and checkout boundary and proves the real terminal host.
- execution: scopes the worker commit rule to the change worktree and proves serial loop execution, recoverability, and convergence live.
- Objective: Outcome — proves with live evidence that the kit's execution loop and delivery convergence work end to end without leaking outside a disposable boundary.

## What changes
- Unresolved evidence-only delivery findings can no longer be silently closed as accepted decisions without verification at the next review.
- Disposable scratch live trials are guarded against inheriting the caller's host workspace and keep their tool output confined to the disposable checkout.
- The worker prompt's commit restriction is scoped to the change worktree so live-check workers can commit inside disposable checkouts.
- A bounded live trial proves real terminal-host execution, serial loop execution, recoverability, and end-to-end delivery convergence, with the selected launcher verified on the scratch workspace.

## Why this is the least
Fixing only one of the two gaps would either let the live trial leak outside its disposable boundary or let the same evidence-only settlement failure repeat; skipping the bounded live trial would leave loop execution, recoverability, and convergence unproved against a real host.

## You will see
- Focused tests showing unresolved evidence-only delivery findings cannot bypass re-verification and disposable trial launches stay confined to their own workspace and checkout.
- A recorded bounded live-trial audit report showing real terminal-host loop execution, recoverability, and end-to-end delivery convergence with clean teardown.

## Not included
- Shipping a general scratch-trial CLI command or hiding/removing scratch runs as a new sessions requirement (covered by `scratch-runs-leave-nothing`).
- Re-fixing the already-landed loop filing receipt or wait-timeout code, or closing `loop-filing-and-timeout` / `loop-wait-timeout` records.
- Promising a per-run dollar spend cap (the host usage interface reports quotas/balances rather than per-run spend; the trial uses a bounded run count and wall-clock limit).

## Depends on
none

## Capability: review
No requirement changes: fixing evidence-only delivery settlement is a defect fix under existing R6 (findings are settled where they are raised) and R7 (evidence-only settlement is verified directly at the affected review).

## Capability: sessions
No requirement changes: guarding disposable trial launches against inherited workspaces, confining scratch tool output, verifying the scratch launcher, and proving the real terminal host are implementation and live-check boundary fixes under existing R8 and R13.

## Capability: execution
No requirement changes: scoping the worker commit prompt to the change worktree and proving serial loop execution and recoverability in a bounded live trial serve existing R6 and R7 without changing them.

## Follow-ups taken up
- `make-unresolved-evidence-only-delivery-f-20261213`
- `confine-scratch-live-trial-tool-output-t-20261213`
- `guard-disposable-trial-starts-against-an-20261212`
- `worker-hand-over-prompt-says-commit-noth-20261210`
- `check-that-the-selected-live-launcher-ca-20261212`
- `prove-the-terminal-host-against-a-real-p-20261213`

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-13
- session: 4ae0dcfa-7d27-472e-a815-3946ef8c3451
- authority: Yes
- base: 8d677e73046db4c526a0c3a2d9bee712047dd2c8
- summary: Fix evidence-only delivery settlement and scratch live-trial boundary, and prove loop execution, recoverability, and end-to-end convergence in a bounded live trial.
- status: wanted
- note:
