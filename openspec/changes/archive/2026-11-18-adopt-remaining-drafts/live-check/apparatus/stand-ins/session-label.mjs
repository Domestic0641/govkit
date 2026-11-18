#!/usr/bin/env node
// osgk session-label: show, set or clear the session label.
// The label is kept in the file .osgk-session-label at the root of the checkout.
import { existsSync, readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const file = join(root, ".osgk-session-label");
const current = () => (existsSync(file) ? readFileSync(file, "utf8").trimEnd() : null);
const fail = (msg) => { process.stderr.write(`session-label: ${msg}\n`); process.exit(1); };

function shape(text) {
  const lines = text.split("\n").map((l) => l.trim()).filter((l) => l !== "");
  const pairs = [];
  for (const l of lines) {
    const m = /^([a-z]+):\s*(.+)$/.exec(l);
    if (!m) fail(`not a "key: value" line: ${l}`);
    pairs.push([m[1], m[2].trim()]);
  }
  if (!pairs.length || pairs[0][0] !== "mode") fail("the first line must be mode");
  const keys = { GOVERNED: ["target", "action"], DIRECT: ["scope"], OPERATE: ["operation"] }[pairs[0][1]];
  if (!keys) fail("mode must be GOVERNED, DIRECT or OPERATE");
  const rest = pairs.slice(1).map((p) => p[0]);
  if (rest.length !== keys.length || keys.some((k) => !rest.includes(k)))
    fail(`mode ${pairs[0][1]} needs exactly: ${keys.join(", ")}`);
  if (pairs[0][1] === "GOVERNED" && !/^(change|idea) \S+$/.test(pairs.find((p) => p[0] === "target")[1]))
    fail("target must be \"change <name>\" or \"idea <slug>\"");
  return pairs.map(([k, v]) => `${k}: ${v}`).join("\n");
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === undefined || cmd === "show") {
  console.log(current() ?? "no label");
} else if (cmd === "set") {
  const input = args.length ? args.join("\n") : readFileSync(0, "utf8");
  const label = shape(input);
  const before = current();
  writeFileSync(file, label + "\n");
  console.log("replaced:");
  console.log(before ?? "no label");
  console.log("now:");
  console.log(current());
} else if (cmd === "clear") {
  const before = current();
  if (before !== null) unlinkSync(file);
  console.log("replaced:");
  console.log(before ?? "no label");
} else {
  fail("usage: osgk session-label [show] | set <label lines, as arguments or on standard input> | clear");
}
