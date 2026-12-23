"""Bilingual actual touch UI verification for the first-experience comparator."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8269')
OUTPUT=Path(os.getenv('QA_DIR','/tmp/hw-starter-compare'))
OUTPUT.mkdir(exist_ok=True,parents=True)
CHROME=os.getenv('BROWSER_EXECUTABLE','/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=CHROME,headless=True,args=['--no-sandbox'])
    for lang in ['ja','en']:
        prefix='/en' if lang=='en' else ''
        url=BASE+prefix+'/start/'
        ctx=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,permissions=['clipboard-read','clipboard-write'])
        ctx.route('https://static.cloudflareinsights.com/**',lambda r:r.fulfill(status=200,content_type='application/javascript',body=''))
        page=ctx.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(url,wait_until='domcontentloaded')
        root=page.locator('[data-starter-finder]')
        cards=root.locator('[data-starter-option]')
        assert cards.count()==48
        assert page.locator('[data-starter-dir'+ 'ectory-link]').count()==132
        selects={k:root.locator(f'[data-starter-filter="{k}"]') for k in ['where','cost','time','who']}
        def filtered():
            v={k:e.input_value() for k,e in selects.items()}
            expected=cards.evaluate_all('''(arr,v)=>arr.filter(c=>Object.entries(v).every(([k,x])=>x==='all'||c.dataset[k]===x||(k==='who'&&c.dataset.who==='either'))).map(c=>c.dataset.starterOption)''',v)
            shown=root.locator('[data-starter-option]:visible').evaluate_all('(arr)=>arr.map(c=>c.dataset.starterOption)')
            assert shown==expected
            return shown
        for k,v in [('where','home'),('cost','owned'),('time','short'),('who','solo')]:
            selects[k].select_option(v);assert 0<len(filtered())<48
        root.locator('[data-starter-reset]').tap();assert len(filtered())==48
        shortlist=page.locator('[data-starter-shortlist]')
        assert shortlist.count()==4 and shortlist.locator('li').count()==12
        shortlink=shortlist.first.locator('[data-shortlist-compare]')
        shortlink.tap()
        quickpanel=root.locator('[data-comparison]');quickpanel.wait_for(state='visible')
        assert quickpanel.locator('[data-remove-compare]').evaluate_all('(arr)=>arr.map(x=>x.dataset.removeCompare)')==['memory-palace','chess','fountain-pen-collecting']
        quickpanel.locator('[data-remove-compare="chess"]').tap()
        assert quickpanel.locator('.starter-compare-item').count()==2
        shortlink.tap() # The same hash must still restore all three.
        assert quickpanel.locator('.starter-compare-item').count()==3
        shortlist.nth(2).locator('[data-shortlist-compare]').tap()
        assert quickpanel.locator('[data-remove-compare]').evaluate_all('(arr)=>arr.map(x=>x.dataset.removeCompare)')==['moss-terrarium','book-nook','sashiko']
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        quickpanel.locator('[data-compare-clear]').tap()
        chosen=['moss-terrarium','lunar-observing','bouldering']
        for slug in chosen:
            option=root.locator(f'[data-starter-option="{slug}"]')
            option.locator('[data-compare-toggle]').tap()
            assert option.locator('[data-compare-toggle]').get_attribute('aria-pressed')=='true'
        assert '3/3' in root.locator('[data-compare-count]').inner_text()
        assert root.locator('[data-starter-option="coin-collecting"] [data-compare-toggle]').is_disabled()
        # Choice remains selected under filters that hide it.
        selects['where'].select_option('home')
        assert 'bouldering' not in filtered() and '3/3' in root.locator('[data-compare-count]').inner_text()
        root.locator('[data-compare-open]').tap()
        panel=root.locator('[data-comparison]')
        panel.wait_for(state='visible')
        assert panel.locator('.starter-compare-item').count()==3
        assert panel.locator('.starter-gear').count()==3
        assert all(panel.locator(f'[data-remove-compare="{slug}"]').count()==1 for slug in chosen)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        page.wait_for_timeout(500);assert 0<=panel.locator('h3').first.bounding_box()['y']<700;page.screenshot(path=str(OUTPUT/f'{lang}-compare.png'))
        panel.locator('[data-compare-share]').tap()
        link=page.evaluate('navigator.clipboard.readText()')
        if not link:
            link=panel.locator('[data-compare-link]').input_value()
        assert link.endswith('#compare='+','.join(chosen)),link
        page.goto('about:blank');page.goto(link,wait_until='domcontentloaded')
        panel.wait_for(state='visible')
        assert panel.locator('.starter-compare-item').count()==3
        panel.locator('[data-remove-compare="lunar-observing"]').tap()
        assert panel.locator('.starter-compare-item').count()==2
        panel.locator('[data-compare-clear]').tap()
        assert not panel.is_visible() and root.locator('[data-compare-open]').is_disabled()
        assert not errors,errors
        page.goto(url,wait_until='domcontentloaded')
        thumb=root.locator('.starter-photo img').first
        thumb.scroll_into_view_if_needed();page.wait_for_timeout(400)
        assert '-small.webp' in thumb.evaluate('(img)=>img.currentSrc'),thumb.evaluate('(img)=>img.currentSrc')
        print(f'PASS {lang}: 48 options, exact four filters, 3-choice limit, hidden selections preserved, real comparison/share reopening, remove/reset, 132 links, small responsive image, no overflow/errors')
        ctx.close()
    ctx=browser.new_context(java_script_enabled=False,viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
    page=ctx.new_page();page.goto(BASE+'/start/')
    assert page.locator('[data-starter-option]:visible').count()==48
    assert page.locator('[data-starter-shortlist] li a:visible').count()==24
    assert not page.locator('[data-compare-bar]').is_visible()
    print('PASS progressive enhancement: all 48 real experience articles readable without JS')
    ctx.close();browser.close()
