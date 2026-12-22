#!/usr/bin/env python3
import functools
import http.server
import importlib.util
from pathlib import Path
import tempfile
import threading

spec = importlib.util.spec_from_file_location('verify_live', Path(__file__).with_name('verify-live.py'))
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    dist = root / 'dist'
    live = root / 'live'
    for p in [dist, live]:
        p.mkdir()
        (p / 'index.html').write_text('same')
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(live)))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    origin = f'http://127.0.0.1:{server.server_port}'
    try:
        assert m.verify(origin, dist, ['/'], attempts=1)['/'][0]
        (live / 'index.html').write_text('stale')
        assert not m.verify(origin, dist, ['/'], attempts=1)['/'][0]
        for path in ['//evil.example', '/../live/index.html', '/index.html?test']:
            try:
                m.target_file(dist, path)
            except ValueError:
                continue
            raise AssertionError(path)
    finally:
        server.shutdown()
        server.server_close()
        thread.join()
print('PASS: exact-match, stale content, path validation.')
