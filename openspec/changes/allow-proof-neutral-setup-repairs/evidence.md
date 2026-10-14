# Evidence: allow-proof-neutral-setup-repairs

Execution base: `22ae3957`. Diagnostics before the first mutation: `validate allow-proof-neutral-setup-repairs --strict` valid.

## Tasks 1.1, 1.2, 2.1: design edits applied

- **Claim:** W1, T1, P1, X1, I1 and R1 are applied exactly as designed, and nothing else changed.
- **Observation:** each design diff block was extracted from `design.md` and applied with `git apply --recount`. For each file, the `+`/`-` lines of `git diff -U0` equal those of its design block (six of six match). `git status --short` lists only the six target files.
- **Absent phrases:** `grep` for "the one repair", "not the exact repair paired" and "never numeric quotas" in `.openspec-kit/standards/` finds none.
- **Limitation:** the byte-for-byte comparison covers changed lines only. Unchanged context was matched by `git apply`.

## Task 3.1: validation

- `./osgk runtime exec -- validate allow-proof-neutral-setup-repairs --strict`: "Change 'allow-proof-neutral-setup-repairs' is valid".
- `./osgk runtime exec -- validate --specs --strict`: "Totals: 23 passed, 0 failed (23 items)".
- `git diff --check`: clean.
- **Links:** new anchor `#recover-proportionately` (`workflow-rules.md:94`) resolves from `workflow-rules.md`, `testing-and-evidence.md`, `planning-and-exploration.md` and the three skills. Existing inbound anchors `#reset-proof-work-when-it-stops-advancing-the-parent-decision` (`testing-and-evidence.md:57`; linked from `research-and-decisions.md`, Execute and Change Review) and `#5-recover-only-within-approved-limits` (`testing-and-evidence.md:331`; linked from Plan Review) still resolve.
- **Limitation:** link resolution was checked by heading and `grep`, not by a link-checker tool.

## Task 3.2: case check (reasoned read-through, not an executed automated test)

- **Actor:** the presiding Execute agent.
- **Passages read:** the delivered "Recover proportionately" section of `workflow-rules.md`; T1 reset and §5 in `testing-and-evidence.md`; P1; Execute envelope and step 4; Initiate step on proof planning; Plan Review recovery check.
- **Assumptions:** the cases are as stated in the design case-check table; "already authorized" means covered by the owner's existing grant or the plan's local-delivery scope.

| Case | Classification | Reasoning from the delivered text |
| --- | --- | --- |
| Non-canonical `origin` metadata rejected | Correct, record, keep failed run | Cause known; metadata is not the proof subject; "Correct when the result is unchanged" allows it when the effect is already authorized. |
| Fixture lacks `.openspec.yaml` | Correct, repeat affected checks | Same section: setup the work does not test is correctable when boundaries are preserved. |
| Unseeded staging database | Correct only inside the effect envelope; otherwise escalate | Section requires effects already authorized; "Escalate anything else" covers needs beyond approval. |
| Prompt reworded or code under test edited in a fixed-subject run | Escalate | A fixed subject must not change to improve a result; "Escalate anything else" lists it. |
| Ordinary authorized implementation fix | Fix and continue | The section permits fixing implementation, tests or fixtures during implementation; the freeze applies only to a run that deliberately holds a subject fixed. Execute step 4 and its Apply-pause classification agree. |
| Retry after an unwelcome valid result | Escalate | "Responds to an unwelcome result rather than a cause" and "unknown cause" are escalation triggers. |
| Same failure returns after the first correction | Escalate even with allowance left | "Stop when correction stops working"; the numeric allowance never postpones an earlier stop. |
| 40-minute run fails on a dry-run-reproducible error | Fix, confirm by dry run, then repeat | "Prefer fast loops" requires the faster faithful check first, inside the time limit. |
| Original attempt plus successors 1, 2, and a requested 3 | Successor 3 stops | Default allowance is 2 additional attempts per sequence; a new identity does not reset it. Wall-clock is likewise cumulative from the stated starting point. Only a justified, owner-approved higher allowance changes this. |
| Known cause, no smaller faithful check | Record why; one already-authorized bounded confirmation run | The "no smaller check" paragraph; no mandatory apparatus and no speculative reruns. |
| Setup passes, later stage fails before a decision-bearing action | Recovery progress; reset judges proof value separately | "A failure that moves further is recovery progress"; T1 says it need not yet be decision-bearing evidence, and the reset still assesses whether proof work pays. |
| Long-running local-only build or analysis | Plan names allowance and time limit; Plan Review challenges missing terms | The allowance section covers long-running runs; P1, I1 and R1 apply the same terms to planning and review. |

- **Consumer consistency:** Execute step 4, Initiate, Plan Review, P1 and T1 each link to the shared rule and add only local detail. None states its own allowance, stop or approval rule, so none contradicts it. The retained Execute reassessment text (restate result, replace brittle methods, launch no other agent) adds no competing budget.
- **Limitations:** this is one reader's reasoning over the delivered text. It does not exercise agent behavior and shows only that the text is internally consistent for these cases.

## Same-context rewrite

The six standard and skill edits are the reviewed design diffs applied byte for byte, so no wording was authored or revised in execution. `evidence.md` is a record, not a durable writing target.
