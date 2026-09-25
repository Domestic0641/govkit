# OpenSpec Governance Kit for Pi

This Pi package registers bounded public `web_search` and result-scoped
`web_read` for the ordinary main Pi agent, plus one narrow tool for governed
isolated Stage 1 calls. Main-agent web access uses the qualified
`openai-codex` model and credential, not the model selected for the chat
session. If no supported Codex model or credential is available, the tools
fail closed with an explicit error and use no other search provider. The
contained Stage 1 child receives a
separately bounded web context and keeps its exact selected Stage 1 model. The
package uses the exact
`pi-web-access@0.27.0` current-model OpenAI search implementation through its
pinned private source export; only the OSGK extension is loaded. OSGK retains
the bounded tool policy, citation state, and role-specific failure behavior.
An isolated call has a provisional ten-minute overall ceiling, separate from
its shorter web-operation and aggregate web budgets. Governance, profile
selection, packets, review decisions, and acceptance remain in the compatible
OSGK project.

For each ordinary main-agent turn in a compatible OSGK project, the package
also adds brief system guidance to report meaningful progress and what comes
next during longer tool work. The guidance discourages routine per-tool
narration and makes clear that an interim update does not return control. It is
qualitative model guidance, not a timer or frequency guarantee. Isolated Stage
1 sessions disable extensions and retain only the fixed role prompt, so they
do not inherit this guidance.

Follow the project's canonical [install-or-upgrade guide](../../docs/install-or-upgrade.md)
for harness prerequisites and project setup. From the compatible OSGK project,
ask its preflight whether this user-level package needs installation or upgrade:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs
```

Run the exact `pi install` command only when the human-readable result
recommends installation or upgrade. An extension that stays inside the
project's compatibility generation keeps working; a newer extension is only
recommended. The compatibility protocol—not this README—owns the compatibility
generation and the recommended release.

Pi extensions execute with user permissions. Review this package before
installing it. Remove it with `pi remove git:github.com/Domestic0641/openspec-governance-kit`.
