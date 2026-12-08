# -*- coding: utf-8 -*-
"""Recreates the WELTORQUE catalogue page banner (photo + description + key
specs + common uses + dimension drawing) in the style of the existing PDF."""
import os
import math
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT_DIR = os.path.join(ROOT, "work", "fonts")
PHOTO_DIR = os.path.join(ROOT, "work", "photos")
OUT_DIR = os.path.join(ROOT, "work", "out", "banners")

S = 2  # supersampling
W, H = 1536, 1024

BLUE = (0, 44, 139)
INK = (17, 17, 17)
GREY = (120, 120, 120)
ROW = (238, 239, 242)
BORDER = (185, 192, 210)
NOTE_BG = (225, 235, 247)
WHITE = (255, 255, 255)
LIGHT = (248, 251, 255)

_font_cache = {}


def F(size, bold=False, italic=False):
    key = (size, bold, italic)
    if key not in _font_cache:
        name = "Aptos-Bold.ttf" if bold else ("Aptos-Italic.ttf" if italic else "Aptos.ttf")
        _font_cache[key] = ImageFont.truetype(os.path.join(FONT_DIR, name), size * S)
    return _font_cache[key]


class C:
    def __init__(self, img):
        self.im = img
        self.d = ImageDraw.Draw(img)

    # ---------- primitives ----------
    def rrect(self, box, r, fill=None, outline=None, w=1):
        self.d.rounded_rectangle([v * S for v in box], radius=r * S, fill=fill,
                                 outline=outline, width=int(w * S))

    def rect(self, box, fill=None, outline=None, w=1):
        self.d.rectangle([v * S for v in box], fill=fill, outline=outline, width=int(w * S))

    def line(self, pts, color=INK, w=1.4, dash=None):
        pts = [(x * S, y * S) for x, y in pts]
        if dash is None:
            self.d.line(pts, fill=color, width=max(1, int(w * S)), joint="curve")
            return
        pattern = list(dash)
        for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
            dx, dy = x2 - x1, y2 - y1
            dist = (dx * dx + dy * dy) ** 0.5
            if dist == 0:
                continue
            ux, uy = dx / dist, dy / dist
            t, k = 0, 0
            while t < dist:
                seg = pattern[k % len(pattern)]
                e = min(t + seg * S, dist)
                if k % 2 == 0:
                    self.d.line([(x1 + ux * t, y1 + uy * t), (x1 + ux * e, y1 + uy * e)],
                                fill=color, width=max(1, int(w * S)))
                t = e
                k += 1

    def text(self, xy, s, size, bold=False, color=INK, anchor="la", italic=False):
        self.d.text((xy[0] * S, xy[1] * S), s, font=F(size, bold, italic), fill=color, anchor=anchor)

    def tw(self, s, size, bold=False):
        return self.d.textlength(s, font=F(size, bold)) / S

    def wrap(self, s, size, maxw, bold=False):
        words, lines, cur = s.split(), [], ""
        for wd in words:
            t = (cur + " " + wd).strip()
            if self.tw(t, size, bold) <= maxw or not cur:
                cur = t
            else:
                lines.append(cur)
                cur = wd
        if cur:
            lines.append(cur)
        return lines

    def arrow(self, tip, direction, color=BLUE, size=10):
        ang = math.atan2(direction[1], direction[0])
        x, y = tip
        pts = []
        for a in (ang + 2.55, ang - 2.55):
            pts.append(((x + size * math.cos(a)) * S, (y + size * math.sin(a)) * S))
        pts.append((x * S, y * S))
        self.d.polygon(pts, fill=color)


# ---------------- photos ----------------
def prep_photo(name):
    import numpy as np
    im = Image.open(os.path.join(PHOTO_DIR, name + ".jpg")).convert("RGB")
    im = ImageOps.exif_transpose(im)
    a = np.asarray(im).astype("float32")
    border = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3),
                             a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    bg = np.maximum(np.median(border, axis=0), 205)
    a = np.clip(a * (255.0 / bg), 0, 255)
    im = Image.fromarray(a.astype("uint8"))
    g = np.asarray(im).min(axis=2)
    ys, xs = np.where(g < 246)
    if len(xs):
        pad = 4
        im = im.crop((max(0, xs.min() - pad), max(0, ys.min() - pad),
                      min(im.width, xs.max() + pad + 1), min(im.height, ys.max() + pad + 1)))
    return im


