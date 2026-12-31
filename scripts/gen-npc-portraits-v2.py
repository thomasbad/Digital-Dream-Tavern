#!/usr/bin/env python3
"""95 NPC half-body portraits for the portal, Modal Z-Image batch.

One iconic NPC per world (portal/worlds-data.json). Warm batch in one
process, checkpoint manifest per image, cost guard: estimate = wall x
L4 rate + 60s idle reserve; stops before --stop-usd (default 0.80,
hard cap US$1.00 approved). Output assets/npc-portraits-v2/<id>.webp.
"""
import argparse, hashlib, io, json, subprocess, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "npc-portraits-v2"
MANIFEST = OUT / "manifest.json"
L4_RATE = 0.000206
IDLE_RESERVE_S = 60

# Per-genre outfit variants: index within genre guarantees neighbours differ.
OUTFITS = {
 "星際貿易": [
  "a deep-violet broker coat with gold-trimmed high collar, holographic price rings on three fingers, star-chart scarf",
  "a patched grey smuggler jacket with many zip pockets, tinted goggles pushed up on the forehead, cargo manifest tablet under one arm",
  "an ivory spice-trader robe with embroidered amber sash, brass scale earrings, scent vials on a chest bandolier",
  "a dark green salvage jumpsuit with magnetic tool harness, one glove removed, hull-plate shoulder guard",
  "a crimson guild-master long coat with silver chain of office, white gloves, ledger slate in hand",
  "a hooded indigo courier suit with glowing route-lines on the sleeves, courier satchel across the chest",
  "a black auctioneer tailcoat with a single emerald brooch, auction gavel resting on the shoulder",
  "a navy captain uniform with brass buttons and a star-map cape lining, peaked cap held in one hand",
  "a beige customs officer coat with stamped permit tags hanging from the belt, inspection monocle",
  "a teal escort pilot flight jacket with squadron patches and a helmet tucked under one arm",
  "a sand-coloured drone-herder vest over a thermal suit, control gauntlet on the left forearm"],
 "神秘恐怖": [
  "a brown tweed innkeeper waistcoat with rolled shirtsleeves, room keys on a heavy iron ring",
  "a black abbess habit with a silver rosary and candle-wax stained cuffs, stern veil framing the face",
  "a waxed lighthouse keeper coat with brass buttons, storm lantern in hand, salt-stiffened beard or hair",
  "a faded cassock with a cracked wooden cross, ash smudged on the forehead",
  "a dusty archivist frock coat with ink-stained fingers, catalogue cards fanned in one hand",
  "a salt-crusted pilgrim shawl over a plain dress or shirt, pilgrim staff resting on the shoulder",
  "a plague-doctor inspired leather coat with a beaked mask pushed up on the head, herb pouch at the neck",
  "a theatre usher uniform with torn gold braid, holding a torn ticket stub between two fingers",
  "a gravedigger canvas coat with a shovel over one shoulder, earth under the fingernails",
  "a veiled mourning outfit with jet-black lace gloves, holding a small portrait locket"],
 "西方奇幻": [
  "a green elven ranger cloak with leaf-shaped brooch, bow slung across the back, braided hair with silver beads",
  "a weathered dragon-border scout leathers with scale-pattern pauldron, burn scar on one forearm",
  "a forest lord circlet of woven branches, moss-green velvet mantle over bark-brown tunic",
  "a dwarf-forged riveted breastplate over a soot-stained apron, braided beard or hair with iron rings",
  "a mercenary captain half-plate with a torn blue banner sash, dented helm under one arm",
  "a temple priest white-and-gold vestments with a sun medallion, incense censer hanging from the wrist",
  "a plague-town innkeeper apron over a patched dress or shirt, herb bundle tied at the waist",
  "a knight-commander polished plate with a white plume crest, gauntlet resting on a sword pommel",
  "a mourning royal black velvet gown or doublet with a small crown brooch, key to a tomb on a chain",
  "a dwarf smith leather apron with hammer and tongs at the belt, singed eyebrows, forge glow on the face"],
 "賽博末世": [
  "a street mercenary matte-black tactical jacket with one chrome cybernetic arm, neon-yellow collar light",
  "a clinic-street hacker hoodie with cable braids plugged into a neck port, AR glasses with scrolling reflections",
  "a wasteland convoy driver dust coat with respirator hanging at the neck, patched driving gloves",
  "a corporate dome executive sharp white suit with a glowing company pin, augmented iris ring",
  "a hacker-monk shaved head with circuit tattoos, saffron-and-black tech robe, prayer beads wired with LEDs",
  "a radiation farmer hazmat vest over overalls, dosimeter badge blinking amber, sun-cracked skin",
  "a memory broker elegant dark coat with a vial of glowing blue memory fluid on a chain",
  "a gang truce-zone mediator long coat with two rival gang colours stitched on opposite sleeves",
  "a subway kingdom conductor uniform with brass lantern and a crown made of transit tokens",
  "a sky-advertising tower climber harness and reflective jacket, safety line clipped to the belt"],
 "東方神話": [
  "a mountain god scholar pale robe with pine-pattern sleeves, jade tablet in hand, mist curling at the shoulders",
  "a river god ceremonial blue-green robe with wave embroidery, wet hem, reed flute at the waist",
  "a herb gatherer hemp clothes with a woven basket of glowing herbs on the back, straw hat hanging behind",
  "a fox-spirit innkeeper red-and-white robe with fox-ear hair ornaments, sly smile, sake cup in hand",
  "a Kunlun gatekeeper white fur-trimmed robe, bronze mirror pendant, snow on the shoulders",
  "a spirit-market beast keeper patchwork robe with small bells, a tiny spirit beast on one shoulder",
  "a river-bride village elder indigo festival clothes with silver hairpins, red thread bracelet",
  "a phoenix grove keeper flame-patterned silk robe, single phoenix feather hairpin",
  "an underworld courier black robe with a lantern bearing a glowing seal, paper talismans at the belt",
  "an underworld judge stern dark robe with a tall official hat, brush and judgement ledger in hand"],
 "海洋奇幻": [
  "a salvage diver patched brass-and-leather diving suit with the helmet under one arm, barnacles on the shoulder plate",
  "a tide priestess or priest sea-green ceremonial robe with shell necklaces, wet hair, conch horn at the waist",
  "a mermaid opera singer scale-patterned evening gown or tailcoat, pearl hair ornaments, dramatic stage makeup",
  "a pearl merchant silk coat with abacus and pearl strings, magnifying loupe on a chain",
  "a whale-song keeper indigo robe with sound-wave embroidery, listening shell pressed near one ear",
  "a reef guard coral-and-bronze armour with a trident resting on the shoulder, seaweed-green cloak",
  "a wandering mermaid traveller kelp-woven shawl over a sailor shirt, map tube across the back",
  "a customs officer of the pearl tax gate formal teal uniform with shell-shaped buttons, stamp seal in hand",
  "a ghost-fleet harbourmaster tattered admiral coat with spectral blue trim, ship bell rope in hand",
  "a submarine forge smith heat-scarred apron over scale-mail, glowing forge tongs in hand"],
 "時間奇幻": [
  "a reincarnator layered clothes from three different eras stitched together, old pocket watch in hand",
  "a watch repairer waistcoat with magnifier headband, tiny gears pinned to the chest, tweezers in hand",
  "a time-bank clerk pinstripe suit with hourglass cufflinks, ledger of borrowed years under one arm",
  "an old-age market trader shawl and spectacles on a chain, selling bottled memories in a basket",
  "a childhood-street keeper school-uniform inspired coat with a spinning top in hand, nostalgic smile",
  "a midnight librarian long cardigan with a bookmark ribbon, holding a book whose pages glow at the edges",
  "a countdown arena announcer flamboyant coat with a large stopwatch medallion",
  "a time smuggler hooded coat with many hidden watch pockets, one hand raised in a hush gesture",
  "an eternal wedding hall keeper white formal wear with a wilted boutonniere, holding an unlit candle",
  "a calendar mage robe printed with shifting calendar grids, brass astrolabe in hand"],
 "混沌邊疆": [
  "a scavenger patched long coat with scrap-metal shoulder guard, goggles and a sack of salvage",
  "a flagless fortress lord worn military coat with no insignia, scarred hands resting on a sword hilt",
  "a bounty-town black marketeer wide-brim hat and coin purse, wanted posters tucked in the belt",
  "a refugee harbour guide layered shawls with a lantern and a bundle of route ribbons",
  "a duelling-ground doctor blood-stained apron over a waistcoat, surgical kit roll under one arm",
  "a scavenger-king crown of welded scrap over a fur-trimmed coat, rings on every finger",
  "a neutral clinic medic white coat with a red-cross armband, stethoscope and calm tired eyes",
  "a mad prophet rags with chalk symbols on the skin, wild hair, pointing at the sky",
  "a frontier sentinel long rifle slung on the back, dust mask pulled down, watchful squint",
  "a black-market judge black robe with a gavel and a scale of coins, one eye covered by a patch"],
}
STARTER_LOOK = {
 "s01": "a dock labourer rolled-up work shirt with rope belt and tide-stained trousers, cargo hook in hand, foggy pier behind",
 "s02": "a spirit-beast keeper practical sect robe with beast-feed pouches, a small glowing spirit fox at the shoulder, mountain sect steps behind",
 "s03": "a jianghu pharmacist dark robe with medicine gourd at the waist, herb knife in hand, rainy inn street behind",
 "s04": "a lantern-town innkeeper warm cloth jacket holding a tea tray, festival lanterns behind",
 "s05": "a holographic healer glowing white-and-cyan game armour with a healing staff, pixel town behind",
 "s06": "a 1920s antique dealer long grey coat holding a brass pocket watch, foggy harbour behind",
 "s07": "a senior academy student mixed-style uniform with a small spirit beast on the shoulder, floating towers behind",
 "s08": "a first mate salt-stained coat with a cutlass at the waist, black sails behind",
 "s09": "an old mech veteran worn flight suit with harness, a kneeling weathered mech behind in a hangar",
 "s10": "a midnight diner owner apron over a rolled-sleeve shirt, holding a steaming bowl, neon rainy street behind",
 "s11": "a desert mechanic oil-stained coveralls with a wrench, red postbox tower and dunes behind",
 "s12": "a Hanlin academician embroidered silk scholar robe holding a scroll, palace pavilion behind",
 "s13": "a shrine keeper plain rural clothes with a broom and incense bundle, terraced hills behind",
 "s14": "a boxing referee striped shirt with a whistle on a cord, worn ring ropes behind",
}
# 年齡分配（2026-12-31 用戶：太多老人家）：青年/中年為主，
# 老人只俾身份本身係長輩嘅角色，或約十四分一隨機，整體壓到約一成。
PEOPLE = [
 "a woman in her early thirties with sharp intelligent eyes and dark hair in a practical knot, slim build, smooth youthful skin, dark hair with no grey",
 "a man in his late thirties with a weathered face, short beard and calm steady gaze, broad shoulders, dark hair with no grey",
 "a young woman in her mid twenties with bright determined eyes and long hair tied back, athletic build, smooth youthful skin",
 "a man in his early forties with a strong jaw and short dark hair, sturdy build, only faint lines at the eyes",
 "a woman in her late thirties with an elegant composed bearing and hair pinned up, tall slender build, smooth skin, dark hair",
 "a young man in his late twenties with an earnest expression and tousled hair, lean build, smooth youthful skin",
 "a woman in her late twenties with a cool reserved expression and a scar through one eyebrow, toned build, smooth youthful skin",
 "a man in his early thirties with a shaved head and a tattoo along one side of the neck, muscular build, smooth skin",
 "a woman in her mid thirties with curly hair and freckles, warm grin, curvy build, smooth skin, dark hair with no grey",
 "a young man in his early twenties with delicate features and hair in a topknot, slender build, smooth youthful skin",
 "a woman in her early forties with confident eyes and dark hair in a low ponytail, athletic build, smooth skin",
 "a man in his mid thirties with wavy dark hair and a trimmed moustache, lean build, smooth skin",
]
ELDER_PEOPLE = [
 "an elderly woman in her sixties with kind wrinkled eyes and silver hair in a bun, slight build",
 "an elderly man in his seventies with a long white beard and deep-set eyes, stooped but dignified",
]
ELDER_ROLE_WORDS = ("老兵", "長老", "師父", "祖師", "老翁", "老婆婆", "太上")
# 逐張修正覆寫：性別/身份/造型錯嘅標誌 NPC，prompt 直接用呢段人物+服裝
PERSON_OVERRIDES = {
 "w14": "a woman in her early thirties, clearly female, sharp intelligent eyes, long dark brown hair braided over one shoulder, slim athletic build, smooth youthful skin, wearing a dark green waxed tower-keeper long coat with brass buttons and a leather belt of iron keys, holding a storm lantern, a silver dagger at her waist, misty lakeside tower and pine forest behind",
 "w19": "a woman in her mid thirties, clearly female, calm scholarly eyes, dark hair under a white nun veil, slender build, smooth skin, wearing a dark blue nun habit with a small silver cross and a librarian key ring at the waist, holding an old leather-bound book, candlelit old library shelves behind",
 "w13": "a man in his early forties, clearly male, composed stern eyes, short dark hair with no grey, tall build, smooth skin, wearing a black abbot robe with a silver rosary and a heavy iron key at the belt, misty monastery cloister behind",
 "s13": "a tall adult man in his late thirties with normal realistic body proportions and a normally sized head, clearly male, kind weathered eyes, short black hair with no grey, broad shoulders, smooth skin, wearing a plain indigo rural Chinese jacket, holding a broom over one shoulder, terraced hills behind, waist-up crop showing only head torso and arms, legs not visible, plain sky with no moon and no signage",
 "w18": "a woman in her early thirties, clearly female, alert intelligent eyes, dark brown hair in a braid, slim build, smooth youthful skin, wearing a dark waxed quarantine keeper coat with brass buttons and a leather satchel of sealed letters, holding a storm lantern, foggy checkpoint gate behind",
 "w27": "a man in his late thirties, clearly male, solemn eyes, dark hair tied back, tall build, smooth skin, wearing white-and-gold temple priest vestments fully covering the chest with a sun medallion, holding an incense censer, wizard tower temple interior behind",
 "w20": "a man in his mid thirties, clearly male, tired determined eyes, short dark hair and stubble, sturdy build, smooth skin, wearing a salt-crusted pilgrim keeper coat with a staff and a storm lantern, white salt pillars and barren plain behind",
 "w56": "a woman in her late twenties, clearly female, serene eyes, long wet dark hair, slender build, smooth youthful skin, wearing a sea-green ceremonial robe with shell necklaces, holding a large conch shell, tide temple columns and sea behind, image filling the frame edge to edge with no white border",
 "w47": "a woman in her late twenties, clearly female, lively sharp eyes, long dark hair in a high ponytail with fox-ear hair ornaments, slim build, smooth youthful skin, wearing a red-and-white spirit-market keeper robe with small bells at the waist, holding a sake cup, a tiny glowing spirit fox on one shoulder, lantern-lit spirit market street behind",
 "w78": "a man in his mid thirties, clearly male, wary sharp eyes, short dark hair and stubble, lean muscular build, smooth skin, wearing a worn frontier mercenary long coat with a bandolier and a short sword at the waist, dusty prophet village street behind",
}
POSES = [
 "three-quarter view looking slightly past the camera",
 "facing the camera with chin raised confidently",
 "turned half away, glancing back over one shoulder",
 "arms crossed, weight shifted to one side",
 "one hand raised mid-gesture as if explaining something",
 "head tilted, listening intently, one eyebrow raised",
 "leaning slightly forward with an inviting smile",
 "profile-leaning view with gaze directed off-frame",
]
PALETTES = ["teal and amber","crimson and charcoal","jade green and gold","indigo and silver","violet and copper","sand and rust red","deep blue and pearl white","emerald and bronze","magenta and midnight blue","warm ochre and slate grey"]

