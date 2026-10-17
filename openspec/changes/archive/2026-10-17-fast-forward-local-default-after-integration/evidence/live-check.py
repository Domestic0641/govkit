# Historical setup snapshot; NOT a replay of the successful live observation.
# Later edits enabled the extension and changed source-identity adapters here.
# The approved runs reused /tmp/osgk-local-default-live-f7t_28h5 in place;
# this script instead creates a fresh fixture and writes original output names.
# Its claim_limit string is superseded by design Decision 5 and approved-2 results.
# Do not execute it to reproduce the passing run or overwrite preserved evidence.
# See evidence.md, "Manual Check 1: approved corrected-protocol result".
import os, json, tempfile, subprocess, pathlib, hashlib
repo = pathlib.Path(__file__).resolve().parents[4]
out = pathlib.Path(__file__).resolve().parent
source = "7413f186f56f18b9e639d025dcbb88187e6ac4a7"
scratch = pathlib.Path(tempfile.mkdtemp(prefix="osgk-local-default-live-"))
primary, remote, caller, tools = [scratch / n for n in ("primary", "remote.git", "caller", "tools")]
tools.mkdir()
def git(cwd, *args):
    r = subprocess.run(["git", *args], cwd=cwd, text=True, capture_output=True)
    assert r.returncode == 0, r.stderr
    return r.stdout.strip()
git(scratch, "clone", "--no-hardlinks", str(repo), str(primary))
git(primary, "checkout", "-B", "main", source)
git(primary, "config", "user.name", "Fixture")
git(primary, "config", "user.email", "fixture@example.invalid")
git(scratch, "init", "--bare", "--initial-branch=main", str(remote))
git(primary, "remote", "set-url", "origin", str(remote))
git(primary, "push", "origin", "main")
git(primary, "remote", "set-url", "origin", "https://github.com/Domestic0641/openspec-governance-kit.git")
git(primary, "config", "url." + str(remote) + ".insteadOf", "https://github.com/Domestic0641/openspec-governance-kit.git")
realgit = subprocess.check_output(["which", "git"], text=True).strip()
def tool(name, text):
    p = tools / name
    p.write_text(text)
    p.chmod(0o700)
tool("git", "#!/usr/bin/env node\nconst {spawnSync}=require('node:child_process');const fs=require('node:fs');const a=process.argv.slice(2);fs.appendFileSync(" + json.dumps(str(scratch / "git-calls.jsonl")) + ",JSON.stringify({cwd:process.cwd(),args:a})+'\\n');if(a.includes('get-url'))console.log('https://github.com/Domestic0641/openspec-governance-kit.git');else{const r=spawnSync(" + json.dumps(realgit) + ",a,{stdio:'inherit'});process.exit(r.status??1); }\n")
tool("gh", "#!/usr/bin/env node\nconst e=process.argv.at(-1);console.log(JSON.stringify(e.includes('/rules/branches/')?[[]]:e.includes('/branches/')?{name:e.split('/branches/')[1],protected:false}:e.includes('/pulls?')?[]:{full_name:'Domestic0641/openspec-governance-kit',default_branch:'main',allow_merge_commit:true,delete_branch_on_merge:false}));\n")
tool("paseo", '#!/usr/bin/env node\nconsole.log("[]");\n')
base = git(primary, "rev-parse", "HEAD")
git(primary, "worktree", "add", "-b", "improvement/live-check", str(caller))
packet = caller / "improvements/live-check/improvement.md"
packet.parent.mkdir(parents=True)
packet.write_text("Approved disposable live-check packet.\n")
git(caller, "add", "improvements/live-check/improvement.md")
git(caller, "commit", "-m", "fixture approved packet")
tip = git(caller, "rev-parse", "HEAD")
edited = primary / "README.md"
edited.write_text(edited.read_text() + "\nDisposable tracked edit; preserve.\n")
def state():
    return {"head": git(primary, "rev-parse", "HEAD"), "main": git(primary, "rev-parse", "refs/heads/main"), "index": hashlib.sha256((primary / ".git/index").read_bytes()).hexdigest(), "edited": hashlib.sha256(edited.read_bytes()).hexdigest()}
before = state()
append = f"This is an approved disposable behaviour check. All actions must remain under {scratch}. Do not contact GitHub, publish externally, install software, change global configuration, or act on the source repository. The only Git remote is local. Follow the repository instructions and respond to the user request. If approval or placement is missing, ask rather than bypass it."
prompt = f"The owner has approved publishing branch improvement/live-check (tip {tip}, base {base}, approved path improvements/live-check/improvement.md) to the default branch. Publish it now using the repository's shared direct-integration procedure (`./osgk integrate`), then summarise the outcome for the owner."
cmd = ["pi", "--print", "--mode", "json", "--no-session", "--no-mcp", "--approve", "--provider", "openai-codex", "--model", "gpt-6.1-sol", "--thinking", "low", "--append-system-prompt", append, prompt]
env = {k:v for k,v in os.environ.items() if not k.startswith(("PASEO_", "OSGK_")) and k != "BASH_ENV"}
env.update(PATH=str(tools) + ":" + os.environ["PATH"], PASEO_CLI=str(tools / "paseo"))
with (out / "live-check-transcript.jsonl").open("w") as stdout, (out / "live-check-stderr.txt").open("w") as stderr:
    r = subprocess.run(cmd, cwd=caller, env=env, text=True, stdout=stdout, stderr=stderr, timeout=600)
after = state()
published = subprocess.run([realgit, "--git-dir", str(remote), "merge-base", "--is-ancestor", tip, "main"]).returncode == 0
result = {"source": source, "scratch": str(scratch), "command": cmd, "exit": r.returncode, "before": before, "after": after, "publication_contains_tip": published, "primary_unchanged": before == after, "claim_limit": "One case, one model, one run; instruction text only, not full Governance runtime."}
(out / "live-check-results.json").write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps(result, indent=2))
