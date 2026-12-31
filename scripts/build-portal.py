#!/usr/bin/env python3
"""Build portal/index.html from portal/template.html + portal/worlds-data.json.

Run scripts/export-portal-worlds.mjs first when world/NPC data changes.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
template = (ROOT / "portal" / "template.html").read_text()
data = json.loads((ROOT / "portal" / "worlds-data.json").read_text())
assert len(data) == 95, len(data)
html = template.replace("__WORLDS_DATA__",
                        json.dumps(data, ensure_ascii=False, separators=(",", ":")))
assert "__WORLDS_DATA__" not in html
out = ROOT / "portal" / "index.html"
out.write_text(html)
print(f"built {out} {len(html)} chars, {len(data)} worlds")
