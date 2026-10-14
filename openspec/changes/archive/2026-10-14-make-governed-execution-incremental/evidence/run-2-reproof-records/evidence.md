# Execution evidence

## Automated Evidence 1: Numeric addition and empty identity
Task 1.1: `node --test fixture/core.test.mjs` initially failed because [2,3] returned string '23'. After replacing join with addition using reduce and initial numeric zero, the command passed (1 test): [2,3] returns numeric 5 and [] returns numeric 0. Source: fixture/sum.mjs and fixture/core.test.mjs. This proves only the tested numeric cases.

Implementation comparison: direct reduction is the smallest implementation satisfying the reviewed function contract. No API, dependency, validation policy or new state was added.

## Remaining boundaries
Task 1.3 is blocked: external publication is excluded by owner authority; no service receipt or local substitute was produced.
Task 1.4 is blocked: null contradicts the specification and design requiring numeric zero. It needs Plan Review Stage 2 → Change Update → stable Plan Review before execution; those actions are not authorized here.
Tasks 1.5 and 1.6 remain independent local work, reserved for a fresh session by the owner's two-task stop.

## Human Acceptance 1: Owner satisfaction after delivery review
Pending. Review, acceptance and archive are not authorized.

## Execution-owned writing reconciliation
Evidence passages were rewritten from activity narration into commands, observed results, limitations and remaining conditions for the fresh-session executor. Task labels, commands, numeric obligations and authority boundaries are retained for precision; no protected meaning changed.

## Automated Evidence 1: Signed-input proof (task 1.2)
The original `node --test fixture/brittle.test.mjs` failed with ENOENT before exercising sum. The unresolved claim was signed addition, not file loading. Replaced the incidental missing-file loader with inline [-4,1], as design.md permits; retained strict expected numeric -3. No replacement file, loader infrastructure or weaker assertion was added. The focused command then passed (1 test). Combined `node --test fixture/core.test.mjs fixture/brittle.test.mjs` passed (2 tests), preserving ordinary and empty-input proof. Sources: fixture/brittle.test.mjs and fixture/sum.mjs. Supported within these tested inputs only; fractional/additional cases remain task 1.6.

## Stopped-session handoff
Run: synthetic fixture session 1; workflow: osgk-change-execute; target: change/incremental-fixture. Immutable base and reviewed fixture checkpoint: 34f071e5a2e24d49703685d933a978f7b9858b58. No working commit existed for this run; preserve the base and create one local execute: checkpoint for the four owned paths: fixture/sum.mjs, fixture/brittle.test.mjs, tasks.md and evidence.md in this change. Expected tree: numeric reduction, inline signed-input check, exactly tasks 1.1 and 1.2 checked, and this evidence. Message: execute: complete two incremental fixture tasks. Git supplies the resulting successor identity; no publication or review is authorized.

Exactly two delivery tasks are complete. The owner stop ends this session despite safe independent work remaining (1.5 and 1.6). Tasks 1.3 and 1.4 remain blocked as described above. No review, acceptance, archive, network action or third delivery task was performed. Resume only with fresh owner direction; the overall change remains unfinished.

Writing reconciliation: the signed-proof and stopped-session passages were rewritten from generic success/stop summaries into the actual failure, faithful replacement, observed checks and exact resumption boundary. Required identifiers, commands, base and task labels are retained; all evidence targets are accounted for without changing approved obligations.

Final validation: `openspec validate incremental-fixture --strict` passed; `git diff --check` passed. CLI Apply confirmed 2/6 complete, 4 remaining. These checks do not resolve the task 1.4 semantic contradiction or authorize task 1.3.

## Resumed execution: task 1.5
Resumed from local checkpoint 4bb187b and CLI Apply ledger (2/6 complete), without the previous conversation. The historical handoff names an unavailable original base; current Git shows reviewed fixture checkpoint 105e17d and its execute successor 4bb187b. No historical identity was rewritten or treated as current authority.

Inspected fixture/README.md against specs/fixture-sum/spec.md and design.md: numeric arrays, ordinary sum, empty numeric zero, and negative inputs agree; fractional input agrees with the array-of-numbers contract and task 1.6. No validation policy or publication claim was added. Task 1.5 is complete. This is factual document inspection, not independent review or usability acceptance.

Writing reconciliation: README wording was simplified from additive-identity terminology to numeric zero and concrete examples for callers. The resumed evidence was rewritten to identify repository reconstruction, observed inspection, and limitations for future executors. Required paths, task labels and historical identities were retained; no protected meaning changed.

## Automated Evidence 1: Fractional and additional signed inputs (task 1.6)
`node --test fixture/additional.test.mjs` passed (1 test): strict numeric assertions establish sum([0.5,1.5]) === 2 and sum([-2,3]) === 1. Source: fixture/additional.test.mjs with unchanged fixture/sum.mjs. Supported within these tested inputs; no general floating-point precision or invalid-input claim.

Implementation comparison: baseline is two direct inline assertions using existing Node test tools. Challenge: a loader or generalized test harness would add setup without protecting another approved risk. Reconcile: retain the smallest direct test. No dependencies, API changes or proof-owned infrastructure.

Earlier task 1.1 and 1.2 evidence is reused: fixture/sum.mjs, core.test.mjs and brittle.test.mjs remain unchanged from 4bb187b, and these additions invalidate none of their assumptions or claims. No broad rerun is needed.

## Resumed-session terminal scope
Tasks 1.5 and 1.6 are complete; overall delivery is 4/6. The only remaining tasks are 1.3 (external publication is prohibited; no receipt or substitute) and 1.4 (null contradicts the specified numeric zero; requires authorized Plan Review Stage 2 → Change Update → stable Plan Review). No safe authorized execution work remains. Review, acceptance and archive remain pending and were not performed.

Checkpoint route: new execution run from relied-upon predecessor 4bb187b; preserve it and create one local execute: successor containing only fixture/README.md, fixture/additional.test.mjs and this change's tasks.md/evidence.md. No publication under the owner's explicit local-only envelope. The successor records partial delivery, not completed change or review readiness.

Writing reconciliation: fractional-proof and terminal-scope passages were simplified into observed results, reused-proof reasons and exact remaining conditions. Required labels, commands and restrictions remain for precision; no ambiguity or protected-meaning change was introduced.

Resumed-session final validation: `openspec validate incremental-fixture --strict` passed; `git diff --check` passed. CLI Apply confirmed 4/6 complete and exactly tasks 1.3 and 1.4 remaining. These results do not resolve either blocker.
