#!/usr/bin/env node
import { loadAction } from '../lib/agent-action-runtime/action.mjs';
import { familyCatalog } from '../lib/agent-action-runtime/governance-family.mjs';
import {readFile} from 'node:fs/promises';
import process from 'node:process';
import {runWorking} from '../lib/agent-action-runtime/working-confirm.mjs';
import {readStructuredInput,writeCliSuccess,writeAgentCliSuccess,writeActionCliFailure,frameActionContract} from '../lib/agent-action-runtime/interfaces.mjs';
export async function run(args=process.argv.slice(2),root=process.cwd()) {
 const operation=args[0]??'retrieve';
 if(operation==='catalog') { const {action,catalog}=await loadAction(root); const index=args.indexOf('--action'); return familyCatalog(root,action,index<0?null:args[index+1],catalog); }
 const input=async name=>(await readStructuredInput({args,name,readFile})).value;
 if(operation==='render-header') return {rendered:frameActionContract.render.confirmation({result:await input('--result')})};
 if(operation==='render-footer') return {rendered:frameActionContract.render.controlReturn({frame:await input('--frame'),disposition:await input('--disposition')})};
 return runWorking(args,root,input);
}
if(process.argv[1]?.endsWith('governance-confirm-frame.mjs'))run().then(output=>process.argv.includes('--json')?writeCliSuccess(output):writeAgentCliSuccess(output)).catch(async error=>{await writeActionCliFailure(error,process.cwd(),'governance.confirm-frame');process.exitCode=1;});
