# Install or upgrade from the canonical source

Installation and upgrade begin from a separate, qualified clone of the
canonical Governance Kit repository. Do not run setup from an installed
project or treat moving `main` as a supported release.

You need Git, Node.js 22 or newer, exact OpenSpec 1.8.0, and network access to
obtain the canonical source. Clone it normally and select its highest stable
annotated semantic-version tag:

```sh
git clone https://github.com/Domestic0641/openspec-governance-kit.git
cd openspec-governance-kit
OSGK_TAG="$(git for-each-ref --sort=-version:refname --format='%(refname:short) %(objecttype)' refs/tags | awk '$2 == "tag" && $1 ~ /^v[0-9]+\.[0-9]+\.[0-9]+$/ { print $1; exit }')"
test -n "$OSGK_TAG"
git checkout --detach "$OSGK_TAG"
git status --short
```

Then open `docs/getting-started.md` in that exact checkout and follow its
complete create, install, or upgrade journey. The detailed qualification,
approval, refusal, checkpoint, and recovery reference is
`docs/toolkit-setup.md` in the same checkout.

If the clone, stable-tag selection, runtime prerequisite, or clean detached
checkout cannot be established, stop. Do not edit installed kit files, use
`main`, or improvise a partial source checkout to continue.
