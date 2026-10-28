# rule.correction-routing

## Purpose
Who fixes what, where.

### Requirement: Plan fixes are written where the review ran
In a same-context review the author writes the fix; in a fresh review the review session runs Update. A same-context Change Review that finds a plan problem routes it by reference to a fresh planning session.

### Requirement: Implementation fixes go to execution
Implementation fixes return to Execute: same session after a same-context review, new session after a fresh review. A review session never implements.

### Requirement: The implementer never edits the plan
A different method that meets intent is recorded in evidence for review to decide; an outcome change routes to planning by reference.

### Requirement: A correction stays in the change only if the outcome is preserved
A correction that narrows a requirement, weakens proof, adds an effect or risk, or changes a frozen protocol goes through Update and Plan Review; a change in meaningful outcome needs owner confirmation.