_genre_counter = {}
def prompt_for(w):
    idx = _genre_counter.get(w["genre"], 0); _genre_counter[w["genre"]] = idx + 1
    h = int(hashlib.sha256(("v2-"+w["id"]).encode()).hexdigest()[:8], 16)
    # 性別跟 NPC 設定（worlds-data npc.gender），唔再 hash 隨機，免名/代詞/立繪唔夾
    gender = (w.get("npc") or {}).get("gender")
    role = (w.get("npc") or {}).get("role", "")
    elder = any(k in role for k in ELDER_ROLE_WORDS) or h % 14 == 0
    base = ELDER_PEOPLE if elder else PEOPLE
    pool = [x for x in base if ("woman" in x) == (gender == "女")] if gender in ("男", "女") else base
    person = pool[h % len(pool)]
    pose = POSES[(h // 7) % len(POSES)]
    palette = PALETTES[(h // 13) % len(PALETTES)]
    if w["id"] in PERSON_OVERRIDES:
        return (
            f"Cinematic painterly half-body character portrait of {PERSON_OVERRIDES[w['id']]}, {pose}. "
            f"This is a {w['npc']['role']} in a {w['genre']} setting, "
            f"waist-up framing, head and shoulders large in frame, at most one hand visible holding a prop naturally, "
            f"anatomically correct head neck shoulders and hands, background softly out of focus filling the whole frame, "
            f"{palette} colour palette, character positioned off-centre, cinematic side lighting, visible brushwork, "
            f"expressive face with natural skin texture. "
            f"IMPORTANT: absolutely no halo, no ring, no circle, no compass rose, no glowing disc, no full moon, "
            f"no round window and no arch framing behind or around the head; the head must be against a plain "
            f"uncluttered background area with no circular shapes anywhere in the image. "
            f"Full-bleed image edge to edge, no borders, no letterbox, no text, no lettering, "
            f"no watermark, no logo, single person only."
        )
    if w["id"] in STARTER_LOOK:
        outfit = STARTER_LOOK[w["id"]]
    else:
        variants = OUTFITS.get(w["genre"], [])
        outfit = variants[idx % len(variants)] if variants else "distinctive clothing fitting the world"
    return (
        f"Cinematic painterly half-body character portrait of {person}, {pose}, "
        f"wearing {outfit}. This is the {w['npc']['role']} of the world \u300c{w['name']}\u300d ({w['genre']}), "
        f"the outfit and props must clearly belong to that world and role, unique and specific, "
        f"not a generic uniform. Waist-up framing, head and shoulders large in frame, "
        f"at most one hand visible holding a prop naturally, anatomically correct head neck shoulders and hands. "
        f"Background: a busy eye-level street or interior scene from that world filling the whole frame, softly out of focus, {palette} colour palette, the character positioned off-centre, "
        f"cinematic side lighting, visible brushwork, expressive face with natural skin texture. "
        f"IMPORTANT: absolutely no halo, no ring, no circle, no compass rose, no glowing disc, no full moon, no round window and no arch framing behind or around the head; the head must be against a plain uncluttered background area with no circular shapes anywhere in the image. "
        f"Full-bleed image edge to edge, no borders, no letterbox, no text, no lettering, "
        f"no watermark, no logo, single person only."
    )

LOGO_PROMPT = (
 "Premium game logo emblem on pure black background, centred: an ornate electronic compass rose "
 "fused with a glowing open dream doorway, neon yellow and cyan circuit traces radiating like "
 "feng-shui luopan rings, neon glow, intricate symmetrical emblem, cinematic rim light, plain blank doorway with no signboard above it, "
 "absolutely no text, no letters, no words, no signage, no characters, no watermark, full-bleed square composition with generous black margins"
)

def seed_for(world_id, regen=0):
    h = hashlib.sha256(f"ddt-npc-v2-{world_id}".encode()).hexdigest()
    return int(h[:8], 16) % (2**31) + regen * 104729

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
    ap.add_argument("--logo", action="store_true")
    args = ap.parse_args()
    worlds = json.loads((ROOT / "portal" / "worlds-data.json").read_text())
    if args.logo:
        worlds = [{"id": "logo-emblem", "name": "logo", "genre": "logo",
                   "npc": {"name": "logo", "role": "emblem"}}] + worlds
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
                is_logo = w["id"] == "logo-emblem"
                res = model.generate.remote(prompt=LOGO_PROMPT if is_logo else prompt_for(w),
                    width=1024 if is_logo else 832, height=1024,
                    steps=9, seed=seed_for(w["id"], regen + attempt - 1),
                    use_lora=False, lora_strength=0.0)
                wall = time.monotonic() - t0; spent_s += wall
                img = Image.open(io.BytesIO(res["image"])).convert("RGB")
                assert img.size == ((1024, 1024) if is_logo else (832, 1024)), img.size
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
