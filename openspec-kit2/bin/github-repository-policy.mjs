// osgk github-repository-policy (C6 design D2, task 10.1): ported from .openspec-kit/bin/github-repository-policy.mjs. Read-only
// report of a GitHub repository's effective integration policy through `gh api`; the route is direct-eligible, pull-request,
// incompatible or unresolved.
// Usage: node bin/github-repository-policy.mjs --repository <owner/repo> [--branch <name>]
// Exit codes: 0 no attention required; 1 attention required; 2 a usage error.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {createGhApiReader, inspectGitHubRepositoryPolicy} from './lib/github-repository-policy.mjs';

const USAGE = 'usage: node bin/github-repository-policy.mjs --repository <owner/repo> [--branch <name>] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = withContract(asCommand(USAGE, 'node bin/github-repository-policy.mjs'), 'github-repository-policy');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const o = {};
  for (let i = 0; i < argv.length; i += 2) {
    const k = argv[i]?.slice(2);
    if (!['repository', 'branch'].includes(k) || argv[i + 1] === undefined || k in o) { console.error(`unsupported or duplicate input "${argv[i]}"\n${usage}`); process.exit(2); }
    o[k] = argv[i + 1];
  }
  if (!o.repository) { console.error(usage); process.exit(2); }
  let report;
  try { report = inspectGitHubRepositoryPolicy({repository: o.repository, branch: o.branch, request: createGhApiReader({executable: process.env.OSGK_GH ?? 'gh'})}); }
  catch (e) { console.error(e.message); process.exit(2); }
  console.log(JSON.stringify(report, null, 2));
  process.exit(report.attentionRequired ? 1 : 0);
}