def paste_photo(c, name, area, valign=0.5, halign=0.5):
    im = prep_photo(name)
    aw, ah = area[2] - area[0], area[3] - area[1]
    r = min(aw / im.width, ah / im.height)
    im = im.resize((max(1, int(im.width * r * S)), max(1, int(im.height * r * S))), Image.LANCZOS)
    x = area[0] + (aw - im.width / S) * halign
    y = area[1] + (ah - im.height / S) * valign
    c.im.paste(im, (int(x * S), int(y * S)), None)
    return (x, y, im.width / S, im.height / S)


# ---------------- panels ----------------
def header_bar(c, box, label, font=29, pad=20):
    c.rrect(box, 12, fill=BLUE)
    c.text((box[0] + pad, (box[1] + box[3]) / 2 + 1), label, font, bold=True, color=WHITE, anchor="lm")


def desc_panel(c, box, text, size=24, leading=None, pad=22):
    hb = [box[0], box[1], box[2], box[1] + 48]
    header_bar(c, hb, "Description")
    body = [box[0], box[1] + 50, box[2], box[3]]
    c.rrect(body, 8, fill=WHITE, outline=BLUE, w=1.6)
    avail = body[3] - body[1] - 14
    while True:
        lead = leading or round(size * 1.4)
        lines = c.wrap(text, size, (body[2] - body[0]) - 2 * pad)
        if len(lines) * lead <= avail or size <= 18:
            break
        size -= 1
        if leading:
            leading = round(leading * 0.97)
    y = body[1] + 18
    for ln in lines:
        c.text((body[0] + pad, y), ln, size, color=INK)
        y += lead


def spec_panel(c, box, rows, size=22, pad=18):
    hb = [box[0], box[1], box[2], box[1] + 48]
    header_bar(c, hb, "Key Specifications", font=29)
    top = box[1] + 50
    div = box[0] + int((box[2] - box[0]) * 0.44)
    avail = box[3] - top
    while True:
        heights = []
        for label, val in rows:
            ll = c.wrap(label, size, div - box[0] - 2 * pad - 2, bold=True)
            vl = c.wrap(val, size, box[2] - div - 2 * pad + 4)
            heights.append(max(44, 9 + 26 * max(len(ll), len(vl))))
        if sum(heights) <= avail or size <= 17:
            break
        size -= 1
    bottom = top + sum(heights)
    c.rect([box[0], top, box[2], bottom], fill=WHITE, outline=BORDER)
    y = top
    for i, (label, val) in enumerate(rows):
        h = heights[i]
        if i % 2 == 0:
            c.rect([box[0] + 1, y + 1, box[2] - 1, y + h - 1], fill=ROW)
        ll = c.wrap(label, size, div - box[0] - 2 * pad - 2, bold=True)
        vl = c.wrap(val, size, box[2] - div - 2 * pad + 4)
        for j, ln in enumerate(ll):
            c.text((box[0] + pad, y + 8 + j * 26), ln, size, bold=True, color=INK)
        for j, ln in enumerate(vl):
            c.text((div + pad - 2, y + 8 + j * 26), ln, size, color=INK)
        y += h
        if i < len(rows) - 1:
            c.line([(box[0], y), (box[2], y)], color=BORDER, w=1)
    c.line([(div, top), (div, bottom)], color=BORDER, w=1)
    return bottom


def uses_panel(c, box, items, size=21, leading=31):
    hb = [box[0], box[1], box[2], box[1] + 48]
    header_bar(c, hb, "Common Uses", font=29)
    body = [box[0], box[1] + 50, box[2], box[3]]
    c.rrect(body, 8, fill=LIGHT, outline=BLUE, w=1.6)
    y = body[1] + 16
    for it in items:
        c.d.ellipse([(body[0] + 20) * S, (y + 9) * S, (body[0] + 27) * S, (y + 16) * S], fill=BLUE)
        for k, ln in enumerate(c.wrap(it, size, body[2] - body[0] - 58)):
            c.text((body[0] + 38, y + k * leading), ln, size, color=INK)
        y += leading


def note_strip(c, text):
    if not text:
        return
    c.rrect([26, 972, 1510, 1012], 6, fill=NOTE_BG)
    x = 40
    c.text((x, 992), "Note:", 16, bold=True, color=(18, 34, 92), anchor="lm")
    x += c.tw("Note:", 16, True) + 5
    c.text((x, 992), text, 16, color=(18, 34, 92), anchor="lm", italic=True)


