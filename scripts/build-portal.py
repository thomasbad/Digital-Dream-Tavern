#!/usr/bin/env python3
"""Build portal/index.html from portal/template.html + portal/worlds-data.json.

Run scripts/export-portal-worlds.mjs first when world/NPC data changes.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from cf_common import app_version, check_version_sync

ROOT = Path(__file__).resolve().parent.parent
template = (ROOT / "portal" / "template.html").read_text()
assert "__APP_VERSION__" in template, "portal template missing version placeholder"
data = json.loads((ROOT / "portal" / "worlds-data.json").read_text())
assert len(data) == 95, len(data)
ids = [w.get("id") for w in data]
assert len(set(ids)) == 95 and all(
    isinstance(i, str) and len(i) == 3 and i[0] in "sw" and i[1:].isdigit()
    for i in ids), "world ids must be unique sNN/wNN"
for w in data:
    for field in ("name", "genre", "domain", "intro"):
        assert isinstance(w.get(field), str) and w[field], (w.get("id"), field)
    assert isinstance(w.get("danger"), int) and 1 <= w["danger"] <= 9, w.get("id")
    npc = w.get("npc") or {}
    for field in ("name", "role", "faction", "intro"):
        assert isinstance(npc.get(field), str) and npc[field], (w.get("id"), "npc." + field)
assert sum(1 for w in data if w.get("starter")) == 14, "expected 14 starters"
# 數據入 <script>：所有 '<' 轉義做 \u003c（同時擋 </script> 同 <!--），
# U+2028/29 亦轉義，唔好俾數據內容截斷/注入腳本
data_json = (json.dumps(data, ensure_ascii=False, separators=(",", ":"))
             .replace("<", "\\u003c")
             .replace("\u2028", "\\u2028").replace("\u2029", "\\u2029"))
html = template.replace("__WORLDS_DATA__", data_json).replace(
    "__APP_VERSION__", app_version(ROOT))
assert "__WORLDS_DATA__" not in html and "__APP_VERSION__" not in html
check_version_sync(ROOT, {"portal/index.html footer": html})
out = ROOT / "portal" / "index.html"
out.write_text(html)
print(f"built {out} {len(html)} chars, {len(data)} worlds")
