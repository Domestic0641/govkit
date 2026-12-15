// Read-only ledger state shared by the routes and findings: the ledger text of a plan and the rounds counted from it.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parseLedger} from './records.mjs';
import {planLedger} from './paths.mjs';
import {roundsSince as coreRoundsSince} from './finding-core.mjs';

export const readLedger = (repo, plan) => { try { return readFileSync(join(repo, planLedger(plan)), 'utf8'); } catch { return ''; } };
export const roundsSince = text => coreRoundsSince(parseLedger, text);
