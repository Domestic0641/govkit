#!/usr/bin/env python3
"""Project retained sanitized session archives into byte-identical JSONL turn files."""

import argparse
import collections
import gzip
import hashlib
import json
import re
from pathlib import Path

MAX_FILE_BYTES = 48 * 1024
CALL_TYPES = {"custom_tool_call", "function_call"}
OUTPUT_TYPES = {"custom_tool_call_output", "function_call_output"}


def sha(data):
    return hashlib.sha256(data).hexdigest()


def row_type(row):
    payload = row.get("payload")
    if row.get("type") == "response_item" and isinstance(payload, dict):
        return payload.get("type")
    return row.get("type")


def call_id(row):
    payload = row.get("payload") if row.get("type") == "response_item" else row
    return payload.get("call_id") if isinstance(payload, dict) else None


def project(archive):
    compressed = archive.read_bytes()
    stream = gzip.decompress(compressed)
    decoded = stream.decode("utf-8", errors="strict")
    if not decoded.endswith("\n"):
        raise ValueError(f"missing final newline: {archive}")
    lines = stream.splitlines(keepends=True)
    rows = [json.loads(line) for line in lines]
    for row in rows:
        payload = row.get("payload", row)
        if row.get("type") in {"message", "response_item"} and isinstance(payload, dict) and payload.get("type", "message") == "message" and payload.get("role") in {"system", "developer"}:
            raise ValueError(f"private instruction row remains in archive: {archive}")
        if row.get("type") == "event_msg" and isinstance(payload, dict) and payload.get("type") == "thread_settings_applied":
            raise ValueError(f"private runtime settings remain in archive: {archive}")
    for pattern in (rb"/home/ubuntu/", rb"\bwks_[a-z0-9]+\b", rb"\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b", rb"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----", rb"(?:sk-[A-Za-z0-9]{20,}|gh[pousr]_[A-Za-z0-9]{20,})"):
        if re.search(pattern, stream):
            raise ValueError(f"unsanitized identifier or credential remains in archive: {archive}")
    ordinals = [r.get("sourceOrdinal", r.get("ordinal")) for r in rows]
    if not all(isinstance(x, int) for x in ordinals) or any(a >= b for a, b in zip(ordinals, ordinals[1:])):
        raise ValueError(f"source ordinals not strictly ordered: {archive}")
    has_task_starts = any(r.get("type") == "event_msg" and r.get("payload", {}).get("type") == "task_started" for r in rows)
    turns = []
    for line, row, ordinal in zip(lines, rows, ordinals):
        start = (row.get("type") == "event_msg" and row.get("payload", {}).get("type") == "task_started") if has_task_starts else (row.get("type") == "message" and row.get("role") == "user")
        if start and turns and turns[-1]:
            turns.append([])
        if not turns:
            turns.append([])
        turns[-1].append((line, row, ordinal))
    if not turns:
        raise ValueError(f"empty archive: {archive}")
    out_dir = archive.with_suffix("").with_suffix("").with_name(archive.name.removesuffix(".jsonl.gz") + ".turns")
    out_dir.mkdir(exist_ok=True)
    files = []
    all_calls = []
    all_outputs = []
    for turn_number, turn in enumerate(turns, 1):
        parts = []
        for item in turn:
            if len(item[0]) > MAX_FILE_BYTES:
                raise ValueError(f"single JSONL row exceeds retrieval cap: {archive}")
            if not parts or sum(len(x[0]) for x in parts[-1]) + len(item[0]) > MAX_FILE_BYTES:
                parts.append([])
            parts[-1].append(item)
        for part_number, part in enumerate(parts, 1):
            name = f"turn-{turn_number:02d}.jsonl" if len(parts) == 1 else f"turn-{turn_number:02d}-part-{part_number:02d}.jsonl"
            path = out_dir / name
            data = b"".join(x[0] for x in part)
            data.decode("utf-8", errors="strict")
            for line in data.splitlines():
                json.loads(line)
            path.write_bytes(data)
            calls = [call_id(x[1]) for x in part if row_type(x[1]) in CALL_TYPES]
            outputs = [call_id(x[1]) for x in part if row_type(x[1]) in OUTPUT_TYPES]
            all_calls.extend(calls)
            all_outputs.extend(outputs)
            files.append({
                "path": str(path.relative_to(archive.parent)),
                "sha256": sha(data),
                "bytes": len(data),
                "turn": turn_number,
                "part": part_number,
                "sourceOrdinalFirst": part[0][2],
                "sourceOrdinalLast": part[-1][2],
                "rows": len(part),
                "toolCalls": len(calls),
                "toolOutputs": len(outputs),
            })
    joined = b"".join((archive.parent / f["path"]).read_bytes() for f in files)
    if joined != stream or gzip.decompress(compressed) != joined:
        raise ValueError(f"byte identity failed: {archive}")
    call_counts = collections.Counter(x for x in all_calls if x)
    output_counts = collections.Counter(x for x in all_outputs if x)
    if all_calls and (not all(all_calls) or not all(all_outputs)):
        raise ValueError(f"missing call IDs: {archive}")
    if any(output_counts[k] > call_counts[k] for k in output_counts):
        raise ValueError(f"unmatched tool output: {archive}")
    pending = collections.Counter()
    for row in rows:
        kind = row_type(row)
        if kind in CALL_TYPES:
            pending[call_id(row)] += 1
        elif kind in OUTPUT_TYPES:
            identifier = call_id(row)
            if pending[identifier] < 1:
                raise ValueError(f"tool output precedes or lacks its call: {archive}")
            pending[identifier] -= 1
    manifest = {
        "schema": "osgk-sanitized-turn-projection/v1",
        "archive": {"path": archive.name, "sha256": sha(compressed), "bytes": len(compressed)},
        "sanitizedStream": {"sha256": sha(stream), "bytes": len(stream), "rows": len(rows), "sourceOrdinalFirst": ordinals[0], "sourceOrdinalLast": ordinals[-1], "toolCalls": len(all_calls), "toolOutputs": len(all_outputs), "unpairedCalls": sum((call_counts - output_counts).values())},
        "turnBoundary": "task_started" if has_task_starts else "user message",
        "maximumFileBytes": MAX_FILE_BYTES,
        "files": files,
        "verified": {"utf8Jsonl": True, "strictlyAscendingSourceOrdinals": True, "callOutputIdsPairedExceptRecordedUnpairedCalls": True, "concatenatedFilesEqualSanitizedStream": True, "decompressedArchiveEqualsSanitizedStream": True},
    }
    manifest_path = archive.parent / (archive.name.removesuffix(".jsonl.gz") + ".turns.manifest.json")
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    index = [f"# {archive.name} turn files", "", "Primary evidence is the linked sanitized JSONL, in listed order. The [manifest](../" + manifest_path.name + ") records each file's hash, source ordinals, rows, and tool counts. The [gzip archive](../" + archive.name + ") contains the same sanitized bytes.", "", "| Turn file | Source ordinals | Rows | Calls / outputs |", "| --- | --- | ---: | ---: |"]
    for item in files:
        name = Path(item["path"]).name
        index.append(f'| [{name}]({name}) | {item["sourceOrdinalFirst"]}–{item["sourceOrdinalLast"]} | {item["rows"]} | {item["toolCalls"]} / {item["toolOutputs"]} |')
    (out_dir / "README.md").write_text("\n".join(index) + "\n", encoding="utf-8")
    print(f"{archive}: {len(turns)} turns, {len(files)} files, {len(rows)} rows, {len(stream)} bytes, {len(all_calls)}/{len(all_outputs)} calls/outputs")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archives", nargs="+", type=Path)
    args = parser.parse_args()
    for archive in args.archives:
        project(archive)


if __name__ == "__main__":
    main()
