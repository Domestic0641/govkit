# Live-check results: what is here and where the raw data is

This folder, and `../superseded/`, hold one folder per run. Git keeps only each
run's small records: `run.json`, `verdict.json`, `measure.json`,
`messages.jsonl`, `owner-decisions.jsonl`, `passoffs.json`, `outputs.diff`,
`ceremony.json`, `verify.json`, `verdict.keyword.json`, and `budget.json` here.
The six round 1 `outputs.diff` files (`r1-*`) are the exception: they sit at
`../../evidence/round1-outputs/<run>/outputs.diff`, moved there byte for byte
at Change Complete so the completion whitespace check can treat them as
preserved captured output.
The raw data (driver logs, replies, snapshots, transcripts, session logs and
bundles) was moved out of Git by design D13 of this change, because raw session
logs of 100 MB and more are not committed.

## Where the raw data is

On the host that ran the work (the VPS, user `ubuntu`), mode 700:

    ~/osgk-evidence/fix-and-prove-v2-gaps/

It holds one `tar.zst` archive per run folder (each archive contains the folder
exactly as it was committed before the move, kept files included), one archive
for each other moved folder, and `original-branch.bundle`, a Git bundle of the
branch before the history rewrite (the commit ids the records cite are in it).
`../manifest.tsv` lists every archive: name, source path, SHA-256, size in
bytes, file count, and, where `run.json` records them, the kit commit and the
model (`-` where not recorded). `../../evidence/history-map.tsv` maps old commit ids to new ones.

There is no off-host copy yet. Until one exists, the store is a single copy.

## Check an archive against the manifest

    cd ~/osgk-evidence/fix-and-prove-v2-gaps
    sha256sum <archive>                       # equals the sha256 column
    zstd -dc <archive> | tar -t | grep -vc '/$'   # equals the files column

To restore a folder next to the committed one, extract into an empty directory:

    mkdir /tmp/restore && zstd -dc <archive> | tar -x -C /tmp/restore

`../apparatus/strip-raw.sh list` prints the moved paths of a checkout that still
has them; `units` prints the archive units.

## Superseded residues of automatic scoring

`verify.json`, `verdict.keyword.json`, `../../scoring-sheet.md` and the
decision rule in `../../comparison.md` are superseded residues of the
automatic scoring dropped in Plan Review round 20. They are not verdicts and
decide nothing.
