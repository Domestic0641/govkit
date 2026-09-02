param([Parameter(Mandatory = $true, Position = 0)][string]$Target)
$ErrorActionPreference = 'Stop'
$repository = 'Domestic0641/openspec-governance-kit'
function Invoke-SafeGh([string[]]$Arguments) {
  $output = & gh api --hostname github.com @Arguments 2>$null
  if ($LASTEXITCODE -ne 0) { throw 'bootstrap-read-failed: verify GitHub CLI authentication and private repository access' }
  return $output
}
$account = Invoke-SafeGh -Arguments @('user', '--jq', '.login')
$tags = Invoke-SafeGh -Arguments @("repos/$repository/git/matching-refs/tags/v", '--paginate', '--jq', '.[].ref')
$tag = $tags | ForEach-Object { if ($_ -match '/(v\d+\.\d+\.\d+)$') { [pscustomobject]@{ Tag=$Matches[1]; Version=[version]$Matches[1].Substring(1) } } } | Sort-Object Version -Descending | Select-Object -First 1
if (-not $tag) { throw 'stable-release-not-found' }
$kind = Invoke-SafeGh -Arguments @("repos/$repository/git/ref/tags/$($tag.Tag)", '--jq', '.object.type')
if ($kind -ne 'tag') { throw 'stable-release-not-annotated' }
$tagObject = Invoke-SafeGh -Arguments @("repos/$repository/git/ref/tags/$($tag.Tag)", '--jq', '.object.sha')
$commitKind = Invoke-SafeGh -Arguments @("repos/$repository/git/tags/$tagObject", '--jq', '.object.type')
if ($commitKind -ne 'commit') { throw 'stable-release-tag-invalid' }
$commit = Invoke-SafeGh -Arguments @("repos/$repository/git/tags/$tagObject", '--jq', '.object.sha')
$tree = Invoke-SafeGh -Arguments @("repos/$repository/git/commits/$commit", '--jq', '.tree.sha')
$bootstrapRoot = Join-Path ([System.IO.Path]::GetTempPath()) ("osgk-bootstrap-" + [guid]::NewGuid().ToString('N'))
try {
  New-Item -ItemType Directory -Path (Join-Path $bootstrapRoot '.openspec-kit/bin'), (Join-Path $bootstrapRoot '.openspec-kit/lib') | Out-Null
  $paths = @('.openspec-kit/bin/private-release-acquisition.mjs', '.openspec-kit/bin/osgk.mjs', '.openspec-kit/bin/toolkit-sync.mjs', '.openspec-kit/lib/release-auth.mjs', '.openspec-kit/lib/release-credential-responder.mjs')
  foreach ($path in $paths) {
    $entryText = (Invoke-SafeGh -Arguments @("repos/$repository/contents/$path`?ref=$commit")) -join [Environment]::NewLine
    $entry = $entryText | ConvertFrom-Json
    $bytes = [Convert]::FromBase64String(($entry.content -replace '\s', ''))
    $destination = Join-Path $bootstrapRoot $path
    [IO.File]::WriteAllBytes($destination, $bytes)
    $actualBlob = & git hash-object -- $destination 2>$null
    if ($LASTEXITCODE -ne 0 -or $actualBlob -ne $entry.sha) { throw 'bootstrap-content-binding-failed' }
  }
  $launcher = Join-Path $bootstrapRoot '.openspec-kit/bin/private-release-acquisition.mjs'
  $digest = (Get-FileHash -Algorithm SHA256 $launcher).Hash.ToLowerInvariant()
  Write-Output "Frozen release: $($tag.Tag) (tag $tagObject, commit $commit, tree $tree)"
  Write-Output "Authenticated identity: github.com/$account"
  Write-Output "Inspectable launcher SHA-256: $digest"
  $savedFrozen = @($env:OSGK_FROZEN_TAG, $env:OSGK_FROZEN_TAG_OBJECT, $env:OSGK_FROZEN_COMMIT, $env:OSGK_FROZEN_TREE)
  try {
    $env:OSGK_FROZEN_TAG = $tag.Tag; $env:OSGK_FROZEN_TAG_OBJECT = $tagObject; $env:OSGK_FROZEN_COMMIT = $commit; $env:OSGK_FROZEN_TREE = $tree
    & node $launcher $Target
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  } finally {
    $env:OSGK_FROZEN_TAG = $savedFrozen[0]; $env:OSGK_FROZEN_TAG_OBJECT = $savedFrozen[1]; $env:OSGK_FROZEN_COMMIT = $savedFrozen[2]; $env:OSGK_FROZEN_TREE = $savedFrozen[3]
  }
} finally {
  if (Test-Path -LiteralPath $bootstrapRoot) {
    $expected = $paths | ForEach-Object { Join-Path $bootstrapRoot $_ }
    $actual = Get-ChildItem -LiteralPath $bootstrapRoot -File -Recurse -Force
    $unsafe = $actual | Where-Object { $_.Attributes -band [IO.FileAttributes]::ReparsePoint -or $_.FullName -notin $expected }
    if (-not $unsafe -and $actual.Count -le $expected.Count) {
      foreach ($path in $expected) { if (Test-Path -LiteralPath $path -PathType Leaf) { Remove-Item -LiteralPath $path -Force } }
      Remove-Item -LiteralPath (Join-Path $bootstrapRoot '.openspec-kit/bin'), (Join-Path $bootstrapRoot '.openspec-kit/lib'), (Join-Path $bootstrapRoot '.openspec-kit'), $bootstrapRoot
    } else { Write-Error "bootstrap-cleanup-uncertain: $bootstrapRoot" -ErrorAction Continue }
  }
}
