# Allow qualified additions to completed glob artifacts

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Allow qualified additions to completed glob artifacts
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

OpenSpec's generated Update workflow can revise files already matched by a
completed glob artifact, but it forbids creating a newly required file beneath
that glob. Its generated Continue workflow cannot supply the missing file
because it stops when planning is complete. A qualified late correction that
introduces specification impact can therefore have no supported generated
workflow route even after the owner approves the corrected meaning.

The desired outcome is for a qualified Change Update to add a concrete file
beneath an existing completed glob artifact when that file is necessary for the
approved correction. The route should preserve schema instructions, artifact
coherence, validation, archive applicability, and Plan Review without requiring
a workflow-restriction waiver or an unrelated new change.

## Current understanding and evidence

The installed OpenSpec 1.8.0 workflows create a direct dead zone:

- `openspec-update-change` limits edits to `existingOutputPaths`, forbids new
  files beneath a glob artifact, and redirects missing files to Continue.
- `openspec-continue-change` stops immediately when planning is complete, so it
  cannot create the missing child of an already-completed artifact.

This has produced observable user friction. One OSGK Plan Review correction
stopped before mutation, requested an exact one-file completed-glob waiver, and
only then added the required `governed-review` delta. An earlier OSGK experiment
resumed from `skip_specs` under an explicit override and added its first delta.
A Dagster Plan Review correction added four new capability deltas to a completed
plan. Another OSGK correction avoided the dead zone only after determining that
the apparently missing delta was not semantically required.

[Detailed evidence](evidence.md) separates workflow-contract proof, session
observations, and Git results. The evidence establishes recurrence and route
failure, but not how often all completed-plan corrections need a new glob child.

## Exploration, ideas, and options

Requiring a new OpenSpec change for every newly discovered specification owner
would split one approved outcome across artificial change boundaries and leave
the original plan incoherent. Routing back to Continue does not work after the
artifact frontier is complete. Unrestricted manual file creation would discard
the schema-derived path and instruction safeguards that generated workflows are
meant to provide.

The smallest complete approach is a narrow Update exception. For a qualified
correction, Update may derive one concrete child path from the selected schema
and artifact instructions, verify that the path is new and matches the existing
glob, create the file, and reconcile every affected artifact. This expands one
completed glob artifact; it does not create a new top-level artifact or reopen
the general build sequence.

## Recommendation and likely value

Correct the generated Update workflow and OSGK's Change Update composition so
one approved correction can create a necessary child beneath a completed glob
artifact. Require:

1. a schema-reported existing glob artifact and a concrete noncolliding child
   path that matches it;
2. qualified correction authority covering the new file and its behavioral
   meaning;
3. the artifact's current instructions and dependencies before authoring;
4. reconciliation of proposal, design, tasks, existing deltas, and lifecycle
   records affected by the new child;
5. strict validation and direct accepted-spec/archive-applicability review; and
6. automatic return to Plan Review before execution resumes.

Add focused cases for an approved new delta, a collision, a path outside the
glob, a genuinely new top-level artifact, and a no-spec-change correction. Add
one representative lifecycle test in which Plan Review discovers a missing
capability delta after first-plan freeze and Change Update completes without a
waiver.

This should remove tooling-driven waiver requests while retaining the owner's
normal authority over consequential plan and specification changes.

## Related proposals and roadmap fit

`force-compatible-openspec-workflow-generation` concerns installation omitting
the Update workflow entirely. This packet assumes Update is correctly installed
and addresses a limitation inside that workflow, so the packets are related but
not duplicates.

Roadmap Item 5C improves delta selection before first-plan freeze. It may reduce
incidence but cannot eliminate legitimate later discoveries during review,
execution, or Human Acceptance. No current roadmap item owns the completed-glob
correction route; this packet remains standalone advisory input.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

Do not permit arbitrary creation beneath completed artifacts, bypass normal
owner approval, infer specification meaning, weaken artifact ordering during
first creation, or make Continue mutate completed plans. Do not add a lifecycle
stage, schema, registry, semantic classifier, OpenSpec fork, or general artifact
reopening mechanism.

The proposed behavior applies only to a concrete new child of an existing glob
artifact required by a qualified correction. This packet grants no roadmap,
change, implementation, upstream contribution, acceptance, release,
publication, or deployment authority.
