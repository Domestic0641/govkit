import {readFile} from 'node:fs/promises';
import {targetKindForEntry} from './targets.mjs';
import {commandFailure} from '../../config/agent-actions/governance/command.mjs';
export function finiteRegistry(entries,label) {
  const registry=new Map(entries.map(entry=>[entry.id,entry]));if(registry.size!==entries.length||[...registry.keys()].some(id=>typeof id!=='string'||!id))throw Error(label+'-identity-invalid');return registry;
}
export const frameActionContract=Object.freeze({id:'governance.confirm-frame',inputSchema:'osgk-working-state-input/v1',resultSchema:'osgk-working-confirmation-result/v2'});
export const actionRegistry=finiteRegistry([frameActionContract],'action');
// Finite parser refusal only. Never use this marker for semantic/serving failures.
export function establishmentInputError(code, option = null, value = null) {
  const modes = 'governed, operate, direct, read-only';
  option = typeof option === 'string' ? option.split('=')[0].slice(0, 80) : null;
  const safeValue = ['--mode', '--entry'].includes(option) && typeof value === 'string'
    ? ` (${JSON.stringify(value.slice(0, 80))}${value.length > 80 ? '…' : ''})` : '';
  const detail = option ? `: ${option}${safeValue}` : '';
  const fix = `Correct the rejected input${option ? ' for ' + option : ''}. Accepted modes: ${modes} (case-insensitive). Example only, not permission: ./osgk governance.confirm-frame establish --mode "read-only". See ./osgk governance.confirm-frame establish --help. Only a result positively proving pre-serving input rejection permits a corrected submission with sufficient current permission; do not replay uncertain effects or consume a question again. Narrow diagnostic inspection may continue while dependent work stays stopped.`;
  return Object.assign(new Error(code + detail), {code, fix, inputRejectedBeforeServing: true});
}
export async function dispatchAction(argv,registry,handlers,root=process.cwd()) {
  const [id,...supplied]=argv;
  if(!registry.has(id))throw Object.assign(new Error('unknown-agent-action'),{code:'unknown-agent-action'});
  const args=!supplied.length||supplied[0]==='--json'?['retrieve',...supplied]:supplied;
  const {loadAction}=await import('./action.mjs');const {action}=await loadAction(root,id);
  const operations=action.command.operations,op=args[0];
  if(['help','--help'].includes(op))return {renderedAgent:`Usage: ./osgk ${id} [operation] [options]\nOperations: ${Object.keys(operations).join(', ')}\nInspection: ./osgk actions catalog --json\n`};
  if(!Object.hasOwn(operations,op))throw Object.assign(new Error('unsupported-agent-action-operation'),{code:['reset','snapshot','verify-snapshot','decide'].includes(op)?'obsolete-confirm-frame-operation':'unsupported-agent-action-operation'});
  if(args.includes('--help'))return {renderedAgent:`Usage: ./osgk ${id} ${op}${operations[op].options.map(x=>` [${x} <value>]`).join('')} [--json]\n${op === 'establish' ? 'Accepted modes: governed, operate, direct, read-only (case-insensitive). GOVERNED requires --target, --entry and --provenance; other modes reject frame flags.\n' : ''}`};
  const seen=new Set();
  for(let i=1;i<args.length;i++) {
    const flag=args[i];if(seen.has(flag))throw op==='establish' ? establishmentInputError('establishment-option-duplicate',flag) : Object.assign(new Error('duplicate-agent-action-option'),{code:'duplicate-agent-action-option'});seen.add(flag);
    if(flag==='--json')continue;
    if(!operations[op].options.includes(flag))throw op==='establish' ? establishmentInputError('establishment-option-unknown', flag) : Object.assign(new Error('unknown-or-invalid-agent-action-option'),{code:'unknown-or-invalid-agent-action-option'});
    if(!args[i+1]||args[i+1].startsWith('--'))throw op==='establish' ? establishmentInputError('establishment-option-value-required',flag) : Object.assign(new Error('unknown-or-invalid-agent-action-option'),{code:'unknown-or-invalid-agent-action-option'});
    i++;
  }
  if(!handlers.has(id))throw Error('agent-action-handler-missing');return handlers.get(id)(args);
}
export async function readStructuredInput({args,name,stdin=process.stdin,readFile:reader=readFile,onConsumed=null}) {
  const index=args.indexOf(name);let raw,source;
  if(index>=0&&args[index+1]&&args[index+1]!=='-'){source=args[index+1];raw=await reader(source,'utf8');}
  else {source='stdin';raw='';for await(const chunk of stdin)raw+=chunk;}
  if(!raw.trim())throw Object.assign(new Error('missing-'+name.slice(2)),{code:'missing-'+name.slice(2)});
  if(onConsumed)await onConsumed({source,raw});
  let value;try{value=JSON.parse(raw);}catch{throw Object.assign(new Error('invalid-'+name.slice(2)+'-json'),{code:'invalid-'+name.slice(2)+'-json'});}return {source,raw,value};
}
export function renderAgentCliResult(value) {return value.renderedAgent??(value.rendered?value.rendered+'\n':JSON.stringify(value,null,2)+'\n');}
export function writeAgentCliSuccess(value,stream=process.stdout) {
  if(value.kind&&process.env.OSGK_PI_ACTION_CONTEXT)stream.write(JSON.stringify({schema:'osgk-action-transport/v1',invocation:value.invocation??null,...(value.invocation?{}:{result:Object.fromEntries(Object.entries(value).filter(([k])=>!['renderedAgent','presentation','invocation'].includes(k)))}),presentation:value.presentation,renderedAgent:renderAgentCliResult(value)})+'\n');
  else stream.write(renderAgentCliResult(value));
}
export function writeCliSuccess(value,stream=process.stdout) {
  if(value.kind&&process.env.OSGK_PI_ACTION_CONTEXT)return writeAgentCliSuccess(value,stream);
  stream.write(JSON.stringify(value,null,2)+'\n');
}
export function writeCliFailure(error,stream=process.stderr){stream.write(JSON.stringify(commandFailure(error))+'\n');}
export async function writeActionCliFailure(error,root,id,stream=process.stderr) {
  const failure=error.failure??commandFailure(error);
  if(error.invocation&&process.env.OSGK_PI_ACTION_CONTEXT)stream.write(JSON.stringify({schema:'osgk-action-transport/v1',invocation:error.invocation,failure,renderedAgent:JSON.stringify(failure,null,2)+'\n'})+'\n');
  else stream.write(JSON.stringify(failure)+'\n');
}


