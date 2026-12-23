import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, mkdtempSync, mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import {loadGatesConfig} from '../../govkit/bin/lib/gates-config.mjs';

const VALID_YAML = readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8');

function git(repo, args) {
  return execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']}).trim();
}

test('loadGatesConfig reads trusted default revision with SHA-256 digest and ignores weaker branch edits', () => {
  const repo = mkdtempSync(join(tmpdir(), 'gates-cfg-'));
  try {
    git(repo, ['init', '-b', 'main']);
    git(repo, ['config', 'user.email', 'test@example.com']);
    git(repo, ['config', 'user.name', 'Test']);
    mkdirSync(join(repo, 'govkit', 'config'), {recursive: true});
    writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), VALID_YAML);
    git(repo, ['add', '.']);
    git(repo, ['commit', '-m', 'init main']);

    git(repo, ['checkout', '-b', 'change/weaken']);
    const weaker = VALID_YAML.replace('max_lines: 4000', 'max_lines: 9999').replace('max_reach: low', 'max_reach: high');
    writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), weaker);
    git(repo, ['commit', '-am', 'weaken on branch']);

    const loaded = loadGatesConfig(repo, {defaultRef: 'main'});
    assert.match(loaded.digest, /^sha256:[0-9a-f]{64}$/);
    assert.equal(loaded.config.thresholds.research.inlineReadBudget.maxLines, 4000);
    assert.equal(loaded.config.thresholds.autoMerge.maxReach, 'low');

    git(repo, ['checkout', 'main']);
    writeFileSync(join(repo, 'govkit', 'config', 'gates.yaml'), 'version: 99\n');
    git(repo, ['commit', '-am', 'break main config']);
    assert.throws(() => loadGatesConfig(repo, {defaultRef: 'main'}), /version/i);
  } finally {
    rmSync(repo, {recursive: true, force: true});
  }
});
