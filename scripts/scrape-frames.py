import json
import re
import urllib.request
from html import unescape
from pathlib import Path

UA = {"User-Agent": "Mozilla/5.0"}
OUT = Path(__file__).resolve().parents[1] / "data" / "catalog-source.json"


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=45) as response:
        return response.read()


la = [
    "cofax",
    "porter",
    "odette",
    "blakey",
    "bucatini",
    "twill-vip",
    "lonzo",
    "marcel",
]
coco = [
    "ezra",
    "unique",
    "cielo",
    "spark",
    "wholeness",
    "vortex",
    "faith",
    "moral",
]
woow = [
    "https://www.wooweyewear.com/optical/acetate/heart-queen/heart-queen-4040774",
    "https://www.wooweyewear.com/optical/acetate/keep-going/keep-going-4040752",
    "https://www.wooweyewear.com/optical/acetate/jack-pot/jack-pot-4040813",
    "https://www.wooweyewear.com/optical/acetate/vice-versa/vice-versa-4040850",
    "https://www.wooweyewear.com/optical/acetate/step-up/step-up-4040758",
    "https://www.wooweyewear.com/optical/acetate/lucky-charm/lucky-charm-4040815",
    "https://www.wooweyewear.com/optical/acetate/recto-verso/recto-verso-4040844?colorCode=0509",
    "https://www.wooweyewear.com/optical/stainless-steel/double-six/double-six-4040805",
]

out = []

for slug in la:
    url = f"https://www.laeyeworks.com/detail/{slug}"
    html = get(url).decode("utf-8", "replace")
    title = re.search(r'og:title" content="([^"]+)', html)
    price = re.search(r"\$(\d+(?:\.\d+)?)", html)
    color = re.search(r'class="colorway">([^<]+)', html)
    img = re.search(r'data-img="([^"]+_f\.jpg)"', html)
    item = {
        "brand": "l.a.Eyeworks",
        "brandSlug": "la-eyeworks",
        "slug": slug,
        "model": title.group(1).split("|")[0].strip() if title else slug,
        "price": float(price.group(1)) if price else None,
        "color": color.group(1).strip() if color else "",
        "image": (
            "https://www.laeyeworks.com/images/pics/" + img.group(1) if img else None
        ),
        "material": "acetate",
        "url": url,
    }
    out.append(item)
    print("LA", slug, item["model"], item["price"], item["color"], bool(item["image"]))

for handle in coco:
    url = f"https://cocoandbreezy.com/products/{handle}.js"
    data = json.loads(get(url).decode("utf-8"))
    img = data.get("featured_image") or (data["images"][0] if data.get("images") else None)
    if img and img.startswith("//"):
        img = "https:" + img
    color = data["variants"][0].get("option1") if data.get("variants") else ""
    item = {
        "brand": "Coco and Breezy",
        "brandSlug": "coco-and-breezy",
        "slug": handle,
        "model": data["title"].strip(),
        "price": (data.get("price_min") or data.get("price") or 0) / 100,
        "color": color or "",
        "image": img,
        "material": "acetate",
        "url": f"https://cocoandbreezy.com/products/{handle}",
    }
    out.append(item)
    print("COCO", handle, item["model"], item["price"], item["color"])

for url in woow:
    html = get(url).decode("utf-8", "replace")
    name = re.search(r'concept-box__name">\s*([^<]+)', html)
    color = re.search(r'slider-caption__color--name">\s*([^<]+)', html)
    material = re.search(r'detail__material[\s\S]*?detail--value">\s*([^<]+)', html)
    img = re.search(r'product-slider__image[^>]+src="([^"]+)"', html)
    src = unescape(img.group(1)) if img else None
    if src and src.startswith("/"):
        src = "https://www.wooweyewear.com" + src
    slug = url.rstrip("/").split("/")[-1].split("?")[0]
    item = {
        "brand": "WOOW",
        "brandSlug": "woow",
        "slug": slug,
        "model": name.group(1).strip() if name else slug,
        "price": None,
        "color": color.group(1).strip() if color else "",
        "image": src,
        "material": material.group(1).strip() if material else "",
        "url": url.split("?")[0],
    }
    out.append(item)
    print("WOOW", slug, item["model"], item["color"], item["material"], bool(src))

OUT.parent.mkdir(exist_ok=True)
OUT.write_text(json.dumps(out, indent=2), encoding="utf-8")
print("wrote", len(out), OUT)
