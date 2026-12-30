#!/usr/bin/env python3
"""Generate one atlas card image per official world (95) on Modal Z-Image.

Warm batch: one process, one reused ZImageModel instance, checkpoint
manifest after every image. Images land in assets/world-images/<id>.webp
(1024x576). They are uploaded to D1 by scripts/upload-world-images.py and
are NOT committed to GitHub; rerun this script to regenerate them.

Cost guard: L4 ~US$0.000206/s. Estimated spend = sum of per-call wall
seconds (first call includes cold load) x rate + 60s idle-tail reserve.
Stops before exceeding --stop-usd (default 0.80). Billing summary is
checked every 20 images and printed (billing may lag).

Usage (Modal venv python):
  gen-world-images.py --only s01,s02        # subset
  gen-world-images.py --starters            # 14 starter worlds
  gen-world-images.py --advanced            # 81 advanced worlds
  gen-world-images.py --all
  gen-world-images.py --only w32 --force --seed-bump 1   # regenerate
  gen-world-images.py --contact-sheet starters|advanced1|advanced2|advanced3
"""
import argparse, hashlib, io, json, subprocess, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "world-images"
MANIFEST = OUT / "manifest.json"
L4_RATE = 0.000206  # US$/s, measured reference
IDLE_RESERVE_S = 60

