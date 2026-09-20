# Optional detailed improvement evidence

Supporting evidence for `improvement.md`. Recording evidence grants no lifecycle
or implementation authority.

## Direct observations

Host: Windows Server 2016 Datacenter, build 14393, shared multi-session (several
disconnected user sessions). Node v24.13.0, GitHub CLI 2.99.0, OpenSpec 1.8.0.
OSGK v1.12.0, release bundle verified with `gh release verify-asset` (digest
matched and attestation loaded).

`C:\Windows\System32\tar.exe` does not exist. The only `tar` on `PATH` is a
Git-for-Windows MSYS install, reporting GNU tar 1.35.

### Finding 1 — `tar` behaviour

```console
$ tar --version
tar (GNU tar) 1.35
Copyright (C) 2023 Free Software Foundation, Inc.

$ tar -tzf 'C:\Users\<user>\AppData\Local\Temp\<id>\osgk-release.tar.gz'
tar (child): Cannot connect to C: resolve failed
gzip: stdin: unexpected end of file
tar: Child returned status 128
tar: Error is not recoverable: exiting now

$ tar --force-local -tzf '<same archive>'          # listing now succeeds
.agents/skills/osgk-change-complete/SKILL.md
...

$ tar --force-local -xzf '<same archive>' -C 'C:\Users\<user>\AppData\Local\Temp\<id>\bundle'
tar: C\:\\Users\\...\\bundle: Cannot open: No such file or directory
tar: Error is not recoverable: exiting now

$ tar --force-local -xzf '<same archive>' -C /posix/style/path   # succeeds
```

Updater results:

```json
{"status":"failed","code":"bundle-list-failed","stderr":"tar (child): Cannot connect to C: resolve failed\n..."}
```

```json
{"status":"failed","code":"bundle-extraction-failed","stderr":"tar: C\\:\\\\Users\\\\...\\\\bundle: Cannot open: No such file or directory\n..."}
```

The temporary directory segment `\172` is rendered as `z` in GNU tar's
diagnostics, which is the octal escape for that character. That corroborates a
misparsed path rather than a genuinely missing directory.

Installation completed only after `TAR_OPTIONS=--force-local` was set and a
`--require` shim normalized `tar` arguments to forward slashes. All 68 managed
files then verified against the signed manifest with zero drift, and the
installed launcher reported `already-current` on a subsequent check.

The documented manual route fails for the same reason:
`install-or-upgrade.md:72` and `:83` use `tar -xzf ... -C`. On a host with no
`tar` at all, the PowerShell form fails with a missing-command error instead.

### Finding 2 — spawn failure reported as a version problem

```console
# node spawning gh directly
status 0, error undefined            -> resolves to <install>\gh.EXE

# node spawning gh after a /bin/sh launcher hop
status: null  error: ENOENT
PATH entries: 55 direct vs 4 via /bin/sh
```

```json
{"status":"failed","code":"github-cli-unsupported"}
```

The same upgrade logic invoked without the `sh` hop returned
`{"status":"already-current","release":"v1.12.0"}`. A spawn trace showed
`gh --version` as the first and only spawned command before the failure, so no
other operation contributed.

### Finding 3 — Pi preflight entry guard

```console
$ node .openspec-kit/bin/pi-compatibility-preflight.mjs
$ echo $?
0
```

No output was produced. The guard evaluates as follows:

```text
new URL(u).pathname      -> /C:/Users/<user>/.../pi-compatibility-preflight.mjs
resolve(pathname)        -> C:\C:\Users\<user>\...\pi-compatibility-preflight.mjs
resolve(process.argv[1]) -> C:\Users\<user>\...\pi-compatibility-preflight.mjs
guard matches            -> false
fileURLToPath(u)         -> C:\Users\<user>\...\pi-compatibility-preflight.mjs
```

Invoking the exported `inspectPiCompatibility()` directly reported
`{"status":"skipped","reason":"pi-unavailable"}`, because
`run('pi', ['--version'])` cannot spawn `pi`: on this host `pi` is a POSIX shell
script, which Node cannot execute on Windows. The host's `pi list` nonetheless
showed the required extension installed at exactly the protocol's
`installSpec`, so the correct recommendation would have been that no action was
needed.

## Provenance

Observed during an OSGK v1.12.0 install and verification in a private consumer
project on a shared Windows Server 2016 host. Usernames, absolute local paths,
the consumer project's identity, and its material names are sanitized or
omitted.

## Reproduction or comparison

- Finding 1 needs a host without `System32\tar.exe`, or with only a GNU/MSYS
  `tar`. It is not reproducible where bsdtar is present. The two sub-cases
  (absent `tar` versus incompatible `tar`) are distinguishable from the failure
  output.
- Finding 2's diagnostic defect reproduces on any host by making `gh`
  unresolvable, for example by removing its directory from `PATH` and running
  `./osgk upgrade`. The observing trigger was a shortened `PATH` after a shell
  hop.
- Finding 3 is reproducible on any Windows host by running the command that
  `install-or-upgrade.md` documents.

## Limitations

- One host and one OS build. Findings 1 and 2 were not verified across other
  Windows SKUs, tar builds, or the PowerShell `osgk.cmd` route. The `osgk.cmd`
  route did return `already-current` when the compatible `tar` invocation was
  supplied externally.
- No claim is made about how many users or environments are affected.
- No fix was implemented, and no estimate of effort or release impact is
  implied.
