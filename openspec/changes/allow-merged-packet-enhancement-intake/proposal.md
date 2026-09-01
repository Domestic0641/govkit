## Why

The Governance Kit currently refuses to enhance a canonical active improvement packet unless the packet still has a matching open draft pull request. Once the original intake is merged, that temporary review vehicle is normally closed, so a valid later enhancement incorrectly stops before research or capture.

## What Changes

- Make the canonical active packet, rather than a permanently open historical pull request, the prerequisite for an enhancement.
- Reuse one matching open draft pull request when it exists; otherwise permit a new dedicated enhancement branch and draft pull request.
- Continue to stop on duplicate packet identities or multiple or conflicting open pull-request matches.
- Preserve separate authorization for local capture, push, and draft-pull-request effects and continue to prohibit direct default-branch intake commits.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `improvement-reporting`: Correct Governance Kit enhancement intake so a packet already merged into the canonical default branch can receive a later enhancement without retaining its historical draft pull request.

## Impact

The accepted improvement-reporting contract, shared improvement procedure, owner guidance, and focused structural tests change. Improvement packet identity, advisory status, remote-effect approvals, and conflict safeguards remain unchanged.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Merged-packet enhancement routing is represented consistently

- **Check:** Run strict OpenSpec validation and the focused improvement-organization and documentation tests after updating the accepted contract and its direct consumers.
- **Expected result:** Validation passes and the tests establish that an existing canonical packet with no matching open draft pull request may start a new dedicated enhancement intake while conflicts still stop.

#### Automated Evidence 2: The change remains distribution-consistent

- **Check:** Run the repository's focused release/distribution validation for changed Governance Kit payload surfaces.
- **Expected result:** Canonical and distributed guidance agree and no unrelated generated integration changes.

### Human Acceptance

#### Human Acceptance 1: The enhancement route is simple and preserves safeguards

- **Observation or decision:** Review the resulting rule and direct guidance as an owner attempting to enhance a packet already merged into canonical `main`.
- **Expected result:** The route requires one canonical active packet, reuses one matching open draft pull request or creates a new intake when none exists, stops on conflicts, and retains separate remote authorization without introducing new lifecycle machinery.
- **Timing:** After independent review
