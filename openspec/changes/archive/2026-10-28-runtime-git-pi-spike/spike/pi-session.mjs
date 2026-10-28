#!/usr/bin/env node
// B3 spike: create a parent and child Pi session with Pi 1.2.0's SDK, and
// resolve a commit's session trailers to the exact session entry (design D3).
// No model is called and no agent session is started.
//
// Usage:
//   node pi-session.mjs create <cwd>
//   node pi-session.mjs lookup <repo> <commit>

import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

// The globally installed Pi package, imported by absolute path so nothing is installed.
const PI = '/home/ubuntu/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent';
const { SessionManager } = await import(join(PI, 'dist/core/session-manager.js'));
const SESSIONS_ROOT = join(homedir(), '.pi', 'agent', 'sessions');

const FIRST_MESSAGE = 'B3 spike child session: first owner message for idea runtime-git-pi-spike.';

function create(cwd) {
  const parent = SessionManager.create(cwd);
  // A session file is first written when it holds a user or assistant message.
  parent.appendMessage({ role: 'user', content: 'B3 spike parent session', timestamp: Date.now() });

  const child = SessionManager.create(cwd, undefined, { parentSession: parent.getSessionFile() });
  const metaEntryId = child.appendCustomEntry('osgk.session-meta', {
    target: 'idea/runtime-git-pi-spike',
    action: 'idea.intent',
    parentSession: parent.getSessionId(),
  });
  const firstMessageEntryId = child.appendMessage({ role: 'user', content: FIRST_MESSAGE, timestamp: Date.now() });

  console.log(JSON.stringify({
    parent: { id: parent.getSessionId(), file: parent.getSessionFile() },
    child: { id: child.getSessionId(), file: child.getSessionFile(), metaEntryId, firstMessageEntryId },
  }, null, 2));
}

function trailer(repo, commit, key) {
  return execFileSync('git', ['-C', repo, 'log', '-1', `--format=%(trailers:key=${key},valueonly)`, commit],
    { encoding: 'utf8' }).trim();
}

// Find a session file from its id alone: list file names in every session
// folder (the trailers carry no cwd), then confirm the header id.
function findSessionFile(sessionId) {
  const suffix = `_${sessionId}.jsonl`;
  const folders = readdirSync(SESSIONS_ROOT, { withFileTypes: true }).filter((d) => d.isDirectory());
  const matches = [];
  for (const folder of folders) {
    for (const name of readdirSync(join(SESSIONS_ROOT, folder.name))) {
      if (name.endsWith(suffix)) matches.push(join(SESSIONS_ROOT, folder.name, name));
    }
  }
  const confirmed = matches.filter((file) => {
    const header = JSON.parse(readFileSync(file, 'utf8').split('\n', 1)[0]);
    return header.type === 'session' && header.id === sessionId;
  });
  return { file: confirmed.length === 1 ? confirmed[0] : undefined, foldersListed: folders.length, matches };
}

function lookup(repo, commit) {
  const sessionId = trailer(repo, commit, 'Osgk-Session');
  const entryId = trailer(repo, commit, 'Osgk-Session-Entry');
  if (!sessionId || !entryId) fail(`commit ${commit} has no Osgk-Session or Osgk-Session-Entry trailer`);

  const { file, foldersListed, matches } = findSessionFile(sessionId);
  if (!file) fail(`session ${sessionId}: ${matches.length} matching files (need exactly one)`);

  const entry = SessionManager.open(file).getEntry(entryId);
  if (!entry) fail(`entry ${entryId} not found in ${file}`);

  console.log(JSON.stringify({
    commit, sessionId, entryId, foldersListed, file,
    entry: { id: entry.id, type: entry.type, role: entry.message?.role, content: entry.message?.content },
  }, null, 2));
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

const [command, ...rest] = process.argv.slice(2);
if (command === 'create' && rest.length === 1) create(rest[0]);
else if (command === 'lookup' && rest.length === 2) lookup(rest[0], rest[1]);
else fail('usage: pi-session.mjs create <cwd> | lookup <repo> <commit>');
