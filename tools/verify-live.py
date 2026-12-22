#!/usr/bin/env python3
"""Read-only comparison of the current build with the live site."""
import argparse
import concurrent.futures
from pathlib import Path
import time
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

DEFAULT = ('/', '/en/', '/sitemap.xml', '/robots.txt')
DEFAULT_ORIGIN = 'https://hidden-worlds-91b.pages.dev'


def target_file(dist, route):
    u = urlsplit(route)
    if u.scheme or u.netloc or u.query or u.fragment or not u.path.startswith('/') or u.path.startswith('//'):
        raise ValueError(f'Expected an absolute site path without query: {route!r}')
    if any(x in ('.', '..') for x in u.path.split('/')) or '%' in u.path or '\\' in u.path:
        raise ValueError(f'Unsafe path: {route!r}')
    root = Path(dist).resolve()
    result = (root / (u.path.lstrip('/') + ('index.html' if u.path.endswith('/') else ''))).resolve()
    if not result.is_relative_to(root) or not result.is_file():
        raise ValueError(f'Missing local build artifact: {route!r}')
    return result


def compare(origin, route, expected, timeout=12):
    try:
        with urlopen(Request(origin + route, headers={'User-Agent': 'Mozilla/5.0', 'Cache-Control': 'no-cache'}), timeout=timeout) as response:
            code = response.status
            actual = response.read()
        return code == 200 and actual == expected, f'HTTP {code}, {len(actual)} bytes'
    except Exception as exc:
        return False, f'{type(exc).__name__}: {exc}'


def verify(origin, dist, routes, attempts=6, delay=12, workers=6):
    parsed = urlsplit(origin)
    if parsed.scheme not in ('https', 'http') or not parsed.hostname or parsed.path not in ('', '/') or parsed.query or parsed.fragment or parsed.username or parsed.password:
        raise ValueError('Expected an origin, e.g. https://example.com')
    if parsed.scheme == 'http' and parsed.hostname not in ('localhost', '127.0.0.1', '::1'):
        raise ValueError('Plain HTTP is only allowed for local tests.')
    origin = origin.rstrip('/')
    todo = {route: target_file(dist, route).read_bytes() for route in dict.fromkeys(routes)}
    total = len(todo)
    results = {}
    for attempt in range(1, attempts + 1):
        with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
            for route, result in zip(todo, pool.map(lambda item: compare(origin, *item), todo.items())):
                results[route] = result
        todo = {route: data for route, data in todo.items() if not results[route][0]}
        print(f'{attempt}: {total-len(todo)}/{total} exact matches', flush=True)
        if not todo:
            return results
        if attempt < attempts:
            time.sleep(delay)
    return results


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--base', default=DEFAULT_ORIGIN)
    p.add_argument('--dist', default='dist')
    p.add_argument('--path', action='append', default=[])
    p.add_argument('--attempts', type=int, default=6, choices=range(1, 13))
    p.add_argument('--delay', type=int, default=12, choices=range(0, 61))
    p.add_argument('--workers', type=int, default=6, choices=range(1, 9))
    args = p.parse_args()
    out = verify(args.base, args.dist, list(DEFAULT) + args.path, args.attempts, args.delay, args.workers)
    for route, (match, detail) in out.items():
        if not match:
            print(f'UNVERIFIED {route}: {detail}')
    return 0 if all(x[0] for x in out.values()) else 1


if __name__ == '__main__':
    raise SystemExit(main())
