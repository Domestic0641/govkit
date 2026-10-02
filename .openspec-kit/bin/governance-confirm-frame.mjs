#!/usr/bin/env node
import {readFile} from 'node:fs/promises';
import process from 'node:process';
import {runWorking} from '../lib/agent-action-runtime/working-confirm.mjs';
import {readStructuredInput,writeCliSuccess,writeAgentCliSuccess,writeActionCliFailure,frameActionContract} from '../lib/agent-action-runtime/interfaces.mjs';
import {validateFrame} from '../lib/agent-action-runtime/contracts.mjs';
export async function run(args=process.argv.slice(2),root=process.cwd()) {
 const operation=args[0]??'retrieve';
 const input=async name=>(await readStructuredInput({args,name,readFile})).value;
 if(operation==='render-header'||operation==='render-footer') {
  const value=await input(operation==='render-header'?'--result':'--frame'); const frame=operation==='render-header'?(value.state?.frame??value.frame):value;validateFrame(frame);
  return {rendered:operation==='render-header'?frameActionContract.render.confirmation({result:{frame}}):frameActionContract.render.controlReturn({frame,disposition:await input('--disposition')})};
 }
 return runWorking(args,root,input);
}
if(process.argv[1]?.endsWith('governance-confirm-frame.mjs'))run().then(output=>process.argv.includes('--json')?writeCliSuccess(output):writeAgentCliSuccess(output)).catch(async error=>{await writeActionCliFailure(error,process.cwd(),'governance.confirm-frame');process.exitCode=1;});
