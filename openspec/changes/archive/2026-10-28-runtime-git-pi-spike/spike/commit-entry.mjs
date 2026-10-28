#!/usr/bin/env node
// B3 spike: append one record entry to a ledger on `refs/heads/ideas` and
// commit it with §7 trailers, using Git plumbing only. The working tree,
// the real index and HEAD are never touched (design D2).
//
// Usage:
//   node commit-entry.mjs --repo <clone> --idea <id> --entry <file>
//     --from <action> --route <route> --decided <id=answer> --to <action>
//     --writes <record/kind> --session <pi session id> --session-entry <pi entry id>
//     [--path <record path>]   (default: ideas/<idea>/idea-ledger.md, provisional)
//
// The entry file's `session:` header line is set to --session before commit.
// Prints the new commit id.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const REF = 'refs/heads/ideas';
const required = ['repo', 'idea', 'entry', 'from', 'route', 'decided', 'to', 'writes', 'session', 'session-entry'];

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 2) {
    if (!argv[i].startsWith('--') || argv[i + 1] === undefined) throw new Error(`bad argument: ${argv[i]}`);
    args[argv[i].slice(2)] = argv[i + 1];
  }
  for (const key of required) if (!args[key]) throw new Error(`missing --${key}`);
  return args;
}

const args = parseArgs(process.argv.slice(2));
const recordPath = args.path ?? `ideas/${args.idea}/idea-ledger.md`;
const scratch = mkdtempSync(join(tmpdir(), 'osgk-b3-commit-'));

function git(gitArgs, { env, input } = {}) {
  return execFileSync('git', ['-C', args.repo, ...gitArgs], {
    encoding: 'utf8',
    env: { ...process.env, ...env },
    input,
    stdio: ['pipe', 'pipe', 'pipe'],
  }).trim();
}

function tryGit(gitArgs) {
  try { return git(gitArgs); } catch { return null; }
}

try {
  // Current tip of `ideas` and the ledger's content there, if any.
  const oldTip = tryGit(['rev-parse', '--verify', '--quiet', REF]);
  const current = oldTip ? tryGit(['cat-file', '-p', `${oldTip}:${recordPath}`]) : null;

  const entry = readFileSync(args.entry, 'utf8')
    .replace(/^session:.*$/m, `session: ${args.session}`)
    .trimEnd();
  const ledger = current
    ? `${current.trimEnd()}\n\n---\n\n${entry}\n`
    : `# Idea ledger · idea ${args.idea} · \`${recordPath}\`\n\n---\n\n${entry}\n`;

  // Blob, then a tree built in a temporary index outside the working tree.
  const blob = git(['hash-object', '-w', '--stdin'], { input: ledger });
  const env = { GIT_INDEX_FILE: join(scratch, 'index') };
  if (oldTip) git(['read-tree', REF], { env });
  git(['update-index', '--add', '--cacheinfo', `100644,${blob},${recordPath}`], { env });
  const tree = git(['write-tree'], { env });

  // §7 subject and trailers, plus the two provisional session trailers.
  const message = [
    `${args.from} → ${args.to}: ${args.route}`,
    '',
    `Osgk-From: ${args.from}`,
    `Osgk-Route: ${args.route}`,
    `Osgk-Decided: ${args.decided}`,
    `Osgk-To: ${args.to}`,
    `Osgk-Target: idea/${args.idea}`,
    `Osgk-Writes: ${args.writes}`,
    `Osgk-Session: ${args.session}`,
    `Osgk-Session-Entry: ${args['session-entry']}`,
    '',
  ].join('\n');
  const messageFile = join(scratch, 'message');
  writeFileSync(messageFile, message);
  const commit = git(['commit-tree', tree, ...(oldTip ? ['-p', oldTip] : []), '-F', messageFile]);

  // Move the branch with the old value as a guard ('' = must not exist yet).
  git(['update-ref', REF, commit, oldTip ?? '']);
  console.log(commit);
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
