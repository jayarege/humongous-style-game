#!/usr/bin/env python3
"""
Draws the Guided Door's blink frames (it's painted into art/rooms/skyline_base.webp).

    python3 tools/door-lids.py

Nano Banana keeps deleting this door's eyes instead of closing them, so its heavy domed eyelids are drawn here
instead: an ellipse over each eye in the lid's own colour, lowered halfway (blink_half) or all the way (blink),
with a lash line along the edge. Writes public/art/props/door_guided_blink.png and door_guided_blink_half.png,
transparent patches laid over the background at the box in tools/object-faces.mjs (DOORS.guided.box).
Needs numpy and Pillow.
"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
bgp = os.path.join(ROOT, "public/art/rooms/skyline_base.webp")
outdir = os.path.join(ROOT, "public/art/props")
X0, Y0, X1, Y1 = 505, 275, 795, 420
src = Image.open(bgp).convert("RGB").crop((X0, Y0, X1 + 1, Y1 + 1))
reg = np.asarray(src).astype(float)
H, W, _ = reg.shape
# Eye ellipses in region pixels (yellow bounds found earlier, widened to take in the pupil on the right and the rim).
EYES = [(546 - X0 - 4, 330 - Y0 - 3, 606 - X0, 371 - Y0), (702 - X0 - 4, 357 - Y0 - 3, 760 - X0, 396 - Y0)]
SS = 4
def frame(frac):
    lidimg = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0))
    d = ImageDraw.Draw(lidimg)
    for (ex0, ey0, ex1, ey1) in EYES:
        cx = (ex0 + ex1) // 2
        lid = np.median(reg[max(0, ey0 - 18):ey0 - 4, cx - 10:cx + 10].reshape(-1, 3), axis=0)
        e = [v * SS for v in (ex0, ey0, ex1, ey1)]
        # Mask of the eye ellipse, cut at the lid's edge (a gentle downward curve).
        layer = Image.new("L", lidimg.size, 0)
        ImageDraw.Draw(layer).ellipse(e, fill=255)
        cut = Image.new("L", lidimg.size, 0)
        h = e[3] - e[1]
        edge = e[1] + h * frac
        sag = h * 0.18 if frac < 1 else 0
        cd = ImageDraw.Draw(cut)
        cd.rectangle([e[0] - 8, 0, e[2] + 8, edge - sag], fill=255)
        cd.ellipse([e[0] - 8, edge - 2 * sag, e[2] + 8, edge], fill=255)
        mask = Image.fromarray(np.minimum(np.asarray(layer), np.asarray(cut)).astype(np.uint8))
        # Lid colour with a soft shade toward its edge.
        grad = np.linspace(1.0, 0.78, lidimg.size[1])[:, None].repeat(lidimg.size[0], 1)
        g = np.clip((np.arange(lidimg.size[1]) - e[1]) / max(1, edge - e[1]), 0, 1)[:, None].repeat(lidimg.size[0], 1)
        shade = 1.0 - 0.22 * g
        col = np.dstack([lid[c] * shade for c in range(3)] + [np.asarray(mask, float)]).clip(0, 255).astype(np.uint8)
        lidimg = Image.alpha_composite(lidimg, Image.fromarray(col))
        d = ImageDraw.Draw(lidimg)
        lash = (30, 14, 26, 255)
        if frac >= 1:
            d.arc(e, 15, 165, fill=lash, width=3 * SS)   # lower outline of a shut eye
        else:
            d.arc([e[0], edge - 2 * sag, e[2], edge], 0, 180, fill=lash, width=3 * SS)
    lidimg = lidimg.resize((W, H), Image.LANCZOS)
    return lidimg
for name, frac in [("blink_half", 0.55), ("blink", 1.0)]:
    frame(frac).save(f"{outdir}/door_guided_{name}.png")
    print(f"wrote public/art/props/door_guided_{name}.png")
