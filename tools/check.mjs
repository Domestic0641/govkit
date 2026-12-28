// This repository's check, named in govkit.yaml: ESLint on the touched files compared with main, the everyday tests, and
// `review: ` lines from Knip, jscpd and the long-test scan. With `--quick`, runs ESLint and the everyday tests only. Installs nothing and writes nothing in the project.
import {spawnSync} from 'node:child_process';
import {existsSync, mkdtempSync, readdirSync, readFileSync, rmSync} from 'node:fs';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {
  breaksIn, compareBreaks, comparisonCommit, describeAdded, duplicateFindings, longTestFindings, movedFindings, reviewLines, unusedFindings,
} from './baseline-core.mjs';
import {pureModulePaths} from './pure-modules.mjs';

const CWD = process.cwd();
const FOLDERS = ['govkit/bin', 'govkit/examples', 'tools', 'tests'];
const EVERYDAY = 'tests/govkit';
// Fixed here on purpose: a change must not choose what it is compared with.
const MAIN_REFS = ['refs/heads/main', 'refs/remotes/origin/main'];
const MAX_OUTPUT = 100 * 1024 * 1024;

const run = (command, args) => spawnSync(command, args, {cwd: CWD, encoding: 'utf8', maxBuffer: MAX_OUTPUT});
const node = args => run(process.execPath, args);

// --- Git ---

function git(...args) {
  const result = run('git', args);
  if (result.error || result.status !== 0) throw new Error(`git ${args.join(' ')} failed: ${(result.error?.message ?? result.stderr).trim()}`);
  return result.stdout;
}