# Hand-written scene brief per world: landmark geography/architecture/sky
# that carries the world's genre, hook and power rule. No people close-ups.
SCENES = {
 # 起步十四界
 "s01": "a tidal harbour at low tide before dawn, a lone unnamed sailing ship stranded on wet mudflats, lantern-lit stone pier, mooring ropes and tide pools reflecting a pale moon, gulls circling, mist over the estuary",
 "s02": "a xianxia mountain sect gate above a sea of clouds at sunrise, white stone paifang archway and steep stairway carved into a green peak, pine trees, distant floating pavilions, a faint warm glow of a jade slip on the steps",
 "s03": "a rain-soaked wuxia escort agency courtyard at night, tiled roofs dripping, a locked iron-bound escort chest under a covered cart, red lanterns blurred by rain, wet flagstones, a lone sword rack by the gate",
 "s04": "a cosy old Chinese inn on a lantern festival street at dusk, wooden balconies, hanging paper lanterns in warm amber, steam rising from kitchen windows, market stalls with plain unlettered cloth banners, cobblestone lane",
 "s05": "a holographic virtual world plaza glitching at its edges, translucent blue interface panels dissolving into pixels above a fantasy town square, a missing logout gate of fractured light, NPC market stalls frozen mid-motion, dawn sky split between two render styles",
 "s06": "a fog-drowned Victorian harbour city street under gas lamps, thick grey mist swallowing rooftops, wet cobblestones, a church spire and dock cranes fading into fog, one lamp halo brighter than the rest, moored tall ships barely visible",
 "s07": "an impossible academy built at the junction of many worlds, a grand campus where a Chinese pavilion, a gothic tower, a neon dormitory and a desert observatory share one courtyard, several small moons in a violet sky, bridges of light between buildings",
 "s08": "white salt flats beside a pirate cove at golden hour, geometric salt pans mirroring the sky, a black-flagged brig anchored beyond wooden salt warehouses, barrels and drying racks, distant storm clouds over the sea",
 "s09": "a frontier mecha repair hangar at dusk, a huge weathered humanoid mech kneeling among scaffolding and crane arms, sparks from a welding torch, desert mountains beyond the open hangar doors, warning lights amber and red",
 "s10": "a tiny midnight diner glowing on a quiet modern city backstreet, warm light spilling from noren-curtained windows onto wet asphalt, steam curling into cold night air, empty stools visible through glass, sleeping apartment blocks around",
 "s11": "a vast desert postal route between warring settlements, a lone camel caravan silhouette crossing rippled dunes toward a walled oasis town, a distant rival fortress on another ridge, huge low sun, dust haze, a weathered route marker stone",
 "s12": "an imperial Chinese palace garden at dusk, vermilion walls and golden tiled roofs around a still lotus pond, a painter's pavilion with hanging silk scrolls left blank, peonies, long shadows, a crescent moon over the palace roofline",
 "s13": "a small rural mountain primary school in late afternoon, a whitewashed single-storey schoolhouse with a flagpole and empty playground, terraced fields and misty green hills behind, a dirt path winding down to a village, warm nostalgic light",
 "s14": "an underground fighting arena beneath an old city, a worn boxing ring under a single hanging industrial lamp, brick arches, dust in the light beam, empty wooden benches, a pair of gloves left on the ring apron",
 # 星塵商路 (space trade)
 "w01": "a floating bazaar space station above a ringed planet, domed market decks and docking arms crowded with cargo pods and small freighters, warm market lights against deep space, a huge planet horizon below",
 "w02": "a black-market stargate in a dark nebula, a colossal ring gate with illicit docked smuggler ships, running lights in red and violet, asteroid shadows, no official markings, starfield dust",
 "w03": "a spice convoy route between amber nebula clouds, a line of ornate cargo haulers with sail-like solar wings crossing a golden dust lane, a distant desert planet, long shadows in space",
 "w04": "a derelict starship salvage port, skeletal hulls of great ships cut open by gantry cranes, sparks drifting, a rust-red planet filling the sky, floodlights on stacked engine blocks",
 "w05": "a twin-star stock exchange station, two suns flanking a glass-domed trading spire, streams of tiny shuttle traffic between orbital platforms, reflective hulls, deep blue space",
 "w06": "a smugglers' moon hideout, a crater settlement of domes and hidden hangars on a grey moon, a gas giant rising over the crater rim, one ship slipping away with lights dimmed",
 "w07": "an auction planet, a palatial orbital auction house above a jewel-like world, gilded docking spires, luxury yachts in holding patterns, nebula curtains in teal and gold",
 "w08": "a courier fleet home port, rows of sleek messenger ships in launch cradles along a orbital dock, signal beacons blinking in sequence, a blue planet dawn below",
 "w09": "a customs fortress at a stargate chokepoint, an armoured orbital bastion with inspection arms gripping a waiting freighter, searchlights, queued ships stretching into the dark",
 "w10": "a stardust bank branch, a monumental vault-station of white stone and brass rings orbiting a quiet planet, armoured tugs towing sealed containers, serene and imposing",
 "w11": "an unmanned cargo belt, an endless river of automated container pods flowing between distant stations through an asteroid field, blinking navigation lights, cold starlight, no crew anywhere",
 # 古神邊境 (cosmic horror)
 "w12": "a sleepy coastal town under a wrong sky, crooked houses and a harbour of still black water, every window dark, a vast faint shape implied in the clouds above, sickly green-grey dawn",
 "w13": "a monastery behind a wall of fog, a stone abbey on a cliff half-swallowed by a vertical curtain of mist, one candlelit window, dead trees, crows, cold blue light",
 "w14": "a perfectly still mirror lake in a pine forest at twilight, the reflection showing a subtly different sky with an extra moon, a small empty rowboat, mist on the water",
 "w15": "a silent clock tower in an abandoned square, a great clock face with hands stopped, pigeons frozen on ledges, long evening shadows, no people, dust and stillness",
 "w16": "an ancient sacrificial theatre carved into a hillside at night, concentric stone seats around a dark altar stage, braziers with low flames, stars too dense overhead, mist in the orchestra pit",
 "w17": "a border lighthouse on a black rock coast, its beam sweeping over a sea that ends in a wall of darkness, waves frozen mid-crash, a keeper's cottage with one lit window",
 "w18": "a dream quarantine station, a sterile white pavilion complex on a misty moor, glass isolation domes with sleeping silhouettes barely visible, searchlights in fog, clinical and eerie",
 "w19": "a library of old gods, an immense dark hall of towering shelves and chained tomes, a single shaft of dusty light, ladders vanishing upward, stone statues with covered faces",
 "w20": "a salt pillar wasteland under a bleached sky, white eroded pillars like frozen figures across cracked earth, a ruined road, heat haze, one distant dark doorway standing alone",
 "w21": "an echo cavern, a vast underground grotto with a still black pool, stalactites like organ pipes, faint ripples with no source, cold blue phosphorescent moss",
 # 劍與王冠 (western fantasy)
 "w22": "a broken-sword royal capital, a medieval city of spires around a colossal snapped sword monument thrust into the plaza, banners plain and unlettered, dawn light, ravens",
 "w23": "a dragon-breath borderland, scorched frontier fields and a watchtower facing volcanic mountains, a distant dragon silhouette crossing a smoke-red sky, ember drift",
 "w24": "an elven ebbing forest, ancient silver-barked trees and fading golden leaves, ruined elven arches reclaimed by moss, soft god rays, a still stream",
 "w25": "a dwarven forge city inside a mountain, terraced stone halls and molten channels, great chimneys and waterwheels, orange forge glow against blue mountain dusk",
 "w26": "ruins of a knightly order, a roofless chapter house and broken cloisters on a windswept hill, a fallen statue of a knight, wildflowers in cracked flagstones, storm light",
 "w27": "a forest of wizard towers, mismatched crooked towers rising from misty woods, lit windows, floating rocks and a slow river of light between towers, twilight violet sky",
 "w28": "a plague village in grey rain, shuttered cottages along a muddy lane, a bell tower, quarantine markers of plain cloth, crows on rooftops, desaturated light",
 "w29": "a tournament city at festival dawn, lists and grandstands with plain coloured pennants, a castle above, morning mist over the tiltyard, banners without lettering",
 "w30": "a crown mausoleum, a monumental royal tomb complex on a hill, rows of stone kings seated in niches, a giant crown relief, cold morning fog, cypress trees",
 "w31": "a border free city at a river crossing, a bustling medieval market town with a stone bridge, guild halls and caravan wagons, two different banners flying, golden afternoon",
 # 霓虹廢土 (cyberpunk wasteland)
 "w32": "a neon undercity canyon, stacked tenements and noodle stalls under pink and cyan neon glow with plain unlettered light panels, steam, rain-slick alleys, elevated rail above",
 "w33": "a cyberware clinic street at night, rows of small clinics with glowing plain signs, chrome and glass facades, wet pavement reflections, a towering arcology behind",
 "w34": "a wasteland convoy camp at dusk, armoured trucks circled around campfires in cracked desert, a ruined highway overpass, dust storm on the horizon, sodium lights",
 "w35": "a corporate dome district, a pristine glass dome of towers and green terraces rising from grey wasteland, security drones, stark contrast between inside light and outside ruin",
 "w36": "a hacker monastery, an old temple retrofitted with server racks and cables, monks' cells lit by monitor glow, incense smoke mixing with coolant mist, dawn through lattice windows",
 "w37": "a radioactive farm, mutated oversized crops under a hazy yellow sky, rusted irrigation rigs, warning beacons, a farmhouse with patched solar panels, distant cooling towers",
 "w38": "a memory exchange, a vaulted trading hall of glass memory vials glowing amber on endless shelves, brass counters, moody chiaroscuro, no readable labels",
 "w39": "a gang truce zone, a derelict plaza divided by painted lines and barricades, two sides' plain banners, a single neutral food stall in the middle, tense dusk light",
 "w40": "an old subway kingdom, a grand flooded metro station turned into a settlement, trains as houses, lantern light on tiled vaults, underground river reflections",
 "w41": "a sky advertising tower, a colossal tower projecting huge blank holographic shapes over a ruined city, searchlights, smog, tiny rooftop settlements below",
 # 山海異聞 (eastern mythology)
 "w42": "a Baize academy in misty mountains, white-walled Chinese academy halls and a great library tower among pines, a mythical white beast statue at the gate, morning mist, cranes",
 "w43": "a flood-dragon ferry crossing, a wide river gorge with a stone ferry pier, coiling dragon shape implied in mist above rapids, lantern boats, steep green cliffs",
 "w44": "a mountain god temple fair at dusk, a hillside temple with festival lanterns and market stalls along stone steps, incense smoke, plain banners, forested peaks behind",
 "w45": "a fox-spirit courier station on a mountain road at night, a small wooden relay inn with warm windows, stone fox statues, fireflies, a full moon over pine ridges",
 "w46": "the foot of Mount Kunlun, an immense sacred mountain wall rising into clouds, a pilgrim path of stone steps, prayer flags plain and unlettered, alpine meadows and yaks in far distance",
 "w47": "a spirit market in a bamboo forest at twilight, stalls of glowing mushrooms and paper umbrellas, paper lanterns, mist, shadowy small shapes between stalls, no close figures",
 "w48": "a river-god bride village, a riverside village with a decorated wedding boat and red lanterns on the water, willow trees, a small river temple, melancholy dusk",
 "w49": "a phoenix wutong forest, golden-leaved wutong trees around a still lake, a distant phoenix silhouette trailing embers across a dawn sky, petals drifting",
 "w50": "an underworld courier road, a stone road through dark misty plains with relay pavilions and paper lanterns, a river of faint lights in the distance, grey-blue gloom",
 "w51": "a chess-playing immortals mountain, a flat peak with a giant stone go board, two empty stone seats, sea of clouds below, pine tree leaning over the board, serene dawn",
 # 深海王庭 (ocean fantasy)
 "w52": "an underwater coral royal court, a palace of coral spires and pearl domes in blue-green depths, shafts of surface light, schools of small fish, giant clam gates",
 "w53": "a shipwreck graveyard on the seabed, rows of sunken galleons in silt, masts like a drowned forest, pale light from above, drifting particles",
 "w54": "a mermaid opera house underwater, a shell-shaped amphitheatre of coral and mother-of-pearl, glowing stage arch, bubbles rising, deep teal water",
 "w55": "a deep-sea prison, a fortress of black basalt cells chained to a trench wall, barred glowing windows, anglerfish lights in the dark, crushing depth",
 "w56": "a tidal temple on a reef at low tide, stone pillars and a moon gate surrounded by tidal pools, waves breaking beyond, dawn sky, gulls and sea mist",
 "w57": "a whale-fall city, a settlement built inside and around a colossal whale skeleton on the deep seabed, lantern-lit ribs, bioluminescent gardens, marine snow",
 "w58": "a trench border outpost, a small fortified station on the edge of an abyssal drop, searchlight beams into black water, hydrothermal vents smoking nearby",
 "w59": "a pearl customs house underwater, a grand checkpoint arch of shell and brass where cargo turtles wait in line, scales and sealed crates, sunlit shallows",
 "w60": "a ghost fleet harbour, translucent spectral ships moored in a misty bay at night, pale blue lanterns, still water, a ruined lighthouse",
 "w61": "an undersea volcano forge, a forge complex around a glowing lava vent on the seabed, steam plumes, anvils of black rock, orange light in deep blue dark",
 # 時鐘塔群 (time fantasy)
 "w62": "a reverse-flow clock tower, a tall tower whose clock hands run backwards above a river flowing uphill past it, autumn leaves rising into the air, golden dusk",
 "w63": "a stagnant station, a grand railway station frozen in time, a train halted mid-steam, clock stopped, dust motes hanging in shafts of light, empty platforms",
 "w64": "a time-loan bank, a marble bank hall with hourglass vaults and a giant pendulum, queues of empty chairs, brass and dark wood, solemn light",
 "w65": "an old-age market, a market street where stalls sell bottled years and grey hair ribbons, rocking chairs and tea houses, warm sepia light, plain unlettered signs",
 "w66": "a childhood-replay street, a nostalgic lane of small shops and a school gate under perpetual summer afternoon, kites in the sky, long shadows, dreamlike haze",
 "w67": "a midnight library, a vast library open under a starry dome, reading lamps in rows, a great clock showing midnight, ladders and balconies of books",
 "w68": "a countdown arena, a circular stadium with a colossal hourglass at its centre, sand falling, tiered seats in shadow, dramatic spotlight from above",
 "w69": "a time-smuggling alley, a narrow crooked alley of clock shops and hidden doors, mismatched clocks showing different hours, fog, a single gas lamp",
 "w70": "an eternal wedding hall, a white marble hall decorated for a wedding that never ends, fresh flowers and melting candles, petals suspended mid-air, soft timeless light",
 "w71": "a last-minute tavern, a cosy tavern at the edge of a cliff of clocks, warm windows, a huge clock face as its sign with no lettering, stars and a thin crescent moon",
 # 無主之地 (chaos frontier)
 "w72": "an exile camp in a badlands canyon, tents and wagons of many cultures around a shared well, cookfire smoke, red rock walls, evening light",
 "w73": "a flagless fortress, a fortress flying blank white banners on a windswept plateau, patched walls of many styles, a dry moat, storm clouds",
 "w74": "a bounty hunter town, a frontier main street of wooden false-front buildings, a gallows-square notice board left blank, dust, harsh noon sun, distant mesas",
 "w75": "an otherworld refugee port, a harbour where ships of wildly different eras and worlds dock side by side, tents and aid stalls on the pier, dawn mist",
 "w76": "an outlaw duelling ground, a circular stone duelling ring in open desert at dawn, two empty marks, long shadows, a crowd's abandoned benches, vultures circling",
 "w77": "a scavenger kingdom, a palace built from stacked salvaged hulls, doors and signs left blank, terraced junk architecture, flags of plain cloth, golden light",
 "w78": "a mad prophet village, a hillside village of crooked houses and tall plain prophecy banners, a leaning tower, unsettling stillness, bruised twilight sky",
 "w79": "a neutral medical station, a white field hospital compound with a plain red cross-free banner, tents and a landing pad in a war-scarred valley, soft morning light",
 "w80": "a black-market court, a cavernous hall where a judge's bench of salvaged marble faces rows of empty seats, scales of brass, shafts of dusty light, secrecy and gloom",
 "w81": "a new-order council, a circular council amphitheatre built from many worlds' stones, a great round table, banners of plain colours, dawn breaking over a frontier plain",
}

