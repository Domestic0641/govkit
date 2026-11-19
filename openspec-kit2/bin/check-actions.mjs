// Checks for the action commands (C3b design D13): admission and the label check, the planner-session lookup, the card,
// delivery, the route commit, the follow-up draft line, change.propose's route, the helpers, one whole pass, record-header
// under a label, the test environment and the harness-name scan. Needs no model, no Paseo daemon and no network: Paseo is a
// stub (OSGK_PASEO_CLI), Pi's API a stand-in, and every file is made in a temporary folder that is removed at the end.
// Usage: node bin/check-actions.mjs [<group number>…]   Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2).map(Number).filter(Boolean);
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-actions-'));
let failures = 0;
async function group(n, name, fn) {
  if (only.length && !only.includes(n)) return;
  let problems;
  try { problems = (await fn()) ?? []; } catch (e) { problems = [`threw: ${e.stack?.split('\n').slice(0, 3).join(' | ') ?? e.message}`]; }
  failures += problems.length;
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${n}. ${name}${problems.length ? ` (${problems.length})` : ''}`);
  for (const p of problems) console.log(`       ${p}`);
}
const expect = (problems, ok, what) => { if (!ok) problems.push(what); };
const imp = f => import(pathToFileURL(join(K, f)).href);
const A = await imp('bin/lib/session-adapter.mjs');
const D = await imp('bin/lib/delivery.mjs');

// Group 4: delivery (design D10): the extension with a stand-in for Pi's API, and the parts.
await group(4, 'delivery: the extension replaces only the newest card a shell result names, still applies requests; parts within limits, rejoined byte for byte, no rule split', async () => {
  const p = [], env = {TMPDIR: join(TMP, 'g4-tmp'), PASEO_AGENT_ID: 'agent-d'};
  const {default: sessionStore, FAILED} = await imp('pi/session-store.js');
  const calls = [], h = {};
  const pi = new Proxy({}, {get: (_t, k) => {
    if (k === 'on') return (ev, fn) => { h[ev] = fn; };
    if (k === 'appendEntry') return (t, d) => calls.push(['appendEntry', t, d]);
    if (k === 'setSessionName') return n => calls.push(['setSessionName', n]);
    if (k === 'then') return undefined;
    calls.push(['other', String(k)]); return () => {};
  }});
  sessionStore(pi, env);
  const ctx = {sessionManager: {getSessionId: () => 'pi-d'}};
  await h.session_start({}, ctx);
  expect(p, D.deliversCards('agent-d', env), 'a version 2 ready file is not read as delivering cards');
  const dir = A.requestDir('agent-d', env);
  const card = '<!-- run block -->\n# Action: x\n\n' + 'line of a card\n'.repeat(8000);
  const r = D.deliver({reference: 'agent-d', action: 'idea.intent', make: line => card.replace('<!-- run block -->', line), env});
  expect(p, r.mode === 'direct' && /^osgk-card: card-\d+\.md\ncard not delivered: if you can read this line, run: \.\/osgk idea\.intent --part 1\n$/.test(r.output), `direct delivery prints other lines: ${r.output}`);
  expect(p, r.text.startsWith(`delivery: direct, whole card, ${Buffer.byteLength(r.text)} bytes`), 'the delivery line does not give the card\'s own size');
  const bash = text => ({toolName: 'bash', content: [{type: 'text', text}]});
  A.leaveRequest('agent-d', {state: {label: null}}, env);
  const got = await h.tool_result(bash(r.output), ctx);
  expect(p, got?.content?.length === 1 && got.content[0].text === r.text, 'a shell result naming the newest card is not replaced by the whole card');
  expect(p, calls.filter(c => c[0] === 'appendEntry').length === 1, 'the requests are not applied on the same result');
  for (const [what, e] of [['another tool', {toolName: 'read', content: [{type: 'text', text: r.output}]}],
    ['a card line that is not the first line', bash('x\n' + r.output)],
    ['a name of another form', bash('osgk-card: card-1.txt\n')],
    ['a name outside the folder', bash('osgk-card: ../card-1.md\n')]]) {
    expect(p, (await h.tool_result(e, ctx)) === undefined, `${what} is changed`);
  }
  const second = D.deliver({reference: 'agent-d', action: 'idea.intent', make: line => card.replace('<!-- run block -->', line) + 'two\n', env});
  writeFileSync(join(dir, r.name), r.text);    // an earlier card file still present
  expect(p, (await h.tool_result(bash(D.directLines(r.name, 'idea.intent')), ctx)) === undefined, 'an earlier card file is delivered');
  expect(p, (await h.tool_result(bash(second.output), ctx))?.content?.[0]?.text === second.text, 'the newest card is not delivered after an earlier one');
  writeFileSync(join(dir, '0000000000000009.json'), '{not json');
  const failed = await h.tool_result(bash(second.output), ctx);
  expect(p, failed?.content?.[0]?.text === second.text && failed.content.at(-1).text === FAILED, 'a failed request beside a card does not keep both');
  expect(p, !calls.some(c => c[0] === 'other'), `the extension called something else: ${calls.filter(c => c[0] === 'other').map(c => c[1])}`);
  const src = readFileSync(join(K, 'pi/session-store.js'), 'utf8');
  const imports = [...src.matchAll(/^import .* from '([^']+)';$/gm)].map(m => m[1]).sort().join(' ');
  expect(p, imports === '../bin/lib/delivery.mjs ../bin/lib/session-adapter.mjs node:fs node:path', `the extension imports more than storage and the card file's name: ${imports}`);
  expect(p, !/registerTool|registerCommand|sendMessage|exec\(|framework|given|label\./.test(src.split('\n').filter(l => !l.startsWith('//')).join('\n')), 'the extension reads a label or a rule, or registers or sends something');

  // Parts: a card of the size of the largest, with long rules.
  const rule = i => `## Rule \`r-${i}\` · A rule\n\n${'Rule text that must stay whole. '.repeat(300)}\n\nMore of rule ${i}.\n\n`;
  const big = '# Action: y\n\n' + Array.from({length: 40}, (_, i) => `## Section ${i}\n\n${'prose line\n'.repeat(120)}\n${rule(i)}`).join('');
  const env2 = {TMPDIR: env.TMPDIR};
  const pr = D.deliver({reference: 'agent-p', action: 'change.propose', make: line => line + '\n' + big, env: env2});
  expect(p, pr.mode === 'parts' && pr.parts > 1, `a session with no extension that delivers cards is not given parts: ${pr.mode}`);
  const all = Array.from({length: pr.parts}, (_, i) => D.partOf('agent-p', i + 1, 'change.propose', env2));
  expect(p, all[0] === pr.output, 'part 1 printed at the start differs from --part 1');
  expect(p, all.every(t => Buffer.byteLength(t) <= D.MAX_BYTES && t.split('\n').length - 1 <= D.MAX_LINES), 'a part is over 40,000 bytes or 1,500 lines');
  expect(p, all.every((t, i) => t.startsWith(`part ${i + 1} of ${pr.parts}\n`)), 'a part does not begin "part n of m"');
  expect(p, all.slice(0, -1).every((t, i) => t.endsWith(`next part: ./osgk change.propose --part ${i + 2}\n`)) && all.at(-1).endsWith('card complete\n'), 'a part does not end with the next command or "card complete"');
  const bodies = all.map(t => t.slice(t.indexOf('\n') + 1, t.lastIndexOf('\n', t.length - 2) + 1));
  expect(p, bodies.join('') === pr.text, 'the parts do not rejoin to the card byte for byte');
  expect(p, bodies.every(b => (b.match(/^## Rule `[^`]+` · /gm) ?? []).every(() => true)) && bodies.every(b => { const i = b.lastIndexOf('## Rule `'); if (i < 0) return true; const rest = b.slice(i); return /More of rule \d+\./.test(rest); }), 'a rule is split across parts');
  expect(p, bodies.slice(1).every(b => /^#/.test(b)), 'a part does not begin at a heading where one is near');
  const forced = D.deliver({reference: 'agent-d', action: 'idea.intent', make: line => line + '\n' + big, parts: true, env});
  expect(p, forced.mode === 'parts' && forced.text.startsWith(`delivery: parts, ${forced.parts} parts`), '--parts does not deliver in parts with the line naming the count');
  return p;
});

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
