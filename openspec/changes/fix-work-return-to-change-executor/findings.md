# Change Review findings: fix-work-return-to-change-executor

## Round 1 (automatic from Change Execute; coverage new; isolated Stage 1)

- **Provenance:** automatic return from Change Execute, delivery `a1b8c44a`, baseline `99eb2d45`.
- **Stage 1:** isolated `start --kind change --coverage new --round 1 --baseline 99eb2d450`; completed, validation clean, usable. No material code defect; delivery matches design Decisions 1–6.

| Finding | Severity | Class | Disposition | Route |
| --- | --- | --- | --- | --- |
| 1. `mark-planner --work-id` is documented as "hands the role", but it only adds a label; marking after an auto-registered launcher makes returns `planner-ambiguous`. | medium | Plan defect (Documentation Plan wording), carried into the standard | Accepted. Behaviour is kept: removing labels from other sessions would address sessions the helper did not start, which the spec forbids. The wording is corrected to "adds a planner" with the ambiguity and how to avoid it. | Plan Review Stage 2 → Change Update (design Documentation Plan, task 5.1) in this planner; new executor |
| 2. `evidence.md` says seven E1 refusal cases; the test has six. | low | Implementation (evidence accuracy) | Accepted | New executor, task 5.2 |

Correction coverage: bounded. Protected outcome unchanged. Note for the owner: the confirmed meaning said `mark-planner --work-id` "stays available for handing the role to another session"; it now adds a planner rather than transferring the role.
