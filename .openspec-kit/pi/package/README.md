# OpenSpec Governance Kit for Pi

This Pi package registers bounded public `web_search` and result-scoped
`web_read` for the ordinary main Pi agent, plus one narrow tool for governed
isolated Stage 1 and Fresh Reader calls. Stage 1 receives a separately bounded
web context; Fresh Reader remains web-free. The package uses the exact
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
1 and Fresh Reader sessions disable extensions and retain only their fixed
role prompts, so they do not inherit this guidance.

Install only the exact version required by that project's Pi compatibility
preflight:

```sh
pi install git:github.com/Domestic0641/openspec-governance-kit@v1.5.4
```

Pi extensions execute with user permissions. Review this package before
installing it. Remove it with `pi remove git:github.com/Domestic0641/openspec-governance-kit`.
