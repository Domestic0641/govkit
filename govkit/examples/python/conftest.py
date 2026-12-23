"""Guard for everyday tests (copy to tests/everyday/conftest.py), and the times file govkit reads.
A test that starts a process, uses the network or sleeps fails, even when the code swallows the
error. Collecting, loading Dagster and feature tests in the same run are left alone. Waits made
inside C code (for example `threading.Event.wait`) are not seen.
"""

import asyncio
import json
import os
import sys
import time

import pytest

STARTS = {"subprocess.Popen", "os.system", "os.exec", "os.fork", "os.forkpty", "os.posix_spawn", "os.spawn"}
CONNECTS = {"socket.connect", "socket.getaddrinfo", "socket.gethostbyname", "socket.sendto", "socket.sendmsg"}
FIX = "Keep this test in memory (pass a fake in), move it to tests/feature/, or remove it."
state = {"on": False, "seen": []}
times = {}


def refuse(what):
    if not state["on"]:
        return
    message = f"an everyday test may not {what}. {FIX}"
    state["seen"].append(message)
    raise RuntimeError(message)


def audit(event, args):
    if event in STARTS:
        refuse(f"start a process ({event})")
    elif event in CONNECTS:
        refuse(f"use the network ({event})")


def guarded_sleep(real):
    def sleep(delay, *args, **kwargs):
        if delay > 0:
            refuse("sleep")
        return real(delay, *args, **kwargs)

    return sleep


sys.addaudithook(audit)
time.sleep = guarded_sleep(time.sleep)
asyncio.sleep = guarded_sleep(asyncio.sleep)


@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_protocol(item):
    state.update(on=str(item.path).startswith(os.path.dirname(__file__) + os.sep), seen=[])  # pytest calls this for every folder
    yield
    state["on"] = False


@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    report = (yield).get_result()
    if state["seen"]:
        report.outcome, report.longrepr = "failed", "\n".join(dict.fromkeys(state["seen"]))
        state["seen"] = []
        vars(report).pop("wasxfail", None)
    row = times.setdefault(report.nodeid, {"name": item.name, "file": str(item.path), "seconds": 0.0})
    row["seconds"] += report.duration


def pytest_sessionfinish(session):
    out = os.environ.get("GOVKIT_TEST_TIMES")
    if not out:
        return
    files = {}
    for row in times.values():
        at = files.setdefault(row["file"], {"seconds": 0.0, "tests": 0})
        at["seconds"] += row["seconds"]
        at["tests"] += 1
    slowest = sorted(times.values(), key=lambda row: row["seconds"], reverse=True)[:5]
    with open(out, "w", encoding="utf-8") as handle:
        json.dump({"files": files, "slowest": slowest}, handle)
