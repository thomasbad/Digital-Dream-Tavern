#!/usr/bin/env python3
"""V3 iconic-landmark world images, varied compositions (14 starter sample).

Same landmarks/palettes as v2, but each world gets a DIFFERENT composition
(user feedback: not everything centred). Output assets/world-images-v3/.

Cost guard: L4 ~US$0.000206/s, estimate = wall seconds x rate + 60s
idle reserve; stops before --stop-usd (default 0.16, hard cap 0.20).
"""
import argparse, hashlib, io, json, subprocess, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "world-images-v3"
MANIFEST = OUT / "manifest.json"
L4_RATE = 0.000206
IDLE_RESERVE_S = 60

# id: (中文地標概念, English landmark brief, signature palette)
LANDMARKS = {
 "s01": ("擱淺喺潮汐泥灘嘅票形巨船，船身係一張巨型空白船票，桅杆掛滿無字票旗",
   "a colossal stranded sailing ship whose entire hull is shaped like one giant blank paper ticket, resting tilted on glistening tidal mudflats at low tide, its tall mast hung with dozens of small blank ticket-shaped flags, lantern-lit stone pier in the foreground, tide pools mirroring the ship",
   "teal dawn and amber lantern gold"),
 "s02": ("兩塊發熱巨型玉簡做山門雙柱，中間雲海石階直上宗門",
   "two towering glowing jade slips standing as the twin pillars of a mountain sect gate, carved with plain glowing grooves and no readable writing, a steep stone stairway rising between them through a sea of clouds toward a distant sect hall, pine branches framing the foreground",
   "emerald green, white cloud and warm jade gold"),
 "s03": ("成間鏢局就係一個巨型鐵鏢箱，銅鑰匙做大門，雨夜紅燈籠",
   "an entire wuxia escort agency built as one gigantic iron-bound escort chest with a tiled roof, its front door a huge copper keyhole gate with an oversized copper key still inserted, rain pouring off the eaves, red lanterns glowing through the downpour, wet flagstone courtyard",
   "rainy indigo night and lantern red"),
 "s04": ("三層高巨型燈籠入面嘅客棧，燈市街坊圍住佢",
   "a three-storey old Chinese inn built inside one gigantic glowing paper lantern, wooden balconies and windows shining through the lantern skin, festival street stalls and strings of small plain lanterns around its base, steam curling from its kitchen vent at dusk",
   "warm amber and magenta dusk"),
 "s05": ("天空裂開一隻巨型破碎登出門，像素碎片向下散落全息小鎮",
   "one colossal broken logout doorway torn open in the sky above a holographic fantasy town, its rectangular frame of fractured cyan light half dissolved into falling pixels, interface panels crumbling at the edges, market stalls below frozen mid-motion",
   "electric cyan and magenta glitch light"),
 "s06": ("霧港巨型煤氣燈塔，燈影入面有個冇主人嘅人影自己行返屋企",
   "one gigantic Victorian gas lamp towering like a lighthouse over a fog-drowned harbour street, its halo the only clear light in the grey mist, and on the wet cobblestones below a single long human shadow walking home alone with no person casting it, church spire and dock cranes fading behind",
   "ash grey fog and sickly gaslight green"),
 "s07": ("浮空學宮島，四種建築風格塔樓圍住一本巨型打開嘅書",
   "a floating academy island at the junction of many worlds, four towers in four different architectural styles - Chinese pavilion, gothic spire, neon dormitory, desert observatory - standing around one gigantic open book at its centre, bridges of light between them, several small moons in the sky",
   "violet twilight and moonlit silver"),
 "s08": ("黑帆海盜船擱淺喺白色鹽田鏡面，巨錨插喺鹽晶入面",
   "a black-sailed pirate brig stranded upright in the middle of blinding white geometric salt pans that mirror the sky, one gigantic iron anchor planted in cracked salt crystal in the foreground, salt warehouses and barrels at its hull, storm clouds gathering over a distant sea",
   "salt white, sail black and golden hour gold"),
 "s09": ("跪喺維修站嘅巨型機甲，雙手捧住自己發光嘅核心心臟",
   "one colossal weathered humanoid mech kneeling inside a frontier repair hangar, both huge hands cradling its own glowing core heart removed from its open chest, scaffolding and crane arms dwarfed beside it, desert mountains through the open hangar doors at dusk",
   "rust orange and hangar teal"),
 "s10": ("午夜巨鐘下面一間發光小食堂，蒸氣升起變成記憶泡泡",
   "a tiny glowing midnight diner standing directly beneath one gigantic city clock tower whose hands point at midnight, warm light spilling from its curtained windows onto wet asphalt, steam rising from its roof vent and turning into translucent memory bubbles drifting into the night",
   "deep midnight blue and diner orange"),
 "s11": ("沙漠正中一座紅色巨型郵筒塔，三條郵差路線旗向三個聚落延伸",
   "one gigantic red postbox tower rising from a vast desert, its slot glowing with lamplight, three lines of route flags and camel tracks radiating from its base toward three distant walled settlements, rippled dunes and a huge low sun behind it",
   "desert sand gold and postbox red"),
 "s12": ("宮殿屋頂垂下一幅巨型空白絲絹畫卷，卷尾浸入荷花池",
   "one gigantic blank silk scroll unrolling from the golden roof of an imperial palace pavilion all the way down into a still lotus pond, vermilion walls and peonies around it, a painter's brush resting on the pavilion rail, crescent moon above the roofline at dusk",
   "vermilion, imperial gold and peony pink"),
 "s13": ("梯田山坡上嘅小學校舍，屋頂插住一支巨型黃鉛筆做鐘樓，七棵樹排喺操場邊",
   "a small whitewashed rural primary schoolhouse on a terraced green hillside with one gigantic yellow pencil standing upright through its roof as a clock tower, exactly seven small trees in a row along the empty playground, a dirt path winding down through misty fields, late afternoon light",
   "terraced green and nostalgic warm sunlight"),
 "s14": ("地下擂台上方懸住一隻巨型舊拳套，單燈照住擂台",
   "one gigantic worn boxing glove suspended like a monument above a worn underground fighting ring, a single industrial lamp hanging beside it casting one dramatic beam through dust onto the canvas, brick arches and empty wooden benches in shadow around",
   "charcoal black and spotlight red"),
}


