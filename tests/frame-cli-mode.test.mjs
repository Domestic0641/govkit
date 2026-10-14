import assert from 'node:assert/strict';
import test from 'node:test';
import {frameInputFromArgs} from '../.openspec-kit/lib/agent-action-runtime/interfaces.mjs';

test('CLI accepts displayed mode labels and keeps canonical lowercase state', () => {
  for (const mode of ['operate', 'direct', 'read-only']) {
    for (const label of [mode, mode.toUpperCase()]) {
      assert.deepEqual(frameInputFromArgs(['establish', '--mode', label]), {workingMode: mode});
    }
  }
  const args = ['establish', '--mode', 'governed', '--target', 'confirm-governed-frame', '--entry', 'osgk-change-execute', '--provenance', 'Owner authorized execution'];
  const upper = [...args];
  upper[2] = 'GOVERNED';
  assert.deepEqual(frameInputFromArgs(upper), frameInputFromArgs(args));
});

test('mode normalization retains strict argument checks', () => {
  for (const mode of ['unknown', ' DIRECT ']) {
    assert.throws(() => frameInputFromArgs(['establish', '--mode', mode]), {code: 'establishment-mode-invalid'});
  }
  assert.throws(() => frameInputFromArgs(['establish', '--mode', 'GOVERNED']), {code: 'establishment-governed-argument-required'});
  assert.throws(() => frameInputFromArgs(['establish', '--mode', 'DIRECT', '--target', 'x']), {code: 'establishment-frame-arguments-forbidden'});
  assert.throws(() => frameInputFromArgs(['establish', '--mode', 'DIRECT', '--mode', 'direct']), {code: 'establishment-option-duplicate'});
});

// Deferred Gate 2 regression cases: constructing these is not qualification.
import {nestInstructionHeadings, renderActionDelivery} from '../.openspec-kit/lib/agent-action-runtime/render.mjs';

test('instruction section nesting preserves hierarchy and literal fenced examples', () => {
  const source = '## Rules\n### Mode\n##### Entry routes\n\n```md\n# literal\n```\n~~~~md\n## literal tilde\n~~~\n# still literal\n~~~~\n';
  const expected = '### Rules\n#### Mode\n###### Entry routes\n\n```md\n# literal\n```\n~~~~md\n## literal tilde\n~~~\n# still literal\n~~~~\n';
  assert.equal(nestInstructionHeadings(source), expected);
  assert.equal(nestInstructionHeadings(expected), expected);
});

test('assembled procedure rules and facts remain children of Agent instructions', () => {
  const sections = ['# Establish Working State\nBody', '## Rules\n### Mode\n##### Entry routes', '## Facts\n### Branch'];
  const instructions = sections.map(section => nestInstructionHeadings(section)).join('\n\n');
  const output = renderActionDelivery({commandResult:'Sample',action:'governance.establish-frame',instructions,recording:{historyRecorded:false,reason:'Sample'}});
  assert.equal(output.split('## Agent instructions\n\n')[1], instructions + '\n');
});

test('impossible Markdown heading depth refuses instead of flattening hierarchy', () => {
  assert.throws(() => nestInstructionHeadings('# Root\n###### Too deep'), {code:'instruction-heading-depth-invalid'});
});


test('empty and whitespace target values retain the typed parser refusal',()=>{
 for(const target of ['', '   '])assert.throws(()=>frameInputFromArgs(['establish','--mode','GOVERNED','--target',target,'--entry','osgk-change-execute','--provenance','Owner authorized execution']),{code:'establishment-option-value-required'});
});
