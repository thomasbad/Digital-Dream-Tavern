#!/usr/bin/env python3
"""Fix three v3 starter samples per user feedback (s09/s10/s12).

s09: robot not visible (local crop failed) -> full kneeling mech, diagonal.
s10: wrong proportions (blurred side-fill) -> true full-bleed 16:9 scene.
s12: scroll position wrong -> scroll hangs from upper-right eaves to pond.

Generates into /tmp staging; install step copies accepted files over
assets/world-images-v3/ and updates manifest. Cost guard: stop before
US$0.08 estimated (wall x L4 rate + 60s idle reserve), hard cap US$0.10.
"""
import argparse, hashlib, io, json, subprocess, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "world-images-v3"
STAGE = Path("/tmp/ddt-fix-v3")
L4_RATE = 0.000206
IDLE_RESERVE_S = 60

TAIL = (
    " Bold readable landmark silhouette, strong chiaroscuro contrast, "
    "visible brushwork. Full-bleed widescreen scene filling the entire "
    "16:9 frame edge to edge, no borders, no letterbox bars, no "
    "pillarbox, no white margins, no blurred side fill, no poster frame. "
    "Plain unlettered surfaces throughout, blank banners and signs, clean "
    "image with no text, no lettering, no watermark, no logos, no brand "
    "marks, no close-up people."
)

FIXES = {
 "s09": {
  "name": "機甲維修站",
  "composition_zh": "對角線全身機甲偏右",
  "reason_zh": "用戶話睇唔到機械人（v3本地裁切特寫失敗），改完整全身跪地機甲",
  "prompt": (
    "Cinematic painterly concept art inside a frontier mech repair hangar: "
    "one colossal weathered humanoid robot mech seen in full body from a "
    "three-quarter diagonal view, kneeling on one knee on the hangar floor, "
    "its complete head, torso, both arms and both legs fully visible inside "
    "the frame with nothing cropped, both huge hands gently cradling its own "
    "glowing core heart in front of its open chest. Diagonal composition: "
    "the kneeling mech occupies the right two-thirds of the frame, while the "
    "left third shows repair scaffolding, a crane arm and hanging work lamps; "
    "one tiny silhouetted mechanic stands on the floor beside its knee for "
    "scale. Open hangar doors behind reveal desert mountains at dusk. "
    "Signature palette of rust orange and hangar teal." + TAIL),
 },
 "s10": {
  "name": "深夜食堂的客人",
  "composition_zh": "三分法偏左全場景",
  "reason_zh": "用戶話圖比例唔岩（v3模糊側填），改真16:9全場景full-bleed",
  "prompt": (
    "Cinematic painterly concept art of a midnight street scene in true "
    "widescreen: a tiny glowing late-night diner with curtained windows and "
    "warm light spilling onto wet asphalt stands on the left third of the "
    "frame, steam rising from its roof vent and turning into translucent "
    "memory bubbles drifting across the night sky, one gigantic city clock "
    "tower with hands pointing at midnight rising in the upper-right "
    "background, quiet wet street with reflections stretching across the "
    "lower frame, deep blue night sky filling the top edge of the frame and "
    "dark wet asphalt filling the bottom edge, the scene itself touching "
    "all four edges of the picture. "
    "Signature palette of deep midnight blue and diner orange." + TAIL),
 },
 "s12": {
  "name": "宮廷畫師",
  "composition_zh": "畫卷右上垂落荷花池",
  "reason_zh": "用戶話幅畫個位唔岩，改畫卷由右上屋簷垂落左下荷花池",
  "prompt": (
    "Cinematic painterly concept art of an imperial palace garden at dusk: "
    "one gigantic blank silk painting scroll hangs from the golden eaves in "
    "the upper-right of the frame, its wooden roller rod visible at the top, "
    "the plain empty silk sheet draping down naturally with a gentle billow "
    "and its lower end dipping into the still lotus pond in the lower-left "
    "foreground, the scroll forming one clear diagonal line across the "
    "scene without covering the palace. The vermilion palace pavilion with "
    "golden roof tiles stands in the left background, lotus flowers and "
    "peonies fill the foreground pond, a crescent moon above the roofline. "
    "The silk surface is completely blank and unpainted, no writing and no "
    "picture on it yet. Signature palette of vermilion, imperial gold and "
    "peony pink." + TAIL),
 },
}

def seed_for(world_id, offset):
    h = hashlib.sha256(f"ddt-world-image-v3-fix-{world_id}-{offset}".encode()).hexdigest()
    return int(h[:8], 16) % (2**31)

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
    ap.add_argument("--only", default="s09,s10,s12")
    ap.add_argument("--seed-offset", type=int, default=0)
    ap.add_argument("--stop-usd", type=float, default=0.08)
    ap.add_argument("--spent-s", type=float, default=0.0,
                    help="wall seconds already spent in earlier fix calls")
    args = ap.parse_args()
    ids = [s.strip() for s in args.only.split(",") if s.strip() in FIXES]
    STAGE.mkdir(parents=True, exist_ok=True)
    import modal
    from PIL import Image
    model = modal.Cls.from_name("muse-models", "ZImageModel")()
    spent_s = args.spent_s
    print("billing before:", json.dumps(billing())[:300], flush=True)
    for wid in ids:
        # reserve idle + one cold-ish call before spending
        est = (spent_s + IDLE_RESERVE_S + 60) * L4_RATE
        if est >= args.stop_usd:
            print(f"STOP before {wid}: est US${est:.3f} >= stop US${args.stop_usd}")
            break
        seed = seed_for(wid, args.seed_offset)
        t0 = time.monotonic()
        res = model.generate.remote(prompt=FIXES[wid]["prompt"], width=1024,
            height=576, steps=9, seed=seed, use_lora=False, lora_strength=0.0)
        wall = time.monotonic() - t0; spent_s += wall
        img = Image.open(io.BytesIO(res["image"])).convert("RGB")
        assert img.size == (1024, 576), img.size
        path = STAGE / f"{wid}-fix{args.seed_offset}.webp"
        img.save(path, "WEBP", quality=80, method=6)
        meta = {"seed": seed, "wall_s": round(wall, 2),
                "bytes": path.stat().st_size, "prompt": FIXES[wid]["prompt"]}
        (STAGE / f"{wid}-fix{args.seed_offset}.json").write_text(
            json.dumps(meta, ensure_ascii=False, indent=1))
        print(f"{wid} ok {path} {meta['bytes']//1024}KB wall={wall:.1f}s "
              f"spent_s={spent_s:.0f} est=US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}",
              flush=True)
    print(f"done spent_s={spent_s:.0f} est=US${(spent_s + IDLE_RESERVE_S) * L4_RATE:.3f}")
    print("billing after:", json.dumps(billing())[:300])

if __name__ == "__main__":
    main()
