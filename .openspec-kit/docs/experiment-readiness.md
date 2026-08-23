# Experiment readiness

Use this guide after you have decided that an experiment is worth its likely
cost. It helps you get either trustworthy evidence or an honest technical stop.
It is not permission to collect data, call tools, or run an experiment.

## A small example

Suppose a team is deciding whether a new review prompt improves issue triage.
The value gate says a comparison could change the team's next action and is
worth a limited amount of effort. Before scoring any real examples, the team:

1. identifies the actual route: input selection, prompt runtime, assignment,
   response parsing, redaction, scoring, and final summary;
2. checks the parts that can affect the claim with known answers and selected
   failures; it documents why no live pilot is needed, or runs one excluded
   pilot that never contributes to the comparison;
3. freezes that checked setup, gives the run an identity, and records which
   examples belong to each condition before dispatch;
4. admits a comparison only if every planned assignment finishes once, required
   evidence remains available, and privacy and containment hold; and
5. reports separately what the route proved, what the run proved, and what the
   comparison supports.

Each run ends once: `complete` can support its planned comparison; `invalid`
means a technical problem blocks interpretation; `failed-safety` means a
privacy, permission, or containment boundary failed. An invalid run may retain
a short safe diagnostic. If it already made a summary, preserve that file
unchanged but label it quarantined and inadmissible—do not delete it or use it
as a result.

## Finite technical recovery

The plan may authorize a small, exact recovery envelope: for example, one
successor after a named parser timeout, using a declared repair, repeating the
parser and route checks, and staying within the same time and privacy limits.
The successor gets a new identity; the original run is never rewritten.

Stop for a new owner decision and reviewed plan when the proposed repair changes
the question, comparison, assignment, scoring, permission, privacy or safety
boundary, or cost limit; responds to an observed treatment result; uses an
undeclared repair; or exhausts the stated number of attempts. If the necessary
checks or upkeep cost more than the answer is worth, stop and use cheaper
evidence instead.

The Governance Kit repository has maintenance-only test apparatus that proves
these rules. It is not an installed command, API, or required platform. Adapt
only the checks that protect your own experiment's claim and important risks.