DOMAIN_STYLE = {
 "起步十四界": "warm storybook cinematic palette, inviting yet mysterious",
 "星塵商路": "deep space blues with amber trade lights, sense of vast commerce",
 "古神邊境": "desaturated green-grey palette, oppressive quiet dread",
 "劍與王冠": "classic high-fantasy palette, golden light and stone grey",
 "霓虹廢土": "neon magenta and cyan against rust and smog",
 "山海異聞": "ink-wash inspired palette, jade green, mist white and vermilion accents",
 "深海王庭": "deep teal and pearl palette, volumetric underwater light",
 "時鐘塔群": "sepia brass and twilight blue, suspended-time stillness",
 "無主之地": "dusty frontier palette, ochre, rust red and hard sunlight",
}
COMPOSITIONS = [
 "wide establishing shot with strong foreground framing",
 "elevated three-quarter view looking across the scene",
 "low viewpoint with layered depth toward a distant landmark",
 "panoramic vista with a clear focal landmark off-centre",
 "view through a natural frame of rock, arch or foliage",
]

def load_worlds():
    js = (ROOT / "src" / "worlds.js").read_text()
    start = js.index("["); end = js.rindex("]") + 1
    return json.loads(js[start:end])

def seed_for(world_id, bump=0):
    h = hashlib.sha256(f"ddt-world-image-{world_id}".encode()).hexdigest()
    return (int(h[:8], 16) + bump * 7919) % (2**31)

