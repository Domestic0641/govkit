#!/usr/bin/env node
import { createGhApiReader, inspectGitHubRepositoryPolicy } from '../lib/github-repository-policy.mjs';

const args = parse(process.argv.slice(2));
const report = await inspectGitHubRepositoryPolicy({
  repository: args.repository,
  branch: args.branch,
  request: createGhApiReader(),
});
process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
process.exitCode = report.attentionRequired ? 1 : 0;

function parse(values) {
  const result = {};
  const allowed = new Set(['repository', 'branch']);
  for (let index = 0; index < values.length; index += 2) {
    const token = values[index];
    if (!token?.startsWith('--') || index + 1 >= values.length) throw new Error(`Expected --key value, received ${token ?? 'nothing'}`);
    const key = token.slice(2);
    if (!allowed.has(key) || key in result) throw new Error(`Unsupported or duplicate input: ${token}`);
    result[key] = values[index + 1];
  }
  if (!result.repository) throw new Error('--repository OWNER/REPO is required');
  return result;
}
