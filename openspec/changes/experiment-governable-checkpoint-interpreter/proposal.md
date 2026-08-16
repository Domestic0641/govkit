## Why

The checkpoint-interpreter experiment produced useful safety and conformance
evidence, but its real-agent value test failed required critical gates under
both the original and the owner-requested Terra-medium configuration. Keeping
the runnable experiment would add maintenance cost without proving the
required benefit.

## What Changes

- Remove the project-local checkpoint model, generated reference, maintenance
  command, read-only shadow command, and focused test.
- Preserve the complete negative and inconclusive trial evidence in this
  change record, including invalid harness runs and valid critical failures.
- Withdraw the experimental capability delta because no accepted behavior or
  distributed contract will remain.
- Leave canonical checkpoint instructions, Governance Kit distribution, and
  public project behavior unchanged.

## Capabilities

No capabilities are added or modified. This change uses `skip_specs: true`
because its final outcome is removal of an unaccepted experiment.

## Evidence Basis And Decision

The corrected Terra-medium schedule reached a valid denominator of 15 attempts:
13 passed all critical gates and two failed. One control selected Plan Review
instead of the required Change Review handoff; one treatment replaced all
three required repository-relative authorized paths with absolute temporary
paths. Nine scheduled attempts were not run after the mandatory stop. Six
earlier attempts remain preserved as invalid harness diagnostics and were
replaced one-for-one.

The full aggregate, scenario no-regression result, variability conclusion, and
25-percent improvement threshold therefore cannot be calculated. The
experiment's exact-path mechanics are proved in synthetic tests, but the
real-agent benefit required for retention is not proved. The owner selected
the recommended removal route.

## Evidence And Acceptance Plan

### Automated Evidence 1: Experimental surfaces are removed

- **Check:** Verify the experiment directory, both checkpoint scripts, and the
  focused test no longer exist, and search for remaining runnable or
  distributable references.
- **Expected:** Only historical planning and evidence references remain; no
  experimental implementation, generated output, command, test registration,
  or distribution entry remains.

### Automated Evidence 2: Repository integrity is preserved

- **Check:** Run strict OpenSpec validation, applicable repository tests, and
  `git diff --check`.
- **Expected:** The corrected change is valid, removal introduces no new test
  failure, and any unrelated pre-existing failure is identified precisely.

### Human Acceptance 1: Negative result and removal are accepted

- **Check:** Owner reviews the preserved result, the exact removed scope, and
  Change Review findings.
- **Expected:** Owner explicitly accepts or rejects completion; no acceptance
  is inferred from implementation authority.
