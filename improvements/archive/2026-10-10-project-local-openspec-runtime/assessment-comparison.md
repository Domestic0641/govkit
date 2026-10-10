# Later two-host assessment — comparison guide

Compare the evidence only **after** receiving both independent reports. This guide helps the owner decide what to do next; it adds no OSGK gate or repository artifact requirement.

## Inputs

- Linux report with actual inspected checkpoint/host and F01–F10 evidence statuses
- Windows report with actual inspected checkpoint/host and F01–F10 evidence statuses
- Candidate improvement packet and the current canonical OSGK improvement identity
- Any separate, explicitly authorized disposable test envelope and its residual effects
- Current upstream stable release and OSGK compatible version policy at decision time

## Common evidence comparison

| Claim | Linux status/evidence | Windows status/evidence | Difference, uncertainty or necessary check |
|---|---|---|---|
| F01 Prerequisites and version identity | | | |
| F02 Pinned package installation/lock | | | |
| F03 No-global-fallback CLI | | | |
| F04 Generated bare skill CLI | | | |
| F05 OSGK preflight/updater | | | |
| F06 Fresh/resumed worktrees | | | |
| F07 Schema/Apply/CLI compatibility | | | |
| F08 Strict validator effect | | | |
| F09 Failure/recovery containment | | | |
| F10 Owner/agent operating burden | | | |

**Do not equate source inspection with host proof.** Require direct, repeatable evidence for the few host-specific assumptions that determine the architectural choice. A source-level valid package may still fail in a real Windows `.cmd` or agent subprocess.

## Decision questions

1. Does a simple project-local pin reliably control *all* OpenSpec invocations—including generated bare `openspec` commands—in each supported host?
2. Is the local installation available or cheaply restorable in an independent worktree, without global or application-source mutation?
3. Can OSGK's installer and preflight select and verify the same CLI without additional manager/registry/service?
4. Are strict validation and other 1.8 → latest CLI differences bounded compatibility cleanup, or a large unrelated specification migration?
5. What remains genuinely unverified, and what is the smallest safe test to resolve that consequential uncertainty?
6. Does doing this **before** the planning and Change Execute improvements reduce total effort, including requalification costs, compared with upgrading after?

## Outcome

- **Proceed with local pin + upstream upgrade first:** Both hosts demonstrate the decisive F02–F06 and F09 behaviours, and adapting CLI/spec contracts is bounded; one coherent governed implementation change can follow separate approval.
- **Conditional:** Keep the improvement advisory and request just the essential missing cross-host proof or narrower remediation; do not claim a full migration is ready.
- **Upgrade globally first or defer upgrade:** If local runtime costs or unresolved host constraints dominate, keep planning and execution rules version-neutral and explicitly flag any temporary native configuration to retire later.

The final recommendation should state the smallest sufficient outcome, the exact files/rules OpenSpec and OSGK respectively own, any global state left unchanged, a credible fallback/rollback path, expected worktree overhead, and exact scope that would require a future Change Initiate. Do not automatically adopt, archive, update the roadmap or implement based on these reports alone.
