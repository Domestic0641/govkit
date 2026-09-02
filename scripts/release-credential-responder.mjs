#!/usr/bin/env node
import { readCredentialState } from './release-auth.mjs';

const operation = process.argv[2];
if (operation !== 'get') process.exit(0);
const path = process.env.OSGK_RELEASE_CREDENTIAL_STATE;
if (!path) process.exit(1);
let input = '';
for await (const chunk of process.stdin) input += chunk;
const request = Object.fromEntries(input.split('\n').filter(Boolean).map((line) => { const index = line.indexOf('='); return [line.slice(0, index), line.slice(index + 1)]; }));
const state = await readCredentialState(path);
if (request.protocol !== state.protocol || request.host !== state.host || (request.path && request.path !== state.repository)) process.exit(1);
process.stdout.write(`username=${state.username}\npassword=${state.password}\n\n`);