# id: (構圖類型中文, English composition instruction)
COMPOSITIONS = {
 "s01": ("水面倒影構圖", "Reflection composition: the stranded ticket-ship sits in the upper half of the frame and its near-perfect mirror reflection fills the entire lower half in still tide-pool water, the horizon line running across the middle, the real ship and its reflection forming one tall symmetrical shape"),
 "s02": ("對角線引導線", "Diagonal leading-line composition: the stone stairway cuts diagonally from the bottom-left corner up to the top-right, drawing the eye along its diagonal to the twin jade-slip gate pillars standing in the upper-right of the frame, sea of clouds filling the lower-right triangle"),
 "s03": ("前景框景", "Foreground frame composition: the whole scene is seen through a dark wet stone archway that frames the edges of the picture, the iron escort-chest agency with its copper keyhole gate glowing beyond the arch in the rain, red lanterns strung under the arch itself"),
 "s04": ("三分法偏右", "Rule-of-thirds composition with the subject on the right third: the gigantic glowing lantern inn stands on the right third of the frame, while the left two-thirds open onto the festival street with stalls, strings of small lanterns and dusk sky leading toward it"),
 "s05": ("極低角度仰望", "Extreme low-angle composition: camera almost on the ground looking steeply up, rooftops and market awnings silhouetted along the bottom edge, the colossal broken logout doorway in the sky looming overhead and filling the upper frame, pixels raining down toward the viewer"),
 "s06": ("剪影逆光", "Silhouette backlight composition: one truly gigantic Victorian gas lamp ten times taller than the harbour rooftops, rendered as a near-black silhouette against one huge halo of sickly green fog-light behind it, no people anywhere, only one ownerless long human shadow stretching across the wet cobblestones in the foreground"),
 "s07": ("俯瞰鳥瞰", "Aerial bird's-eye composition: looking down from high above at the floating academy island, its four different towers and the gigantic open book seen from overhead like a map, light-bridges radiating outward, cloud sea and small moons below and around the island edges"),
 "s08": ("細小旅人襯托比例", "Tiny-traveller scale composition: one tiny lone silhouetted traveller with a staff stands small in the lower foreground of the vast white salt pans, dwarfed by the black-sailed pirate brig stranded in the middle distance and the gigantic anchor planted in salt crystal beside it"),
 "s09": ("對角線全身機甲偏右", "Extreme close-up crop composition, camera very close: ONLY the mech's two enormous weathered hands cradling the glowing core heart fill the whole frame, fingers cropped by the left and right edges, the mech's head and legs completely out of frame, open chest armour behind the hands, hangar scaffolding blurred at the edges"),
 "s10": ("三分法偏左全場景", "Foreground occlusion layers composition, scene bleeding to every edge with absolutely no border or frame: large soft out-of-focus rain-beaded umbrella edges blur across the front corners of the frame, the glowing midnight diner sharp in the middle ground, the gigantic midnight clock tower rising behind it, night sky touching all four edges"),
 "s11": ("三分法偏左", "Rule-of-thirds composition with the subject on the left third: the gigantic red postbox tower stands on the left third of the frame, the right two-thirds a vast expanse of rippled dunes with three lines of route flags and camel tracks curving away toward distant settlements under a huge low sun"),
 "s12": ("畫卷右上垂落荷花池", "Winding S-curve path composition: the gigantic blank silk scroll leaves the palace roof and winds in a long S-curve down through the frame like a river, ending in the lotus pond in the opposite corner, vermilion walls and peonies along its banks"),
 "s13": ("室內望出室外", "Interior-looking-out composition: seen from inside a dim classroom, wooden window frames and a row of empty desks silhouetted in the foreground, through the tall windows the terraced hillside schoolyard with the gigantic yellow pencil clock tower and seven trees in warm sunlight outside"),
 "s14": ("置中對稱（對照）", "Centred symmetrical composition kept as the single contrast piece: the gigantic worn boxing glove hangs exactly in the centre above the ring, one industrial lamp beam falling straight down through dust onto the canvas, brick arches mirrored on both sides"),
}

