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

// Group 4: delivery (design D10): parts within limits, rejoined byte for byte, no rule split; the extension as at the base.
await group(4, 'delivery: parts within limits, part lines, rejoined byte for byte, no rule split; pi/session-store.js as at the base', async () => {
  const p = [], env = {TMPDIR: join(TMP, 'g4-tmp')};
  const PL = (n, m) => `part ${n} of ${m}: this card is not complete until a part ends "card complete"\n`;
  const rule = i => `## Rule \`r-${i}\` · A rule\n\n${'Rule text that must stay whole. '.repeat(300)}\n\nMore of rule ${i}.\n\n`;
  const big = '# Action: y\n\n' + Array.from({length: 40}, (_, i) => `## Section ${i}\n\n${'prose line\n'.repeat(120)}\n${rule(i)}`).join('');
  const pr = D.deliver({reference: 'agent-p', action: 'change.propose', make: line => line + '\n' + big, env});
  expect(p, pr.parts > 1, `a large card is not cut into parts: ${pr.parts}`);
  expect(p, pr.text.startsWith(`delivery: ${pr.parts} parts\n`), 'the run block does not say "delivery: <m> parts"');
  const dir = A.requestDir('agent-p', env);
  expect(p, existsSync(join(dir, pr.name)) && readFileSync(join(dir, pr.name), 'utf8') === pr.text, 'the card file is not in the request folder');
  const all = Array.from({length: pr.parts}, (_, i) => D.partOf('agent-p', i + 1, 'change.propose', env));
  expect(p, all[0] === pr.output, 'part 1 printed at the start differs from --part 1');
  expect(p, all.every(t => Buffer.byteLength(t) <= D.MAX_BYTES && t.split('\n').length - 1 <= D.MAX_LINES), 'a part is over 40,000 bytes or 1,500 lines');
  expect(p, all.every((t, i) => t.startsWith(PL(i + 1, pr.parts))), 'a part does not begin with its part line');
  expect(p, all.slice(0, -1).every((t, i) => t.endsWith(`next part: ./osgk change.propose --part ${i + 2}\n`)) && all.at(-1).endsWith('card complete\n'), 'a part does not end with the next command or "card complete"');
  const bodies = all.map(t => t.slice(t.indexOf('\n') + 1, t.lastIndexOf('\n', t.length - 2) + 1));
  expect(p, bodies.join('') === pr.text, 'the parts do not rejoin to the card byte for byte');
  const ruleSplit = bodies.some(b => { const i = b.lastIndexOf('## Rule `'); return i >= 0 && !/More of rule \d+\./.test(b.slice(i)); })
    || bodies.slice(1).some(b => /^(?!#)[\s\S]*?More of rule/.test(b.split(/^#/m)[0]));
  expect(p, !ruleSplit, 'a rule is split across parts');
  expect(p, bodies.slice(1).every(b => /^#/.test(b)), 'a part does not begin at a heading where one is near');
  const small = D.deliver({reference: 'agent-p', action: 'idea.intent', make: line => line + '\n# Action: z\n', env});
  expect(p, small.parts === 1 && small.output === PL(1, 1) + small.text + 'card complete\n', 'a small card is not one part ending "card complete"');
  expect(p, readdirSync(dir).filter(f => D.CARD_NAME.test(f)).length === 1, 'the next card does not replace the earlier card file');
  let refused = false; try { D.partOf('agent-p', 2, 'idea.intent', env); } catch { refused = true; }
  expect(p, refused, 'a part past the last is not refused');
  const {execFileSync} = await import('node:child_process');
  const diff = execFileSync('git', ['diff', '--stat', '13a1a5a31', '--', 'pi/session-store.js'], {cwd: K, encoding: 'utf8'});
  expect(p, diff === '', 'pi/session-store.js differs from the base');
  return p;
});

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
