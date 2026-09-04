# Change Review Findings

## Review Finding 1 — Windows parity and acceptance sequencing are incomplete

**Source:** Owner-reported native Windows use after the first delivery review.

The release guide exposed only the Bash `./osgk-release` wrapper. Invoking it
with Node on Windows failed because the file contains shell syntax. Inspection
then confirmed that release publication has no Windows-native entry point and
that the documented install/upgrade acceptance path selects a stable release
even though no release exists before acceptance and completion.

**Stage 2 disposition:** Accepted as blocking protected-plan correction. The
owner requires Windows parity with Linux for release publication, installation,
and upgrade machinery. The correction preserves the single Node implementation
and adds thin platform-native entry points, equivalent contracts and recovery,
an exact reviewed local-candidate route for Human Acceptance 1 and 2, and a
separately authorized stable-publication and post-publication verification gate.

**Route:** Change Update → bounded Plan Review → Change Execute → originating
Change Review. No release, repository setting, remote branch, pull request, or
external target is authorized by this finding.

**Bounded Plan Review:** Resolved in the corrected plan. The requirements now
make Windows and Bash entry points equivalent over one Node implementation,
bind local candidates by repository, tag, source, bundle digest, and manifest
digest without fallback, and sequence pre-publication acceptance before the
separately authorized immutable publication check.

### Newly exposed distribution dependency

Execution inspection showed that the existing root `osgk` wrapper was outside
`.openspec-kit/distribution.txt`; adding only a Windows wrapper would therefore
leave both installed entry points outside managed release state. Stage 2
accepted the one permitted follow-up correction: the current release manifest,
bundle, and installed state manage root `osgk` and `osgk.cmd`, while maintainer
release wrappers remain source-only. Historical manifests retain their prior
boundary and migration adds the current launchers normally.
