"""
Process the watercolor hero portrait for a dark theme.

- Removes the white paper background -> transparent PNG
  (so the splatter + drips float on the dark background)
- Boosts contrast & saturation so it pops against #09090B
- Trims transparent margins so the subject fills the frame

Usage:
    python scripts/process_portrait.py [SOURCE_IMAGE]

If SOURCE is omitted, it looks for the first of:
    assets/portrait-src.png, assets/portrait-src.jpg, assets/portrait-src.jpeg
Output is always written to assets/portrait.png
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
OUT = ASSETS / "portrait.png"


def find_source(arg: str | None) -> Path:
    if arg:
        p = Path(arg)
        if not p.is_absolute():
            p = ROOT / p
        if not p.exists():
            sys.exit(f"Source not found: {p}")
        return p
    for name in ("portrait-src.png", "portrait-src.jpg", "portrait-src.jpeg",
                 "portrait.jpg", "portrait.jpeg"):
        cand = ASSETS / name
        if cand.exists():
            return cand
    sys.exit(
        "No source image found. Save the pasted image to "
        "assets/portrait-src.png (or pass a path) and re-run."
    )


def main() -> None:
    src = find_source(sys.argv[1] if len(sys.argv) > 1 else None)
    img = Image.open(src).convert("RGB")

    # --- Contrast / saturation punch for a dark theme ---
    img = ImageEnhance.Contrast(img).enhance(1.12)
    img = ImageEnhance.Color(img).enhance(1.20)
    img = ImageEnhance.Brightness(img).enhance(1.02)

    arr = np.asarray(img).astype(np.float32)
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    sat = mx - mn

    # Candidate "paper" = bright AND desaturated (white / light-gray).
    candidate = (sat < 36) & (lum > 198)

    # Only remove paper CONNECTED TO THE IMAGE BORDER. Bright highlights
    # inside the subject (forehead, nose, glasses glare) are not reachable
    # from the border, so they stay solid instead of being punched out.
    seed = np.zeros_like(candidate)
    seed[0, :] = candidate[0, :]
    seed[-1, :] = candidate[-1, :]
    seed[:, 0] = candidate[:, 0]
    seed[:, -1] = candidate[:, -1]
    background = ndimage.binary_propagation(seed, mask=candidate)

    alpha = np.where(background, 0.0, 255.0)
    # Feather the cut edge so it isn't a hard, aliased cutout.
    alpha = ndimage.gaussian_filter(alpha, sigma=1.0)

    rgba = np.dstack([arr, alpha]).astype(np.uint8)
    out = Image.fromarray(rgba, "RGBA")

    # Trim fully transparent margins.
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)

    out.save(OUT)
    print(f"Wrote {OUT}  ({out.width}x{out.height})")


if __name__ == "__main__":
    main()
