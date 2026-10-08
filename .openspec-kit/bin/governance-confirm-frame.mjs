#!/usr/bin/env node
import {runConfirmFrame} from '../config/agent-actions/governance/command.mjs';
import {frameInputFromArgs} from '../lib/agent-action-runtime/interfaces.mjs';
export function run(args,root=process.cwd()) {
  const input = args[0] === 'establish' ? frameInputFromArgs(args) : null;
  return runConfirmFrame(args,root,async () => input);
}
