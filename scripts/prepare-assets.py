import io
import zipfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DOSSIER_ZIP = ROOT / "DOSSIER COYA-20261126T155326Z-1-001.zip"
SITE_ZIP = ROOT / "site coya-20261126T155322Z-1-001.zip"
OUT_DIR = ROOT / "src" / "assets" / "coya"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def load_image(zf: zipfile.ZipFile, member: str) -> Image.Image:
    data = zf.read(member)
    return Image.open(io.BytesIO(data))


def save_webp(img: Image.Image, out_name: str, max_width: int, quality: int = 84, preserve_alpha: bool = True) -> None:
    if preserve_alpha:
        converted = img.convert("RGBA")
    else:
        converted = img.convert("RGB")
    if converted.width > max_width:
        ratio = max_width / converted.width
        converted = converted.resize((max_width, round(converted.height * ratio)), Image.Resampling.LANCZOS)
    converted.save(OUT_DIR / out_name, format="WEBP", quality=quality, method=6)


def save_tight_logo(zf: zipfile.ZipFile, member: str, out_name: str) -> None:
    img = load_image(zf, member).convert("RGBA")
    bbox = img.getbbox()
    if bbox:
        pad = 16
        crop_box = (
            max(0, bbox[0] - pad),
            max(0, bbox[1] - pad),
            min(img.width, bbox[2] + pad),
            min(img.height, bbox[3] + pad),
        )
        img = img.crop(crop_box)
    if img.width > 420:
        ratio = 420 / img.width
        img = img.resize((420, round(img.height * ratio)), Image.Resampling.LANCZOS)
    img.save(OUT_DIR / out_name, format="PNG", optimize=True)


def save_lait_detail(zf: zipfile.ZipFile, member: str, out_name: str) -> None:
    img = load_image(zf, member).convert("RGBA")
    # Frame the unobstructed upper back label (copper cap + Ingredients card + Utilisation)
    # cleanly above the front bottle's portrait overlay
    crop_box = (
        round(img.width * 0.545),
        round(img.height * 0.13),
        round(img.width * 0.825),
        round(img.height * 0.50),
    )
    cropped = img.crop(crop_box)
    save_webp(cropped, out_name, max_width=640, quality=85, preserve_alpha=True)


def main() -> None:
    # Remove old pre-optimization files cleanly
    for old in OUT_DIR.iterdir():
        if old.is_file():
            old.unlink()

    with zipfile.ZipFile(DOSSIER_ZIP, "r") as dz, zipfile.ZipFile(SITE_ZIP, "r") as sz:
        save_tight_logo(sz, "site coya/logo.png", "logo.png")
        save_webp(load_image(dz, "DOSSIER COYA/100 ml.png"), "pattern-botanical.webp", 760, 82, True)
        save_webp(load_image(sz, "site coya/mockup.png"), "creme-front.webp", 900, 86, True)
        save_webp(load_image(sz, "site coya/creme.png"), "creme-open.webp", 900, 86, True)
        save_webp(load_image(dz, "DOSSIER COYA/3333333333.png"), "creme-texture.webp", 1000, 84, False)
        save_webp(load_image(dz, "DOSSIER COYA/4444444.png"), "creme-lid.webp", 1000, 84, False)
        save_webp(load_image(dz, "DOSSIER COYA/55555555555.png"), "creme-duo.webp", 1000, 84, False)
        save_webp(load_image(dz, "DOSSIER COYA/22222222222222.png"), "creme-stack.webp", 1000, 84, False)
        save_webp(load_image(dz, "DOSSIER COYA/La nature sur votre peau (2).png"), "creme-label-back.webp", 1100, 84, False)
        save_webp(load_image(sz, "site coya/lait.png"), "lait-duo.webp", 900, 86, True)
        save_lait_detail(sz, "site coya/lait.png", "lait-detail.webp")
        save_webp(load_image(sz, "site coya/lotion.png"), "lotion-studio.webp", 900, 86, True)
        save_webp(load_image(dz, "DOSSIER COYA/7777777777.png"), "lotion-open.webp", 1000, 84, False)
        save_webp(load_image(dz, "DOSSIER COYA/8888888.png"), "lotion-box.webp", 1000, 84, False)
        save_webp(load_image(dz, "DOSSIER COYA/100 ml (1).png"), "lotion-label.webp", 1100, 84, False)
        save_webp(load_image(dz, "DOSSIER COYA/mockup.png"), "campaign-banner.webp", 1300, 84, False)

    for f in sorted(OUT_DIR.iterdir()):
        print(f"{f.name:28s} {f.stat().st_size:8d} bytes")


if __name__ == "__main__":
    main()
