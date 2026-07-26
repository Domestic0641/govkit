# Architecture and design

Use this standard when work can change system structure, ownership, interfaces,
dependencies, or data flow.

- Inspect the existing system before proposing a new pattern.
- State important assumptions and identify credible interpretations before
  choosing among them.
- Think through the required behavior, constraints, failure modes, and simplest
  credible approach before changing the design.
- Make boundaries, ownership, dependencies, side effects, and data flow
  visible.
- Compare credible options and explain the trade-offs that affect the decision.
- Prefer the smallest design that satisfies current requirements and observed
  constraints.
- Prefer direct implementation. Add an abstraction only when demonstrated
  reuse or a stable boundary—such as security, external-system volatility, or
  operational isolation—makes it clearer or safer.
- Do not add features, configuration, compatibility paths, infrastructure, or
  extension points that current requirements and evidence do not need.
- Do not distort production architecture merely to make testing easier.
- During review, identify complexity that can be removed without losing
  required behavior.

Language, framework, runtime, deployment, and project architecture constraints
belong in project-owned guidance.

## Compose upstream behavior

Before wrapping or extending an upstream workflow, inspect its current skills,
instructions, artifacts, and primary documentation. Record:

- behavior delegated upstream unchanged;
- the smallest governance-specific behavior added locally;
- any upstream gap that prevents the required outcome; and
- each proposed custom implementation adjacent to upstream behavior.

Delegate artifact discovery, generation, task execution, verification,
synchronization, archive, and other lifecycle mechanics that upstream already
supplies. Do not create a competing implementation for convenience or control.

Duplicating upstream behavior requires an evidenced gap, rejected composition
options, the smallest necessary duplicated surface, maintenance and divergence
risk, focused validation, a reconsideration trigger, and explicit owner
approval. Reassess that exception when the upstream version changes or closes
the gap.
