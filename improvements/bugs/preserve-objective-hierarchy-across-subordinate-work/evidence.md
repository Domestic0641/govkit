# Evidence: preserve objective hierarchy across subordinate work

Recording this evidence grants no lifecycle or implementation authority.

## Direct observations

### Parent experiment

1. The parent change asked whether a Linux VPS could control genuine RDP-only
   ETL through an existing managed Windows environment.
2. Its design excluded permanent controllers, unattended scheduling, new host
   capabilities, managed Windows changes, and roadmap decisions. It imposed a
   finite effort/effect ceiling and required the experiment to stop when a
   stage failed.
3. The first attended connectivity generation stopped before credential entry
   with an ordinary name-resolution failure. No Windows session, remote
   command, ETL, or publication occurred.
4. Read-only diagnostics found that the private name resolved through an
   interface-specific VPN query while ordinary process resolution still failed
   or timed out. The existing working VPN and ETL consumer path remained
   available.
5. The parent record classified the issue as an experiment prerequisite and
   recorded that no resolver mutation or RDP retry occurred.

### Standalone resolver change

6. Checkpoint `a8efc02` created a standalone resolver-recovery change with 424
   lines of planning artifacts. The proposal broadened an accepted host-admin
   capability while also stating that the work supplied a prerequisite for a
   possible later RDP retry.
7. The initial plan already selected permanent resolver-only install, plan,
   apply, activate, verify, rollback, and cleanup routes; an installed
   environment-independent helper; fixed service/timer units; boot recovery;
   a versioned transaction; coordinator-owned protected checks; and live
   completion gates.
8. Plan Review treated a manual backup and transient shell timer as incomplete
   relative to the asserted resolver capability. It required stronger
   protected-check ownership, crash consistency, independent installation,
   concurrency control, recovery truth, and evidence.
9. Checkpoint `02f61cf` corrected wording so the resolver change was explicitly
   a prerequisite for a later newly frozen RDP generation. That provenance did
   not change the permanent child objective or cause review to reapply the
   parent experiment's proportionality boundary.
10. Checkpoint `ff6bd79` delivered the first major subsystem: 1,491 production
    lines, 933 focused test lines, three service-manager units, CLI integration,
    evidence records, and operator documentation.
11. Checkpoints `c20d0ac`, `bf20de5`, `13d0e7d`, `dc416b4`, and `ac5b128`
    successively added recovery-gate hardening, activation binding, delivery
    attestation, and live safety-observation controls.
12. By `ac5b128`, the retained subsystem contained approximately 2,337
    production lines and 1,206 focused test lines, plus three persistent units,
    host-admin integration, and lasting operational documentation.

### Objective correction and retirement

13. At `1333aef`, the owner-approved correction stated that the permanent
    privileged subsystem was disproportionate to the motivating experiment.
    It selected a successor limited to a temporary exact-host mapping, one
    ordinary lookup, exact restoration, and a stop before RDP.
14. The correction explicitly treated the permanent delivery and its automated
    evidence as rejected historical context while preserving the earlier DNS
    diagnostic observations.
15. Checkpoint `543c95d` removed the subsystem through a forward correction,
    deleting the production module, focused tests, three service-manager units,
    integrations, and permanent lifecycle documentation.
16. Checkpoint `6474bdf` archived the independently reviewed and explicitly
    accepted retirement. The archive records that no installation, resolver
    apply, activation, VPN action, RDP retry, ETL execution, or related Human
    Acceptance occurred.

### Current Governance Kit comparison

17. The current change-boundary standard orders minimum sufficiency by first
    preserving the parent objective and required next usable state.
18. It requires a sufficient change to have standalone present value and
    independent proof, and says one-consumer enabling work without standalone
    value should be combined with its downstream outcome.
19. It permits a separate enabling capability when it is independently usable
    and provable now, reduces a present operational or safety risk, or has
    multiple current consumers. Possible future reuse is insufficient.
20. Change Initiate owns both objective-to-change-outcome and
    change-outcome-to-plan sufficiency. Plan Review independently challenges
    both and compares credible simpler complete alternatives.
21. Plan Review currently evaluates a contribution against its roadmap
    objective/item or a legitimate standalone owner objective. The records do
    not make originating-objective provenance or promotion evidence explicit
    when a discovered prerequisite is placed in a newly standalone change.

## Provenance

The project observations come from the complete archived resolver-retirement
change, its historical planning and delivery versions, the active parent RDP
experiment's proposal, design, tasks, review, findings, and evidence, and the
named Git checkpoints. The Governance comparison comes from the current clean
canonical Governance Kit checkout, its standards, skills, accepted
specifications, and related active or archived improvement packets.

The project and infrastructure identifiers are generalized because this is a
reusable Governance Kit packet. Sanitized Git checkpoint identities are
retained because they establish artifact evolution without disclosing private
infrastructure.

## Reproduction or comparison

The failure pattern can be inspected without private operational access:

1. Select work discovered while pursuing an active governed objective.
2. Identify the parent decision, next usable state, effort/effect boundary, and
   stopping conditions.
3. Inspect any new change created for the discovered work and determine whether
   it records the originating objective or merely asserts a new standalone
   objective.
4. Test the child against the current standalone-present-value criteria.
5. Compare the review's simpler alternatives with both the child objective and
   the originating parent objective.
6. Examine whether successive safety or completeness corrections increased
   lasting cost without triggering reconsideration of the child objective.

In this trace, a transient exact-host test was a credible parent-relative
alternative. It was not a complete alternative to the asserted permanent
resolver product, so review rejected transient recovery while leaving the
earlier objective-definition decision untouched.

## Limitations

- This is one high-quality project-local trace, not prevalence evidence.
- Repository history proves planning, implementation, correction, removal, and
  preserved evidence. It cannot independently prove that no out-of-band host
  action occurred; the no-live-effect statement is bounded to the reviewed
  execution scope and retained records.
- The evidence does not show that every separate prerequisite change is wrong,
  that every permanent service needs special approval, or that cumulative cost
  alone invalidates a legitimate safety requirement.
- Existing accepted rules already own much of the intended behavior. The
  proposed defect is limited to provenance, promotion, transitive
  proportionality, and their enforcement by lifecycle consumers.
- Private hostnames, resolver content, addresses, credentials, connection
  paths, and unrelated operational details are omitted.
