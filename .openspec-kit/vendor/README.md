# Vendored libraries

Third-party browser builds served by `bin/framework-server.mjs` from
`/vendor/`, so the framework page and the `/kit` page make no outside
request. The files are unchanged upstream bytes (`.gitattributes` marks
`.openspec-kit/vendor/**` as `-text`). They are not part of the release
payload or the install manifest.

| Package | Version | Source file in the tarball | Committed file | Tarball integrity (registry `dist.integrity`) |
| --- | --- | --- | --- | --- |
| marked | 12.0.2 | `package/marked.min.js` | `marked.min.js` | `sha512-qXUm7e/YKFoqFPYPa3Ukg9xlI5cyAtGmyEIzMfW//m6kXwCy2Ps9DYf5ioijFKQ8qyuscrHoY04iJGctu2Kg0Q==` |
| marked | 12.0.2 | `package/LICENSE.md` | `LICENSE-marked.md` | (same tarball) |
| mermaid | 11.17.2 | `package/dist/mermaid.min.js` | `mermaid.min.js` | `sha512-V6K3C8EBdEsPFZXSKMJe6ppQOENxuHARr9GvHX4hh47lAbhMRD9qf4oEK7LoaRQxULMa80/qt5gHO73aCleBBg==` |
| mermaid | 11.17.2 | `package/LICENSE` | `LICENSE-mermaid` | (same tarball) |

## sha256 of each committed file

    15fabce5b65898b32b03f5ed25e9f891a729ad4c0d6d877110a7744aa847a894  marked.min.js
    581ed7d74bd9048d0e3a91363927d72ef22942d7722546b27f7cc29e35390eb8  mermaid.min.js
    8e3a3f82f59a60958f56ca08f445647c32a4733dc7ca6c2c46f6eb898471ab9c  LICENSE-marked.md
    ec9fb67dcb25eccc416ed56e1aab819222c805a2a4bfe4cb19e7556bf2ffde80  LICENSE-mermaid

## Refresh

In a new empty temporary directory, run
`npm pack marked@<version> mermaid@<version> --ignore-scripts`, compare each
tarball's sha512 with `npm view <package>@<version> dist.integrity`, extract
with `tar -xzf` only (no package script runs), copy the four files above over
the committed ones, and update the versions and hashes in this file.
