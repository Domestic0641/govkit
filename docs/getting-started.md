# Get started with the Governance Kit

Use GitHub CLI, Git, Node.js 22 or newer, and exact OpenSpec 1.8.0. You do not
need to clone or retain the Governance Kit repository. Sign in to GitHub CLI
for the account that can read the private canonical repository:

```sh
gh auth login --hostname github.com --git-protocol https --web
```

The bootstrap freezes the highest stable annotated release, displays the
non-secret GitHub account, release identity, and inspectable launcher digest,
then obtains the minimum verified Git closure. It never streams network content
directly into an interpreter.

## Linux or macOS: install into an absent or clean target

Choose one explicit absolute target and download the launcher to a local file:

```sh
OSGK_REPOSITORY='Domestic0641/openspec-governance-kit'
OSGK_TAG="$(gh api --hostname github.com "repos/$OSGK_REPOSITORY/git/matching-refs/tags/v" --paginate --jq '.[].ref' | awk -F/ '/\/v[0-9]+\.[0-9]+\.[0-9]+$/ {print $NF}' | awk -F. '{printf "%012d %012d %012d %s\n", substr($1,2), $2, $3, $0}' | sort -rn | awk 'NR == 1 {print $4}')"
OSGK_TAG_OBJECT="$(gh api --hostname github.com "repos/$OSGK_REPOSITORY/git/ref/tags/$OSGK_TAG" --jq 'select(.object.type == "tag") | .object.sha')"
OSGK_COMMIT="$(gh api --hostname github.com "repos/$OSGK_REPOSITORY/git/tags/$OSGK_TAG_OBJECT" --jq 'select(.object.type == "commit") | .object.sha')"
OSGK_TREE="$(gh api --hostname github.com "repos/$OSGK_REPOSITORY/git/commits/$OSGK_COMMIT" --jq .tree.sha)"
OSGK_BLOB="$(gh api --hostname github.com "repos/$OSGK_REPOSITORY/contents/osgk-bootstrap?ref=$OSGK_COMMIT" --jq .sha)"
OSGK_LAUNCHER="$(mktemp "${TMPDIR:-/tmp}/osgk-bootstrap.XXXXXXXX")"
gh api --hostname github.com "repos/$OSGK_REPOSITORY/contents/osgk-bootstrap?ref=$OSGK_COMMIT" -H 'Accept: application/vnd.github.raw' > "$OSGK_LAUNCHER"
[ "$(git hash-object -- "$OSGK_LAUNCHER")" = "$OSGK_BLOB" ] || { echo 'bootstrap-content-binding-failed' >&2; exit 1; }
printf 'Frozen release: %s (tag %s, commit %s, tree %s)\n' "$OSGK_TAG" "$OSGK_TAG_OBJECT" "$OSGK_COMMIT" "$OSGK_TREE"
openssl dgst -sha256 "$OSGK_LAUNCHER"
sh "$OSGK_LAUNCHER" '/absolute/path/to/project'
rm -f -- "$OSGK_LAUNCHER"
```

An absent path leads to create-and-install. A clean Git repository leads to
install. The incoming release—not the launcher—classifies the target, shows
the exact effect, and requires you to type `approve` before each mutation.

## Windows PowerShell: install into an absent or clean target

```powershell
$Repository = 'Domestic0641/openspec-governance-kit'
$Tag = gh api --hostname github.com "repos/$Repository/git/matching-refs/tags/v" --paginate --jq '.[].ref' |
  ForEach-Object { if ($_ -match '/(v\d+\.\d+\.\d+)$') { [pscustomobject]@{ Tag=$Matches[1]; Version=[version]$Matches[1].Substring(1) } } } |
  Sort-Object Version -Descending | Select-Object -First 1
$Launcher = Join-Path ([System.IO.Path]::GetTempPath()) ("osgk-bootstrap-" + [guid]::NewGuid().ToString('N') + '.ps1')
if ($LASTEXITCODE -ne 0 -or -not $Tag) { throw 'stable-annotated-tag-selection-failed' }
try {
  $TagReference = gh api --hostname github.com "repos/$Repository/git/ref/tags/$($Tag.Tag)" | Out-String | ConvertFrom-Json -ErrorAction Stop
  if ($LASTEXITCODE -ne 0 -or $TagReference.object.type -ne 'tag') { throw 'annotated-tag-object-validation-failed' }
  $TagObject = $TagReference.object.sha
  $AnnotatedTag = gh api --hostname github.com "repos/$Repository/git/tags/$TagObject" | Out-String | ConvertFrom-Json -ErrorAction Stop
  if ($LASTEXITCODE -ne 0 -or $AnnotatedTag.object.type -ne 'commit') { throw 'annotated-tag-commit-validation-failed' }
  $Commit = $AnnotatedTag.object.sha
  $CommitObject = gh api --hostname github.com "repos/$Repository/git/commits/$Commit" | Out-String | ConvertFrom-Json -ErrorAction Stop
  if ($LASTEXITCODE -ne 0 -or -not $CommitObject.tree.sha) { throw 'commit-tree-resolution-failed' }
  $Tree = $CommitObject.tree.sha
  $Entry = gh api --hostname github.com "repos/$Repository/contents/osgk-bootstrap.ps1?ref=$Commit" | Out-String | ConvertFrom-Json -ErrorAction Stop
  if ($LASTEXITCODE -ne 0 -or -not $Entry.sha -or -not $Entry.content) { throw 'bootstrap-content-resolution-failed' }
  [IO.File]::WriteAllBytes($Launcher, [Convert]::FromBase64String(($Entry.content -replace '\s', '')))
  if ((git hash-object -- $Launcher) -ne $Entry.sha) { throw 'bootstrap-content-binding-failed' }
  Write-Output "Frozen release: $($Tag.Tag) (tag $TagObject, commit $Commit, tree $Tree)"
  Get-FileHash -Algorithm SHA256 $Launcher
  & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $Launcher 'C:\absolute\path\to\project'
  if ($LASTEXITCODE -ne 0) { throw "bootstrap-launcher-failed-$LASTEXITCODE" }
} finally {
  if (Test-Path -LiteralPath $Launcher) { Remove-Item -LiteralPath $Launcher }
}
```

## Upgrade the repository that contains an installed Kit

From a Kit-enabled repository, use its small target-bound launcher:

```sh
node .openspec-kit/bin/osgk-upgrade.mjs
```

It structurally binds the containing Git root and acquires the incoming stable
release. Only the verified incoming installer decides whether the result is
upgrade, `already-current`, or unsupported. `Already-current` asks for no
approval and writes nothing. If the launcher cannot bind one containing root,
use external bootstrap instead.

## Install or upgrade the optional Pi extension

After installation or upgrade, setup checks Pi when it is available and prints
one human-readable result: install, upgrade, no action, or an honest
indeterminate state. It never changes the user-level Pi package automatically.
Run the exact `pi install` command it recommends, then verify from the project:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs
```

Use `--json` only when another tool needs the structured result. Pi users also
need the required Pi version and an authenticated `openai-codex` provider; the
preflight reports version incompatibility without changing global state.

## If setup stops

Authentication, immutable selection, acquisition, verification, target
assessment, incoming-installer failure, and cleanup uncertainty have distinct
secret-safe errors. A retained `file:` path means cleanup could not prove the
temporary tree unchanged; inspect it before removing it. Read the consolidated
[setup reference](toolkit-setup.md) for the exact boundaries and recovery.