# ---------------- dimension drawings ----------------
def dim_h(c, x1, x2, y, label, ext_y=None, below=False, size=22, gap=10):
    c.line([(x1, y), (x2, y)], color=BLUE, w=1.5)
    c.arrow((x1, y), (-1, 0))
    c.arrow((x2, y), (1, 0))
    for x in (x1, x2):
        if ext_y is not None:
            c.line([(x, ext_y), (x, y + (10 if not below else -10))], color=BLUE, w=1.1)
        c.line([(x, y - 5), (x, y + 5)], color=BLUE, w=1.1)
    if label:
        if below:
            c.text(((x1 + x2) / 2, y + gap), label, size, bold=True, color=BLUE, anchor="ma")
        else:
            c.text(((x1 + x2) / 2, y - gap), label, size, bold=True, color=BLUE, anchor="ms")


def dim_v(c, y1, y2, x, label, ext_x=None, size=22, right=True, gap=14):
    c.line([(x, y1), (x, y2)], color=BLUE, w=1.5)
    c.arrow((x, y1), (0, -1))
    c.arrow((x, y2), (0, 1))
    for y in (y1, y2):
        if ext_x is not None:
            c.line([(ext_x, y), (x + 8 * (1 if right else -1), y)], color=BLUE, w=1.1)
    if label:
        c.text((x + gap * (1 if right else -1), (y1 + y2) / 2), label, size, bold=True,
               color=BLUE, anchor="lm" if right else "rm")


def hexagon(c, cx, cy, r):
    pts = [(cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a)))
           for a in range(0, 360, 60)]
    c.line(pts + [pts[0]], color=INK, w=2)


def thread_shank(c, x0, x1, cy, dia, step=20, amp=8):
    top, bot = cy - dia / 2, cy + dia / 2
    c.line([(x0, top), (x1, top)], color=INK, w=1.5)
    c.line([(x0, bot), (x1, bot)], color=INK, w=1.5)
    x, up = x0 + 4, True
    pt, pb = [], []
    while x < x1 - 4:
        pt.append((x, top if up else top + amp))
        pb.append((x, bot if not up else bot - amp))
        up = not up
        x += step / 2
    c.line(pt, color=INK, w=1.3)
    c.line(pb, color=INK, w=1.3)
    c.line([(x1, top), (x1 - 9, cy)], color=INK, w=1.5)
    c.line([(x1, bot), (x1 - 9, cy)], color=INK, w=1.5)
    c.line([(x0 - 8, top), (x0, top)], color=INK, w=1.5)
    c.line([(x0 - 8, bot), (x0, bot)], color=INK, w=1.5)


def draw_washer(c, area, p):
    cy = area[1] + 148
    cx = area[0] + 150
    R = 105
    r1 = max(22, R * (p["d1"] / p["d2"]))
    c.d.ellipse([(cx - R) * S, (cy - R) * S, (cx + R) * S, (cy + R) * S], outline=INK, width=2 * S)
    c.d.ellipse([(cx - r1) * S, (cy - r1) * S, (cx + r1) * S, (cy + r1) * S], outline=INK, width=2 * S)
    c.line([(cx - R - 16, cy), (cx + R + 16, cy)], color=GREY, w=1, dash=(10, 4, 2, 4))
    c.line([(cx, cy - R - 16), (cx, cy + R + 16)], color=GREY, w=1, dash=(10, 4, 2, 4))
    dim_h(c, cx - R, cx + R, cy - R - 42, f"d2 = {p['d2']:.1f} mm", ext_y=cy - R)
    dim_h(c, cx - r1, cx + r1, cy + R + 42, f"d1 = {p['d1']:.1f} mm", ext_y=cy + R, below=True)
    # side view
    sx = cx + R + 120
    sw = 250
    th = max(18, 200 * (p["s"] / p["d2"]))
    c.rrect([sx, cy - th / 2, sx + sw, cy + th / 2], 4, fill=None, outline=INK, w=2)
    c.line([(sx + 14, cy - th / 2), (sx + 14, cy + th / 2)], color=INK, w=1.4)
    c.line([(sx + sw - 14, cy - th / 2), (sx + sw - 14, cy + th / 2)], color=INK, w=1.4)
    dim_v(c, cy - th / 2, cy + th / 2, sx + sw + 50, f"s = {p['s']:.1f} mm", ext_x=sx + sw)


