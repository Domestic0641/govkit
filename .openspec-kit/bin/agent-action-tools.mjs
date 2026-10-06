import {loadAction} from '../lib/agent-action-runtime/action.mjs';
import {familyCatalog} from '../lib/agent-action-runtime/governance-family.mjs';
import {renderControlReturnFooter} from '../lib/agent-action-runtime/render.mjs';
import {readStructuredInput} from '../lib/agent-action-runtime/interfaces.mjs';
export async function runTools(kind,args,root) {
  const op=args[0],allowed=kind==='actions'&&op==='catalog'?['--family','--action','--json']:kind==='presentation'&&op==='render-footer'?['--frame','--disposition','--json']:null;
  if(!allowed)throw Object.assign(new Error('unsupported-inspection-operation'),{code:'unsupported-inspection-operation'});
  if(args.includes('--help'))return {renderedAgent:kind==='actions'?'Usage: ./osgk actions catalog [--family governance.confirm-frame] [--action <id>] [--json]\n':'Usage: ./osgk presentation render-footer --frame <path> --disposition <path> [--json]\n'};
  const seen=new Set();
  for(let i=1;i<args.length;i++) {
    const option=args[i];if(seen.has(option)||!allowed.includes(option))throw Error('invalid-inspection-option');seen.add(option);
    if(option!=='--json'){if(!args[i+1]||args[i+1].startsWith('--'))throw Error('missing-inspection-value');i++;}
  }
  if(kind==='actions') {
    const family=args.includes('--family')?args[args.indexOf('--family')+1]:'governance.confirm-frame';
    const {action,catalog,effects}=await loadAction(root,family);
    return familyCatalog(root,action,args.includes('--action')?args[args.indexOf('--action')+1]:null,catalog,effects);
  }
  if(!args.includes('--frame')||!args.includes('--disposition'))throw Error('missing-presentation-input');
  const input=async name=>(await readStructuredInput({args,name})).value;
  return {rendered:renderControlReturnFooter({frame:await input('--frame'),disposition:await input('--disposition')})};
}
