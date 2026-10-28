# Documentation index

Use this index to find the important documentation for maintaining the
OpenSpec Governance Kit source repository. The
[documentation map](documentation-map.md) answers a different question: where
different kinds of documentation belong in this unusual project-and-kit
worktree.

Maintainers use `docs/` for source-repository guidance. Project users start at the
[installed Kit overview](../.openspec-kit/README.md); their guides live under
`.openspec-kit/`.

## Run source tests

Run `./osgk-test` for the fast deterministic suite used during ordinary local
changes. Run `./osgk-test --integration` separately when a change affects
process suppliers, executable or platform behavior, prepared package/runtime
integration, installation, upgrade, archive, release, or the test inventory
and tier boundary itself. The integration option runs the intentional
integration tier only; it does not include the fast tier. Run both commands
for release qualification and whenever a named shared risk spans both tiers.

The explicit file-to-tier mapping lives in
[`scripts/test-inventory.mjs`](../scripts/test-inventory.mjs). Keep each current
`tests/*.test.mjs` file in exactly one tier, and choose its tier from the risk
and faithful execution trigger rather than runtime alone.

Before adding, expanding, re-tiering, or retiring tests, use the maintained
[test-group guide](testing.md) to assess accepted behavior, regression risk,
apparatus burden, triggers, limitations, and reconsideration conditions.

## Maintain this repository

| Need | Start here |
| --- | --- |
| Understand the repository and distributable payload | [Root README](../README.md) |
| Distinguish generated upstream OpenSpec integration from custom kit workflows | [Generated OpenSpec integration in `.agents/skills/openspec-*/`](../README.md#generated-openspec-integration) |
| Maintain the exact OpenSpec runtime, generation, and compatibility contract | [OpenSpec integration guide](../.openspec-kit/docs/openspec-integration.md) |
| Build and verify an exact release candidate | [Release-readiness commands](release-readiness.md) |
| Add, change, assess, or retire repository tests | [Test groups and proportional maintenance](testing.md) |
| Give an agent kit-source maintenance context, then enter reusable governance | [Root AGENTS.md](../AGENTS.md) |
| Decide where source-repository documentation belongs | [Local documentation map](documentation-map.md) |
| Review the completed V1 strategy | [Archived OpenSpec Governance Kit v1 roadmap](../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-roadmap.md) |
| Review evidence-backed opportunities not yet adopted | [`improvements/`](../improvements/) |
| Read the non-normative action-framework design, which governs nothing and is not shipped | [`openspec-kit2/`](../openspec-kit2/README.md) |

## Understand or change the reusable kit

| Need | Start here |
| --- | --- |
| Use the installed kit | [Kit README](../.openspec-kit/README.md) |
| Find agent rules for confirmation, frame meaning and workflow entries | [Frame Decision Rules](../.openspec-kit/templates/agents-block.md#frame-decision-rules) (maintained) and [root AGENTS.md](../AGENTS.md#frame-decision-rules) (effective copy) |
| Apply workflow declarations, safeguards, communication and control return | [Shared workflow rules](../.openspec-kit/standards/workflow-rules.md) |
| Correct, retry and escalate when an attempt fails | [Recovery standard](../.openspec-kit/standards/recovery.md) |
| Improve documentation | [Documentation-management guide](../.openspec-kit/docs/documentation-management.md) |
| Research and preserve an evidence-backed project or Governance Kit improvement | [Owner-facing improvement proposal guide](../.openspec-kit/docs/improvement-proposals.md) and [flexible proposal template](../.openspec-kit/docs/templates/improvement-proposal.md) |
| Maintain the shared improvement-proposal procedure | [Improvement-proposal standard](../.openspec-kit/standards/improvement-proposals.md) |
| Apply the complete documentation rules | [Documentation standard](../.openspec-kit/standards/documentation.md) |
| Choose default documentation locations | [Default documentation map](../.openspec-kit/standards/documentation-map.md) |
| Apply the shared review procedure | [Review and response standard](../.openspec-kit/standards/review-and-response.md) |
| Use optional external advice in a governed workflow | [External Advisory procedure](../.openspec-kit/standards/external-advisory.md) and [owner-facing workflow overview](../.openspec-kit/docs/getting-started.md#governed-lifecycle-workflows) |
| Configure isolated Stage 1 reviewers | [Isolated-agent profile standard](../.openspec-kit/standards/isolated-agent-profiles.md) |
| Maintain Codex, Pi, and Paseo workspace/session adapters | [Harness workspace standard](../.openspec-kit/standards/harness-workspaces.md) |
| Operate supported OpenSpec diagnostics, feature policy, and archive | [OpenSpec integration guide](../.openspec-kit/docs/openspec-integration.md) |
| Inspect frame-confirmation facts without granting authority | [Generated agent-action fact catalog](../.openspec-kit/docs/generated/agent-action-facts.md) |
| Understand automatic Pi working-mode confirmation, custom session-history records and bounded recovery | [Working mode confirmation](../.openspec-kit/docs/governance-confirmation.md) |
| Maintain shared command/action assembly, facts, rules, rendering and effects | [Agent action framework reference](../.openspec-kit/docs/agent-action-runtime.md) |
| Develop the bundled Pi source without mistaking its entry for runtime isolation | [Source Pi extension development](../README.md#source-pi-extension-development) |
| Install, upgrade, or recover OSGK as a user | [Canonical installed guide](../.openspec-kit/docs/install-or-upgrade.md) |
| Qualify Pi integration or handle an older OSGK selection as an agent | [Agent integration runbook](../.openspec-kit/docs/pi-integration-agent.md) |
| Start using OSGK after installation | [Installed Getting Started](../.openspec-kit/docs/getting-started.md) |
| Understand governed branches, worktrees, publication, and recovery | [Governed Git lineage guide](../.openspec-kit/docs/governed-git-lineage.md) |
| Maintain installation, upgrade, and recovery architecture | [Toolkit setup reference](toolkit-setup.md) |
| Find the principal governed workflows | [Governed lifecycle workflows](../.openspec-kit/docs/getting-started.md#governed-lifecycle-workflows) — an owner-facing overview with links to the main entry skills. Other Kit-owned skills are under `.agents/skills/osgk-*/`. |
| Find current or closed roadmap-review episodes | Open the applicable folder under [`roadmaps/`](../roadmaps/); each roadmap keeps its review and owned history together |

These kit-owned surfaces may change only through governed work that explicitly
develops the kit in this source repository.

## Find OpenSpec and roadmap records

| Record | Location and governing route |
| --- | --- |
| Accepted requirements | [`openspec/specs/`](../openspec/specs/), revised through an OpenSpec change |
| Active and archived changes, plans, and evidence | [`openspec/changes/`](../openspec/changes/), managed through the applicable `osgk-change-*` skill |
| Active and archived multi-change strategy | [`roadmaps/`](../roadmaps/), managed through `osgk-roadmap-develop` and authorized completion effects |

This is a curated index, not a generated list of every Markdown file. Update it
in the same task that adds, moves, renames, or removes an important durable
document or starting point. Standalone documentation organization work may
also propose an index correction; it must receive owner approval before
editing.
