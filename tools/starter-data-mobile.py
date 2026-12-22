import os, sys, csv, json
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.getenv('BASE_URL','http://127.0.0.1:8765')
out=Path(os.getenv('QA_OUTPUT','/tmp/hw-starter-qa'));out.mkdir(parents=True,exist_ok=True)
full=os.getenv('FULL_BUILD')=='1'
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ['BROWSER_EXECUTABLE'],args=['--no-sandbox'])
 for lang in ['ja','en']:
  pref='' if lang=='ja' else 'en/'
  context=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,accept_downloads=True)
  page=context.new_page()
  response=page.goto(base+'/'+pref+'start/');assert response.ok
  panel=page.locator('#starter-data');assert panel.count()==1
  panel.scroll_into_view_if_needed()
  page.screenshot(path=str(out/(lang+'-start.png')))
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  assert panel.locator('.sd-counts strong').count()==3
  assert sum(map(int,panel.locator('.sd-counts strong').all_text_contents()))==48
  for ext in ['csv','json']:
   with page.expect_download() as download: panel.locator(f'a[download][href$=".{ext}"]').tap()
   dl=download.value; target=out/dl.suggested_filename;dl.save_as(target);assert target.stat().st_size>10000
   if ext=='csv':
    with target.open(encoding='utf-8-sig',newline='') as f: rows=list(csv.reader(f));assert len(rows)==49;assert len(rows[0])==18
   else:
    d=json.loads(target.read_text());assert d['row_count']==48;assert d['catalog_count']==132;assert all('/guides/' in r['guide_url'] for r in d['rows'])
  panel.locator('.sd-details summary').first.tap()
  assert panel.locator('tbody tr:visible').count()==48
  scroller=panel.locator('.sd-table-scroll')
  assert scroller.evaluate('(el)=>el.scrollWidth>el.clientWidth')
  scroller.evaluate('(el)=>el.scrollLeft=250')
  assert scroller.evaluate('(el)=>el.scrollLeft>0')
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  panel.locator('.sd-details summary').first.scroll_into_view_if_needed()
  page.screenshot(path=str(out/(lang+'-table.png')))
  panel.locator('.sd-details summary').first.tap()
  panel.locator('.sd-method summary').tap()
  assert panel.locator('.sd-method dl').is_visible()
  page.screenshot(path=str(out/(lang+'-method.png')))
  href=panel.locator('tr[data-starter-data-row="moss-terrarium"] td:last-child a').get_attribute('href')
  assert href=='/'+pref+'guides/moss-terrarium/containers/'
  panel.locator('.sd-method summary').tap()
  panel.locator('.sd-details summary').first.tap()
  if full:
   page.locator('tr[data-starter-data-row="moss-terrarium"] td:last-child a').tap()
   page.wait_for_url('**'+href)
   assert page.locator('h1').count()==1
  else:
   # Preview doesn't build 1106 destination routes; verify the real navigation request.
   with page.expect_request(lambda req:req.is_navigation_request() and req.url.endswith(href)):
    panel.locator('tr[data-starter-data-row="moss-terrarium"] td:last-child a').tap()
  print('PASS',lang,'mobile matrix, CSV/JSON actual downloads, native details, horizontal scroll, real guide navigation '+('200 full build' if full else 'request in isolated preview'))
  context.close()
 browser.close()
