#!/usr/bin/env python3
import importlib.util
from pathlib import Path
import tempfile
import unittest
spec=importlib.util.spec_from_file_location('planner', Path(__file__).with_name('indexnow-plan.py'));m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class IndexNowTest(unittest.TestCase):
    def test_only_changed_live_canonicals_after_activation(self):
        with tempfile.TemporaryDirectory() as tmp:
            b,a=[Path(tmp)/x for x in ('before','after')]
            routes=['/start/','/en/start/']
            def html(route,body):
                return f'<title>Guide</title><meta name="description" content="Example"><link rel="canonical" href="{m.ORIGIN+route}"><main id="main">{body}</main>'.encode()
            for root in (b,a):
                root.mkdir()
                (root/(m.KEY+'.txt')).write_text(m.KEY+'\n')
                (root/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{m.ORIGIN+r}</loc></url>' for r in routes)+'</urlset>')
                for r in routes:
                    f=m.article_file(root,r);f.parent.mkdir(parents=True,exist_ok=True)
                    f.write_bytes(html(r,'new' if r==routes[0] and root==a else 'same'))
            called=[]
            def read(url):
                called.append(url)
                if url.endswith('.txt'):return m.KEY.encode()
                return m.article_file(a,url.removeprefix(m.ORIGIN)).read_bytes()
            p=m.plan(b,a,routes,read)
            self.assertEqual(p['urlList'],[m.ORIGIN+routes[0]])
            self.assertNotIn(m.ORIGIN+routes[1],called)
            def stale(url):return m.KEY.encode() if url.endswith('.txt') else b'old'
            with self.assertRaises(ValueError):m.plan(b,a,routes,stale)
            with self.assertRaises(ValueError):m.plan(b,a,['/start/?x=1'],read)
            with self.assertRaises(ValueError):m.plan(b,a,['/start/']*2,read)
            (b/(m.KEY+'.txt')).unlink()
            with self.assertRaises(ValueError):m.plan(b,a,routes,read)
if __name__=='__main__':unittest.main()
