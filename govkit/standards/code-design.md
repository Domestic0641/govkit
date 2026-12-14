# Code design standard

Use for work that changes code or tests.

## Core rules

1. **One owner per boundary, decision and piece of state.** Each design decision likely to change, format contract and mutable state lives in one module; duplicating a boundary or bypassing its owner is a finding.
2. **Pure decisions, thin I/O shell.** Keep routing, policy and business decisions as plain functions of their inputs, with filesystem, git, network, subprocess and clock work isolated in thin edge adapters so decision tests need no repository.
3. **Deep modules, narrow contracts.** Hide internal decisions behind a small explicit interface; avoid shallow pass-through wrappers and leaked internal representations.
4. **Tidy before growing a mixed or overgrown module.** When adding behaviour to a module that already mixes concerns or is overgrown, extract the seam first as a separate behaviour-preserving task when it makes the coming change clearer or cheaper; otherwise record why the growth is accepted.
5. **Enforce hard boundaries mechanically in the project.** Enforce language-specific structural invariants (one-way imports, pure-core I/O bans, no cross-test imports, ratcheted file-size limits) with fast structural tests in the project's own check lane rather than relying on prose alone.

## Who does what

6. **Planning** names the boundary owner in the plan whenever a change creates or moves a boundary, owns state or grows a mixed module, and splits any seam extraction into its own behaviour-preserving task.
7. **Plan review** checks planned boundaries, state ownership and planned tests against this standard and `testing.md` before code is written.
8. **Execution** writes code and executor-side tests to this standard; hard-to-write tests or heavy mocking are design feedback to fix the boundary, not to add test-only hooks in production code.
9. **Delivery review** checks the diff against this standard and `testing.md`, raising duplicated boundaries, mixed pure/I/O concerns, test-only production hooks, private/cross-test imports or cross-module prose/layout test pins as findings.
