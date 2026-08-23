## Context

See [proposal.md](proposal.md) for the problem and scope.

The Kit already has a rule for deciding whether an experiment is worth doing.
It does not yet explain how to check the complete setup before real observations
start, how to preserve useful information from a failed run, or how to prevent a
technical failure from becoming a misleading conclusion.

This design uses three terms:

- **Apparatus:** the project-specific scripts, tools, permissions, parsers,
  measurements, redaction, and summary logic used for one experiment.
- **Generation:** one complete attempted run under one frozen version of that
  apparatus and protocol.
- **Scored observation:** an observation that counts toward the experiment's
  planned comparison. Checks and excluded pilots do not count.

The Kit is installed from an include-only list. Shared standards and Governance
Kit skills are installed. This repository's tests, fixtures, roadmap, OpenSpec
records, and evidence are not.

## Goals / Non-Goals

**Goals:**

- Give projects one understandable method for checking an experiment before
  scored observations begin.
- Make technical failures attributable when privacy and safety permit it.
- Prevent incomplete or invalid runs from producing accepted comparisons.
- Allow a small number of predictable technical repairs without asking the
  owner the same question after every failed attempt.
- Prove the method without shipping this repository's example apparatus.

**Non-Goals:**

- A universal experiment program, service, command, database, worker system,
  telemetry platform, or mandatory fault list.
- Permission to collect data, call external systems, dispatch agents, or run an
  experiment.
- Repairing or rerunning the two historical experiments.
- Starting the roadmap's Git-helper experiment.

## Decisions

### Keep one owner for the readiness method

`research-and-decisions.md` continues to answer:

- Is an experiment worth doing?
- What decision can it change?
- What is the claim and what evidence could answer it?
- When should evidence gathering stop?

Once an experiment is selected, `testing-and-evidence.md` owns the complete
readiness and recovery method. It covers checking the apparatus, identifying
runs, recording assignments, protecting diagnostics, deciding whether a run is
complete, quarantining invalid output, and controlling recovery attempts.

The lifecycle skills link to that method and state only what their step must do.
This is simpler than copying the procedure into several skills or splitting one
failure record across two standards.

### Check the real route, but only where it matters

Before scored observations begin, a project identifies the parts of its actual
route that can affect the claim, safety, or interpretation. Depending on the
experiment, these may include:

- request and response formats;
- runtime and tool settings;
- permissions and filesystem mounts;
- process cleanup;
- diagnostics;
- parsing and comparison logic;
- redaction; and
- the rule that admits a final summary.

The project checks each applicable part with known answers and selected
failures. It briefly explains why an omitted part is irrelevant when that is not
obvious. A simplified canary proves only the smaller route it exercised.

There is no fixed checklist or required number of tests. The question is:
“What is the cheapest set of checks that protects this experiment's conclusion
and important failure risks?”

### Use an excluded pilot only when direct checks are insufficient

Some live behavior cannot be reproduced faithfully with component checks. In
that case, the project may run the smallest possible pilot through the real
route. The pilot has its own identity and never contributes observations to the
scored comparison.

### Freeze the setup before scoring

After checks pass, the project records the exact apparatus, inputs,
assignments, schedule, scoring rules, stop conditions, and recovery rules.
Assignments are recorded before dispatch.

One authoritative record, or another equally exclusive mechanism, controls the
generation's state. It ends in exactly one state:

- `complete`: the planned schedule and evidence are intact;
- `invalid`: a technical problem prevents interpretation; or
- `failed-safety`: a privacy, permission, containment, or similar boundary
  failed.

Only `complete` can admit a comparison about the tested idea.

### Preserve invalid output without presenting it as a result

If broken software already produced a premature comparison, deleting it would
hide what happened and editing it would rewrite history. The project therefore
keeps it unchanged, marks it as quarantined and inadmissible, and exposes only
the bounded terminal report. This separates historical preservation from
permission to use an output as a conclusion.

### Keep diagnostics useful and safe

The record keeps the minimum stage, error class, and correlation identity
needed to locate a failure. Redaction applies to events, traces, errors,
diagnostics, and final output. It excludes credentials, private paths,
unrelated environment details, personal data, and unnecessary model content.

If safe redaction prevents a precise diagnosis, the record says that the cause
is unresolved. Privacy is not weakened to obtain a better error message.

### Allow finite technical recovery without retrying until success

An owner may approve several technical attempts in the original plan. The plan
must state:

- the maximum number of successor generations;
- which technical failures qualify;
- which repairs are permitted;
- which checks must be repeated;
- total time, cost, privacy, and safety limits;
- what must remain unchanged; and
- the conditions that stop the sequence.

Every successor gets a new identity. Its predecessor remains immutable.
A successor inside the reviewed envelope does not need another owner approval.

The envelope ends before another attempt if the repair responds to the observed
treatment result or changes the claim, comparison, subjects, assignments,
scoring meaning, permissions, privacy, containment, material risk, cost limit,
or another approved decision. Work outside the envelope needs a new owner
decision and reviewed plan.

This avoids repeated approval for predictable technical failures without
creating “retry until the result looks good” behavior.

### Keep the proof apparatus out of the installed package

Implementation will add the smallest fixture-backed apparatus needed to prove
the rules. It will live under this repository's maintenance test paths. It will
not become a command, API, or supported consumer component.

An installation test will inspect the complete consumer payload and confirm
that the apparatus, fixtures, injected failures, diagnostics, and evidence are
absent. Distributed guidance may describe examples but may not import or depend
on maintenance assets.

### Explain the method to owners, not only to agents

The installed README or one directly linked installed guide will contain a
short end-to-end example. It will explain:

- the value gate;
- the difference between checks, pilots, and scored runs;
- the three terminal states;
- finite technical recovery;
- the maintenance-only example boundary;
- required authority; and
- when the readiness effort costs more than the experiment can justify.

The documentation must be reachable without reading skills or specifications.
It receives an in-context writing review and the applicable independent Fresh
Reader comprehension check.

## Documentation Plan

### Shared method

- Update `testing-and-evidence.md` with the complete post-selection method.
- Update `research-and-decisions.md` only with the handoff into that method.
- Check that the two standards do not duplicate or contradict each other.

### Lifecycle guidance

- Update Change Initiate, Plan Review, Change Execute, and Change Review with
  short links and their local responsibilities.
- Do not copy the full method into those skills.

### Owner walkthrough

- Add the example-driven explanation to `.openspec-kit/README.md` or the
  smallest directly linked installed guide that fits the documentation
  neighborhood.
- Verify direct links, plain language, the recovery-envelope explanation, and
  the proportional stop.

### Maintenance proof

- Add the example apparatus and fixtures only under existing `tests/` paths.
- Record delivery proof in this change's future `evidence.md`.
- Test the installed payload directly to prove those assets are excluded.

## Risks / Trade-offs

- **Written guidance cannot control every custom apparatus.** Specify outcomes
  that review can observe without claiming universal enforcement.
- **Readiness can become ceremony.** Keep checks claim-specific and stop when
  total effort exceeds plausible value.
- **Redaction can remove useful causes.** Test known error classes and report an
  unresolved cause rather than weakening privacy.
- **Tests can look like product infrastructure.** Keep them outside distributed
  paths and prove the installed file list.
- **Technical proof can be overstated.** Report setup, execution, containment,
  and treatment conclusions separately.
- **Recovery can drift into result chasing.** Require finite limits, immutable
  generations, predetermined technical repairs, and a stop for any meaningful
  change.