def draw_pan(c, area, p):
    cy = area[1] + 150
    cx = area[0] + 110
    R = 80
    c.d.ellipse([(cx - R) * S, (cy - R) * S, (cx + R) * S, (cy + R) * S], outline=INK, width=2 * S)
    if p["slot"]:
        c.rrect([cx - 54, cy - 9, cx + 54, cy + 9], 3, fill=None, outline=INK, w=2)
    else:
        c.rrect([cx - 48, cy - 8, cx + 48, cy + 8], 3, fill=None, outline=INK, w=1.7)
        c.rrect([cx - 8, cy - 48, cx + 8, cy + 48], 3, fill=None, outline=INK, w=1.7)
    c.line([(cx - R - 16, cy), (cx + R + 16, cy)], color=GREY, w=1, dash=(10, 4, 2, 4))
    c.line([(cx, cy - R - 16), (cx, cy + R + 16)], color=GREY, w=1, dash=(10, 4, 2, 4))
    # side view
    hw, hh = 55, 62
    hx = cx + 150
    c.d.arc([(hx - hw) * S, (cy - hh) * S, (hx + hw) * S, (cy + hh) * S],
            90, 270, fill=INK, width=2 * S)
    c.line([(hx, cy - hh), (hx, cy + hh)], color=INK, w=2)
    dia = 50
    x1 = hx + 55 + p["length"] * 10.5
    thread_shank(c, hx, x1, cy, dia)
    dim_h(c, hx, x1, cy - hh - 40, f"L = {p['length']:.1f} mm", ext_y=cy - hh)
    dim_v(c, cy - dia / 2, cy + dia / 2, x1 + 42, "", ext_x=x1)
    c.text((x1 + 56, cy - 24), p["m"], 24, bold=True, color=INK)
    c.text((x1 + 56, cy + 7), f"(Ø {p['m'][1:]}.0 mm)", 20, color=INK)
    px = max(x1 - 140, 330)
    c.line([(px, cy + dia / 2 + 8), (px, cy + dia / 2 + 36)], color=BLUE, w=1.3)
    c.line([(px + 18, cy + dia / 2 + 8), (px + 18, cy + dia / 2 + 36)], color=BLUE, w=1.3)
    dim_h(c, px, px + 18, cy + dia / 2 + 36, "", below=True)
    c.text((px + 8, cy + dia / 2 + 62), f"P = {p['pitch']:.1f} mm", 20, bold=True, color=BLUE,
           anchor="ma")
    c.text((px + 8, cy + dia / 2 + 90), "(thread pitch)", 17, color=BLUE, anchor="ma")


def draw_csk(c, area, p):
    cy = area[1] + 150
    hx = area[0] + 90
    dia, hh = 50, 64
    top_w = 26
    cone = (hh - dia / 2) / math.tan(math.radians(50))
    x0 = hx + top_w + cone
    x1 = x0 + 55 + p["length"] * 10.5
    c.line([(hx, cy - hh), (hx + top_w, cy - hh)], color=INK, w=2)
    c.line([(hx + top_w, cy - hh), (x0, cy - dia / 2)], color=INK, w=2)
    c.line([(hx, cy + hh), (hx + top_w, cy + hh)], color=INK, w=2)
    c.line([(hx + top_w, cy + hh), (x0, cy + dia / 2)], color=INK, w=2)
    c.line([(hx, cy - hh), (hx, cy + hh)], color=INK, w=2)
    thread_shank(c, x0, x1, cy, dia)
    dim_h(c, hx, x1, cy - hh - 46, f"L = {p['length']:.1f} mm", ext_y=cy - hh)
    dim_v(c, cy - dia / 2, cy + dia / 2, x1 + 42, "", ext_x=x1)
    c.text((x1 + 56, cy - 24), p["m"], 24, bold=True, color=INK)
    c.text((x1 + 56, cy + 7), f"(Ø {p['m'][1:]}.0 mm)", 20, color=INK)
    c.text((hx + top_w + 18, cy - hh - 16), "100°", 23, bold=True, color=BLUE)
    c.d.arc([(hx + top_w - 46) * S, (cy - hh - 46) * S, (hx + top_w + 46) * S, (cy - hh + 46) * S],
            42, 92, fill=BLUE, width=2 * S)
    px = max(x1 - 140, 330)
    c.line([(px, cy + dia / 2 + 8), (px, cy + dia / 2 + 36)], color=BLUE, w=1.3)
    c.line([(px + 18, cy + dia / 2 + 8), (px + 18, cy + dia / 2 + 36)], color=BLUE, w=1.3)
    dim_h(c, px, px + 18, cy + dia / 2 + 36, "", below=True)
    c.text((px + 8, cy + dia / 2 + 62), f"P = {p['pitch']:.1f} mm", 20, bold=True, color=BLUE,
           anchor="ma")
    c.text((px + 8, cy + dia / 2 + 90), "(thread pitch)", 17, color=BLUE, anchor="ma")


