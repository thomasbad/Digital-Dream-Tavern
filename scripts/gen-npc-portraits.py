#!/usr/bin/env python3
"""95 NPC half-body portraits for the portal, Modal Z-Image batch.

One iconic NPC per world (portal/worlds-data.json). Warm batch in one
process, checkpoint manifest per image, cost guard: estimate = wall x
L4 rate + 60s idle reserve; stops before --stop-usd (default 0.80,
hard cap US$1.00 approved). Output assets/npc-portraits/<id>.webp.
"""
import argparse, hashlib, io, json, subprocess, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "npc-portraits"
MANIFEST = OUT / "manifest.json"
L4_RATE = 0.000206
IDLE_RESERVE_S = 60

# genre: (English appearance/setting brief, palette)
LOOK = {
 "跨界冒險": ("a weathered harbour traveller in a layered oilskin coat with brass tide-gauge charms, ferry tickets tucked in the collar, foggy pier lanterns behind", "teal fog and amber lantern gold"),
 "仙俠": ("an elegant xianxia cultivator in flowing layered hanfu robes with jade hairpin and a sheathed slender sword, misty sect mountain peaks behind", "emerald, white cloud and jade gold"),
 "武俠": ("a wuxia escort guard in a dark cross-collar robe with leather bracers and a sheathed dao at the waist, rainy old street and red lanterns behind", "rainy indigo and lantern red"),
 "江湖市井": ("a warm-hearted old-town innkeeper in a cloth jacket with rolled sleeves holding a tea tray, lantern festival street behind", "warm amber and magenta dusk"),
 "全息困境": ("a holographic game player avatar in glowing fantasy armour with translucent interface panels floating beside the shoulder, pixel town behind", "electric cyan and magenta glitch light"),
 "灰霧神秘": ("a 1920s occult investigator in a long grey coat and fedora holding a brass lantern, fog-drowned harbour and church spire behind", "ash grey fog and sickly gaslight green"),
 "跨界日常": ("a cheerful academy student in a mixed-style uniform with a small spirit beast perched on one shoulder, floating academy towers behind", "violet twilight and moonlit silver"),
 "航海冒險": ("a sun-weathered sea captain in a salt-stained coat with a brass compass on a chain, black sails and salt pans behind", "salt white, sail black and golden hour"),
 "科幻機甲": ("a mech pilot in a worn flight suit with harness straps and a headset around the neck, a towering weathered mech kneeling behind in a repair hangar", "rust orange and hangar teal"),
 "都市奇譚": ("a midnight diner regular in a modern jacket with an umbrella hooked on one arm, neon rainy city street and a giant clock behind", "midnight blue and diner orange"),
 "末世旅途": ("a desert courier wrapped in a dust scarf and patched coat with a mail satchel across the chest, dunes and a red postbox tower behind", "desert sand gold and postbox red"),
 "宮廷權謀": ("an imperial court painter in embroidered silk robes holding a fine brush, palace pavilion and lotus pond behind", "vermilion, imperial gold and peony pink"),
 "鄉土日常": ("a gentle rural schoolteacher in a plain cardigan holding a worn textbook, terraced green hills and a small schoolhouse behind", "terraced green and warm sunlight"),
 "格鬥成長": ("a focused young boxer with wrapped hands and a towel over one shoulder, a single spotlight and worn ring ropes behind", "charcoal black and spotlight red"),
 "星際貿易": ("a starship merchant captain in a high-collared trader coat with holographic cargo manifests floating nearby, floating market station and star gate behind", "deep space indigo and hologram gold"),
 "神秘恐怖": ("a pale gothic keeper in Victorian mourning dress holding an old key ring, misty forest and a dark manor behind", "bone white, grave grey and candle amber"),
 "西方奇幻": ("a knight of a border kingdom in engraved plate armour with a blue cloak and a longsword resting point-down, castle towers behind", "steel silver, royal blue and dawn gold"),
 "賽博末世": ("a street mercenary with subtle chrome cybernetic arm plating and a neon-lit jacket collar, rain-slick neon alley behind", "neon yellow, cyan and wet asphalt black"),
 "東方神話": ("a serene immortal scholar in wide-sleeved pale robes with a jade pendant, sacred mountain peaks and a giant divine tree behind", "jade green, cloud white and soft gold"),
 "海洋奇幻": ("a graceful sea-court envoy with pearl ornaments in flowing hair and scale-patterned silk, coral palace arches and drifting light rays underwater behind", "deep sea teal, pearl white and coral pink"),
 "時間奇幻": ("a clock-tower keeper in a long coat covered with small brass gears and a pocket watch chain, giant clock faces behind", "brass, sepia and cold blue"),
 "混沌邊疆": ("a frontier drifter in a patched long coat with a scarf against the wind, cracked wasteland and a glowing rift in the sky behind", "ash grey, rift violet and ember orange"),
}
PEOPLE = [
 "a woman in her early thirties with sharp intelligent eyes and dark hair in a practical knot",
 "a man in his late thirties with a weathered face, short beard and calm steady gaze",
 "a young woman in her mid twenties with bright determined eyes and long hair tied back",
 "a man in his forties with greying temples, deep laugh lines and a knowing half-smile",
 "a woman in her forties with an elegant composed bearing and hair pinned up with an ornament",
 "a young man in his late twenties with an earnest expression and slightly tousled hair",
 "an elderly person in their sixties with kind wrinkled eyes and silver hair",
 "a woman in her late twenties with a cool reserved expression and a scar through one eyebrow",
]

def seed_for(world_id, regen=0):
    h = hashlib.sha256(f"ddt-npc-portrait-{world_id}".encode()).hexdigest()
    return int(h[:8], 16) % (2**31) + regen * 104729

