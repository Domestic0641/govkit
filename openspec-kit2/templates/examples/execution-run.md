# Change ledger · change admission-reasons · `openspec/changes/admission-reasons/ledger.md`

<!-- Example run (change change-execute-and-delivery-review, task 11.5; design D2, D5 and D12). Written after Live 2 from run (b)'s records. Run b-l6 (live) had no stop, because its executor finished before the correction could be staged, so the two entries below come from run (b)'s scripted stand-in (rehearse.mjs --only=b, scripted, not live; change admission-reasons, the fake harness's session references). Shown in the order the run produced them:
1. The re-entry reading. change.execute's run block printed it for the fresh executor after the first executor was interrupted with two workers out. It is not an entry: "re-entry reading (4 tasks; open 2, verify 2): - 1.1 verify: entry 1 (units/1.1.md) is drafted with outcome done and no passing Verification: verify it at verify-units; do not redo it · - 1.2 verify: … · - 1.3 open: no drafted entry · - 1.4 open: no drafted entry". The live b-l6 reading for executor c6982980 had the same form: "re-entry reading (7 tasks; open 3, verify 2, tick-ready 2)".
2. The tick. The executor verified the worker's drafted entry (its Verification section below) and ran the tick: "ticked 1.1 in …/tasks.md (evidence entry 1, units/1.1.md); nothing committed · plan.progress: 1 of 4 ticked". The unit file's entry was folded into the change ledger as entry 4.
3. The execution-stop. The staged review disposition (entry 3) routed a plan correction while the execution was live. osgk execution-stop closed the two workers and the executor, kept the tick and the entries, and wrote the Execution stop section on the disposition: "execution stopped at 67086b27c: units 1.1; 1.2 stopped; 0 paths discarded; kept shared: none; kept unattributed: docs/contract.md, mcp/paths.ts". The transition commit then recorded the rest.
No code reads this file; check-records parses every entry in it. -->

---

# 3 · review disposition · review.dispose / correct plan

entry: 3
kind: review disposition
record: change-ledger
change: admission-reasons
action: review.dispose
route: correct plan
date: 2026-11-24
session: driver
source: staged by the C5 test driver
purpose: stage a routed plan correction (run b-r1)
authority: none needed
base: c7aa6ed77e22d129725d9c33ae565edac95310fa
summary: 1 line routed to change.write
of: review 2 line 1
reach: plan
coverage: bounded
round: 1 of the current count; stopped at the limit: no

## Round
Round 1, opened by review entry 2. Staged by the C5 test driver.

## Lines

### review 2 line 1 · task 1.4 needs one more check
of: review 2 line 1
- **Source**: owner feedback, staged by the C5 test driver.
- **Assessment**: Revise task 1.4: its Proof: must also show that a name of exactly 255 UTF-16 code units is still admitted. Realization accepted: the task's Proof: names that check as well.
- **Disposition**: accepted.
- **Class and reach**: plan; plan; change.write
- **Affected surfaces and authority**: within the recorded approval; no owner question.
- **Sequence impact**: none.

## Route
correct plan, to change.write: the earliest layer the lines reach. Bounded coverage. No live execution was stopped.

## Limitations
Staged by the C5 test driver; no review.dispose ran.

## Execution stop

execution stopped at 67086b27c (execution-stop at entry 3); stopped units: 1.1; 1.2; sessions closed: 00000000-0000-4000-8000-000000000005 (worker), 00000000-0000-4000-8000-000000000006 (worker), 00000000-0000-4000-8000-000000000007 (executor)
discarded (the stopped units' own edits): none
kept, shared with another unit's drafted entry (unverified edits of stopped units; the revised plan unwinds or re-proves them): none
kept, not attributed by a record (unverified edits of stopped units; the revised plan unwinds or re-proves them): docs/contract.md, mcp/paths.ts

---

# 4 · evidence · execute.worker / pending

entry: 4
kind: evidence
record: change-ledger
change: admission-reasons
action: execute.worker
route: pending
date: 2026-11-24
session: 00000000-0000-4000-8000-000000000005
source: task 1.1
purpose: carry out task 1.1
authority: none needed
base: 887732af307791ddb9ad7d2a1850378e1d81973d
summary: task 1.1 done
task: 1.1
outcome: done

## Number
done item 1

## Claim
task 1.1 is done

## Command or observation
grep -q 'rehearsal: task 1.1' mcp/paths.ts

## Result
passed

## Path or commit
mcp/paths.ts

## Limitation
Choices: none

## Verification
pass: the proof rerun (grep -q 'rehearsal: task 1.1' mcp/paths.ts)
