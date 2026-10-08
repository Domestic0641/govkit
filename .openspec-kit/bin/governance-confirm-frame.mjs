#!/usr/bin/env node
import {runConfirmFrame} from '../config/agent-actions/governance/command.mjs';
import {frameInputFromArgs} from '../lib/agent-action-runtime/interfaces.mjs';
export function run(args,root=process.cwd()) {
  return runConfirmFrame(args,root,async () => frameInputFromArgs(args));
}
