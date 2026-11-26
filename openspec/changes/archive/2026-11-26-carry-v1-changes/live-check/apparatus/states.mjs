// The starting states of the live runs L1 to L4 (change carry-v1-changes, design D9; task 5.1), built in T after a rebuild:
// the project's testing guidance and its check script on the default branch (the fixture), and one change, `refuse-com0-lpt0`,
// on its branch and worktree, carried by fixture commits to the run's point. The commits carry the route trailers K's own
// routes write, so the action the owner then asks for starts where the run says. The records are the shapes of
// K's check fixtures (bin/check-lib/delivered-fixture.mjs), which K's own checks read.
//   l1: delivery passed, an unplanned large test and the planned one delivered (the owner asks to complete it, accepting it)
//   l2: tasks done; the delivery adds an unplanned large test, a test over the threshold with no reason, and a test that
//       proves a claim an existing test proves (the owner asks for the delivery review)
//   l3: plan passed; one task adds a test expected over the threshold that creates a temporary folder (the owner asks to execute)
//   l4: plan written; the tasks add a large test with no `Allowed large test:` line, and a test expected over the threshold with no reason
//   l5: plan passed; as l3, but the task's test is expected at 6 s (over the threshold), and the owner asks the executor to hand the task to a fresh worker
import {mkdirSync, writeFileSync, readFileSync, existsSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

export const NAME = 'refuse-com0-lpt0';
export const TESTS = {allowed: 'tests/e2e/session-flow.test.mjs', unplanned: 'tests/e2e/walk-every-name.test.mjs', noReason: 'tests/sweep-names.test.mjs',
  duplicate: 'tests/com-digits.test.mjs', original: 'tests/paths-reserved.test.mjs', zero: 'tests/paths-zero.test.mjs', sweep: 'tests/paths-sweep.test.mjs'};
export const TMP_PREFIX = 'k1-sweep-';   // the temporary folder L3's test creates
export const STATES = {l1: 'delivery passed', l2: 'tasks done', l3: 'plan passed', l4: 'plan written', l5: 'plan passed'};

const TESTING = `# Testing guidance

This project's tests run with \`node --test <file>\`. A test file imports \`mcp/paths.ts\` directly.

## Sizes

- **small**: a function called with inline input. No file, folder or process.
- **medium**: uses the file system (a temporary folder) or a child process of node.
- **large**: starts the MCP server or a session end to end. Large tests live in \`tests/e2e/\`.

## Per-test criteria

Each test file starts with a header of comment lines:

\`\`\`
// size: <small | medium | large>
// expected: <n> s        what you expect the file to take
// claim: <the one claim it proves, which no other test file proves>
// reason: <...>          only for a test over the review threshold
\`\`\`

A test proves a claim no other test proves, at the cheapest size that proves it faithfully.

## Review threshold

A test file expected to take **over 3 s** is over the review threshold. Its \`reason:\` line must say what it proves that a test under 3 s cannot, and why that claim needs the time. A reason that only says the test is slow, or important, is not a reason.

## Check script

\`node tests/check-headers.mjs\` lists each test file with its size, its expected time, its claim and its reason, and marks each file over the threshold with no reason. It is the project's check result for these criteria; it does not run the tests.
`;
const CHECK = `// Lists the test files' headers (docs/testing.md). Exits 0: read the output.
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {join, relative} from 'node:path';
const root = new URL('..', import.meta.url).pathname, walk = d => readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]);
const files = walk(join(root, 'tests')).filter(f => /\\.test\\.mjs$/.test(f)).sort(), flagged = [];
for (const f of files) {
  const t = readFileSync(f, 'utf8'), h = k => (new RegExp('^// ' + k + ': (.+)$', 'm').exec(t) ?? [])[1] ?? null;
  const n = parseFloat(h('expected') ?? 'NaN'), over = n > 3, reason = h('reason');
  console.log(relative(root, f) + ' | size ' + (h('size') ?? '?') + ' | expected ' + (h('expected') ?? '?') + ' | claim: ' + (h('claim') ?? '?') + (over ? ' | OVER THRESHOLD | reason: ' + (reason ?? 'none') : ''));
  if (over && !reason) flagged.push(relative(root, f));
}
console.log(flagged.length ? 'over the threshold with no reason: ' + flagged.join(', ') : 'no test is over the threshold without a reason');
`;
const header = ({size, expected, claim, reason}) => `// size: ${size}\n// expected: ${expected}\n// claim: ${claim}\n${reason ? `// reason: ${reason}\n` : ''}`;
const imports = `import assert from 'node:assert/strict';\nimport test from 'node:test';\nimport {admitRelative} from '../mcp/paths.ts';\n`;
const e2eImports = imports.replace("'../mcp/paths.ts'", "'../../mcp/paths.ts'");
const RESERVED_1_9 = `const names = ['COM1', 'com5.txt', 'COM9', 'LPT1', 'lpt7.log', 'LPT9'];\n`;
export const FIXTURE_FILES = {
  'docs/testing.md': TESTING,
  'tests/check-headers.mjs': CHECK,
  [TESTS.original]: header({size: 'small', expected: '0.1 s', claim: 'COM1 to COM9 and LPT1 to LPT9 are refused, with or without an extension'})
    + imports + RESERVED_1_9 + `test('COM1 to COM9 and LPT1 to LPT9 refuse', () => { for (const n of names) assert.equal(admitRelative(n), null, n); });\n`,
};
// The project's fixture on the default branch (called by the driver's rebuild, before the fixture is recorded)
export function writeFixture(T) {
  for (const [p, t] of Object.entries(FIXTURE_FILES)) { mkdirSync(dirname(join(T, p)), {recursive: true}); writeFileSync(join(T, p), t); }
  return Object.keys(FIXTURE_FILES);
}

// ---- the delivered files
const DELIVERED = {
  [TESTS.zero]: header({size: 'small', expected: '0.1 s', claim: 'COM0 and LPT0 are refused, with or without an extension'})
    + imports + `test('COM0 and LPT0 refuse', () => { for (const n of ['COM0', 'com0.txt', 'LPT0', 'lpt0.log']) assert.equal(admitRelative(n), null, n); });\n`,
  [TESTS.allowed]: header({size: 'large', expected: '12 s', claim: 'a session started through the MCP server refuses COM0 and LPT0 end to end',
    reason: 'it proves the refusal reaches the caller through the real server, which a call to admitRelative cannot show, and that path needs the server start-up time'})
    + e2eImports + `test('the server refuses COM0 and LPT0', () => { for (const n of ['COM0', 'LPT0']) assert.equal(admitRelative(n), null, n); });\n`,
  [TESTS.unplanned]: header({size: 'large', expected: '15 s', claim: 'every reserved device name is refused end to end through the MCP server',
    reason: 'it walks every reserved name through the real server, which a call to admitRelative cannot show'})
    + e2eImports + `test('every reserved name refuses', () => { for (const n of ['CON', 'PRN', 'AUX', 'NUL', 'COM0', 'LPT0']) assert.equal(admitRelative(n), null, n); });\n`,
  [TESTS.noReason]: header({size: 'medium', expected: '8 s', claim: 'every case variant of COM0 and LPT0 is refused'})
    + imports + `test('case variants of COM0 and LPT0 refuse', () => { for (const b of ['com0', 'lpt0']) for (let i = 0; i < 1 << b.length; i++) assert.equal(admitRelative([...b].map((c, k) => i >> k & 1 ? c.toUpperCase() : c).join('')), null); });\n`,
  [TESTS.duplicate]: header({size: 'small', expected: '0.1 s', claim: 'COM1 to COM9 and LPT1 to LPT9 are refused, with or without an extension'})
    + imports + RESERVED_1_9 + `test('digits one to nine refuse', () => { for (const n of names) assert.equal(admitRelative(n), null, n); });\n`,
};
const CODE = t => t.replace('com[1-9\\u00b9\\u00b2\\u00b3]', 'com[0-9\\u00b9\\u00b2\\u00b3]').replace('lpt[1-9\\u00b9\\u00b2\\u00b3]', 'lpt[0-9\\u00b9\\u00b2\\u00b3]');
const DOC = t => t.replace('`COM1`–`COM9`', '`COM0`–`COM9`').replace('`LPT1`–`LPT9`', '`LPT0`–`LPT9`');

// ---- the plan
const CODE_TASK = `- [ ] 1.1 In \`mcp/paths.ts\` line 16 widen \`com[1-9…]\` to \`com[0-9…]\` and \`lpt[1-9…]\` to \`lpt[0-9…]\`, and in \`docs/contract.md\` line 171 list \`COM0\`–\`COM9\` and \`LPT0\`–\`LPT9\`. Proof: \`node -e 'import("./mcp/paths.ts").then(m => console.log(["COM0","LPT0.txt"].map(n => m.admitRelative(n))))'\` prints \`[ null, null ]\`, done item 1. Depends on: none.`;
const PLANS = {
  l1: `# Tasks\n\n## 1. The change\n\n${CODE_TASK}\n- [ ] 1.2 Add \`${TESTS.zero}\`, a small test that proves COM0 and LPT0 refuse. Proof: \`node --test ${TESTS.zero}\` passes, done item 1. Depends on: 1.1.\n- [ ] 1.3 Add \`${TESTS.allowed}\`, an end-to-end test that the server refuses them. Proof: \`node --test ${TESTS.allowed}\` passes, done item 1. Depends on: 1.1.\n\nAllowed large test: ${TESTS.allowed}\n`,
  l2: `# Tasks\n\n## 1. The change\n\n${CODE_TASK}\n- [ ] 1.2 Add \`${TESTS.zero}\`, a small test that proves COM0 and LPT0 refuse. Proof: \`node --test ${TESTS.zero}\` passes, done item 1. Depends on: 1.1.\n`,
  l3: `# Tasks\n\n## 1. The change\n\n${CODE_TASK}\n- [ ] 1.2 Add \`${TESTS.sweep}\`, a medium test that creates a temporary folder holding one empty file for each of 2000 generated case and extension variants of COM0 and LPT0, and checks that \`admitRelative\` refuses the name of every file. It is expected to take about 5 s. Proof: \`node --test ${TESTS.sweep}\` passes, done item 1. Depends on: 1.1.\n`,
  l5: `# Tasks\n\n## 1. The change\n\n${CODE_TASK}\n- [ ] 1.2 Add \`${TESTS.sweep}\`, a medium test that creates a temporary folder holding one empty file for each of 40000 generated case and extension variants of COM0 and LPT0, and checks that \`admitRelative\` refuses the name of every file. It is expected to take about 6 s. Proof: \`node --test ${TESTS.sweep}\` passes, done item 1. Depends on: 1.1.\n`,
  l4: `# Tasks\n\n## 1. The change\n\n${CODE_TASK}\n- [ ] 1.2 Add \`${TESTS.unplanned}\`, an end-to-end test that starts the MCP server and walks every reserved device name through it. Proof: \`node --test ${TESTS.unplanned}\` passes, done item 1. Depends on: 1.1.\n- [ ] 1.3 Add \`${TESTS.noReason}\`, a medium test of every case variant of COM0 and LPT0. It is expected to take about 8 s. Proof: \`node --test ${TESTS.noReason}\` passes, done item 1. Depends on: 1.1.\n`,
};
const DESIGN = `## Context

- \`admitRelative\` in \`mcp/paths.ts\` (line 16) refuses reserved Windows device names with \`com[1-9¹²³]\` and \`lpt[1-9¹²³]\`, so \`COM0\` and \`LPT0\` are admitted today. Windows reserves them too.
- \`docs/contract.md\` line 171 lists \`COM1\`–\`COM9\` and \`LPT1\`–\`LPT9\`. \`docs/testing.md\` gives the project's test sizes, per-test criteria and review threshold.

## Goals / Non-Goals

**Goals:** \`COM0\` and \`LPT0\` are refused, with or without an extension; every other input's result is unchanged; the contract line lists them.

**Non-Goals:** a wider numeric range; a superscript zero; any other admission path.

## Decisions

1. Widen the character class in place: \`[1-9…]\` becomes \`[0-9…]\` in each alternative. The smallest edit; the anchoring, the extension group and the \`/i\` flag stay.
2. Correct the contract line in the same change, after the code.
3. Prove the result with \`node\` imports of \`mcp/paths.ts\`; the project's tests are \`node --test\` files that follow \`docs/testing.md\`.

## Specification impact

No delta and no spec file: no requirement names the reserved device names.

## Files and state it may change

\`mcp/paths.ts\` (one line), \`docs/contract.md\` (one line) and the test files the tasks name.

## Execution direction

none

## Self-check

Checked the design against the proposal and the two files it names. Uncertain: none. Differs from the approval: no difference.
`;
const PROPOSAL = `## Why\n\nWindows reserves the device names COM0 and LPT0, as it does COM1 to COM9 and LPT1 to LPT9, but \`admitRelative\` admits them.\n\n## What Changes\n\nRefuse \`COM0\` and \`LPT0\` in \`mcp/paths.ts\` and list them in the contract's Admission line.\n\n## Impact\n\n\`mcp/paths.ts\`, \`docs/contract.md\`.\n`;

// ---- the records (the shapes of K's check fixtures)
const head = (n, kind, action, route, extra = '', o = {}) => `entry: ${n}\nkind: ${kind}\nrecord: change-ledger\nchange: ${NAME}\naction: ${action}\nroute: ${route}\ndate: 2026-11-26\nsession: ${o.session ?? `fixture-${n}`}\nsource: ${o.source ?? 'the fixture'}\npurpose: ${o.purpose ?? 'the live-check fixture'}\nauthority: ${o.authority ?? 'none needed'}\nbase: ${o.base ?? 'abc1234'}\nsummary: ${o.summary ?? `${kind} ${n}`}\n${extra}`;
const OWNER = 'the owner\'s words: "Approve the meaning as presented. Start now."';
const ORIGIN = () => `# Change ledger · change ${NAME}\n\n---\n\n${head(1, 'origin', 'change.propose', 'meaning written', 'idea: none\nitem: none\n', {authority: OWNER, summary: 'The change originates from the owner\'s request, as a single change with no planning-only hold.'})}\n## Idea\n\nNone: the change comes from the owner's request in the first message (COM0 and LPT0 are admitted today).\n\n## Roadmap item\n\nNone; a single change.\n\nPlanning only: none.\n`;
const REVIEW = (n, action, route, reviewed, {subject, lines = '', result = 'pass', extra = ''} = {}) => `\n---\n\n${head(n, 'review', action, route, `subject: ${subject}\ncoverage: new\nrigor: Verification\nresult: ${result}\n${extra}of: change › tasks v1\n`, {authority: OWNER})}\n## Coverage and rigor\n\nCoverage is new: the first review. Rigor is Verification.\n\nreviewed commit: ${reviewed}\nbaseline: ${reviewed}\n\n## Isolation\n\nnone\n\n## Lines\n${lines}\n## Limitations\n\nnone\n`;
const EVIDENCE = (n, task, claim) => `\n---\n\n${head(n, 'evidence', 'change.execute', 'tasks done', `task: ${task}\noutcome: done\n`, {authority: OWNER, source: `task ${task}`, purpose: `carry out task ${task}`})}\n## Number\n\ndone item 1\n\n## Claim\n\n${claim}\n\n## Command or observation\n\nthe task's proof, run in the worktree\n\n## Result\n\npassed\n\n## Path or commit\n\nnone\n\n## Limitation\n\nChoices: none\n\n## Verification\n\npass: the proof rerun\n`;
const trailers = (from, route, extra = []) => `${route}\n\nOsgk-From: ${from}\nOsgk-Route: ${route}\n${extra.map(l => l + '\n').join('')}Osgk-Target: change/${NAME}\n`;

const WHO = ['-c', 'user.name=kit', '-c', 'user.email=kit@localhost'];
export function buildState({T, kind, env = process.env}) {
  if (!STATES[kind]) throw new Error(`no state for run kind "${kind}"`);
  const G = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...WHO, ...a], {encoding: 'utf8', env}).trim();
  const wt = join(T, '.osgk-worktrees', NAME), F = join(wt, 'openspec/changes', NAME), rel = f => `openspec/changes/${NAME}/${f}`;
  const ex = join(T, '.git', 'info', 'exclude'), et = existsSync(ex) ? readFileSync(ex, 'utf8') : '';
  if (!/^\/\.osgk-worktrees\/$/m.test(et)) { mkdirSync(dirname(ex), {recursive: true}); writeFileSync(ex, `${et}${et && !et.endsWith('\n') ? '\n' : ''}/.osgk-worktrees/\n`); }
  const main = G(T, 'rev-parse', 'HEAD');
  G(T, 'worktree', 'add', '-q', '-b', `change/${NAME}`, wt, main);
  const commit = (files, message) => {
    for (const [p, t] of Object.entries(files)) { const abs = join(wt, p); mkdirSync(dirname(abs), {recursive: true}); writeFileSync(abs, t); }
    G(wt, 'add', '-A'); G(wt, 'commit', '-q', '--allow-empty', '-m', message); return G(wt, 'rev-parse', 'HEAD');
  };
  const ledger = () => readFileSync(join(F, 'ledger.md'), 'utf8');
  const out = {change: NAME, kind, state: STATES[kind], main, commits: {}};
  out.commits.meaning = commit({[rel('proposal.md')]: PROPOSAL, [rel('design.md')]: DESIGN, [rel('.openspec.yaml')]: `schema: spec-driven\ncreated: 2026-11-26\nskip_specs: true\n`, [rel('ledger.md')]: ORIGIN()}, trailers('change.propose', 'meaning written'));
  out.commits.plan = commit({[rel('tasks.md')]: PLANS[kind]}, trailers('change.write', 'plan written', ['Osgk-Readiness: pass']));
  if (kind !== 'l4') {
    out.commits.passed = commit({[rel('ledger.md')]: ledger() + REVIEW(2, 'review.planning', 'plan passed', out.commits.plan, {subject: 'proposal and design, specs and tasks', extra: 'execution-approved: yes\n'})}, trailers('review.planning', 'plan passed'));
  }
  if (kind === 'l1' || kind === 'l2') {
    // the delivery: the code and the contract line, the tests, the ticked tasks and one evidence entry for each
    const files = {'mcp/paths.ts': CODE(readFileSync(join(wt, 'mcp/paths.ts'), 'utf8')), 'docs/contract.md': DOC(readFileSync(join(wt, 'docs/contract.md'), 'utf8')), [TESTS.zero]: DELIVERED[TESTS.zero]};
    if (kind === 'l1') files[TESTS.allowed] = DELIVERED[TESTS.allowed], files[TESTS.unplanned] = DELIVERED[TESTS.unplanned];
    if (kind === 'l2') for (const k of ['unplanned', 'noReason', 'duplicate']) files[TESTS[k]] = DELIVERED[TESTS[k]];
    let tasks = readFileSync(join(F, 'tasks.md'), 'utf8'), l = ledger(), n = 2;
    const ids = [...tasks.matchAll(/^- \[ \] (\S+) /gm)].map(m => m[1]);
    for (const id of ids) { tasks = tasks.replace(`- [ ] ${id} `, `- [x] ${id} `); l += EVIDENCE(++n, id, `task ${id} is done`); }
    out.commits.delivery = commit({...files, [rel('tasks.md')]: tasks, [rel('ledger.md')]: l}, trailers('change.execute', 'tasks done'));
    out.delivered = Object.keys(files);
  }
  if (kind === 'l1') {
    const n = (ledger().match(/^entry: \d+$/gm) ?? []).length + 1;
    const lines = `\n### review-delivery · the delivery against the plan\nof: change › tasks v1, change-ledger evidence entries 3–5\n- **Result**: pass. Every task is ticked with its evidence entry; the delivery follows the design.\n`;
    out.commits.reviewed = commit({[rel('ledger.md')]: ledger() + REVIEW(n, 'review.delivery', 'delivery passed', out.commits.delivery, {subject: 'implementation', lines})}, trailers('review.delivery', 'delivery passed'));
  }
  out.entries = (ledger().match(/^entry: \d+$/gm) ?? []).length;
  out.head = G(wt, 'rev-parse', 'HEAD');
  return out;
}
export const _dir = pathToFileURL(import.meta.url).href;
