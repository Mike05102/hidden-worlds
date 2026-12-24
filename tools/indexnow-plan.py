#!/usr/bin/env python3
"""Plan an IndexNow notification for a small batch of genuinely updated canonical pages.
Dry-run only; no notification is sent by this tool. Requires pre/post builds from
after IndexNow ownership activated, and exact live verification of each candidate.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET

ORIGIN = 'https://hidden-worlds-91b.pages.dev'
KEY = (Path(__file__).resolve().parents[1] / 'src/indexnow-public-key.txt').read_text().strip()
MAX_PATHS = 10

def read_url(url):
    with urlopen(Request(url, headers={'User-Agent': 'Hidden-Worlds-Release-Check/1.0', 'Cache-Control':'no-cache'}), timeout=15) as r:
        if r.status != 200 or r.url != url:
            raise ValueError(f'Unexpected response for {url}')
        return r.read()

def canonical_urls(build):
    root = ET.parse(Path(build) / 'sitemap.xml').getroot()
    return {x.text for x in root.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')}

def article_file(build, route):
    if not re.fullmatch(r'/(?:[a-z0-9-]+/)*',route):
        raise ValueError('Only canonical paths, not query or fragment URLs')
    return Path(build) / route.strip('/') / 'index.html'

def content(page, route):
    if f'<link rel="canonical" href="{ORIGIN+route}">'.encode() not in page or b'content="noindex' in page:
        raise ValueError('Not a verified canonical page')
    parts = [re.search(p, page, re.S) for p in (b'<title>.*?</title>',b'<meta name="description" content="[^"]*">',b'<main id="main">.*?</main>')]
    if any(p is None for p in parts):
        raise ValueError('Missing article content')
    return hashlib.sha256(b'\n'.join(p.group() for p in parts)).hexdigest()

def plan(before, after, paths, read=read_url):
    before,after=Path(before),Path(after)
    if len(paths)>MAX_PATHS or len(paths)!=len(set(paths)):
        raise ValueError('Choose at most ten distinct priority URLs per release')
    keyfile=KEY+'.txt'
    # Do not generate an initial mass-notification: ownership must exist in
    # both verified public-release builds, so legacy URLs are excluded.
    for build in (before,after):
        if not (build/keyfile).is_file() or (build/keyfile).read_text().strip()!=KEY:
            raise ValueError('Both builds must follow IndexNow activation')
    if read(ORIGIN+'/'+keyfile).decode('utf-8').strip()!=KEY:
        raise ValueError('Live ownership file does not match')
    previous,current=canonical_urls(before),canonical_urls(after)
    selected=[]
    for route in paths:
        file=article_file(after,route)
        if ORIGIN+route not in current or not file.is_file():
            raise ValueError(f'Not in current canonical sitemap: {route}')
        actual=file.read_bytes()
        digest=content(actual,route)
        if ORIGIN+route in previous and content(article_file(before,route).read_bytes(),route)==digest:
            continue
        if read(ORIGIN+route)!=actual:
            raise ValueError(f'Not exact live build: {route}')
        selected.append({'url':ORIGIN+route,'content_sha256':digest})
    return {'host':ORIGIN.split('//')[1],'key':KEY,'keyLocation':ORIGIN+'/'+keyfile,'urlList':[r['url'] for r in selected],'contentReceipts':selected}

if __name__=='__main__':
    a=argparse.ArgumentParser(description=__doc__)
    a.add_argument('--before',required=True);a.add_argument('--after',required=True);a.add_argument('--path',action='append',required=True)
    args=a.parse_args()
    print(json.dumps(plan(args.before,args.after,args.path),ensure_ascii=False,indent=2))
