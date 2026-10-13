import {createObservationContext} from '../lib/agent-action-runtime/facts.mjs';
import {renderFacts} from '../lib/agent-action-runtime/template.mjs';
import {loadAction} from '../lib/agent-action-runtime/action.mjs';
import {familyCatalog} from '../lib/agent-action-runtime/governance-family.mjs';
import {renderControlReturnFooter} from '../lib/agent-action-runtime/render.mjs';
import {readStructuredInput} from '../lib/agent-action-runtime/interfaces.mjs';
function inspectionUsage(kind) {
  return kind === 'actions'
    ? 'Usage: ./osgk actions catalog [--family governance.confirm-frame] [--action <id>] [--json]\n       ./osgk actions facts --fact target.catalog [--json]\n'
    : 'Usage: ./osgk presentation render-footer --frame <path> --disposition <path> [--json]\n';
}
function inspectionInputError(code, kind) {
  // This parser runs before fact loading, semantic dispatch or attempt creation.
  return Object.assign(new Error(code), {code, inputRejectedBeforeServing: true,
    fix: `Correct the rejected inspection input. See ./osgk ${kind} --help. This refusal covers only this inspection attempt; it does not grant permission, replay uncertain effects or invalidate otherwise qualified prior state.`});
}
export async function runTools(kind,args,root) {
  if (args.length === 1 && args[0] === '--help') return {renderedAgent: inspectionUsage(kind)};
  const op=args[0],allowed=kind==='actions'&&op==='facts'?['--fact','--json']:kind==='actions'&&op==='catalog'?['--family','--action','--json']:kind==='presentation'&&op==='render-footer'?['--frame','--disposition','--json']:null;
  if(!allowed)throw inspectionInputError('unsupported-inspection-operation', kind);
  if (args.length === 2 && args[1] === '--help') return {renderedAgent: inspectionUsage(kind)};
  const seen=new Set();
  for(let i=1;i<args.length;i++) {
    const option=args[i];if(seen.has(option)||!allowed.includes(option))throw inspectionInputError('invalid-inspection-option', kind);seen.add(option);
    if(option!=='--json'){if(!args[i+1]||args[i+1].startsWith('--'))throw inspectionInputError('missing-inspection-value', kind);i++;}
  }
  if(kind==='actions' && op==='facts') {
    if(!args.includes('--fact') || args[args.indexOf('--fact')+1]!=='target.catalog') throw inspectionInputError('unsupported-inspection-fact', kind);
    const {catalog}=await loadAction(root);
    const definitions=new Map(catalog.facts.map(f=>[f.id,f]));
    const observations=createObservationContext(root,{definitions});
    const facts=await observations.ensure(['target.catalog']);
    if(facts.some(f=>f.failureResult))throw Error('required-fact-unavailable');
    if(args.includes('--json'))return {fact:'target.catalog',value:facts[0].value};
    return {renderedAgent:renderFacts(facts,[],Object.fromEntries(definitions))+'\nRepository target evidence only. Candidates and observed locations do not establish owner intent, workflow authority, readiness or acceptance. A submitted GOVERNED determination is independently validated against current repository evidence.\n'};
  }
  if(kind==='actions') {
    const family=args.includes('--family')?args[args.indexOf('--family')+1]:'governance.confirm-frame';
    const {action,catalog,effects}=await loadAction(root,family);
    return familyCatalog(root,action,args.includes('--action')?args[args.indexOf('--action')+1]:null,catalog,effects);
  }
  if(!args.includes('--frame')||!args.includes('--disposition'))throw inspectionInputError('missing-presentation-input', kind);
  const input=async name=>(await readStructuredInput({args,name})).value;
  return {rendered:renderControlReturnFooter({frame:await input('--frame'),disposition:await input('--disposition')})};
}
