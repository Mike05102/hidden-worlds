#!/usr/bin/env python3
"""Pack original wallpaper images into responsive WebP variants and optional QA sheets."""
import argparse
import base64
import hashlib
import io
import json
from pathlib import Path
import re
from PIL import Image, ImageDraw

WIDTHS = (960, 1600, 2200)


def encoded(img, quality):
    out = io.BytesIO()
    img.save(out, 'WEBP', quality=quality, method=6)
    raw = out.getvalue()
    return {'sha256': hashlib.sha256(raw).hexdigest(), 'base64': base64.b64encode(raw).decode()}, len(raw)


def sheet(photos, title, directory):
    thumb = (300, 185) if title == 'landscape' else (160, 285)
    cols = min(4, len(photos))
    rows = (len(photos) + cols - 1) // cols
    canvas = Image.new('RGB', (cols*(thumb[0]+12), rows*(thumb[1]+26)), 'white')
    draw = ImageDraw.Draw(canvas)
    for i, (label, raw) in enumerate(photos):
        pic = raw.copy()
        pic.thumbnail(thumb, Image.Resampling.LANCZOS)
        x = (i%cols)*(thumb[0]+12)
        y = (i//cols)*(thumb[1]+26)
        canvas.paste(pic, (x+(thumb[0]-pic.width)//2, y))
        draw.text((x+4, y+thumb[1]+4), label, fill='black')
    directory.mkdir(parents=True, exist_ok=True)
    canvas.save(directory/f'qa-{title}.jpg', quality=90)


def make_pack(entries, output, preview_dir=None):
    pack = {}
    ids = set()
    landscapes, portraits = [], []
    for row in entries:
        id_ = row['id']
        center = float(row.get('center', 0.5))
        if not re.fullmatch(r'[a-z][a-z0-9-]*', id_) or id_ in ids or not 0 <= center <= 1:
            raise ValueError(f'Invalid or duplicate ID/focus: {row!r}')
        ids.add(id_)
        with Image.open(row['file']) as source:
            image = source.convert('RGB')
        if image.width < 2200 or image.height < 1200 or image.width/image.height < 1.4:
            raise ValueError(f'Insufficient landscape resolution: {id_} {image.size}')
        for width in WIDTHS:
            version = image.resize((width, round(width*image.height/image.width)), Image.Resampling.LANCZOS)
            name = f'pop-backdrop-{id_}-{width}.webp'
            pack[name], full = encoded(version, 87)
        width = round(image.height*.57)
        left = max(0, min(image.width-width, round(image.width*center-width/2)))
        portrait = image.crop((left, 0, left+width, image.height))
        name = f'pop-backdrop-{id_}-mobile.webp'
        for quality in range(86, 77, -2):
            pack[name], mobile = encoded(portrait, quality)
            if mobile < full*.6:
                break
        else:
            raise ValueError(f'{id_} portrait needs a more suitable source/crop to meet byte budget')
        print(f'{id_}: {image.width}×{image.height}, mobile {100*(1-mobile/full):.0f}% smaller', flush=True)
        if preview_dir:
            # Retain only small QA thumbnails, not full-size sources.
            image.thumbnail((300,185))
            portrait.thumbnail((160,285))
            landscapes.append((id_, image))
            portraits.append((id_, portrait))
    if not pack:
        raise ValueError('Manifest is empty')
    output.write_text(json.dumps(pack, separators=(',', ':')), encoding='utf-8')
    if preview_dir:
        sheet(landscapes, 'landscape', preview_dir)
        sheet(portraits, 'portrait', preview_dir)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('manifest', type=Path)
    p.add_argument('output', type=Path)
    p.add_argument('--preview-dir', type=Path)
    p.add_argument('--replace', action='store_true')
    args = p.parse_args()
    if args.output.exists() and not args.replace:
        p.error('Output exists; choose a new release name or explicitly use --replace.')
    entries = json.loads(args.manifest.read_text(encoding='utf-8'))
    make_pack(entries, args.output, args.preview_dir)


if __name__ == '__main__':
    main()
