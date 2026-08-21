# Evidence: preserve user outcomes through delivery

Recording this evidence grants no lifecycle or implementation authority.

## Direct observations

1. The owner stated that the intended outcome was to simplify and automate a
   setup already shown to work.
2. A governed correction expanded repository ownership to include executable
   reconstruction, host-state lifecycle controls, recovery verification, and
   a bounded administrator program.
3. The corrected plan retained explicit exclusions for broad provisioning and
   package-manager automation. It required validation of unknown host state but
   did not prohibit manual transcription of observable host details.
4. Plan Review declared the correction stable and described the bounded
   administrator program as the smallest complete result.
5. Implementation introduced a required configuration model with nine
   host-specific fields covering identity, networking, installed-client paths,
   resolver state, recovery state, and evidence age.
6. Synthetic tests constructed a complete configuration fixture and verified
   idempotence, rollback, refusal, redaction, and stale-recovery behavior.
7. Repository validation and hundreds of unit tests passed.
8. The first authorized real operator-journey attempt found that the required
   administrator configuration did not exist on the working host.
9. The proposed next step asked the owner to create and populate that file.
   The owner rejected the request because manually managing those details was
   contrary to the original automation outcome.
10. No privileged host mutation, authentication attempt, secret disclosure, or
    data materialization was needed to expose the defect.

## Provenance

The observations come from one governed project change, its tracked proposal,
design, delta specification, tasks, review findings, evidence record, Git
checkpoints, implementation, tests, and the attempted real workflow.

Identifiers and operational details are generalized because the likely owner
is a reusable Governance Kit repository rather than the source project.

## Reproduction or comparison

The failure pattern can be evaluated without reproducing private operations:

1. Select a change whose desired outcome includes simplification or automation.
2. Identify the final user entry point and the burden the change promises to
   remove.
3. Compare the stable plan and implementation inputs with facts already
   observable, derivable, or recoverable by the system.
4. Run the workflow from the user's actual starting state rather than from a
   fully populated synthetic fixture.
5. If the workflow asks the user to supply reproducible internal details, test
   whether the plan or review explicitly assessed that burden transfer.

In the observed case, the component-level mechanism passed while this
entry-point comparison failed immediately.

## Intent-convergence comparison

The recorded owner outcome emphasized simplification and automation of a setup
already known to work. The implemented interpretation emphasized a bounded,
deterministic administrator mechanism. Those statements were compatible until
the missing burden boundary was made explicit:

- **System-owned reproducible work:** discover installed state, derive safe
  paths and network facts, reuse or restore approved private configuration,
  apply bounded setup, and collect actual recovery evidence.
- **Irreducible user actions:** approve privileged effects, complete attended
  authentication, resolve an institutional choice, or enter an unavailable
  secret.
- **Rejected burden:** identify and transcribe observable machine, interface,
  client, resolver, recovery, and evidence details into a second configuration
  model.

No durable confirmation presented that comparison before implementation. Had
the third category been included in a confirmed intent invariant, the required
administrator configuration would have contradicted the plan before synthetic
tests were written.

The incident also supplies a concrete reopening trigger: the first real entry
attempt encountered a prerequisite absent from the working host. Treating that
as an operator setup step would have preserved the implementation while
violating the outcome; treating it as design counterevidence exposed the
misalignment without requiring privileged mutation.

## Limitations

- This is one detailed incident, not prevalence evidence.
- Private values and host topology are intentionally omitted.
- The evidence demonstrates that current gates permit the failure; it does not
  prove that every governed change with a human workflow will fail similarly.
- The recommended Governance Kit changes still require design, compatibility
  review, and proportional testing before adoption.
