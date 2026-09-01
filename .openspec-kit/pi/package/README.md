# OpenSpec Governance Kit for Pi

This Pi package registers bounded public `web_search` and result-scoped
`web_read` for the ordinary main Pi agent, plus one narrow tool for governed
isolated Stage 1 and Fresh Reader calls. Stage 1 receives a separately bounded
web context; Fresh Reader remains web-free. Governance, profile selection,
packets, review decisions, and acceptance remain in the compatible OSGK
project.

Install only the exact version required by that project's Pi compatibility
preflight:

```sh
pi install git:github.com/Domestic0641/openspec-governance-kit@v1.5.3
```

Pi extensions execute with user permissions. Review this package before
installing it. Remove it with `pi remove git:github.com/Domestic0641/openspec-governance-kit`.
