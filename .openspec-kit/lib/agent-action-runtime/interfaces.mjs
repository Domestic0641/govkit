import {readFile} from 'node:fs/promises';
import {targetKindForEntry} from './targets.mjs';
import {commandFailure} from '../../config/agent-actions/governance/command.mjs';
export function finiteRegistry(entries,label) {
  const registry=new Map(entries.map(entry=>[entry.id,entry]));if(registry.size!==entries.length||[...registry.keys()].some(id=>typeof id!=='string'||!id))throw Error(label+'-identity-invalid');return registry;
}
export const frameActionContract=Object.freeze({id:'governance.confirm-frame',inputSchema:'osgk-working-state-input/v1',resultSchema:'osgk-working-confirmation-result/v2'});
export const actionRegistry=finiteRegistry([frameActionContract],'action');
export async function dispatchAction(argv,registry,handlers,root=process.cwd()) {
  const [id,...supplied]=argv;
  if(!registry.has(id))throw Object.assign(new Error('unknown-agent-action'),{code:'unknown-agent-action'});
  const args=!supplied.length||supplied[0]==='--json'?['retrieve',...supplied]:supplied;
  const {loadAction}=await import('./action.mjs');const {action}=await loadAction(root,id);
  const operations=action.command.operations,op=args[0];
  if(['help','--help'].includes(op))return {renderedAgent:`Usage: ./osgk ${id} [operation] [options]\nOperations: ${Object.keys(operations).join(', ')}\nInspection: ./osgk actions catalog --json\n`};
  if(!Object.hasOwn(operations,op))throw Object.assign(new Error('unsupported-agent-action-operation'),{code:['reset','snapshot','verify-snapshot','decide'].includes(op)?'obsolete-confirm-frame-operation':'unsupported-agent-action-operation'});
  if(args.includes('--help'))return {renderedAgent:`Usage: ./osgk ${id} ${op}${operations[op].options.map(x=>` [${x} <value>]`).join('')} [--json]\n`};
  const seen=new Set();
  for(let i=1;i<args.length;i++) {
    const flag=args[i];if(seen.has(flag))throw Object.assign(new Error(op==='establish'?'establishment-option-duplicate':'duplicate-agent-action-option'),{code:op==='establish'?'establishment-option-duplicate':'duplicate-agent-action-option'});seen.add(flag);
    if(flag==='--json')continue;
    if(!operations[op].options.includes(flag))throw Object.assign(new Error(op==='establish'?'establishment-option-unknown':'unknown-or-invalid-agent-action-option'),{code:op==='establish'?'establishment-option-unknown':'unknown-or-invalid-agent-action-option'});
    if(!args[i+1]||args[i+1].startsWith('--'))throw Object.assign(new Error(op==='establish'?'establishment-option-value-required':'unknown-or-invalid-agent-action-option'),{code:op==='establish'?'establishment-option-value-required':'unknown-or-invalid-agent-action-option'});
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
  const refuse = (code, option) => {
    throw Object.assign(new Error(option ? `${code}: ${option}` : code), {code});
  };
  for (let i = 1; i < args.length; i++) {
    const option = args[i];
    if (option === '--json') continue;
    if (!allowed.has(option)) refuse('establishment-option-unknown', option);
    if (values.has(option)) refuse('establishment-option-duplicate', option);
    const value = args[++i];
    if (typeof value !== 'string' || !value.trim() || value.startsWith('--')) refuse('establishment-option-value-required', option);
    values.set(option, value);
  }
  if (!values.has('--mode')) refuse('establishment-mode-required');
  const mode = values.get('--mode').toLowerCase();
  if (!['governed', 'operate', 'direct', 'read-only'].includes(mode)) refuse('establishment-mode-invalid', '--mode');
  let input = {workingMode: mode};
  if (mode !== 'governed') {
    if ([...values.keys()].some(option => option !== '--mode')) refuse('establishment-frame-arguments-forbidden');
  } else {
    for (const option of ['--target', '--entry', '--provenance']) {
      if (!values.has(option)) refuse('establishment-governed-argument-required', option);
    }
    input.frame = {
      target: {kind: targetKindForEntry(values.get('--entry')), identity: values.get('--target'),
        ...(values.has('--roadmap') ? {roadmap: values.get('--roadmap')} : {})},
      authority: {authorizedEntry: values.get('--entry'), provenance: [values.get('--provenance')]},
    };
  }
  if (Buffer.byteLength(JSON.stringify(input)) > 64 * 1024) refuse('action-entry-too-large');
  return input;
}
