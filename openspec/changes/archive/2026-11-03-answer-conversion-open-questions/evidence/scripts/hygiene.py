import json, re
sr=open("openspec/changes/answer-conversion-open-questions/drafts/settled-realization.md").read()
L=lambda f: json.load(open(f"openspec/changes/answer-conversion-open-questions/evidence/scripts/{f}.json"))
items=[]
o21=L("ops21"); items += [(f"§1/§2/§3 ops21#{i}", o21[i]["new"]) for i in (0,1,2,3,4,5,6,7,11,12)]
o22=L("ops22"); items += [("§3.3 idea Write rule", o22[0]["new"]), ("§4 idea-ledger Write rule", o22[1]["new"]), ("§5 project.context Definition", o22[2]["new"])]
o31=L("ops31"); items += [("§6 blocked-route Statement", o31[0]["new"]), ("§7 worker Definition", o31[4]["new"]), ("§8 change-ledger Write rule", o31[5]["new"])]
o51=L("ops51"); items += [(f"§3.3a example {o51[i]['file']}", o51[i]["new"]) for i in (0,1,2)]
items += [("§4 template subject line", o51[3]["new"])]
items += [("§8 template Verification body", "The result of verifying this task's result against its task and the proof it names: pass, or what failed and what was reworked. Written in the same run and the same commit as this entry."),
          ("§8 example Verification body", "Pass. The result was checked against task 2 and its proof after the second run at `d8e4f21`: the claim holds within the tested conditions, and the failed first run is preserved as recorded under Result.")]
fm=open("roadmaps/action-framework-conversion/workspace/drafts/frame.md").read(); d=fm[fm.index("## integrate-paths"):]; d=d[d.index("**Definition:**\n")+16:]; items.append(("§9.1 integrate-paths Definition", d.split("\n")[0])); assert d.startswith("Run read-only by")
o41=L("ops41"); items += [("§9.3 R44 Write rule", o41[0]["new"]), ("§10.1 PA33 proposal/design rule", o41[1]["new"]), ("§10.1 PA33 tasks rule", o41[2]["new"]), ("§11.2 open-items Summary", o41[6]["new"])]
for t in ("Every action's one default route to review.dispose, taken when a concrete blocker stops progress.",
          "Read every input from the repository at the observed commit, never from memory; a route carries only what its Information names.",
          "The key: value header the record-header helper writes at the top of every entry."):
    items.append(("§11.2 frame Summary", t))
blk=sr[sr.index("### 11.3 New topics"):sr.index("### 11.4 Mapping rows")]
for topic in re.split(r"\n(?=## )", blk)[1:]:
    name=topic.split("\n")[0]
    summ=topic.split("**Summary:**\n")[1].split("\n\n")[0]
    stmt=topic.split("**Statement:**\n")[1].split("\n\n**Kit source:**")[0]
    items += [(f"§11.3 {name} Summary", summ), (f"§11.3 {name} Statement", stmt)]
pat=re.compile(r"2026-|owner,|A3|PA[0-9]|H[0-9]")
hits=0
for lab,t in items:
    m=pat.findall(t)
    if m: hits+=1; print("HIT", lab, m)
print(f"{len(items)} agent-read NEW strings checked; {hits} with hits")
