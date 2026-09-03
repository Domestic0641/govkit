#!/usr/bin/env node
import { createConnection } from 'node:net';

const operation = process.argv[2];
if (operation !== 'get') process.exit(0);
const socketPath = process.env.OSGK_RELEASE_CREDENTIAL_SOCKET;
if (!socketPath) process.exit(1);
let input = '';
for await (const chunk of process.stdin) input += chunk;
const request = Object.fromEntries(input.split('\n').filter(Boolean).map((line) => { const index = line.indexOf('='); return [line.slice(0, index), line.slice(index + 1)]; }));
const response = await new Promise((resolve, reject) => {
  const socket = createConnection(socketPath); let output = '';
  socket.setEncoding('utf8'); socket.on('connect', () => socket.write(`${JSON.stringify({ operation, protocol: request.protocol, host: request.host, path: request.path })}\n`));
  socket.on('data', (chunk) => { output += chunk; }); socket.on('end', () => resolve(output)); socket.on('error', reject);
});
if (!response) process.exit(1);
process.stdout.write(response);
