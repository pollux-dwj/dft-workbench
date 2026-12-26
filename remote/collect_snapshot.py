#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Read-only HPC snapshot collector for the DSH DFT research bench.

Runs under Python 2.7 and Python 3. Tested on a Slurm cluster with Python 2.7.
Reads stdin (ignored) and writes exactly one JSON document to stdout.
Diagnostics go to stderr. No remote file is created, modified or deleted.

Run on the Windows side:
    Get-Content -Raw -Encoding UTF8 collect_snapshot.py | ssh your-hpc-alias "python -"

or with cmd.exe:
    type collect_snapshot.py | ssh your-hpc-alias "python -"
"""

from __future__ import print_function

import calendar
import getpass
import glob
import json
import math
import os
import re
import signal
import socket
import subprocess
import sys
import time

COLLECTOR_VERSION = "1.0.0"
REMOTE_USER = os.environ.get("DFT_BENCH_REMOTE_USER") or getpass.getuser()
ROOT = os.environ.get("DFT_BENCH_REMOTE_ROOT", "").rstrip("/")
OPS_DIR = os.environ.get("DFT_BENCH_OPS_DIR") or ROOT
STATE_FILE = os.environ.get("DFT_BENCH_STATE_FILE") or (
    os.path.join(ROOT, "ACCELERATION_STATE.json") if ROOT else ""
)
DEFAULT_QUOTA_CAP = 280
TAIL_BYTES = 2500000
FULL_FALLBACK_MAX_BYTES = 12000000

NOW_MS = int(time.time() * 1000)
ERRORS = []
WARNINGS = []


def log(msg):
    try:
        sys.stderr.write("[collect_snapshot] %s\n" % msg)
        sys.stderr.flush()
    except Exception:
        pass


# ---------------------------------------------------------------------------
# time / text helpers
# ---------------------------------------------------------------------------

def parse_slurm_duration(value):
    """'D-HH:MM:SS' / 'HH:MM:SS' / 'MM:SS' -> seconds or None."""
    if value is None:
        return None
    s = str(value).strip()
    if not s or s in ("N/A", "Unknown", "UNLIMITED"):
        return None
    days = 0
    if "-" in s:
        try:
            d, s = s.split("-", 1)
            days = int(d)
        except Exception:
            return None
    parts = s.split(":")
    try:
        nums = [int(float(x)) for x in parts]
    except Exception:
        return None
    if len(nums) == 3:
        h, m, sec = nums
    elif len(nums) == 2:
        h, m, sec = 0, nums[0], nums[1]
    elif len(nums) == 1:
        h, m, sec = 0, 0, nums[0]
    else:
        return None
    return days * 86400 + h * 3600 + m * 60 + sec


def parse_local_iso_ms(value):
    """Parse a cluster-local (CST, UTC+8) 'YYYY-MM-DD[T ]HH:MM[:SS]' -> epoch ms."""
    if not value:
        return None
    s = str(value).strip()
    if s in ("N/A", "Unknown", "None", "(null)"):
        return None
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?", s)
    if not m:
        return None
    y, mo, d, h, mi = [int(x) for x in m.groups()[:5]]
    sec = int(m.group(6) or 0)
    try:
        # cluster local time is CST = UTC+8
        return (calendar.timegm((y, mo, d, h, mi, sec, 0, 0, 0)) - 8 * 3600) * 1000
    except Exception:
        return None


def parse_outcar_date_ms(text):
    """OUTCAR header: 'executed on  LinuxIFC date 2026.12.23  01:23:04' -> ms."""
    if not text:
        return None
    m = re.search(
        r"executed on\s+\S+\s+date\s+(\d{4})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2}):(\d{2})",
        text,
    )
    if not m:
        return None
    y, mo, d, h, mi, sec = [int(x) for x in m.groups()]
    try:
        return (calendar.timegm((y, mo, d, h, mi, sec, 0, 0, 0)) - 8 * 3600) * 1000
    except Exception:
        return None


def ms_to_cst(ms):
    if ms is None:
        return None
    try:
        return time.strftime("%Y-%m-%d %H:%M:%S CST", time.localtime(ms / 1000.0))
    except Exception:
        return None


def read_text(path):
    with open(path, "rb") as fh:
        data = fh.read()
    try:
        return data.decode("utf-8", "replace")
    except Exception:
        return data.decode("latin-1", "replace")


def read_head_text(path, nbytes=8192):
    try:
        with open(path, "rb") as fh:
            data = fh.read(nbytes)
        return data.decode("utf-8", "replace")
    except Exception:
        return ""


def read_tail_text(path, nbytes=TAIL_BYTES):
    """Return (text, truncated, total_bytes)."""
    size = os.path.getsize(path)
    with open(path, "rb") as fh:
        if size > nbytes:
            fh.seek(size - nbytes)
            data = fh.read(nbytes)
            truncated = True
        else:
            data = fh.read()
            truncated = False
    return data.decode("utf-8", "replace"), truncated, size


def file_mtime_ms(path):
    try:
        return int(os.path.getmtime(path) * 1000)
    except Exception:
        return None


def file_size(path):
    try:
        return os.path.getsize(path)
    except Exception:
        return None


def safe_float(value):
    if value is None:
        return None
    try:
        return float(str(value).replace("D", "E").replace("d", "e"))
    except Exception:
        return None


def safe_int(value):
    try:
        return int(value)
    except Exception:
        f = safe_float(value)
        if f is not None and abs(f - round(f)) < 1e-9:
            return int(round(f))
        return None


def short_number(x, nd=5):
    if x is None:
        return None
    try:
        return round(float(x), nd)
    except Exception:
        return None


def first_existing(paths):
    for p in paths:
        if p and os.path.isfile(p):
            return p
    return None


# ---------------------------------------------------------------------------
# subprocess helpers with a simple SIGALRM timeout (Python 2.7 compatible)
# ---------------------------------------------------------------------------

class CmdTimeout(Exception):
    pass


def _alarm_handler(signum, frame):
    raise CmdTimeout("command timed out")


try:
    signal.signal(signal.SIGALRM, _alarm_handler)
except Exception:
    pass


def run_cmd(args, timeout=8):
    """Run argv list, return (rc, stdout, stderr). Raises CmdTimeout."""
    proc = None
    try:
        signal.alarm(int(timeout))
        env = os.environ.copy()
        env["LC_ALL"] = "C"
        env["LANG"] = "C"
        proc = subprocess.Popen(
            args,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            env=env,
        )
        out, err = proc.communicate()
        return proc.returncode, out.decode("utf-8", "replace"), err.decode("utf-8", "replace")
    except CmdTimeout:
        if proc is not None:
            try:
                proc.kill()
                proc.communicate()
            except Exception:
                pass
        raise
    finally:
        try:
            signal.alarm(0)
        except Exception:
            pass


# ---------------------------------------------------------------------------
# cluster commands
# ---------------------------------------------------------------------------

def get_squeue():
    fmt = "%i|%j|%T|%P|%C|%N|%M|%S|%l|%Z"
    rc, out, err = run_cmd(["squeue", "-u", REMOTE_USER, "-h", "-o", fmt], timeout=10)
    if rc != 0:
        raise RuntimeError("squeue rc=%s: %s" % (rc, err.strip()[:200]))
    jobs = []
    for line in out.splitlines():
        if not line.strip():
            continue
        p = line.split("|")
        if len(p) < 10:
            log("unexpected squeue line: %r" % line)
            continue
        jobs.append({
            "jobId": p[0].strip(),
            "name": p[1].strip(),
            "state": p[2].strip(),
            "partition": p[3].strip(),
            "cpus": safe_int(p[4]) or 0,
            "nodes": p[5].strip(),
            "elapsedRaw": p[6].strip(),
            "startRaw": p[7].strip(),
            "limitRaw": p[8].strip(),
            "workdir": p[9].strip(),
        })
    return jobs


def get_scontrol(jobid, timeout=4):
    """Return dict of selected scontrol -o fields; never raise."""
    try:
        rc, out, err = run_cmd(["scontrol", "show", "job", "-o", str(jobid)], timeout=timeout)
        if rc != 0 or not out.strip():
            return {}
        text = out.strip()
        wanted = [
            "JobId", "JobName", "JobState", "Partition", "NumCPUs", "NodeList",
            "NumNodes", "SubmitTime", "StartTime", "EndTime", "TimeLimit",
            "RunTime", "WorkDir", "StdOut", "StdErr", "TRES", "Command",
        ]
        res = {}
        for key in wanted:
            m = re.search(r"(?:^|\s)%s=(\S+)" % re.escape(key), text)
            if m:
                res[key] = m.group(1)
        return res
    except CmdTimeout:
        log("scontrol timeout for job %s" % jobid)
        return {}
    except Exception as exc:
        log("scontrol failed for job %s: %s" % (jobid, exc))
        return {}


def get_sinfo_nodes():
    fmt = "%N|%P|%t|%C|%m|%e|%O|%c|%G"
    try:
        rc, out, err = run_cmd(["sinfo", "-N", "-h", "-o", fmt], timeout=8)
    except Exception as exc:
        ERRORS.append("sinfo nodes failed: %s" % exc)
        return []
    if rc != 0:
        ERRORS.append("sinfo nodes rc=%s: %s" % (rc, err.strip()[:160]))
        return []
    rows = []
    for line in out.splitlines():
        if not line.strip():
            continue
        p = line.split("|")
        if len(p) < 9:
            continue
        rows.append({
            "node": p[0].strip(),
            "partition": p[1].strip().rstrip("*"),
            "state": p[2].strip().rstrip("*"),
            "cpus": p[3].strip(),
            "memTotalMB": safe_float(p[4]),
            "memFreeMB": safe_float(p[5]),
            "load": safe_float(p[6]),
            "cpusPerNode": safe_int(p[7]),
            "gres": (p[8].strip() if p[8].strip() not in ("(null)", "") else None),
        })
    return rows


def get_sinfo_partitions():
    fmt = "%P|%a|%l|%D|%t|%C|%m|%e"
    try:
        rc, out, err = run_cmd(["sinfo", "-h", "-o", fmt], timeout=8)
    except Exception as exc:
        ERRORS.append("sinfo partitions failed: %s" % exc)
        return []
    if rc != 0:
        ERRORS.append("sinfo partitions rc=%s: %s" % (rc, err.strip()[:160]))
        return []
    rows = []
    for line in out.splitlines():
        if not line.strip():
            continue
        p = line.split("|")
        if len(p) < 8:
            continue
        rows.append({
            "name": p[0].strip().rstrip("*"),
            "available": p[1].strip(),
            "timeLimit": p[2].strip(),
            "nodes": safe_int(p[3]) or 0,
            "state": p[4].strip().rstrip("*"),
            "cpus": p[5].strip(),
            "memTotalMB": safe_float(p[6]),
            "memFreeRaw": p[7].strip(),
        })
    return rows


def parse_cpus_tup(s):
    """'A/I/O/T' -> dict."""
    try:
        a, i, o, t = [int(x) for x in str(s).split("/")[:4]]
        return {"alloc": a, "idle": i, "other": o, "total": t}
    except Exception:
        return {"alloc": None, "idle": None, "other": None, "total": None}


# ---------------------------------------------------------------------------
# POSCAR / INCAR / KPOINTS / OSZICAR / OUTCAR parsers
# ---------------------------------------------------------------------------

def parse_poscar(path):
    if not path or not os.path.isfile(path):
        return None
    try:
        lines = read_text(path).splitlines()
    except Exception as exc:
        log("POSCAR read failed %s: %s" % (path, exc))
        return None
    if len(lines) < 8:
        return None
    elements = lines[5].split()
    try:
        counts = [int(float(x)) for x in lines[6].split()]
    except Exception:
        return None
    natoms = sum(counts)
    idx = 7
    selective = False
    if idx < len(lines) and lines[idx].strip()[:1].lower() == "s":
        selective = True
        idx += 1
    if idx < len(lines) and lines[idx].strip()[:1].lower() in ("d", "c", "k"):
        idx += 1
    flags = []
    if selective:
        for k in range(natoms):
            parts = lines[idx + k].split() if (idx + k) < len(lines) else []
            if len(parts) >= 6:
                flags.append(parts[3][:1].upper() == "T")
            elif parts:
                flags.append(parts[0][:1].upper() == "T")
            else:
                flags.append(True)
    else:
        flags = [True] * natoms
    return {
        "elements": elements,
        "counts": counts,
        "natoms": natoms,
        "freeFlags": flags,
        "selectiveDynamics": selective,
    }


def parse_incar(path):
    raw = {}
    if not path or not os.path.isfile(path):
        return raw
    try:
        text = read_text(path)
    except Exception:
        return raw
    for line in text.splitlines():
        s = line.strip()
        if not s or s[0] in "#!":
            continue
        if "=" not in s:
            continue
        k, v = s.split("=", 1)
        key = k.strip().upper()
        val = v.strip()
        # strip simple trailing comments (only when preceded by whitespace + # or !)
        val = re.split(r"\s+[#!]", val, 1)[0].strip()
        if key and val != "":
            raw[key] = val
    return raw


def numify(value):
    if value is None:
        return None
    s = str(value).strip()
    if re.match(r"^[+-]?\d+$", s):
        try:
            return int(s)
        except Exception:
            pass
    try:
        return float(s)
    except Exception:
        return s


def build_incar_view(raw):
    mapping = {
        "encut": "ENCUT", "ediff": "EDIFF", "ediffg": "EDIFFG", "nsw": "NSW",
        "ibrion": "IBRION", "nelm": "NELM", "ispin": "ISPIN", "lmaxmix": "LMAXMIX",
        "potim": "POTIM", "isif": "ISIF", "algo": "ALGO", "prec": "PREC",
        "lreal": "LREAL", "ncore": "NCORE", "nbands": "NBANDS", "kpar": "KPAR",
        "lasph": "LASPH", "ldau": "LDAU", "ivdw": "IVDW", "isym": "ISYM",
        "ismear": "ISMEAR", "sigma": "SIGMA", "lwave": "LWAVE", "lcharg": "LCHARG",
        "magmom": "MAGMOM", "ldipol": "LDIPOL", "idipol": "IDIPOL",
    }
    out = {}
    for k, vasp_key in mapping.items():
        out[k] = numify(raw[vasp_key]) if vasp_key in raw else None
    return out


def parse_kpoints(path):
    if not path or not os.path.isfile(path):
        return None
    try:
        lines = [ln.strip() for ln in read_text(path).splitlines() if ln.strip()]
    except Exception:
        return None
    out = {"raw": "\n".join(lines[:6])}
    if len(lines) >= 4:
        out["mode"] = lines[2]
        mesh = lines[3].split()
        try:
            out["mesh"] = [int(x) for x in mesh[:3]]
        except Exception:
            pass
    return out


def parse_oszicar(path):
    """Return (ionic, electronic, current_scf_block)."""
    ionic = []
    elec = []
    cur = []
    if not path or not os.path.isfile(path):
        return ionic, elec, cur
    try:
        text = read_text(path)
    except Exception:
        return ionic, elec, cur
    for raw in text.splitlines():
        s = raw.strip()
        if not s:
            continue
        m = re.match(
            r"^(\d+)\s+F=\s*([-\d.Ee+]+)\s+E0=\s*([-\d.Ee+]+)\s+d E\s*=\s*([-\d.Ee+]+)(?:\s+mag=\s*([-\d.]+))?",
            s,
        )
        if m:
            ionic.append({
                "step": int(m.group(1)),
                "f": safe_float(m.group(2)),
                "e0": safe_float(m.group(3)),
                "de": safe_float(m.group(4)),
                "mag": safe_float(m.group(5)) if m.group(5) is not None else None,
            })
            cur = []
            continue
        m = re.match(r"^([A-Za-z]+):\s*(\d+)\s+([-\d.Ee+]+)\s+([-\d.Ee+]+)", s)
        if m:
            kind = m.group(1).upper()
            rec = {
                "kind": kind,
                "iter": int(m.group(2)),
                "e": safe_float(m.group(3)),
                "de": safe_float(m.group(4)),
            }
            elec.append(rec)
            cur.append(rec)
    return ionic, elec, cur


def scan_force_blocks(text, natoms):
    """Return list of force arrays (fx,fy,fz per atom) for every complete block."""
    lines = text.splitlines()
    blocks = []
    i = 0
    n = len(lines)
    while i < n:
        line = lines[i]
        if "TOTAL-FORCE (eV/Angst)" not in line:
            i += 1
            continue
        j = i + 1
        # skip separator lines until first numeric data row
        while j < n and j < i + 5:
            parts = lines[j].split()
            if len(parts) >= 6:
                break
            j += 1
        fs = []
        while j < n and len(fs) < natoms:
            parts = lines[j].split()
            if len(parts) < 6:
                break
            try:
                fs.append((float(parts[3]), float(parts[4]), float(parts[5])))
            except Exception:
                break
            j += 1
        if len(fs) == natoms:
            blocks.append(fs)
            i = j
        else:
            i += 1
    return blocks


def compute_force_stats(fs, flags):
    n = len(fs)
    mags = []
    for (fx, fy, fz) in fs:
        mags.append(math.sqrt(fx * fx + fy * fy + fz * fz))
    if flags and len(flags) == n:
        free = [k for k in range(n) if flags[k]]
    else:
        free = list(range(n))
    fixed = [k for k in range(n) if k not in set(free)]
    if free:
        fm = max(free, key=lambda k: mags[k])
        rms = math.sqrt(sum(mags[k] * mags[k] for k in free) / float(len(free)))
        max_free = mags[fm]
        atom_free = fm + 1
        vec_free = [short_number(fs[fm][0], 4), short_number(fs[fm][1], 4), short_number(fs[fm][2], 4)]
    else:
        fm = None
        max_free = None
        rms = None
        atom_free = None
        vec_free = None
    if fixed:
        fx_idx = max(fixed, key=lambda k: mags[k])
        max_fixed = mags[fx_idx]
        atom_fixed = fx_idx + 1
    else:
        max_fixed = None
        atom_fixed = None
    all_idx = max(range(n), key=lambda k: mags[k]) if n else None
    return {
        "maxF": short_number(max_free, 5),
        "rmsF": short_number(rms, 5),
        "atom": atom_free,
        "vector": vec_free,
        "maxFAll": short_number(mags[all_idx], 5) if all_idx is not None else None,
        "atomAll": (all_idx + 1) if all_idx is not None else None,
        "maxFFixed": short_number(max_fixed, 5),
        "atomFixed": atom_fixed,
        "tail3AtomsMaxF": short_number(max(mags[-3:]), 5) if mags else None,
    }


def parse_loop_times(text):
    times = []
    try:
        for m in re.finditer(r"LOOP\+:\s*cpu time\s+[0-9.]+:\s*real time\s+([0-9.]+)", text):
            times.append(round(float(m.group(1)), 1))
    except Exception:
        pass
    return times


def median(values):
    if not values:
        return None
    s = sorted(values)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2.0


# ---------------------------------------------------------------------------
# stage discovery (mtime based; does not trust job_status.stage)
# ---------------------------------------------------------------------------

STAGE_SKIP_RE = re.compile(r"^(archive|archives|fallback|fallback_archive|normal_archive|failed|old|bak|backup|__pycache__)$", re.I)


def find_stage(workdir):
    """Return dict {dir, rel, source, mtimeMs} or None.

    Walks job workdir up to depth 3, skipping archive/fallback dirs, and picks
    the directory containing the newest OUTCAR (or OSZICAR if no OUTCAR).
    This finds nested stages such as CO/S2_fast_c1.
    """
    if not workdir or not os.path.isdir(workdir):
        return None
    best = None
    for dp, dn, fn in os.walk(workdir):
        rel = os.path.relpath(dp, workdir)
        if rel == ".":
            depth = 0
            rel_norm = ""
        else:
            rel_norm = rel.replace(os.sep, "/")
            depth = rel_norm.count("/") + 1
        if depth > 3:
            dn[:] = []
            continue
        # prune skipped children
        keep = []
        for d in dn:
            if STAGE_SKIP_RE.match(d) or d.startswith("."):
                continue
            keep.append(d)
        dn[:] = keep
        has_out = "OUTCAR" in fn
        has_osz = "OSZICAR" in fn
        if not has_out and not has_osz:
            continue
        mt = 0.0
        src = None
        if has_out:
            t = os.path.getmtime(os.path.join(dp, "OUTCAR"))
            if t > mt:
                mt = t
                src = "mtime:OUTCAR"
        if has_osz:
            t = os.path.getmtime(os.path.join(dp, "OSZICAR"))
            if t > mt + 2.0:
                mt = t
                src = "mtime:OSZICAR"
        if mt <= 0:
            continue
        if best is None or mt > best["mtime"] + 1e-6:
            best = {"dir": dp, "rel": rel_norm, "source": src, "mtime": mt}
    return best


# ---------------------------------------------------------------------------
# state file helpers
# ---------------------------------------------------------------------------

SECTION_TS_KEYS = ("timestamp_cst", "timestamp", "updated_at")
READY_KEY_RE = re.compile(r"(?<!re)(ready|prestaged|staged_ready|queued|pending|next_queue)", re.I)


def parse_state_section_ts(value):
    if not value:
        return None
    s = str(value)
    m = re.search(r"(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})", s)
    if not m:
        return None
    y, mo, d, h, mi = [int(x) for x in m.groups()]
    try:
        return (calendar.timegm((y, mo, d, h, mi, 0, 0, 0)) - 8 * 3600) * 1000
    except Exception:
        return None


def load_state():
    out = {
        "phase": None, "workflow": None, "updatedAt": None, "updatedAtMs": None,
        "source": STATE_FILE, "latestSection": None, "priorityOrder": [],
        "nextRequiredAction": "", "suggestions": [], "suggestionsNote": None,
        "quotaCap": DEFAULT_QUOTA_CAP, "quotaCapSource": "default_280",
    }
    if not STATE_FILE:
        WARNINGS.append("state file not configured; set DFT_BENCH_STATE_FILE or DFT_BENCH_REMOTE_ROOT")
        return out, {}
    if not os.path.isfile(STATE_FILE):
        WARNINGS.append("ACCELERATION_STATE.json not found: %s" % STATE_FILE)
        return out, {}
    try:
        state = json.loads(read_text(STATE_FILE))
    except Exception as exc:
        WARNINGS.append("ACCELERATION_STATE.json unreadable: %s" % exc)
        return out, {}
    if not isinstance(state, dict):
        WARNINGS.append("ACCELERATION_STATE.json root is not an object")
        return out, {}
    out["phase"] = state.get("phase")
    out["workflow"] = state.get("workflow")
    out["updatedAt"] = state.get("updated_at")
    out["updatedAtMs"] = parse_local_iso_ms(state.get("updated_at"))
    out["nextRequiredAction"] = state.get("next_required_action") or ""

    # quota: policy cap = allocated + free_under_cap when available
    rj = state.get("running_jobs") if isinstance(state.get("running_jobs"), dict) else {}
    alloc_key = "allocated_%s_cpus" % REMOTE_USER
    alloc = safe_int(rj.get(alloc_key))
    if alloc is None:
        for k in sorted(rj.keys()):
            if k.startswith("allocated_") and k.endswith("_cpus"):
                alloc = safe_int(rj.get(k))
                if alloc is not None:
                    alloc_key = k
                    break
    free = safe_int(rj.get("free_cpus_under_280_cap"))
    if alloc is not None and free is not None:
        out["quotaCap"] = alloc + free
        out["quotaCapSource"] = "state.running_jobs.%s + free_cpus_under_280_cap" % alloc_key
    elif alloc is not None:
        out["quotaCap"] = alloc
        out["quotaCapSource"] = "state.running_jobs.%s" % alloc_key
    out["stateRunning"] = {
        "running_jobs": rj.get("running_jobs"),
        "allocatedUserCpus": alloc,
        "free_cpus_under_280_cap": free,
        "pending_jobs": rj.get("pending_jobs"),
        "pending_requested_cpus": rj.get("pending_requested_cpus"),
    }

    # priority_order -> normalized
    po = state.get("priority_order")
    if isinstance(po, list):
        for p in po:
            if not isinstance(p, dict):
                continue
            label = p.get("label") or p.get("id") or ""
            workflow = p.get("workflow")
            action = p.get("schedule")
            if not action:
                if isinstance(workflow, list) and workflow:
                    action = workflow[-1]
                else:
                    action = p.get("model") or ""
            item = {
                "id": label,
                "label": label,
                "priority": p.get("priority"),
                "action": action,
                "banned": p.get("banned") if isinstance(p.get("banned"), list) else [],
            }
            for k in ("model", "models", "pathway", "workflow", "schedule", "site_rule"):
                if k in p:
                    item[k] = p[k]
            out["priorityOrder"].append(item)

    # latest section = dict child with the largest parseable timestamp
    best = None
    best_raw = None
    best_name = None
    for name, val in state.items():
        if not isinstance(val, dict):
            continue
        ts_raw = None
        ts_ms = None
        for tk in SECTION_TS_KEYS:
            if tk in val:
                ts_raw = val.get(tk)
                ts_ms = parse_state_section_ts(ts_raw)
                if ts_ms is not None:
                    break
        if ts_ms is None:
            continue
        if best is None or ts_ms > best:
            best = ts_ms
            best_raw = ts_raw
            best_name = name
    if best_name:
        out["latestSection"] = {"name": best_name, "timestamp": best_raw, "timestampMs": best}
        section = state.get(best_name) or {}
        # collect only keys in the latest section that look like staged/ready/queued plans
        suggestions = []
        for k, v in section.items():
            if not READY_KEY_RE.search(k):
                continue
            if isinstance(v, dict):
                for nm, dv in v.items():
                    if isinstance(dv, dict):
                        it = {"sectionKey": k, "name": nm}
                        for f in ("dir", "remote_dir", "runner", "priority", "cpus", "sbatch_test_only",
                                  "sbatch_test", "ready_marker", "marker", "state", "note"):
                            if f in dv:
                                it[f] = dv[f]
                        suggestions.append(it)
            elif isinstance(v, list):
                for idx, dv in enumerate(v):
                    if isinstance(dv, dict):
                        it = {"sectionKey": k, "name": dv.get("name") or dv.get("job") or ("#%d" % (idx + 1))}
                        for f in ("dir", "remote_dir", "runner", "priority", "cpus", "sbatch_test_only",
                                  "sbatch_test", "ready_marker", "marker", "state", "note"):
                            if f in dv:
                                it[f] = dv[f]
                        suggestions.append(it)
        out["suggestions"] = suggestions
        if not suggestions:
            out["suggestionsNote"] = (
                "Latest state section has no staged/ready/queued entries; "
                "next_required_action is free text and can be stale, so it is not auto-interpreted as a queue."
            )
    return out, state


# ---------------------------------------------------------------------------
# per-job collection
# ---------------------------------------------------------------------------

def under_ops(workdir):
    try:
        if not OPS_DIR:
            return None
        wd = os.path.abspath(workdir)
        base = os.path.abspath(OPS_DIR)
        if wd == base:
            return "."
        if wd.startswith(base + os.sep):
            return wd[len(base) + 1:].replace(os.sep, "/")
    except Exception:
        pass
    return None


def gate_for_stage(cfg, stage, incar):
    """Heuristic per-stage maxF gate (runner's gate differs from INCAR EDIFFG in fast stages)."""
    s = (stage or "").lower()
    if "s2_fast" in s:
        for k in ("s2_fast_fmax_gate", "fast_fmax_gate"):
            if cfg.get(k) is not None:
                try:
                    return float(cfg[k]), "config.%s" % k
                except Exception:
                    pass
        return 0.05, "runner_default_s2_fast_0.05"
    if "polish" in s or "s4a" in s or "adsonly" in s:
        for k in ("polish_fmax_gate", "polish_max_fmax", "s4_polish_fmax_gate"):
            if cfg.get(k) is not None:
                try:
                    return float(cfg[k]), "config.%s" % k
                except Exception:
                    pass
        return 0.03, "runner_default_polish_0.03"
    return None, None


def collect_job(sj):
    jobid = sj["jobId"]
    now = NOW_MS
    sc = get_scontrol(jobid)
    workdir = sj.get("workdir") or sc.get("WorkDir") or ""
    rel = under_ops(workdir)
    project_dir = None
    if rel and rel != ".":
        project_dir = rel.split("/")[0]
    if not project_dir:
        project_dir = os.path.basename(workdir.rstrip("/")) if workdir else None

    cfg = {}
    cfg_path = os.path.join(workdir, "config.json") if workdir else None
    if cfg_path and os.path.isfile(cfg_path):
        try:
            cfg = json.loads(read_text(cfg_path))
        except Exception as exc:
            WARNINGS.append("config.json unreadable for %s: %s" % (jobid, exc))
            cfg = {}

    stage_info = find_stage(workdir) if workdir else None
    if stage_info:
        stage_dir = stage_info["dir"]
        stage_rel = stage_info["rel"] or os.path.basename(stage_dir)
        stage_source = stage_info["source"]
    else:
        stage_dir = workdir
        stage_rel = ""
        stage_source = "not_found"

    # ---- inputs: POSCAR / INCAR / KPOINTS ----
    pos_path = first_existing([
        os.path.join(stage_dir, "POSCAR") if stage_dir else None,
        os.path.join(stage_dir, "CONTCAR") if stage_dir else None,
        os.path.join(workdir, "POSCAR") if workdir else None,
    ])
    incar_path = first_existing([
        os.path.join(stage_dir, "INCAR") if stage_dir else None,
        os.path.join(workdir, "INCAR") if workdir else None,
    ])
    kp_path = first_existing([
        os.path.join(stage_dir, "KPOINTS") if stage_dir else None,
        os.path.join(workdir, "KPOINTS") if workdir else None,
    ])

    pos = parse_poscar(pos_path) if pos_path else None
    raw_incar = parse_incar(incar_path) if incar_path else {}
    incar = build_incar_view(raw_incar)
    kpoints = parse_kpoints(kp_path) if kp_path else None

    nsw = safe_int(incar.get("nsw"))
    ibrion = safe_int(incar.get("ibrion"))
    if nsw == 0 or ibrion == -1:
        calc_kind = "static"
    elif nsw is None:
        calc_kind = "unknown"
    else:
        calc_kind = "relax"

    natoms = None
    flags = None
    elements = cfg.get("elements")
    counts = cfg.get("counts")
    if pos:
        natoms = pos["natoms"]
        flags = pos["freeFlags"]
        if not elements:
            elements = pos["elements"]
        if not counts:
            counts = pos["counts"]
    if natoms is None:
        natoms = safe_int(cfg.get("natoms"))

    free_atoms = []
    if flags:
        free_atoms = [k + 1 for k in range(len(flags)) if flags[k]]

    # ---- OSZICAR ----
    osz_path = os.path.join(stage_dir, "OSZICAR") if stage_dir else None
    osz_exists = bool(osz_path and os.path.isfile(osz_path))
    ionic, elec, cur_scf = parse_oszicar(osz_path) if osz_exists else ([], [], [])
    osz_bytes = file_size(osz_path) if osz_exists else None
    osz_mtime = file_mtime_ms(osz_path) if osz_exists else None

    # ---- OUTCAR (tail read, optional full fallback for force history) ----
    out_path = os.path.join(stage_dir, "OUTCAR") if stage_dir else None
    out_exists = bool(out_path and os.path.isfile(out_path))
    out_bytes = file_size(out_path) if out_exists else None
    out_mtime = file_mtime_ms(out_path) if out_exists else None
    out_tail = ""
    out_head = ""
    out_text = ""
    out_truncated = False
    read_mode = "none"
    if out_exists:
        out_tail, out_truncated, _ = read_tail_text(out_path, TAIL_BYTES)
        out_head = read_head_text(out_path, 8192)
        out_text = out_tail
        read_mode = "tail" if out_truncated else "full"

    # Header date (stage start) can be found in first 8KB even if tail truncated
    stage_start_ms = parse_outcar_date_ms(out_head)
    stage_start_source = "outcarHeader" if stage_start_ms else None
    if stage_start_ms is None:
        # fallback: INCAR/KPOINTS mtime is written at stage start
        cand = []
        for p in (incar_path, kp_path, pos_path):
            if p and os.path.isfile(p):
                cand.append(file_mtime_ms(p))
        cand = [c for c in cand if c]
        if cand:
            stage_start_ms = min(cand)
            stage_start_source = "inputFileMtime"
    stage_elapsed = None
    if stage_start_ms is not None:
        stage_elapsed = max(0.0, (now - stage_start_ms) / 1000.0)

    # parse force blocks from tail
    blocks = []
    if out_exists and natoms:
        blocks = scan_force_blocks(out_tail, natoms)

    # If relaxation and tail missed earlier complete blocks, do one bounded full read
    if out_exists and calc_kind == "relax" and natoms and len(blocks) < len(ionic) \
            and out_bytes is not None and out_bytes <= FULL_FALLBACK_MAX_BYTES:
        try:
            full_text = read_text(out_path)
            full_blocks = scan_force_blocks(full_text, natoms)
            if len(full_blocks) >= len(blocks):
                out_text = full_text
                blocks = full_blocks
                out_truncated = False
                read_mode = "tail_then_full"
        except Exception as exc:
            log("full OUTCAR fallback failed for %s: %s" % (jobid, exc))

    # compute per-block stats
    force_stats = []
    if blocks and flags:
        for fs in blocks:
            force_stats.append(compute_force_stats(fs, flags))

    # pair force blocks with ionic steps (align from the end; tail may hold only recent blocks)
    ionic_view = []
    n_ion = len(ionic)
    n_blk = len(force_stats)
    blk_offset = max(0, n_ion - n_blk) if n_blk else 0
    # map step index -> force stat
    paired = {}
    for bi, st in enumerate(force_stats):
        idx = blk_offset + bi
        if 0 <= idx < n_ion:
            paired[idx] = st
        elif n_ion == 0 and bi == n_blk - 1:
            paired[-1] = st
    for idx, it in enumerate(ionic):
        st = paired.get(idx)
        row = {
            "step": it["step"],
            "e0": short_number(it["e0"], 6),
            "f": short_number(it["f"], 6),
            "de": short_number(it["de"], 6),
            "mag": short_number(it["mag"], 4) if it["mag"] is not None else None,
            "maxF": st["maxF"] if st else None,
        }
        if st:
            row["rmsF"] = st["rmsF"]
            row["forceAtom"] = st["atom"]
        ionic_view.append(row)

    # electronic / SCF view: current (trailing) block; static -> whole SCF
    scf_steps = []
    for e in cur_scf[-40:]:
        scf_steps.append({"kind": e["kind"], "iter": e["iter"], "e": short_number(e["e"], 6), "de": short_number(e["de"], 9)})
    scf_count = len(cur_scf)
    scf_total_lines = len(elec)
    last_elec = cur_scf[-1] if cur_scf else (elec[-1] if elec else None)
    last_e = short_number(last_elec["e"], 6) if last_elec else None
    last_de = short_number(last_elec["de"], 9) if last_elec else None

    # last complete force block
    last_fs = force_stats[-1] if force_stats else None

    # ---- convergence flags ----
    finished_flag = "General timing and accounting" in out_text
    ediff_hit = "aborting loop because EDIFF is reached" in out_text
    reached_acc = "reached required accuracy" in out_text
    ediff = safe_float(incar.get("ediff"))
    ediffg = safe_float(incar.get("ediffg"))
    scf_conv = False
    outcar_conv = False
    if calc_kind == "static":
        if ediff_hit:
            scf_conv = True
        elif finished_flag and last_de is not None and ediff is not None:
            scf_conv = abs(last_de) <= abs(ediff) * 1.05
        outcar_conv = bool(scf_conv or reached_acc)
    else:
        outcar_conv = bool(reached_acc)
        if last_de is not None and ediff is not None:
            scf_conv = abs(last_de) <= abs(ediff) * 1.05
        elif ediff_hit and not out_truncated:
            # marker from a completed earlier SCF only; do not treat as current convergence
            scf_conv = False

    # ---- step timings ----
    loop_times = parse_loop_times(out_text)
    step_times = loop_times[-15:]
    recent_times = loop_times[-8:] if loop_times else []
    median_step = median(recent_times) if recent_times else None
    if calc_kind == "relax" and stage_elapsed and len(ionic) > 0:
        stage_mean_step = stage_elapsed / float(len(ionic))
    else:
        stage_mean_step = None

    gate, gate_source = gate_for_stage(cfg, stage_rel, incar)
    target_force = None
    if ediffg is not None and ediffg < 0:
        target_force = abs(ediffg)

    # ---- issues / notes ----
    issues = []
    notes = []
    if not stage_info:
        issues.append("stage_not_found")
    if not out_exists:
        issues.append("outcar_missing")
    if not osz_exists:
        issues.append("oszicar_missing")
    if calc_kind == "static" and not force_stats:
        issues.append("static_scf_in_progress")
    if calc_kind == "relax" and not force_stats:
        issues.append("relax_no_complete_force_block_yet")
    if pos and natoms and len(pos["counts"]) and pos["natoms"] != natoms:
        issues.append("poscar_natoms_mismatch")
    if out_truncated and read_mode == "tail" and calc_kind == "relax" and n_blk < n_ion:
        notes.append("OUTCAR read from last %.1f MB; force history before that tail window is unavailable" % (TAIL_BYTES / 1e6))
    if calc_kind == "relax" and n_ion > 0 and n_blk < n_ion:
        notes.append("only %d force blocks found for %d ionic steps" % (n_blk, n_ion))
    if calc_kind == "static":
        nelm_t = safe_int(incar.get("nelm"))
        if nelm_t and scf_count >= nelm_t:
            notes.append("SCF reached NELM=%s without EDIFF convergence marker" % nelm_t)

    # ---- metadata / display ----
    name = cfg.get("name") or sj["name"]
    wave = cfg.get("wave")
    rotation = cfg.get("rotation_deg", cfg.get("rotation"))
    rotation = None if rotation in (None, "") else numify(rotation)
    topic = name
    if stage_rel:
        topic = "%s / %s" % (name, stage_rel)

    # ---- timestamps ----
    start_at = parse_local_iso_ms(sc.get("StartTime") or sj.get("startRaw"))
    end_at = parse_local_iso_ms(sc.get("EndTime"))
    submit_at = parse_local_iso_ms(sc.get("SubmitTime"))
    elapsed = parse_slurm_duration(sj.get("elapsedRaw"))
    if elapsed is None and start_at is not None:
        elapsed = max(0, (now - start_at) / 1000.0)
    limit = parse_slurm_duration(sj.get("limitRaw") or sc.get("TimeLimit"))
    remaining = None
    if end_at is not None:
        remaining = max(0, (end_at - now) / 1000.0)
    elif limit is not None and elapsed is not None:
        remaining = max(0, limit - elapsed)

    workdir_abs = workdir
    state = sj.get("state") or sc.get("JobState")
    partition = sj.get("partition") or sc.get("Partition")
    cores = sj.get("cpus") or safe_int(sc.get("NumCPUs")) or 0
    nodes = sj.get("nodes") or sc.get("NodeList")

    return {
        "jobId": jobid,
        "name": name,
        "state": state,
        "partition": partition,
        "user": REMOTE_USER,
        "cores": cores,
        "nodes": nodes,
        "workdir": workdir_abs,
        "relPath": rel,
        "projectDir": project_dir,
        "wave": wave,
        "priority": cfg.get("priority"),
        "ntasks": cfg.get("ntasks"),
        "ncore": cfg.get("ncore"),
        "elements": elements,
        "counts": counts,
        "natoms": natoms,
        "free_T": cfg.get("free_T"),
        "fixed_F": cfg.get("fixed_F"),
        "rotation": rotation,
        "topic": topic,
        "startAtMs": start_at,
        "endAtMs": end_at,
        "submitAtMs": submit_at,
        "timeLimitSeconds": limit,
        "elapsedSeconds": elapsed if elapsed is None else int(round(elapsed)),
        "remainingSeconds": None if remaining is None else int(round(remaining)),
        "stage": stage_rel or "(root)",
        "stageDir": stage_dir,
        "stageDirRel": stage_rel,
        "stageSource": stage_source,
        "stageStartAtMs": stage_start_ms,
        "stageStartSource": stage_start_source,
        "stageElapsedSeconds": None if stage_elapsed is None else int(round(stage_elapsed)),
        "incarPath": incar_path,
        "kpointsPath": kp_path,
        "poscarPath": pos_path,
        "configPath": cfg_path if cfg_path and os.path.isfile(cfg_path) else None,
        "incar": incar,
        "kpoints": kpoints,
        "calcKind": calc_kind,
        "targetForce": short_number(target_force, 5) if target_force is not None else None,
        "gateHint": short_number(gate, 5) if gate is not None else None,
        "gateHintSource": gate_source,
        "freeAtoms": free_atoms,
        "freeAtomCount": len(free_atoms) if flags else None,
        "ionicSteps": ionic_view,
        "ionicStepCount": n_ion,
        "scfSteps": scf_steps,
        "scfStepsCount": scf_count,
        "scfTotalElectronicLines": scf_total_lines,
        "scfKinds": sorted(set(e["kind"] for e in elec)),
        "nElecTarget": safe_int(incar.get("nelm")),
        "lastE": last_e,
        "lastDE": last_de,
        "lastScfIter": last_elec["iter"] if last_elec else None,
        "lastMaxF": last_fs["maxF"] if last_fs else None,
        "lastRmsF": last_fs["rmsF"] if last_fs else None,
        "lastForceAtom": last_fs["atom"] if last_fs else None,
        "lastForceVector": last_fs["vector"] if last_fs else None,
        "maxFAll": last_fs["maxFAll"] if last_fs else None,
        "maxFFixed": last_fs["maxFFixed"] if last_fs else None,
        "forceBlockCount": len(force_stats),
        "stepTimesSeconds": step_times,
        "medianStepSeconds": short_number(median_step, 1) if median_step is not None else None,
        "meanStageStepSeconds": short_number(stage_mean_step, 1) if stage_mean_step is not None else None,
        "outcarConverged": outcar_conv,
        "outcarFinished": finished_flag,
        "scfConverged": scf_conv,
        "convergenceMarkers": {
            "ediffReached": ediff_hit,
            "reachedRequiredAccuracy": reached_acc,
            "generalTiming": finished_flag,
        },
        "outcarBytes": out_bytes,
        "outcarMtimeMs": out_mtime,
        "outcarReadMode": read_mode,
        "oszicarBytes": osz_bytes,
        "oszicarMtimeMs": osz_mtime,
        "issue": "; ".join(issues) if issues else None,
        "notes": notes,
        "nodesRaw": sc.get("NodeList"),
        "tres": sc.get("TRES"),
        "stdoutPath": sc.get("StdOut"),
        "stderrPath": sc.get("StdErr"),
    }


# ---------------------------------------------------------------------------
# usage / partitions
# ---------------------------------------------------------------------------

def build_usage(jobs, quota_cap, state_running):
    by_part = {}
    cpus_used = 0
    running = 0
    pending = 0
    for j in jobs:
        cores = j.get("cores") or 0
        cpus_used += cores
        st = (j.get("state") or "").upper()
        if st in ("RUNNING", "R"):
            running += 1
        elif st in ("PENDING", "PD", "CONFIGURING", "CG"):
            pending += 1
        part = j.get("partition") or "unknown"
        rec = by_part.setdefault(part, {"jobs": 0, "cpus": 0, "runningJobs": 0, "pendingJobs": 0})
        rec["jobs"] += 1
        rec["cpus"] += cores
        if st in ("RUNNING", "R"):
            rec["runningJobs"] += 1
        elif st in ("PENDING", "PD", "CONFIGURING", "CG"):
            rec["pendingJobs"] += 1

    # node-level dedupe from sinfo -N
    node_rows = get_sinfo_nodes()
    nodes = {}
    for r in node_rows:
        nm = r["node"]
        if nm not in nodes:
            ct = parse_cpus_tup(r["cpus"])
            nodes[nm] = {
                "node": nm, "partitions": [], "state": r["state"],
                "cpusAlloc": ct["alloc"], "cpusIdle": ct["idle"],
                "cpusOther": ct["other"], "cpusTotal": ct["total"],
                "memTotalMB": r["memTotalMB"], "memFreeMB": r["memFreeMB"],
                "load": r["load"], "cpusPerNode": r["cpusPerNode"], "gres": r["gres"],
            }
        rec = nodes[nm]
        if r["partition"] and r["partition"] not in rec["partitions"]:
            rec["partitions"].append(r["partition"])
        if r["state"] and r["state"] != "unknown":
            # prefer non-idle state if duplicated rows disagree
            if rec["state"] == "idle" and r["state"] != "idle":
                rec["state"] = r["state"]

    def state_bucket(st):
        s = (st or "").lower().strip("*")
        if s.startswith("idle"):
            return "idle"
        if s.startswith("down") or s.startswith("drain") or s.startswith("fail") or s.startswith("maint"):
            return "down"
        if s.startswith("alloc") or s.startswith("mix") or s.startswith("comp"):
            return "alloc"
        return "other"

    counts = {"alloc": 0, "idle": 0, "down": 0, "other": 0}
    cpus_total = cpus_alloc = cpus_idle = 0
    free_mem = 0.0
    idle_nodes = []
    for nm in sorted(nodes):
        rec = nodes[nm]
        b = state_bucket(rec["state"])
        counts[b] = counts.get(b, 0) + 1
        cpus_total += rec["cpusTotal"] or 0
        cpus_alloc += rec["cpusAlloc"] or 0
        cpus_idle += rec["cpusIdle"] or 0
        if rec["memFreeMB"] is not None:
            free_mem += rec["memFreeMB"]
        if b == "idle":
            idle_nodes.append({
                "node": nm,
                "partitions": rec["partitions"],
                "cpusIdle": rec["cpusIdle"],
                "memFreeMB": rec["memFreeMB"],
            })
    node_summary = {
        "nodesTotal": len(nodes),
        "nodesAlloc": counts["alloc"],
        "nodesIdle": counts["idle"],
        "nodesDown": counts["down"],
        "nodesOther": counts["other"],
        "cpusTotal": cpus_total,
        "cpusAlloc": cpus_alloc,
        "cpusIdle": cpus_idle,
        "memFreeMB": short_number(free_mem, 0),
        "idleNodes": idle_nodes,
    }

    # partition rows from sinfo -h (aggregate rows by partition name)
    part_rows = get_sinfo_partitions()
    parts = {}
    for r in part_rows:
        nm = r["name"]
        rec = parts.setdefault(nm, {
            "name": nm, "available": r["available"], "timeLimit": r["timeLimit"],
            "nodes": 0, "states": [], "cpusAlloc": 0, "cpusIdle": 0,
            "cpusOther": 0, "cpusTotal": 0, "memTotalMB": None, "memFreeRaw": [],
        })
        ct = parse_cpus_tup(r["cpus"])
        rec["nodes"] += r["nodes"] or 0
        rec["cpusAlloc"] += ct["alloc"] or 0
        rec["cpusIdle"] += ct["idle"] or 0
        rec["cpusOther"] += ct["other"] or 0
        rec["cpusTotal"] += ct["total"] or 0
        if r["state"] and r["state"] not in rec["states"]:
            rec["states"].append(r["state"])
        if r["memTotalMB"] is not None:
            rec["memTotalMB"] = r["memTotalMB"]
        if r["memFreeRaw"] and r["memFreeRaw"] not in rec["memFreeRaw"]:
            rec["memFreeRaw"].append(r["memFreeRaw"])
    for nm, rec in parts.items():
        u = by_part.get(nm, {"jobs": 0, "cpus": 0, "runningJobs": 0, "pendingJobs": 0})
        rec["jobs"] = u["jobs"]
        rec["cpus"] = u["cpus"]
        rec["runningJobs"] = u["runningJobs"]
        rec["pendingJobs"] = u["pendingJobs"]
    # partitions that have squeue jobs but no sinfo row
    for nm, u in by_part.items():
        if nm not in parts:
            parts[nm] = {
                "name": nm, "available": None, "timeLimit": None, "nodes": None,
                "states": [], "cpusAlloc": None, "cpusIdle": None, "cpusOther": None,
                "cpusTotal": None, "memTotalMB": None, "memFreeRaw": [],
                "jobs": u["jobs"], "cpus": u["cpus"],
                "runningJobs": u["runningJobs"], "pendingJobs": u["pendingJobs"],
            }

    free_cpus = max(0, quota_cap - cpus_used) if quota_cap is not None else None
    usage = {
        "quotaCap": quota_cap,
        "cpusUsed": cpus_used,
        "freeCpus": free_cpus,
        "runningJobs": running,
        "pendingJobs": pending,
        "byPartition": parts,
        "squeueByPartition": by_part,
        "nodeSummary": node_summary,
        "clusterIdleCpus": cpus_idle,
    }
    if state_running:
        usage["stateReported"] = state_running
    return usage


# ---------------------------------------------------------------------------
# main
# ---------------------------------------------------------------------------

def main():
    started = time.time()
    hostname = None
    try:
        hostname = socket.gethostname()
    except Exception:
        hostname = "unknown"

    squeue_jobs = []
    try:
        squeue_jobs = get_squeue()
    except Exception as exc:
        ERRORS.append("squeue failed: %s" % exc)

    state_snapshot, raw_state = load_state()
    quota_cap = state_snapshot.get("quotaCap") or DEFAULT_QUOTA_CAP

    jobs = []
    for sj in squeue_jobs:
        try:
            jobs.append(collect_job(sj))
        except Exception as exc:
            import traceback
            log("job %s collection failed: %s" % (sj.get("jobId"), exc))
            log(traceback.format_exc())
            ERRORS.append("job %s collection failed: %s" % (sj.get("jobId"), exc))
        # keep total runtime bounded
        if time.time() - started > 24:
            WARNINGS.append("collection exceeded 24s; remaining jobs skipped")
            break

    usage = build_usage(jobs, quota_cap, state_snapshot.get("stateRunning"))

    # top-level notes
    notes = []
    if state_snapshot.get("nextRequiredAction"):
        notes.append("next_required_action is free text; verify its ready/queue claims against live squeue before acting.")
    if state_snapshot.get("suggestionsNote"):
        notes.append(state_snapshot["suggestionsNote"])
    if state_snapshot.get("latestSection") and state_snapshot.get("updatedAtMs"):
        lag = state_snapshot["updatedAtMs"] - state_snapshot["latestSection"].get("timestampMs", state_snapshot["updatedAtMs"])
        if abs(lag) > 120000:
            notes.append("state.updated_at differs from latest section timestamp by %.1f min" % (lag / 60000.0))

    result = {
        "ok": len(ERRORS) == 0 or len(jobs) > 0,
        "collector": {"name": "collect_snapshot.py", "version": COLLECTOR_VERSION, "python": sys.version.split()[0]},
        "hostname": hostname,
        "collectedAtMs": NOW_MS,
        "collectedAt": ms_to_cst(NOW_MS),
        "durationMs": int(round((time.time() - started) * 1000)),
        "source": {"root": ROOT, "opsDir": OPS_DIR, "stateFile": STATE_FILE},
        "jobs": jobs,
        "usage": usage,
        "stateSnapshot": state_snapshot,
        "priorityOrder": state_snapshot.get("priorityOrder", []),
        "nextRequiredAction": state_snapshot.get("nextRequiredAction", ""),
        "suggestions": state_snapshot.get("suggestions", []),
        "notes": notes,
        "warnings": WARNINGS + [n for n in notes if "stale" in n.lower()],
        "errors": ERRORS,
    }

    # stdout: exactly one JSON document, ASCII only
    sys.stdout.write(json.dumps(result, ensure_ascii=True, indent=1, sort_keys=False))
    sys.stdout.write("\n")
    sys.stdout.flush()


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        import traceback
        traceback.print_exc(file=sys.stderr)
        fallback = {
            "ok": False,
            "hostname": "unknown",
            "collectedAtMs": int(time.time() * 1000),
            "error": str(exc),
            "errors": [str(exc)],
        }
        sys.stdout.write(json.dumps(fallback, ensure_ascii=True))
        sys.stdout.write("\n")
        sys.stdout.flush()
