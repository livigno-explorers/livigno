"""Make the optimized images for the website from the source files in design/source/.
Run once after adding or changing a photo:  python design/make-images.py   (needs Pillow: pip install pillow)
For every photo it writes WebP files in up to five widths (480, 560, 680, 760 px and the full width, max 960 px)
into img/photos/ and lists the widths in img/photos/widths.json (used by src/build.mjs for srcset)."""
import json, pathlib
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "design" / "source" / "photos"
OUT = ROOT / "img" / "photos"
OUT.mkdir(parents=True, exist_ok=True)
widths = {}
for f in sorted(SRC.glob("*.jpg")):
    im = Image.open(f).convert("RGB")
    full = min(im.width, 960)
    sizes = sorted({w for w in (480, 560, 680, 760, full) if w <= full})
    for w in sizes:
        h = round(im.height * w / im.width)
        # The big hero photos are the LCP element and sit under a dark gradient, so they get a lower quality.
        q = 32 if f.stem.startswith("hero-") else 40
        im.resize((w, h), Image.LANCZOS).save(OUT / f"{f.stem}-{w}.webp", "WEBP", quality=q, method=6)
    widths[f.stem] = {"widths": sizes, "ratio": round(im.width / im.height, 4)}
(OUT / "widths.json").write_text(json.dumps(widths, indent=1))
print(f"{len(widths)} photos converted")
