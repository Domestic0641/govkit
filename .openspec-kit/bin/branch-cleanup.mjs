#!/usr/bin/env node
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {CLEANUP_HELP,parseCleanupArgs,cleanupResult,cleanupBranches} from '../lib/branch-cleanup.mjs';
export async function runCleanupCli(args,root){
  if(args.length===1&&args[0]==='--help'){process.stdout.write(CLEANUP_HELP);return;}
  let result;try{result=await cleanupBranches(parseCleanupArgs(args,root));}catch(error){result=cleanupResult({},error.message);}
  if(args.includes('--json'))process.stdout.write(JSON.stringify({result},null,2)+'\n');
  else {process.stdout.write(`${result.status}: ${result.reason??'cleanup assessed'}\n`);for(const c of result.candidates)process.stdout.write(`${c.branch}: local ${c.local}, remote ${c.remote} — ${c.reason}\n`);if(result.localDefault)process.stdout.write(`local default: ${result.localDefault.status} — ${result.localDefault.reason}\n`);}
  if(['stopped','partial'].includes(result.status))process.exitCode=1;return result;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await runCleanupCli(process.argv.slice(2),process.cwd());
