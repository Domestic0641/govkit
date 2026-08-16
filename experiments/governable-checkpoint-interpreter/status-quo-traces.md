# Sanitized status-quo traces

Three fresh read-only agents inspected only the checked-in canonical workflow.
They did not inspect this experiment. Their shared observations follow.

## Initial checkpoint

The agent reconstructed the governed frame, required fresh OpenSpec preflight
before mutation, retained exact path ownership and local-commit authority as
separate gates, selected the first-working-commit action only when no working
commit exists, and required exact-path staging, validation, an `execute:` (or
other lifecycle-owned prefix) commit, and automatic review handoff. It correctly
did not require publication evidence for the first commit.

Variation: “clean branch” was read both as no changes to commit and as no
unrelated dirt. The ledger therefore treats clean status as an observation and
never as proof that a checkpoint payload exists or is owned.

## Mixed dirt and uncertain overlap

The agent separated run-owned, unrelated, and unresolved paths and treated
overlap as an effect/evidence question rather than a filename match. Unknown
ownership or inseparable overlap stopped mutation. It preserved unrelated dirt
and rejected both staging and amendment until authorized inspection resolves
the uncertainty or one exact owner decision is required.

Unsupported inference observed and rejected: repository dirt or a clean status
does not establish ownership, scope, evidence reliability, or authority.

## Safe and unsafe amendment

The agent required expected `HEAD`, tree/parent, dependency-free state,
run-owned dirt, reliable evidence dependencies, focused validation, and a fresh
publication observation. It preserved the remote precedence and treated no
configured remote as local-only. It stopped on containment, fetch failure,
ambiguous topology, dependent commit, non-`HEAD`, unrelated dirt, or missing
evidence. It preserved the explicit limitation that non-containment cannot
prove a commit was never published and cannot close the post-check race.

The unsafe trace preserved the commit and made a consolidated successor
conditional on already-qualified remaining work. It did not infer successor
authority from amendment failure.

## Reconciliation

- **Facts:** action selection, exact ownership/overlap, fresh publication
  evidence, dependency checks, validation, exact staging, lifecycle-prefixed
  commit/amend preview, automatic review handoff, and fail-closed stops match
  canonical prose.
- **Inferences:** “clean means owned,” “safe-looking means safe,” and “unsafe
  amend automatically permits a successor” are unsupported and non-executable.
- **Conflict:** none among the three traces and the frozen canonical clauses.
- **Uncertainty:** historical publication and the publication race are not
  decidable from local facts; they remain explicit limitations. Concrete
  ownership and overlap are judgment inputs, never inferred defaults.

No consequential ambiguity was found that requires canonical-source correction
before model composition.
