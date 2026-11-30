# Documentation index

This index lists the main documents for maintaining the OpenSpec Governance
Kit's source repository. The [documentation map](documentation-map.md) answers
a different question: where each kind of document belongs in this repository,
which is both a project and the kit that governs it.

`docs/` holds guidance for maintaining this repository. The kit's own
documents are under `.openspec-kit/`; start at the
[kit overview](../.openspec-kit/README.md).

## Run the tests

Run `./osgk-test` for the fast tier during ordinary work. Run
`./osgk-test --integration` for the integration tier when a change touches
processes, Git or OpenSpec behaviour, the swap or cutover scripts, the release
tooling, or the test inventory and its tiers. `--integration` runs only the
integration tier, so run both commands when one risk spans both tiers.

The kit has its own checks, run by path:
`node .openspec-kit/bin/check-all.mjs [checker[:group,…] …]`. While you work,
run only the checkers and groups that cover the files you changed. The kit
overview's table says what each one covers.

The list of which test file runs in which tier is in
[`scripts/test-inventory.mjs`](../scripts/test-inventory.mjs). Each
`tests/*.test.mjs` file is in exactly one tier. Choose the tier from the risk
the test covers and what has to run for it to be faithful, not from run time
alone. Before adding, changing, moving or retiring a test, read the
[test rules and test groups](testing.md), including the
[test-run budget](testing.md#test-run-budget-interim-guardrails).

## Maintain this repository

| Need | Start here |
| --- | --- |
| Understand the repository and the kit's payload | [Root README](../README.md) |
| Give an agent its bearings in this repository | [Root `AGENTS.md`](../AGENTS.md) (the introduction above its rule block) |
| Decide where a document belongs | [Documentation map](documentation-map.md) |
| Add, change, assess or retire tests | [Test rules and test groups](testing.md) |
| Understand the OpenSpec-generated skills in `.agents/skills/openspec-*/` | [Generated OpenSpec integration](../README.md#generated-openspec-integration) |
| Read the archived roadmaps and find where strategy lives now | [`roadmaps/`](../roadmaps/README.md) |
| Read the archived improvement packets and find where new opportunities go | [`improvements/`](../improvements/README.md) |

## Understand or change the kit

| Need | Start here |
| --- | --- |
| What the kit holds, its commands and its checks | [Kit overview](../.openspec-kit/README.md) |
| The actions, rules, records and commands (normative) | [`framework.md`](../.openspec-kit/framework.md) |
| Which copy governs, testing an edited kit, mid-change fixes, reverts and undoing the cutover | [Changing the kit](../.openspec-kit/docs/changing-the-kit.md) |
| Build, check and reset a throwaway project for a live run | [Test environment](../.openspec-kit/docs/test-environment.md) |
| Decide where a sentence that a session reads belongs: command, template, rule, card or nowhere | [Placement model](../.openspec-kit/docs/placement-model.md) |
| How the session commands work with Pi and Paseo | [Harness adapters](../.openspec-kit/docs/harness-adapters.md) |
| Trace a sentence back to the v1 kit | [Trace](../.openspec-kit/trace/README.md) |
| Read v1 | The tag `v1-final` |

Change the kit only through governed changes in this repository.
[`framework.md`](../.openspec-kit/framework.md) defines how governed work runs.

## Find the records

| Record | Where |
| --- | --- |
| Accepted requirements | [`openspec/specs/`](../openspec/specs/), changed only through an OpenSpec change |
| Active and archived changes, with their plans and evidence | [`openspec/changes/`](../openspec/changes/) |
| Ideas, their research, sequences and ledgers, and follow-ups | The `ideas` branch (`ideas/<slug>/`, `follow-ups/`), written by the kit's commands |
| Strategy before the cutover | [`roadmaps/archive/`](../roadmaps/archive/), archive only |
| Improvement packets before the cutover | [`improvements/archive/`](../improvements/archive/), archive only |

## Releases

No release has been cut since the cutover, and no release spec exists until
the first v2 release (the release step of the action-framework idea). The release
tooling is kept for that work:
`./osgk-release` runs [`scripts/release.mjs`](../scripts/release.mjs), and
[`scripts/osgk-release-bundle.mjs`](../scripts/osgk-release-bundle.mjs) builds
a bundle of exactly the paths that the install manifest lists. The v1 release
procedure is readable at `v1-final`.

This index is curated, not a list of every Markdown file. Update it in the
same work that adds, moves, renames or removes an important document.
Documentation work that is not part of such a change may propose a correction
to this index, but needs the owner's approval before editing it.
