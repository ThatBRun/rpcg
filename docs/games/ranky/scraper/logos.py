"""Ranky logo step: downloads each school's MSHSAA logo once and makes its white background transparent.

Reads logo addresses that update.mjs saved in data/<sport>.json (team.logo), writes logos/<school id>.png
and logos/index.json (school id -> source address), so a logo is only fetched again when MSHSAA changes it.
Needs Pillow (pip install pillow).
"""
import io, json, os, sys, time, urllib.request
from collections import deque
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'data')
OUT = os.path.join(ROOT, 'logos')
SIZE = 96          # longest side, in pixels
TOL = 60           # how far from the background colour a pixel can be and still count as background
VERSION = '#2'     # bump to redo every logo after changing the background removal
UA = 'Mozilla/5.0 (compatible; RankyBot/1.0; RamPaceCorp; github.com/ThatBRun/rpcg)'


def dist(a, b):
    return ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2) ** 0.5


def clear_background(img):
    """Flood-fills from the edges through near-white pixels and makes them transparent, with soft edges."""
    img = img.convert('RGBA')
    w, h = img.size
    px = img.load()
    border = [px[x, y] for x in range(w) for y in (0, h - 1)] + [px[x, y] for y in range(h) for x in (0, w - 1)]
    opaque = [p for p in border if p[3] > 200]
    if len(opaque) < len(border) * 0.5:
        return img  # already has a transparent background
    # background colour: the light border colour (white boxes), or any single solid border colour (black, red... boxes)
    light = [p for p in opaque if min(p[:3]) > 200]
    if len(light) >= len(opaque) * 0.5:
        bg = tuple(sum(p[i] for p in light) / len(light) for i in range(3))
    else:
        mean = tuple(sum(p[i] for p in opaque) / len(opaque) for i in range(3))
        if sum(1 for p in opaque if dist(p, mean) < 40) < len(opaque) * 0.85:
            return img  # border isn't one solid colour, so the logo itself touches the edge
        bg = mean
    seen = bytearray(w * h)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            q.append((x, y))
    while q:
        x, y = q.popleft()
        i = y * w + x
        if seen[i]:
            continue
        p = px[x, y]
        if p[3] > 0 and dist(p, bg) > TOL:
            continue
        seen[i] = 1
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx]:
                q.append((nx, ny))
    for y in range(h):
        for x in range(w):
            if seen[y * w + x]:
                px[x, y] = (0, 0, 0, 0)
    # soften the edge: pixels touching the cleared area fade by how close they are to the background
    for y in range(h):
        for x in range(w):
            if seen[y * w + x]:
                continue
            touching = any(0 <= nx < w and 0 <= ny < h and seen[ny * w + nx]
                           for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
            if not touching:
                continue
            r, g, b, a = px[x, y]
            alpha = min(1.0, dist((r, g, b), bg) / (TOL * 2.2))
            if alpha < 1.0:
                # remove the white that was mixed into the edge colour
                k = max(alpha, 0.05)
                r = int(max(0, min(255, (r - (1 - k) * bg[0]) / k)))
                g = int(max(0, min(255, (g - (1 - k) * bg[1]) / k)))
                b = int(max(0, min(255, (b - (1 - k) * bg[2]) / k)))
                px[x, y] = (r, g, b, int(a * alpha))
    return img


def trim_and_size(img):
    box = img.getbbox()
    if box:
        img = img.crop(box)
    img.thumbnail((SIZE, SIZE), Image.LANCZOS)
    return img


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def main():
    os.makedirs(OUT, exist_ok=True)
    idx_path = os.path.join(OUT, 'index.json')
    try:
        index = json.load(open(idx_path))
    except Exception:
        index = {}
    wanted = {}
    for name in os.listdir(DATA):
        if not name.endswith('.json') or name in ('ranky.json', 'state.json'):
            continue
        try:
            sport = json.load(open(os.path.join(DATA, name)))
        except Exception:
            continue
        for t in (sport.get('teams') or {}).values():
            if t.get('logo') and str(t['s']) not in wanted:
                wanted[str(t['s'])] = t['logo']
    todo = [(s, u) for s, u in wanted.items() if index.get(s) != u + VERSION or not os.path.exists(os.path.join(OUT, s + '.png'))]
    limit = int(os.environ.get('RANKY_LOGO_LIMIT', '1500'))
    print(f'{len(wanted)} schools with logos, {len(todo)} to fetch (doing up to {limit})')
    done = 0
    stop = time.time() + float(os.environ.get('RANKY_LOGO_MINUTES', '8')) * 60
    for s, url in todo[:limit]:
        if time.time() > stop:
            print('time budget used; the rest wait for the next run')
            break
        big = url.replace('-25x25', '-100x100')
        try:
            raw = fetch(big)
        except Exception:
            try:
                raw = fetch(url)
            except Exception as e:
                print(f'  ! {s}: {e}')
                continue
        try:
            img = trim_and_size(clear_background(Image.open(io.BytesIO(raw))))
            img.save(os.path.join(OUT, s + '.png'), optimize=True)
            index[s] = url + VERSION
            done += 1
        except Exception as e:
            print(f'  ! {s}: {e}')
        time.sleep(0.3)
    json.dump(index, open(idx_path, 'w'), separators=(',', ':'), sort_keys=True)
    print(f'saved {done} logos')


if __name__ == '__main__':
    if len(sys.argv) == 3:  # local test: logos.py in.png out.png
        trim_and_size(clear_background(Image.open(sys.argv[1]))).save(sys.argv[2])
    else:
        main()