def load_worlds():
    js = (ROOT / "src" / "worlds.js").read_text()
    return json.loads(js[js.index("["):js.rindex("]") + 1])

def seed_for(world_id):
    h = hashlib.sha256(f"ddt-world-image-v3-{world_id}".encode()).hexdigest()
    return int(h[:8], 16) % (2**31)

def prompt_for(world_id):
    concept, brief, palette = LANDMARKS[world_id]
    comp_zh, comp_en = COMPOSITIONS[world_id]
    return (
        f"Cinematic painterly concept art of one iconic landmark: {brief}. "
        f"{comp_en}. "
        f"Bold readable landmark silhouette, strong chiaroscuro contrast, "
        f"signature palette of {palette}, visible brushwork, dramatic sky. "
        f"Full-bleed scene filling the entire frame edge to edge, no borders, "
        f"no letterbox bars, no white margins, no poster frame, no labels or plates. "
        f"Plain unlettered surfaces throughout, blank banners and signs, clean image "
        f"with no text, no lettering, no watermark, no logos, no brand marks, "
        f"no close-up people; at most one or two tiny distant silhouetted figures for scale."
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
    ap.add_argument("--stop-usd", type=float, default=0.16)
    ap.add_argument("--contact-sheet", action="store_true")
    args = ap.parse_args()
    worlds = [w for w in load_worlds() if w["id"] in LANDMARKS]
    assert len(worlds) == 14
    OUT.mkdir(parents=True, exist_ok=True)
    if args.contact_sheet:
        make_contact_sheet(worlds); return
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
    print("billing before:", json.dumps(billing())[:300], flush=True)
    for w in todo:
        est = (spent_s + IDLE_RESERVE_S) * L4_RATE
        if est >= args.stop_usd:
            print(f"STOP est US${est:.3f} >= stop US${args.stop_usd}"); break
        prompt = prompt_for(w["id"])
        regen = manifest.get(w["id"], {}).get("regenerations", 0) + (1 if (OUT / f"{w['id']}.webp").exists() else 0)
        seed = seed_for(w["id"]) + regen * 104729
        last_err = None
        for attempt in (1, 2):
            t0 = time.monotonic()
            try:
                res = model.generate.remote(prompt=prompt, width=1024, height=576,
                    steps=9, seed=seed + (attempt - 1) * 104729,
                    use_lora=False, lora_strength=0.0)
                wall = time.monotonic() - t0; spent_s += wall
                img = Image.open(io.BytesIO(res["image"])).convert("RGB")
                assert img.size == (1024, 576), img.size
                path = OUT / f"{w['id']}.webp"
                img.save(path, "WEBP", quality=80, method=6)
                size = path.stat().st_size
                if size > 180_000:
                    img.save(path, "WEBP", quality=68, method=6); size = path.stat().st_size
                manifest[w["id"]] = {
                    "status": "ok", "name": w["name"],
                    "landmark_concept_zh": LANDMARKS[w["id"]][0],
                    "composition_zh": COMPOSITIONS[w["id"]][0],
                    "palette": LANDMARKS[w["id"]][2],
                    "seed": seed + (attempt - 1) * 104729, "prompt": prompt,
                    "file": path.name, "bytes": size, "wall_s": round(wall, 2),
                    "attempts": attempt, "regenerations": regen, "ts": int(time.time())}
                MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
                done += 1
                print(f"{w['id']} {w['name']} ok {size//1024}KB wall={wall:.1f}s "
                      f"est=US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}", flush=True)
                last_err = None; break
            except Exception as e:
                wall = time.monotonic() - t0; spent_s += wall; last_err = e
                print(f"{w['id']} attempt {attempt} failed {wall:.1f}s: {e}", flush=True)
        if last_err is not None:
            manifest[w["id"]] = {"status": "failed", "name": w["name"],
                                 "error": str(last_err)[:300], "ts": int(time.time())}
            MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
    print(f"finished {done}/{len(todo)} wall={spent_s:.0f}s "
          f"est=US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}")
    print("billing after:", json.dumps(billing())[:300])

def make_contact_sheet(worlds):
    from PIL import Image, ImageDraw, ImageFont
    cols, tw, th, label_h = 2, 768, 432, 76
    rows = (len(worlds) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tw, rows * (th + label_h)), (18, 18, 22))
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc", 30)
    font2 = ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc", 22)
    for i, w in enumerate(worlds):
        x, y = (i % cols) * tw, (i // cols) * (th + label_h)
        p = OUT / f"{w['id']}.webp"
        if p.exists():
            sheet.paste(Image.open(p).convert("RGB").resize((tw, th)), (x, y))
        else:
            draw.rectangle([x, y, x + tw, y + th], fill=(60, 30, 30))
            draw.text((x + 12, y + 12), "MISSING", fill=(255, 180, 180), font=font)
        draw.text((x + 10, y + th + 4), f"{w['id']} {w['name']}",
                  fill=(240, 235, 220), font=font)
        concept = COMPOSITIONS[w["id"]][0] + "｜" + LANDMARKS[w["id"]][0]
        draw.text((x + 10, y + th + 42), concept[:34],
                  fill=(190, 190, 200), font=font2)
    out = OUT / "contact-starters-v3.jpg"
    sheet.save(out, "JPEG", quality=85)
    print(out, sheet.size, out.stat().st_size // 1024, "KB")

if __name__ == "__main__":
    main()
