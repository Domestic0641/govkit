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
