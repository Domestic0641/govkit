# rule.experiments

## Purpose
Bounded experiments.

### Requirement: An experiment is approved with its limits
A real experiment SHALL state subject, fixed conditions, cost, duration, effects, retry allowance and stop before it runs, and SHALL be approved when it has real cost or effects.

### Requirement: Fixed subjects are never tuned to the result
Prompts, code, models, tools under test SHALL not be changed to improve an observed result.
