# Evidence for prioritizing Paseo placement diagnostics

Recording this evidence grants no lifecycle or implementation authority.

## Direct observations

A governed Plan Review continuation ran in a Paseo-hosted Pi session on a
Windows host. The environment contained:

```text
PASEO_AGENT_ID=<present>
PASEO_AGENT_CWD=<repository Local checkout>
PASEO_CLI=<explicit Paseo launcher>
PI_CODING_AGENT=true
```

The exact identifiers and private user paths are omitted because they are not
needed to reproduce or assess the defect. The explicit launcher reported Paseo
CLI `0.8.0`, and its provider listing reported Pi available.

The repository had one Git worktree: the Local checkout. It was clean. The
established governed change branch existed locally and remotely at the same
published checkpoint and was not checked out elsewhere.

Before planning-record mutation, the required command was run:

```text
node .openspec-kit/bin/openspec-preflight.mjs --change <existing-change>
```

It returned:

```text
ok: false
code: context_unresolved
failedContract: context.root
```

The structured status and context roots named the same repository path, while
OpenSpec context reported no members or store relationship. The result
contained no Paseo applicability or placement outcome and no exact workspace
correction.

The agent subsequently misclassified the session as native Pi and switched the
Local checkout to the governed change branch. No OpenSpec artifact or source
file was changed, but the Local placement contract was violated. Later direct
inspection of the environment exposed the active Paseo facts.

## Source comparison

The installed project Kit and current canonical Governance Kit differed:

- the installed admission CLI rejected the documented `--probe` option and
  exposed only its live/input interface;
- current canonical source includes `probePaseoApplicability` and handles the
  `--probe` command; and
- current canonical `openspec-preflight.mjs` performs OpenSpec status/context
  reconciliation near the beginning of the command, while Paseo applicability
  and placement evaluation occurs later.

The prior completed change that introduced the tripwire is present in canonical
history. Its archived improvement and accepted behavior require the repository
Local checkout to be refused for Paseo-hosted change mutation. The newly
observed defect is therefore not absence of the intended rule; it is that an
earlier OpenSpec context stop can prevent the preflight from returning the
placement result.

## Reproduction or comparison

A focused deterministic regression can avoid a real daemon:

1. Supply environment evidence that makes the existing probe return
   `paseo-active` for the current Local checkout.
2. Supply an established change branch and checkpoint that require placement in
   a Paseo-owned workspace.
3. Make OpenSpec context reconciliation return the observed unresolved shape.
4. Run existing-change preflight for change mutation.
5. Assert that the result fails closed on Paseo placement and includes the exact
   workspace correction, while retaining the context diagnostic as secondary
   evidence.
6. Repeat with `not-paseo` and assert that ordinary OpenSpec context behavior is
   unchanged.

The actual governed session should not be replayed merely to prove this
ordering defect.

## Limitations

- This is one Windows/Pi/Paseo 0.8.0 observation.
- The project used an older installed Kit, so the missing local `--probe`
  interface does not describe current canonical source.
- The OpenSpec context failure may itself require separate diagnosis; this
  packet does not propose changing its semantics.
- The agent judgment error had multiple contributing conditions. This evidence
  does not establish sole causality.
- No source mutation, daemon operation, workspace creation, or institutional
  effect was performed to gather this evidence.
