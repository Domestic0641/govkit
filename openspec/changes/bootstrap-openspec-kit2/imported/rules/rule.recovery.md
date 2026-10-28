# rule.recovery — Recover proportionately and stop when correction stops working

Concern: recovery. Spec: `specs/rule.recovery.md`. Replaces (kit sources at 03251620): recovery.md.

- Find the cause before correcting; correct within scope; preserve fixed subjects; keep the failed run.
- State cause, change and expected difference before each retry. Prefer the fastest faithful check.
- Stop when the same failure returns after an aimed correction or two corrections leave it unchanged → emit the workflow stop disposition (escalation.candidate or blocked).
- Real-cost runs: at most 2 extra attempts, counted across successors, within approved limits.
