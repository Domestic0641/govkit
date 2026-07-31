# Planning and exploration

Use this standard when a governed workflow needs ordinary exploration or when
Adversarial Plan Review needs the narrow read-only Explore composition. The
[review and response standard](review-and-response.md) owns review entry,
mode, rigor, findings, dispositions, profiles, correction returns, and
convergence.

## Use upstream OpenSpec Explore

When a governed workflow needs exploration, explicitly follow the installed
`openspec-explore` skill. The governing workflow retains its phase, authority,
scope, records, and artifact boundary. Explore does not authorize planning or
implementation writes.

Ordinary exploration may inspect relevant project evidence, clarify the
problem, compare approaches, surface assumptions and risks, and help the
governing workflow decide what should happen next. Its normal artifact and
future-idea behavior remains exactly what the installed skill and current
lifecycle owner permit. This change does not add a general review mode,
isolated worker, or broader auto-capture path to Explore.

## Compose Explore for adversarial Plan Review

Only Plan Review at the Adversarial premise-review tier may compose Explore as
a review probe. Follow the installed `openspec-explore` procedure with these
narrower boundaries:

- provide the frozen review packet, not the authoring conversation or private
  reasoning;
- remain read-only and create no OpenSpec, roadmap, documentation, or source
  artifact;
- do not implement, auto-capture a future idea, disposition a finding, or
  authorize a correction;
- investigate only premises, counterexamples, credible alternatives,
  trade-offs, hidden coupling, and reversibility relevant to the reviewed
  plan; and
- return evidence, options, uncertainty, and limitations to Plan Review Stage
  1.

The Plan Review wrapper owns the packet, profile selection, finding record,
Stage 2 assessment, correction route, and stop. This composition neither
changes ordinary Explore nor creates an independent planning workflow.

The pending `strengthen-project-exploration` change is an extension point, not
part of this delivery. Requalify it against this boundary before execution.
