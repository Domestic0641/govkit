#!/usr/bin/env node
import {runConfirmFrame} from '../config/agent-actions/governance/command.mjs';
import {readStructuredInput} from '../lib/agent-action-runtime/interfaces.mjs';
export function run(args,root=process.cwd()) {
  return runConfirmFrame(args,root,async name=>(await readStructuredInput({args,name})).value);
}