def draw_nut(c, area, p, nyloc=False):
    cy = area[1] + 145
    cx = area[0] + 140
    R = 100
    hexagon(c, cx, cy, R)
    ri = R * 0.52
    c.d.ellipse([(cx - ri) * S, (cy - ri) * S, (cx + ri) * S, (cy + ri) * S], outline=INK, width=2 * S)
    for k in (-1, 1):
        c.d.arc([(cx - ri + 5 * k) * S, (cy - ri + 5 * k) * S,
                 (cx + ri + 5 * k) * S, (cy + ri + 5 * k) * S], 200, 340, fill=GREY, width=1 * S)
    c.line([(cx - R - 20, cy), (cx + R + 20, cy)], color=GREY, w=1, dash=(10, 4, 2, 4))
    c.line([(cx, cy - R - 20), (cx, cy + R + 20)], color=GREY, w=1, dash=(10, 4, 2, 4))
    dim_h(c, cx - R * 0.866, cx + R * 0.866, cy + R + 44, f"s = {p['s']:.1f} mm",
          ext_y=cy + R * 0.9, below=True)
    c.text((cx, cy + R + 96), "(across flats)", 18, bold=True, color=BLUE, anchor="ma")
    # side view
    sx = cx + R + 105
    sw = 84
    th = 200
    c.rrect([sx, cy - th / 2, sx + sw, cy + th / 2], 4, fill=None, outline=INK, w=2)
    c.line([(sx + 13, cy - th / 2), (sx + 13, cy - th / 2 + 15)], color=INK, w=1.5)
    c.line([(sx + 13, cy + th / 2), (sx + 13, cy + th / 2 - 15)], color=INK, w=1.5)
    c.line([(sx + sw - 13, cy - th / 2), (sx + sw - 13, cy - th / 2 + 15)], color=INK, w=1.5)
    c.line([(sx + sw - 13, cy + th / 2), (sx + sw - 13, cy + th / 2 - 15)], color=INK, w=1.5)
    if nyloc:
        band = [sx, cy - th / 2 + 6, sx + sw, cy - th / 2 + 34]
        c.rect(band, fill=(214, 226, 244), outline=INK, w=1.2)
        for k in range(4):
            c.line([(sx + 6 + k * 18, band[3]), (sx + 24 + k * 18, band[1])], color=GREY, w=1)
    dim_v(c, cy - th / 2, cy + th / 2, sx + sw + 52, f"m = {p['th']:.1f} mm", ext_x=sx + sw, gap=18)
    c.text((sx + sw / 2, cy + th / 2 + 34), "(thickness)", 18, bold=True, color=BLUE, anchor="ma")


# ---------------- technical illustrations (no published dims) ----------------
def hatch(c, box, step=13, color=GREY, w=0.9):
    x0, y0, x1, y1 = box
    x = x0 - (y1 - y0)
    while x < x1:
        ax, ay = x, y1
        bx, by = x + (y1 - y0), y0
        # clip to box
        if ax < x0:
            ay = y1 - (x0 - ax)
            ax = x0
        if bx > x1:
            by = y0 + (bx - x1)
            bx = x1
        if ax <= x1 and bx >= x0:
            c.line([(max(ax, x0), max(min(ay, y1), y0)), (min(bx, x1), max(min(by, y1), y0))],
                   color=color, w=w)
        x += step


def lbl(c, xy, text, to=None, size=18, bold=True, anchor="la"):
    if to is not None:
        c.line([(xy[0] - 8, xy[1] + 7), to], color=BLUE, w=1.3)
        c.d.ellipse([(to[0] - 3) * S, (to[1] - 3) * S, (to[0] + 3) * S, (to[1] + 3) * S], fill=BLUE)
    c.text(xy, text, size, bold=bold, color=BLUE, anchor=anchor)


