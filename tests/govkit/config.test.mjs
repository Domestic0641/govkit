// Tests for the trusted `review.smoke_paths` setting of govkit.yaml: defaults, custom lists, malformed settings and a branch that weakens the default branch's list.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {parseConfig, ConfigError, SMOKE_PATHS_DEFAULT, trustedSmokePaths, weakerSmokePaths} from '../../govkit/bin/lib/config.mjs';

const yaml = paths => `review:\n  smoke_paths:\n${paths.map(p => `    - ${p}\n`).join('')}`;

test('review.smoke_paths: the defaults, and a custom list replaces them', () => {
  assert.deepEqual(parseConfig(null).review.smoke_paths, ['bin/', 'cli/', 'govkit/bin/', 'govkit/cards/', 'govkit/rules/']);
  assert.deepEqual(parseConfig('review:\n  fresh_delivery_over_lines: 10\n').review.smoke_paths, SMOKE_PATHS_DEFAULT);
  assert.deepEqual(parseConfig(yaml(['src/cli/', 'tools/run.mjs'])).review.smoke_paths, ['src/cli/', 'tools/run.mjs']);
});

test('review.smoke_paths: malformed settings are refused by name', () => {
  for (const text of ['review:\n  smoke_paths: bin/\n', 'review:\n  smoke_paths: []\n', yaml(['/etc/']), yaml(['../x/']), yaml(['src/**']), yaml(['a\\\\b/'])]) {
    assert.throws(() => parseConfig(text), e => e instanceof ConfigError && /review\.smoke_paths/.test(e.message), text);
  }
  assert.throws(() => parseConfig('review:\n  smoke_dirs:\n    - a/\n'), /review\.smoke_dirs is not a setting/);
});

test('weakerSmokePaths: a branch list covering every trusted path is no weaker, a narrower or different one is', () => {
  assert.deepEqual(weakerSmokePaths(['govkit/', 'bin/', 'cli/'], SMOKE_PATHS_DEFAULT), []);
  assert.deepEqual(weakerSmokePaths(['bin/', 'cli/', 'govkit/bin/'], SMOKE_PATHS_DEFAULT), ['govkit/cards/', 'govkit/rules/']);
  assert.deepEqual(weakerSmokePaths(['other/'], ['src/']), ['src/']);
});

test('trustedSmokePaths: the default branch decides; a change that weakens its own list is named, never obeyed', () => {
  const repo = mkdtempSync(join(tmpdir(), 'govkit-config-smoke-'));
  const git = (...a) => execFileSync('git', ['-C', repo, ...a], {encoding: 'utf8', stdio: 'pipe'});
  try {
    git('init', '-q', '-b', 'main');
    git('config', 'user.name', 'T'); git('config', 'user.email', 't@example.com');
    writeFileSync(join(repo, 'govkit.yaml'), yaml(['src/', 'tools/']));
    git('add', '-A'); git('commit', '-q', '-m', 'trusted');
    const onBranch = (paths, why) => { git('checkout', '-q', 'change/x'); writeFileSync(join(repo, 'govkit.yaml'), yaml(paths)); git('commit', '-q', '-am', why); git('checkout', '-q', 'main'); };
    git('branch', 'change/x');
    assert.deepEqual(trustedSmokePaths(repo, 'change/x'), {paths: ['src/', 'tools/'], weaker: []});
    onBranch(['docs/'], 'weaken');
    assert.deepEqual(trustedSmokePaths(repo, 'change/x'), {paths: ['src/', 'tools/'], weaker: ['src/', 'tools/']});
    onBranch(['src/', 'tools/', 'docs/'], 'widen');
    assert.deepEqual(trustedSmokePaths(repo, 'change/x'), {paths: ['src/', 'tools/'], weaker: []});
  } finally { rmSync(repo, {recursive: true, force: true}); }
});