// Typed argv only: never interpret shell syntax or maintain a second state schema.
export function frameInputFromArgs(args) {
  const allowed = new Set(['--mode', '--target', '--entry', '--provenance', '--roadmap']);
  const values = new Map();
  const refuse = (code, option, value = null) => { throw establishmentInputError(code, option, value); };
  for (let i = 1; i < args.length; i++) {
    const option = args[i];
    if (option === '--json') continue;
    if (!allowed.has(option)) refuse('establishment-option-unknown', option.slice(0, 80));
    if (values.has(option)) refuse('establishment-option-duplicate', option);
    const value = args[++i];
    if (typeof value !== 'string' || !value.trim() || value.startsWith('--')) refuse('establishment-option-value-required', option);
    values.set(option, value);
  }
  if (!values.has('--mode')) refuse('establishment-mode-required', '--mode');
  const mode = values.get('--mode').toLowerCase();
  if (!['governed', 'operate', 'direct', 'read-only'].includes(mode)) refuse('establishment-mode-invalid', '--mode', values.get('--mode'));
  let input = {workingMode: mode};
  if (mode !== 'governed') {
    if ([...values.keys()].some(option => option !== '--mode')) refuse('establishment-frame-arguments-forbidden', [...values.keys()].find(option => option !== '--mode'));
  } else {
    for (const option of ['--target', '--entry', '--provenance']) {
      if (!values.has(option)) refuse('establishment-governed-argument-required', option);
    }
    input.frame = {
      target: {kind: (() => { try { return targetKindForEntry(values.get('--entry')); } catch (error) { if (error.code !== 'establishment-entry-invalid') throw error; throw establishmentInputError(error.code, '--entry', values.get('--entry')); } })(), identity: values.get('--target'),
        ...(values.has('--roadmap') ? {roadmap: values.get('--roadmap')} : {})},
      authority: {authorizedEntry: values.get('--entry'), provenance: [values.get('--provenance')]},
    };
  }
  if (Buffer.byteLength(JSON.stringify(input)) > 64 * 1024) refuse('action-entry-too-large');
  return input;
}