def prompt_for(world, index):
    scene = SCENES[world["id"]]
    style = DOMAIN_STYLE.get(world["domain"], "")
    comp = COMPOSITIONS[index % len(COMPOSITIONS)]
    return (
        f"Cinematic painterly landscape concept art of {scene}. "
        f"{comp.capitalize()}, rich atmosphere, layered depth, dramatic directional light, "
        f"detailed environmental storytelling, visible brushwork, {style}. "
        f"Plain unlettered surfaces throughout, blank banners and signs, clean image with no text, "
        f"no lettering, no watermark, no logos, no brand marks, no close-up people; "
        f"at most a few tiny distant silhouetted figures for scale."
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
    ap.add_argument("--starters", action="store_true")
    ap.add_argument("--advanced", action="store_true")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--seed-bump", type=int, default=0)
    ap.add_argument("--stop-usd", type=float, default=0.80)
    ap.add_argument("--contact-sheet", default="")
    args = ap.parse_args()

    worlds = load_worlds()
    assert len(worlds) == 95 and set(SCENES) == {w["id"] for w in worlds}, "scene/world mismatch"
    OUT.mkdir(parents=True, exist_ok=True)

    if args.contact_sheet:
        make_contact_sheet(worlds, args.contact_sheet)
        return

    if args.only and args.advanced:
        ids = [s.strip() for s in args.only.split(",") if s.strip()]
        targets = [w for w in worlds if w["id"] in ids] + \
                  [w for w in worlds if not w["starter"] and w["id"] not in ids]
    elif args.only:
        ids = [s.strip() for s in args.only.split(",") if s.strip()]
        targets = [w for w in worlds if w["id"] in ids]
    elif args.starters:
        targets = [w for w in worlds if w["starter"]]
    elif args.advanced:
        targets = [w for w in worlds if not w["starter"]]
    elif args.all:
        targets = worlds
    else:
        ap.error("choose --only/--starters/--advanced/--all/--contact-sheet")

    manifest = {}
    if MANIFEST.exists():
        manifest = json.loads(MANIFEST.read_text())

    todo = []
    for w in targets:
        f = OUT / f"{w['id']}.webp"
        if f.exists() and not args.force and manifest.get(w["id"], {}).get("status") == "ok":
            print(f"skip {w['id']} (exists)")
        else:
            todo.append(w)
    if not todo:
        print("nothing to do"); return

    import modal
    from PIL import Image
    model = modal.Cls.from_name("muse-models", "ZImageModel")()
    spent_s = 0.0
    done = 0
    print("billing before:", json.dumps(billing())[:300])
    for w in todo:
        est = (spent_s + IDLE_RESERVE_S) * L4_RATE
        if est >= args.stop_usd:
            print(f"STOP: estimated spend US${est:.3f} >= stop US${args.stop_usd}")
            break
        idx = worlds.index(w)
        prompt = prompt_for(w, idx)
        seed = seed_for(w["id"], args.seed_bump)
        last_err = None
        for attempt in (1, 2):
            t0 = time.monotonic()
            try:
                res = model.generate.remote(
                    prompt=prompt, width=1024, height=576, steps=9,
                    seed=seed + (attempt - 1) * 104729,
                    use_lora=False, lora_strength=0.0)
                wall = time.monotonic() - t0
                spent_s += wall
                img = Image.open(io.BytesIO(res["image"])).convert("RGB")
                assert img.size == (1024, 576), img.size
                path = OUT / f"{w['id']}.webp"
                img.save(path, "WEBP", quality=80, method=6)
                size = path.stat().st_size
                if size > 180_000:
                    img.save(path, "WEBP", quality=68, method=6)
                    size = path.stat().st_size
                manifest[w["id"]] = {
                    "status": "ok", "name": w["name"], "seed": seed + (attempt - 1) * 104729,
                    "seed_bump": args.seed_bump, "prompt": prompt, "file": path.name,
                    "bytes": size, "wall_s": round(wall, 2),
                    "inference_s": res.get("inference_seconds"),
                    "load_s": res.get("load_seconds"), "attempts": attempt,
                    "ts": int(time.time()),
                }
                MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
                done += 1
                print(f"{w['id']} {w['name']} ok {size//1024}KB wall={wall:.1f}s "
                      f"est_total=US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}")
                last_err = None
                break
            except Exception as e:
                wall = time.monotonic() - t0
                spent_s += wall
                last_err = e
                print(f"{w['id']} attempt {attempt} failed after {wall:.1f}s: {e}")
        if last_err is not None:
            manifest[w["id"]] = {"status": "failed", "name": w["name"],
                                 "error": str(last_err)[:300], "ts": int(time.time())}
            MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
        if done and done % 20 == 0:
            print(f"--- {done} done, est US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}; billing:",
                  json.dumps(billing())[:300])
    print(f"finished: {done}/{len(todo)} generated, wall total {spent_s:.0f}s, "
          f"estimated spend US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}")
    print("billing after:", json.dumps(billing())[:300])

def make_contact_sheet(worlds, which):
    from PIL import Image, ImageDraw, ImageFont
    if which == "starters":
        sel = [w for w in worlds if w["starter"]]
    elif which.startswith("advanced"):
        adv = [w for w in worlds if not w["starter"]]
        n = int(which[-1]) - 1
        sel = adv[n * 27:(n + 1) * 27]
    else:
        raise SystemExit(f"unknown sheet {which}")
    cols = 3 if which == "starters" else 3
    tw, th, label_h = 512, 288, 34
    rows = (len(sel) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tw, rows * (th + label_h)), (18, 18, 22))
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc", 24)
    for i, w in enumerate(sel):
        x, y = (i % cols) * tw, (i // cols) * (th + label_h)
        p = OUT / f"{w['id']}.webp"
        if p.exists():
            im = Image.open(p).convert("RGB").resize((tw, th))
            sheet.paste(im, (x, y))
        else:
            draw.rectangle([x, y, x + tw, y + th], fill=(60, 30, 30))
            draw.text((x + 12, y + 12), "MISSING", fill=(255, 180, 180), font=font)
        draw.text((x + 10, y + th + 4), f"{w['id']} {w['name']}", fill=(240, 235, 220), font=font)
    out = OUT / f"contact-{which}.jpg"
    sheet.save(out, "JPEG", quality=82)
    print(out, sheet.size, out.stat().st_size // 1024, "KB")

if __name__ == "__main__":
    main()