def prompt_for(w):
    look, palette = LOOK.get(w["genre"], LOOK["跨界冒險"])
    person = PEOPLE[int(hashlib.sha256(w["id"].encode()).hexdigest()[:2], 16) % len(PEOPLE)]
    return (
        f"Cinematic painterly half-body character portrait of {person}, "
        f"portraying {look}. The character is a {w['npc']['role']} from a {w['genre']} world. "
        f"Waist-up framing, three-quarter view, head and shoulders large in frame, "
        f"arms relaxed and mostly below the frame edge, at most one hand visible holding a prop naturally. "
        f"Unified electronic dream-tavern style: dark background with faint glowing circuit traces and a thin "
        f"holographic compass ring behind the head, neon rim light in {palette}, "
        f"visible brushwork, strong chiaroscuro, expressive face with natural skin texture. "
        f"Full-bleed image edge to edge, no borders, no letterbox, no text, no lettering, "
        f"no watermark, no logo, single person only, anatomically correct head, neck and shoulders."
    )

def billing():
    try:
        r = subprocess.run([str(Path.home() / "workspace/goals/modal-sdxl/.venv/bin/modal"),
                            "billing", "summary", "--json"],
                           capture_output=True, text=True, timeout=120)
        return json.loads(r.stdout)
    except Exception as e:
        return {"error": str(e)}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--stop-usd", type=float, default=0.80)
    ap.add_argument("--contact-sheets", action="store_true")
    args = ap.parse_args()
    worlds = json.loads((ROOT / "portal" / "worlds-data.json").read_text())
    OUT.mkdir(parents=True, exist_ok=True)
    if args.contact_sheets:
        make_contact_sheets(worlds); return
    if args.only:
        ids = [s.strip() for s in args.only.split(",") if s.strip()]
        worlds = [w for w in worlds if w["id"] in ids]
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    todo = [w for w in worlds if args.force or not (OUT / f"{w['id']}.webp").exists()
            or manifest.get(w["id"], {}).get("status") != "ok"]
    if not todo:
        print("nothing to do"); return
    import modal
    from PIL import Image
    model = modal.Cls.from_name("muse-models", "ZImageModel")()
    spent_s = 0.0; done = 0
    print("billing before:", json.dumps(billing())[:400], flush=True)
    for w in todo:
        est = (spent_s + IDLE_RESERVE_S) * L4_RATE
        if est >= args.stop_usd:
            print(f"STOP est US${est:.3f} >= stop US${args.stop_usd} after {done} images")
            break
        regen = manifest.get(w["id"], {}).get("regenerations", 0) + (1 if (OUT / f"{w['id']}.webp").exists() else 0)
        last_err = None
        for attempt in (1, 2):
            t0 = time.monotonic()
            try:
                res = model.generate.remote(prompt=prompt_for(w), width=832, height=1024,
                    steps=9, seed=seed_for(w["id"], regen + attempt - 1),
                    use_lora=False, lora_strength=0.0)
                wall = time.monotonic() - t0; spent_s += wall
                img = Image.open(io.BytesIO(res["image"])).convert("RGB")
                assert img.size == (832, 1024), img.size
                path = OUT / f"{w['id']}.webp"
                img.save(path, "WEBP", quality=80, method=6)
                size = path.stat().st_size
                if size > 160_000:
                    img.save(path, "WEBP", quality=66, method=6); size = path.stat().st_size
                manifest[w["id"]] = {"status": "ok", "world": w["name"], "npc": w["npc"]["name"],
                    "role": w["npc"]["role"], "seed": seed_for(w["id"], regen + attempt - 1),
                    "bytes": size, "wall_s": round(wall, 2), "attempts": attempt,
                    "regenerations": regen, "ts": int(time.time())}
                MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
                done += 1
                if done % 10 == 0 or done == len(todo):
                    print(f"{done}/{len(todo)} est=US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}", flush=True)
                last_err = None; break
            except Exception as e:
                wall = time.monotonic() - t0; spent_s += wall; last_err = e
                print(f"{w['id']} attempt {attempt} failed {wall:.1f}s: {e}", flush=True)
        if last_err is not None:
            manifest[w["id"]] = {"status": "failed", "world": w["name"],
                                 "error": str(last_err)[:300], "ts": int(time.time())}
            MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
    print(f"finished {done}/{len(todo)} wall={spent_s:.0f}s "
          f"est=US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}")
    print("billing after:", json.dumps(billing())[:400])

def make_contact_sheets(worlds):
    from PIL import Image, ImageDraw, ImageFont
    cols, tw, th, label_h = 5, 320, 394, 54
    per = 25
    font = ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc", 20)
    for sheet_i in range((len(worlds) + per - 1) // per):
        chunk = worlds[sheet_i * per:(sheet_i + 1) * per]
        rows = (len(chunk) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * tw, rows * (th + label_h)), (16, 16, 20))
        draw = ImageDraw.Draw(sheet)
        for i, w in enumerate(chunk):
            x, y = (i % cols) * tw, (i // cols) * (th + label_h)
            p = OUT / f"{w['id']}.webp"
            if p.exists():
                sheet.paste(Image.open(p).convert("RGB").resize((tw, th)), (x, y))
            draw.text((x + 8, y + th + 6), f"{w['id']} {w['name'][:10]}", fill=(240, 230, 200), font=font)
            draw.text((x + 8, y + th + 30), f"{w['npc']['name'][:12]} · {w['npc']['role'][:8]}",
                      fill=(170, 200, 220), font=font)
        out = OUT / f"contact-npc-{sheet_i + 1}.jpg"
        sheet.save(out, "JPEG", quality=82)
        print(out, sheet.size)

if __name__ == "__main__":
    main()
