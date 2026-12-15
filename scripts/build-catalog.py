import json
import re
import urllib.request
from html import unescape
from io import BytesIO
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
UA = {"User-Agent": "Mozilla/5.0"}
FRAMES = ROOT / "public" / "frames"
BRANDS = ROOT / "public" / "brands"


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=45) as response:
        return response.read()


def save_image(url: str, dest: Path) -> None:
    raw = get(url)
    image = Image.open(BytesIO(raw))
    image = image.convert("RGB")
    image.thumbnail((1400, 1400))
    dest.parent.mkdir(parents=True, exist_ok=True)
    image.save(dest, "JPEG", quality=86, optimize=True)


def la_page(slug: str) -> str:
    return get(f"https://www.laeyeworks.com/detail/{slug}").decode("utf-8", "replace")


items = json.loads((ROOT / "data" / "catalog-source.json").read_text(encoding="utf-8"))

fixes = {
    "porter": la_page("porter"),
    "marcel": la_page("marcel"),
    "twill-vip": la_page("twill-vip"),
    "lonzo": la_page("lonzo"),
}

for item in items:
    if item["slug"] == "porter":
        item["model"] = "Porter"
    if item["slug"] == "marcel":
        html = fixes["marcel"]
        img = re.search(r'data-img="([^"]+\.jpg)"', html)
        item["image"] = "https://www.laeyeworks.com/images/pics/" + img.group(1)
    if item["slug"] == "twill-vip":
        html = fixes["twill-vip"]
        img = re.search(r'og:image" content="([^"]+)"', html)
        item["model"] = "Twill VIP"
        item["color"] = "Crater Lake"
        item["image"] = img.group(1) if img else None
    if item["slug"] == "lonzo":
        html = fixes["lonzo"]
        img = re.search(r'og:image" content="([^"]+)"', html)
        item["model"] = "Lonzo"
        item["color"] = "Hazey"
        item["image"] = img.group(1) if img else None

for item in items:
    filename = f"{item['brandSlug']}-{item['slug']}.jpg"
    dest = FRAMES / filename
    print("save", filename, item["image"])
    save_image(item["image"], dest)
    item["file"] = f"/frames/{filename}"

# Brand marks. The source files are not all PNGs, so rewrite them as PNGs.
BRANDS.mkdir(parents=True, exist_ok=True)
logo_sources = {
    "coco-and-breezy.png": ROOT / "Logos" / "Coco and Breezy.png",
    "la-eyeworks.png": ROOT / "Logos" / "LA Eyeworks.png",
    "woow.png": ROOT / "Logos" / "WOOW Logo.png",
}
for name, source in logo_sources.items():
    image = Image.open(source)
    if image.mode == "RGBA":
        canvas = Image.new("RGB", image.size, (250, 246, 241))
        canvas.paste(image, mask=image.split()[-1])
        image = canvas
    else:
        image = image.convert("RGB")
    image.thumbnail((1200, 600))
    image.save(BRANDS / name, "PNG", optimize=True)
    print("logo", name, image.size)

(ROOT / "data" / "catalog-built.json").write_text(
    json.dumps(items, indent=2), encoding="utf-8"
)
print("done", len(items))
