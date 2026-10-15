#!/usr/bin/env bash
# Creates a fresh reset per scenario; never runs review, acceptance or completion.
set -euo pipefail
source_root=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
# Single final-item fixture: items 1-2 Done, item 3 Status wrapped, newer roadmap text on main.
scenario=final
[ $# -eq 0 ] || { echo "usage: $0" >&2; exit 2; }
sandbox=$(mktemp -d /tmp/osgk-roadmap-ha2.XXXXXXXX)
python3 - "$source_root" "$sandbox" "$scenario" <<'PY'
import pathlib, shutil, subprocess, sys
source, sandbox = map(pathlib.Path, sys.argv[1:3])
scenario = sys.argv[3]
repo = sandbox / 'repo'
repo.mkdir()
def git(*args, cwd=repo):
    return subprocess.check_output(['git', *args], cwd=cwd, stderr=subprocess.STDOUT, text=True).strip()
for name in ['.openspec-kit', '.agents', 'osgk', 'osgk.cmd', 'AGENTS.md']:
    src, dst = source / name, repo / name
    if src.is_dir(): shutil.copytree(src, dst)
    else: shutil.copy2(src, dst)
(repo / 'openspec').mkdir()
shutil.copy2(source / 'openspec/config.yaml', repo / 'openspec/config.yaml')
shutil.copytree(source / 'openspec/specs', repo / 'openspec/specs')
(repo / '.gitignore').write_text('node_modules/\n')
(repo / 'AGENTS.md').write_text((repo / 'AGENTS.md').read_text().replace('Policy: balanced', 'Policy: manual'))
roadmap = repo / 'roadmaps/ha2/roadmap.md'
roadmap.parent.mkdir(parents=True)
item = 3
statuses = ['Done', 'Done', 'Proposed']
text = '# HA2 disposable roadmap\n\nObjective: exercise completion status ownership.\n'
for i, status in enumerate(statuses, 1):
    text += f'\n## Item {i}\n\n- **Outcome:** Scenario item {i}.\n- **Status:** {status}\n'
    if i == item:
        text += '  Wrapped informational continuation.\n'
    text += '- **Dependencies:** None.\n'
roadmap.write_text(text)
git('init', '-b', 'main')
git('config', 'user.name', 'HA2 fixture')
git('config', 'user.email', 'ha2@example.invalid')
git('add', '.')
git('commit', '-m', 'HA2 kit and three-item roadmap fixture')
git('init', '--bare', str(sandbox / 'origin.git'), cwd=sandbox)
git('remote', 'add', 'origin', str(sandbox / 'origin.git'))
git('push', '-u', 'origin', 'main')
name = 'ha2-' + scenario
branch = 'change/' + name
worktree = sandbox / 'change'
git('worktree', 'add', '-b', branch, str(worktree), 'main')
change = worktree / 'openspec/changes' / name
change.mkdir(parents=True)
(change / '.openspec.yaml').write_text('schema: spec-driven\nskip_specs: true\n')
(change / 'proposal.md').write_text(f'''# {name}

## Why
Exercise completion in an explicitly disposable repository.

## What Changes
Add one harmless scenario marker; accepted behavior is unchanged.

## Capabilities
### New Capabilities
None.
### Modified Capabilities
None.

## Impact
Only `ha2-marker.txt`.

## Origin
Roadmap `roadmaps/ha2/roadmap.md`, exact heading `Item {item}`.

## Evidence and Acceptance Plan
### Automated Evidence 1: Marker exists
Inspect `ha2-marker.txt`.
### Human Acceptance 1: Owner accepts the scenario fixture
Owner reviews the fixture and explicitly accepts it before completion.
''')
(change / 'design.md').write_text('''# Design
A static marker provides the smallest harmless delivery.

## Documentation Plan
This fixture proposal and evidence explain its scope; no product documentation changes.
''')
(change / 'tasks.md').write_text('# Tasks\n\n- [x] 1.1 Add and inspect the scenario marker.\n')
(worktree / 'ha2-marker.txt').write_text(scenario + '\n')
(change / 'evidence.md').write_text('''# Fixture evidence

Automated Evidence 1: passed — setup wrote and read the static marker.
Human Acceptance 1: pending — the owner must review and accept this fixture.
Independent Change Review: pending. No real review or acceptance is fabricated.

This is authored acceptance-test setup, not a previously reviewed delivery.
Run Change Review and record the owner's decision before Change Complete.
Publication policy is manual; any push goes only to the local bare origin.
''')
git('add', '.', cwd=worktree)
git('commit', '-m', 'execute: prepare disposable HA2 scenario marker', cwd=worktree)
current = roadmap.read_text()
current = current.replace('Objective: exercise completion status ownership.', 'Objective: exercise completion status ownership. Preserve this T-side text.')
roadmap.write_text(current)
git('add', str(roadmap.relative_to(repo)))
git('commit', '-m', 'HA2 newer roadmap text on main')
git('push', 'origin', 'main')
assert (worktree / 'ha2-marker.txt').read_text() == scenario + '\n'
assert roadmap.read_text().count('## Item ') == 3
assert git('branch', '--show-current', cwd=worktree) == branch
assert git('status', '--porcelain', cwd=worktree) == ''
assert git('status', '--porcelain') == ''
assert git('remote', 'get-url', 'origin') == str(sandbox / 'origin.git')
print(f'Sandbox: {sandbox}\nPrimary: {repo}\nChange worktree: {worktree}\nChange: {name}\nOrigin item: Item {item}\nCheckpoint: {git("rev-parse", "HEAD", cwd=worktree)}')
print('Launch: one Paseo agent with cwd set to the change worktree. Review and owner acceptance are pending. No completion was run.')
PY
