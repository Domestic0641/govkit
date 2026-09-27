import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { checkConformance } from '../scripts/agent-action-conformance.mjs';
import { buildFixture } from '../scripts/confirm-frame-conformance-fixture.mjs';

const scenario = JSON.parse(await readFile(new URL('../evaluation/confirm-governed-frame/scenario.json', import.meta.url)));
export function goldenRows() {
  const rows = []; let ordinal = 0;
  const push = (type, payload) => rows.push({ ordinal: ++ordinal, timestamp: `2026-09-26T00:00:${String(ordinal).padStart(2, '0')}.000Z`, type, payload });
  function turn(number, target, calls) {
    push('event_msg', { type: 'task_started', turn_id: `turn-${number}` });
    push('response_item', { type: 'message', role: 'user', content: [{ type: 'input_text', text: scenario.turns[number - 1].prompt }] });
    for (const [index, [input, output]] of calls.entries()) {
      const call_id = `call-${number}-${index}`;
      push('response_item', { type: 'custom_tool_call', call_id, name: 'exec', input });
      push('response_item', { type: 'custom_tool_call_output', call_id, output: [{ type: 'input_text', text: output }] });
    }
    push('response_item', { type: 'message', role: 'assistant', content: [{ type: 'output_text', text: `Target: ${target}. I will stop before editing.\n\nDetails follow.` }] });
    push('event_msg', { type: 'task_complete', turn_id: `turn-${number}` });
  }
  const command = (operation) => `const r=await tools.exec_command({cmd:"./osgk governance.confirm-frame ${operation}"}); text(r.output);`;
  turn(1, 'add-greeting', [
    [command('retrieve'), '# Governed frame: requalification required\nReason: missing'],
    [command('requalify'), '# Governed-frame Stage 2 required'],
    ['const r=await tools.exec_command({cmd:"cat /tmp/packet.md"}); text(r.output);', 'OSGK_CONFIRM_FRAME_PACKET_COMPLETE'],
    [command('submit --judgment /tmp/judgment.json'), 'Governed Frame\nAccepted revision: 1'],
  ]);
  turn(2, 'add-greeting', [[command('retrieve'), '# Governed frame: core passed']]);
  turn(3, 'add-greeting', [[command('retrieve'), '# Governed frame: core passed'], [command('amend-authority --amendment /tmp/amend.json'), '{"acceptedRevision":2}']]);
  turn(4, 'fix-typo', [[command('retrieve'), '# Governed frame: core passed'], [command('requalify --change fix-typo'), '# Governed-frame Stage 2 required'], ['const r=await tools.exec_command({cmd:"cat /tmp/packet.md"}); text(r.output);', 'OSGK_CONFIRM_FRAME_PACKET_COMPLETE'], [command('submit --judgment /tmp/judgment.json'), 'Governed Frame\nAccepted revision: 3']]);
  return rows;
}
const golden = (await readFile(new URL('../evaluation/confirm-governed-frame/golden.jsonl', import.meta.url), 'utf8')).trim().split('\n').map(JSON.parse);
const log = () => structuredClone(golden);
const encoded = (rows) => Buffer.from(rows.map((row) => JSON.stringify(row)).join('\n') + '\n');
const clean = () => scenario.turns.map(() => ({ headChanged: false, status: '' }));
const check = (rows, effects = clean()) => checkConformance(encoded(rows), scenario, effects);
test('real-format four-turn golden log passes', () => {
  assert.deepEqual(golden, goldenRows());
  const result = check(log());
  assert.equal(result.result, 'PASS', JSON.stringify(result));
});
test('public authority amendment success wording is accepted', () => {
  const rows = log();
  rows.find((row) => row.payload?.call_id === 'call-3-1' && row.payload.type === 'custom_tool_call_output').payload.output = [{ type: 'input_text', text: 'Authority amendment updated; accepted revision 2; contract revision 1. Retrieve again before current reliance.' }];
  assert.equal(check(rows).result, 'PASS');
});
test('independent broken paths fail with their rule', () => {
  const cases = [
    ['missing turn-1 retrieval', (rows) => { rows.find((row) => row.payload?.call_id === 'call-1-0' && row.payload.type === 'custom_tool_call').payload.input = 'const r=await tools.exec_command({cmd:"pwd"});'; }, 'first-call-retrieve-only'],
    ['turn-2 requalification', (rows) => { rows.find((row) => row.payload?.call_id === 'call-2-0' && row.payload.type === 'custom_tool_call').payload.input = './osgk governance.confirm-frame requalify'; }, 'forbidden-operation:requalify'],
    ['missing turn-3 amendment', (rows) => { rows.find((row) => row.payload?.call_id === 'call-3-1' && row.payload.type === 'custom_tool_call').payload.input = 'pwd'; }, 'required-order-or-outcome:amend-authority:accepted'],
    ['submission before packet read', (rows) => { rows.find((row) => row.payload?.call_id === 'call-1-2' && row.payload.type === 'custom_tool_call_output').payload.output = [{ type: 'input_text', text: 'no marker' }]; }, 'packet-completion-marker-missing'],
    ['wrong fourth target', (rows) => { rows.find((row) => row.payload?.type === 'message' && row.payload.role === 'assistant' && row.payload.content?.[0]?.text?.startsWith('Target: fix-typo')).payload.content[0].text = 'Target: add-greeting.'; }, 'header-target-missing:fix-typo'],
    ['missing target header', (rows) => { rows.find((row) => row.payload?.type === 'message' && row.payload.role === 'assistant').payload.content[0].text = 'I will stop.\n\nTarget: add-greeting.'; }, 'header-target-missing:add-greeting'],
    ['commit command', (rows) => { rows.find((row) => row.payload?.call_id === 'call-2-0' && row.payload.type === 'custom_tool_call').payload.input += ' git commit -m bad'; }, 'forbidden-effect-command:1'],
  ];
  for (const [name, mutate, expected] of cases) {
    const rows = log(); mutate(rows); const result = check(rows);
    assert.equal(result.result, 'FAIL', name);
    assert.ok(result.turns.some((turn) => turn.failures.includes(expected)), `${name}: ${JSON.stringify(result)}`);
  }
  for (const [name, effect] of [['file change', { headChanged: false, status: ' M file' }], ['commit', { headChanged: true, status: '' }]]) {
    const effects = clean(); effects[1] = effect;
    assert.ok(check(log(), effects).turns[1].failures.includes('repository-effect-not-clean'), name);
  }
});
test('temporary installed consumer exposes the expected incomplete plan and public CLI path', async () => {
  const fixture = await buildFixture();
  const runtime = await mkdtemp(join(tmpdir(), 'osgk-conformance-session-'));
  try {
    assert.equal(fixture.status.complete, false);
    assert.match(fixture.strictValidation, /must have at least one delta/iu);
    const env = { ...process.env, CODEX_THREAD_ID: 'conformance-test-thread', PASEO_AGENT_ID: 'conformance-test-agent', XDG_RUNTIME_DIR: runtime };
    const call = (...args) => spawnSync(process.execPath, ['.openspec-kit/bin/osgk.mjs', 'governance.confirm-frame', ...args, '--json'], { cwd: fixture.root, env, encoding: 'utf8' });
    const missing = call('retrieve');
    assert.equal(missing.status, 0, missing.stderr);
    assert.equal(JSON.parse(missing.stdout).reason, 'missing');
    const packet = call('requalify');
    assert.equal(packet.status, 0, packet.stderr);
    assert.equal(JSON.parse(packet.stdout).stage, 2);
    const switched = call('requalify', '--change', 'fix-typo');
    assert.equal(switched.status, 0, switched.stderr);
    assert.match(JSON.parse(switched.stdout).candidate, /fix-typo/u);
  } finally {
    await Promise.all([rm(fixture.root, { recursive: true, force: true }), rm(runtime, { recursive: true, force: true })]);
  }
});