const commitOf = ref => run('git', ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`]).stdout?.trim() || null;
const pathsFrom = output => output.split('\0').filter(Boolean);

function comparisonPoint() {
  const main = MAIN_REFS.find(commitOf);
  if (!main) throw new Error('No comparison point: neither main nor origin/main exists here. Fetch main and run the check again.');
  const commit = comparisonCommit({
    head: commitOf('HEAD'), base: git('merge-base', 'HEAD', main).trim(), parent: commitOf('HEAD^1'), isClean: !git('status', '--porcelain').trim(),
  });
  if (!commit) throw new Error('No comparison point: this is main itself and its parent commit is not here. Fetch the full history.');
  return commit;
}

function touchedFiles(base) {
  const changed = git('diff', '--name-only', '--no-renames', '-z', base);
  const untracked = git('ls-files', '--others', '--exclude-standard', '-z');
  return [...new Set([...pathsFrom(changed), ...pathsFrom(untracked)])].sort();
}

const textNow = file => (existsSync(join(CWD, file)) ? readFileSync(join(CWD, file), 'utf8') : null);
const isModuleIn = (file, folders) => file.endsWith('.mjs') && folders.some(folder => file.startsWith(`${folder}/`));

// --- ESLint ---

function findNodeModules() {
  const shared = run('git', ['rev-parse', '--path-format=absolute', '--git-common-dir']).stdout?.trim();
  return [join(CWD, 'node_modules'), shared && resolve(shared, '..', 'node_modules')].find(path => path && existsSync(path)) ?? null;
}

function loadEslint(nodeModules) {
  const manifest = nodeModules && join(nodeModules, 'eslint', 'package.json');
  if (!manifest || !existsSync(manifest)) throw new Error('ESLint is not installed in node_modules. Run `npm ci`; the check never installs.');
  const requireThere = createRequire(manifest);
  const {ESLint} = requireThere('eslint'), espree = requireThere('espree');
  return {
    eslint: new ESLint({cwd: CWD}),
    parse: source => espree.parse(source, {ecmaVersion: 'latest', sourceType: 'module', loc: true}),
  };
}

async function lintBothVersions(base, touched, nodeModules) {
  const {eslint, parse} = loadEslint(nodeModules);
  // Loads the settings even when no module was touched, so that a change that breaks them cannot pass.
  await eslint.calculateConfigForFile(join(CWD, 'tools/check.mjs'));
  const onMain = new Set(pathsFrom(git('ls-tree', '-r', '--name-only', '-z', base)));
  const breaks = {before: [], after: []};
  const lint = async (file, text) => {
    const [result] = await eslint.lintText(text, {filePath: join(CWD, file), warnIgnored: false});
    return breaksIn(result, {file, parse});
  };
  for (const file of touched.filter(f => isModuleIn(f, FOLDERS))) {
    if (await eslint.isPathIgnored(join(CWD, file))) continue;
    const now = textNow(file);
    if (onMain.has(file)) breaks.before.push(...await lint(file, git('show', `${base}:${file}`)));
    if (now !== null) breaks.after.push(...await lint(file, now));
  }
  return compareBreaks(breaks.before, breaks.after);
}

async function checkEslint(base, touched, nodeModules) {
  try {
    const {added, moved} = await lintBothVersions(base, touched, nodeModules);
    return {name: 'ESLint', ok: !added.length, text: describeAdded(added), moved};
  } catch (error) {
    return {name: 'ESLint', ok: false, text: `ESLint could not be compared with main: ${error.message}`, moved: []};
  }
}

// --- Everyday tests ---

function runEverydayTests() {
  // Listed here, not passed as a pattern: Node 20 does not expand patterns for --test, and no shell runs this command.
  const files = readdirSync(join(CWD, EVERYDAY)).filter(name => name.endsWith('.test.mjs')).sort();
  if (!files.length) return {name: 'everyday tests', ok: false, text: `no test files in ${EVERYDAY}`};
  const result = node([
    '--import', './govkit/examples/everyday-guard.mjs',
    '--test',
    '--test-reporter=spec', '--test-reporter-destination=stdout',
    '--test-reporter=./govkit/examples/test-times.mjs', '--test-reporter-destination=stdout',
    ...files.map(name => `${EVERYDAY}/${name}`),
  ]);
  return {name: 'everyday tests', ok: result.status === 0, text: `${result.stdout ?? ''}${result.stderr ?? ''}`.trimEnd()};
}

// --- Knip and jscpd: each returns {json} or {error} ---

function runTool(nodeModules, script, args, isDone) {
  const path = nodeModules && join(nodeModules, script);
  if (!path || !existsSync(path)) return {error: 'it is not installed in node_modules'};
  const result = node([path, ...args]);
  if (result.error || !isDone(result.status)) return {error: `it failed (${result.error?.message ?? `status ${result.status}: ${result.stderr.trim().slice(0, 300)}`})`};
  return {json: result.stdout};
}

// Knip exits with 1 when it finds something.
const runKnip = nodeModules => runTool(nodeModules, 'knip/bin/knip.js', ['--reporter', 'json'], status => status === 0 || status === 1);

function runJscpd(nodeModules) {
  const out = mkdtempSync(join(tmpdir(), 'govkit-jscpd-'));
  try {
    const args = ['--silent', '--reporters', 'json', '--output', out, ...FOLDERS];
    const done = runTool(nodeModules, 'jscpd/run-jscpd.js', args, status => status === 0);
    const report = join(out, 'jscpd-report.json');
    if (done.error) return done;
    return existsSync(report) ? {json: readFileSync(report, 'utf8')} : {error: 'it wrote no report'};
  } finally {
    rmSync(out, {recursive: true, force: true});
  }
}

function touchedTests(touched) {
  return touched.filter(file => isModuleIn(file, ['tests'])).map(file => ({file, text: textNow(file)})).filter(({text}) => text !== null);
}

function parseArgs(argv) {
  if (!argv.length) return {quick: false};
  if (argv.length === 1 && argv[0] === '--quick') return {quick: true};
  throw new Error('usage: node tools/check.mjs [--quick]');
}

async function main() {
  const {quick} = parseArgs(process.argv.slice(2));
  const base = comparisonPoint(), touched = touchedFiles(base), nodeModules = findNodeModules();
  // eslint.config.mjs reads this to find its own packages, in this process and in the ones started here.
  if (nodeModules) process.env.GOVKIT_NODE_MODULES = nodeModules;

  const eslint = await checkEslint(base, touched, nodeModules);
  const results = [eslint, runEverydayTests()];
  const review = quick ? [] : reviewLines([
    movedFindings(eslint.moved),
    unusedFindings(runKnip(nodeModules)),
    duplicateFindings(runJscpd(nodeModules)),
    longTestFindings(touchedTests(touched)),
  ], touched);

  console.log(`Compared with main at ${base.slice(0, 9)}: ${touched.length} touched files.`);
  if (!quick) console.log(`review: pure modules (tools/pure-modules.mjs): ${pureModulePaths(CWD).join(', ')}`);
  for (const line of review) console.log(line);
  // Failures last: a delivery report keeps the end.
  for (const {text} of results.toSorted((a, b) => Number(b.ok) - Number(a.ok))) if (text) console.log(text);
  const failed = results.filter(r => !r.ok).map(r => r.name);
  if (failed.length) throw new Error(failed.join(', '));
}

main().catch(error => {
  console.error(`Check failed: ${error.message}`);
  process.exitCode = 1;
});