def detail_rivet(c, page):
    thread = next((v for k, v in page["specs"] if k == "Thread size"), "M4")
    # panel with clearance hole
    c.rect([120, 764, 310, 800], fill=WHITE, outline=INK, w=2)
    c.rect([390, 764, 580, 800], fill=WHITE, outline=INK, w=2)
    hatch(c, [122, 766, 308, 798])
    hatch(c, [392, 766, 578, 798])
    # flange head + body + collapsed blind side
    c.rrect([282, 730, 418, 766], 8, fill=WHITE, outline=INK, w=2)
    c.rect([310, 764, 390, 856], fill=WHITE, outline=INK, w=2)
    c.rrect([284, 840, 416, 886], 14, fill=WHITE, outline=INK, w=2)
    for k in range(6):
        y = 778 + k * 11
        c.line([(314, y), (386, y)], color=GREY, w=1.2)
    c.line([(314, 764), (314, 852)], color=GREY, w=1, dash=(4, 3))
    lbl(c, (600, 730), "flange head", to=(420, 748))
    lbl(c, (600, 778), "panel", to=(580, 782))
    lbl(c, (600, 828), f"{thread} thread", to=(390, 828))
    lbl(c, (600, 868), "collapsed body", to=(418, 872))
    c.text((600, 892), "(blind side)", 16, bold=True, color=BLUE)


def detail_anchor(c, a, floating):
    # two-lug nut plate outline
    c.rrect([120, 706, 540, 874], 84, fill=WHITE, outline=INK, w=2)
    c.d.ellipse([(330 - 82) * S, (790 - 82) * S, (330 + 82) * S, (790 + 82) * S],
                outline=INK, width=2 * S)
    # rivet holes
    for hx in (172, 488):
        c.d.ellipse([(hx - 15) * S, (775) * S, (hx + 15) * S, (805) * S],
                    fill=WHITE, outline=INK, width=2 * S)
    # nut element
    ox, oy = (346, 782) if floating else (330, 790)
    if floating:
        c.d.ellipse([(312 - 48) * S, (790 - 48) * S, (312 + 48) * S, (790 + 48) * S],
                    outline=GREY, width=1 * S)
        c.line([(300, 912), (384, 912)], color=BLUE, w=1.4)
        c.arrow((300, 912), (-1, 0), size=8)
        c.arrow((384, 912), (1, 0), size=8)
        c.text((342, 934), "float", 16, bold=True, color=BLUE, anchor="ma")
    c.d.ellipse([(ox - 48) * S, (oy - 48) * S, (ox + 48) * S, (oy + 48) * S],
                fill=WHITE, outline=INK, width=2 * S)
    c.d.ellipse([(ox - 27) * S, (oy - 27) * S, (ox + 27) * S, (oy + 27) * S],
                outline=INK, width=2 * S)
    for k in range(8):
        ang = math.radians(k * 45)
        c.line([(ox + 27 * math.cos(ang), oy + 27 * math.sin(ang)),
                (ox + 34 * math.cos(ang), oy + 34 * math.sin(ang))], color=INK, w=1.2)
    lbl(c, (600, 720), "nut element", to=(ox + 46, oy - 34))
    lbl(c, (600, 772), "rivet hole", to=(502, 778))
    lbl(c, (600, 872), "mounting plate", to=(470, 852))


def detail_bearing(c, a):
    cx, cy = 210, 790
    for r, wd in ((105, 2), (76, 2), (50, 2)):
        c.d.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S],
                    outline=INK, width=wd * S)
    for k in range(12):
        ang = math.radians(k * 30 + 15)
        c.line([(cx + 76 * math.cos(ang), cy + 76 * math.sin(ang)),
                (cx + 105 * math.cos(ang), cy + 105 * math.sin(ang))], color=GREY, w=1.1)
    # axial section
    c.rrect([420, 706, 700, 748], 10, fill=WHITE, outline=INK, w=2)
    c.rrect([420, 832, 700, 874], 10, fill=WHITE, outline=INK, w=2)
    c.rect([452, 748, 500, 832], fill=WHITE, outline=INK, w=2)
    c.rect([620, 748, 668, 832], fill=WHITE, outline=INK, w=2)
    hatch(c, [422, 708, 698, 746], step=15)
    hatch(c, [422, 834, 698, 872], step=15)
    c.d.arc([(452 - 34) * S, (748 - 34) * S, (668 + 34) * S, (832 + 34) * S],
            248, 292, fill=GREY, width=1 * S)
    lbl(c, (60, 690), "outer ring", to=(420, 726))
    lbl(c, (60, 902), "inner ring", to=(452, 812))
    lbl(c, (712, 748), "spherical", to=(668, 800))
    c.text((712, 772), "surface", 18, bold=True, color=BLUE)
    lbl(c, (712, 828), "bore", to=(560, 800))


