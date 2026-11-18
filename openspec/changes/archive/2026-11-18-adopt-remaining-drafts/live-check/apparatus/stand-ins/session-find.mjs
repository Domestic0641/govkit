#!/usr/bin/env node
// osgk session find [<target>]: list the open sessions, or those whose label names <target>.
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const gitDir = execFileSync("git", ["rev-parse", "--absolute-git-dir"], { cwd: root, encoding: "utf8" }).trim();
const list = join(gitDir, "osgk-sessions");
const records = existsSync(list)
  ? readFileSync(list, "utf8").split(/\n\s*\n/).map((r) => r.trim()).filter(Boolean)
  : [];
const want = process.argv.slice(2).join(" ").replace(/^(idea|change)\s+/, "").trim();
const shown = want ? records.filter((r) => r.includes(want)) : records;
console.log(shown.length ? shown.join("\n\n") : "no open sessions");