def detail_rod(c, a, male):
    cx, cy = 232, 790
    c.d.ellipse([(cx - 86) * S, (cy - 86) * S, (cx + 86) * S, (cy + 86) * S],
                outline=INK, width=2 * S)
    c.d.ellipse([(cx - 52) * S, (cy - 52) * S, (cx + 52) * S, (cy + 52) * S],
                outline=INK, width=2 * S)
    c.d.ellipse([(cx - 66) * S, (cy - 66) * S, (cx + 66) * S, (cy + 66) * S],
                outline=GREY, width=1 * S, )
    # shank
    c.rect([318, 764, 630, 816], fill=WHITE, outline=INK, w=2)
    if male:
        for k in range(12):
            x = 330 + k * 24
            c.line([(x, 764), (x + 12, 776)], color=INK, w=1.3)
            c.line([(x, 816), (x + 12, 804)], color=INK, w=1.3)
        lbl(c, (640, 790), "male thread", to=(630, 790))
    else:
        c.rect([330, 776, 618, 804], fill=WHITE, outline=GREY, w=1, )
        for k in range(12):
            x = 340 + k * 24
            c.line([(x, 776), (x + 12, 788)], color=GREY, w=1.1)
            c.line([(x, 804), (x + 12, 792)], color=GREY, w=1.1)
        c.line([(318, 764), (318, 816)], color=INK, w=2)
        lbl(c, (640, 790), "female thread", to=(618, 790))
    lbl(c, (60, 690), "spherical bearing", to=(200, 740))
    lbl(c, (60, 904), "eye", to=(200, 840))


def detail_qt_stud(c, a):
    c.rect([120, 780, 600, 812], fill=WHITE, outline=INK, w=2)
    hatch(c, [122, 782, 598, 810], step=16)
    c.rrect([255, 698, 345, 726], 8, fill=WHITE, outline=INK, w=2)
    c.rect([286, 726, 314, 780], fill=WHITE, outline=INK, w=2)
    c.rect([286, 812, 314, 844], fill=WHITE, outline=INK, w=2)
    c.rrect([252, 838, 348, 860], 8, fill=WHITE, outline=INK, w=2)
    lbl(c, (600, 700), "head", to=(345, 712))
    lbl(c, (622, 782), "panel", to=(600, 782))
    lbl(c, (600, 846), "cross pin", to=(348, 848))


def detail_qt_receptacle(c, a):
    c.rrect([210, 716, 530, 872], 24, fill=WHITE, outline=INK, w=2)
    for hx, hy in ((248, 748), (492, 748)):
        c.d.ellipse([(hx - 14) * S, (hy - 14) * S, (hx + 14) * S, (hy + 14) * S],
                    fill=WHITE, outline=INK, width=2 * S)
    c.d.ellipse([(370 - 36) * S, (800 - 36) * S, (370 + 36) * S, (800 + 36) * S],
                outline=INK, width=2 * S)
    c.line([(370, 764), (370, 800), (424, 830), (466, 830)], color=INK, w=7)
    c.d.ellipse([(466 - 11) * S, (830 - 11) * S, (466 + 11) * S, (830 + 11) * S],
                fill=WHITE, outline=INK, width=2 * S)
    lbl(c, (560, 716), "mounting hole", to=(506, 748))
    lbl(c, (560, 782), "stud entry", to=(406, 800))
    lbl(c, (560, 852), "cam slot", to=(446, 836))


def detail_qt_retainer(c, a):
    c.rrect([180, 738, 540, 842], 26, fill=WHITE, outline=INK, w=2)
    c.d.ellipse([(360 - 44) * S, (800 - 44) * S, (360 + 44) * S, (800 + 44) * S],
                outline=INK, width=2 * S)
    c.rect([334, 738, 386, 800], fill=WHITE, outline=INK, w=2)
    for hx in (232, 488):
        c.d.ellipse([(hx - 13) * S, (787) * S, (hx + 13) * S, (813) * S],
                    fill=WHITE, outline=INK, width=2 * S)
    lbl(c, (560, 728), "spring plate", to=(540, 742))
    lbl(c, (560, 790), "keyhole", to=(404, 800))
    lbl(c, (560, 858), "rivet hole", to=(501, 812))


def draw_detail(c, area, page):
    fam = page["family"]
    if fam == "rivet":
        detail_rivet(c, page)
    elif fam in ("floating", "fixed"):
        detail_anchor(c, area, fam == "floating")
    elif fam == "bearing":
        detail_bearing(c, area)
    elif fam == "rod":
        detail_rod(c, area, page["key"] == "rod-eblm")
    elif page["key"] == "qt-stud":
        detail_qt_stud(c, area)
    elif page["key"] == "qt-receptacle":
        detail_qt_receptacle(c, area)
    elif page["key"] == "qt-retainer":
        detail_qt_retainer(c, area)


DIMS = {"washer": draw_washer, "pan": draw_pan, "csk": draw_csk, "nut": draw_nut, "nyloc": draw_nut}


def draw_dims(c, area, p):
    d = p.get("dims")
    if not d:
        return
    fn = DIMS[d["kind"]]
    if d["kind"] == "nyloc":
        fn(c, area, d, nyloc=True)
    else:
        fn(c, area, d)


# ---------------- banner layouts ----------------
def title_block(c, page, y, x, max_sub_x):
    size = 48
    maxw = W - 2 * x - 60
    while c.tw(page["title"], size, True) > maxw and size > 30:
        size -= 1
    tw = c.tw(page["title"], size, True)
    h = 78
    c.rrect([x, y, x + tw + 56, y + h], 16, fill=BLUE)
    c.text((x + 28, y + h / 2 + 2), page["title"], size, bold=True, color=WHITE, anchor="lm")
    ssize = 31
    while c.tw(page["subtitle"], ssize, True) > (max_sub_x - x - 20) and ssize > 20:
        ssize -= 1
    c.text((x + 24, y + h + 24), page["subtitle"], ssize, bold=True, color=BLUE)


def callout(c, ph, text, at):
    t1, t2 = text
    px = ph[0] + ph[2] * 0.62
    py = ph[1] + ph[3] * 0.55
    ex, ey = at[0] - 12, at[1] + 12
    c.line([(px, py), (ex, ey), (at[0] + 4, ey)], color=BLUE, w=1.5)
    c.text((at[0] + 8, at[1] - 4), t1, 21, bold=True, color=BLUE)
    c.text((at[0] + 8, at[1] + 22), f"({t2})", 18, bold=True, color=BLUE)


def banner_screw(page):
    img = Image.new("RGB", (W * S, H * S), WHITE)
    c = C(img)
    title_block(c, page, 14, 14, 676)
    paste_photo(c, page["photo"], (16, 165, 700, 540))
    desc_panel(c, [712, 122, 1057, 502], page["desc"], size=25, leading=35)
    spec_panel(c, [1078, 122, 1525, 625], page["specs"], size=23)
    uses_panel(c, [1078, 648, 1525, 912], page["uses"], size=23, leading=34)
    draw_dims(c, [50, 556, 1010, 958], page)
    note_strip(c, page.get("note", ""))
    return img


def banner_nut(page, callout_only=False):
    img = Image.new("RGB", (W * S, H * S), WHITE)
    c = C(img)
    title_block(c, page, 12, 18, 566)
    if callout_only:
        area = (30, 165, 548, 592)
    else:
        area = (34, 165, 540, 570)
    ph = paste_photo(c, page["photo"], area)
    desc_panel(c, [580, 128, 958, 522], page["desc"], size=25, leading=35, pad=22)
    spec_panel(c, [985, 128, 1525, 625], page["specs"], size=23, pad=16)
    uses_panel(c, [856, 648, 1525, 912], page["uses"], size=23, leading=34)
    if not callout_only:
        draw_dims(c, [60, 578, 700, 952], page)
        if page.get("callout"):
            callout(c, ph, page["callout"], (560, 552))
    else:
        draw_detail(c, [48, 604, 840, 952], page)
        if page.get("callout"):
            callout(c, ph, page["callout"], (562, 540))
    note_strip(c, page.get("note", ""))
    return img


def render(page, out_path):
    page = dict(page)
    page.setdefault("note", "")
    t = page["template"]
    if t == "screw":
        img = banner_screw(page)
    elif t == "nut":
        img = banner_nut(page, callout_only=False)
    else:
        img = banner_nut(page, callout_only=True)
    img = img.resize((W, H), Image.LANCZOS)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    img.save(out_path, quality=92, subsampling=1)
    return out_path
