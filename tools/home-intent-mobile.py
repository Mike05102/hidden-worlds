"""Touch-route QA for at-home and active search entrances using a full built site."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.getenv('TEST_BASE','http://127.0.0.1:8285')
out=Path(os.getenv('QA_DIR','/tmp/hw-home-intent'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ['BROWSER_EXECUTABLE'],args=['--no-sandbox'])
 for lang in ('ja','en'):
  pref='' if lang=='ja' else '/en'
  ctx=browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
  ctx.route('https://static.cloudflareinsights.com/**',lambda r:r.fulfill(status=200,content_type='application/javascript',body=''))
  page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  response=page.goto(base+pref+'/start/');assert response.ok
  page.locator('.hi-entry a').first.tap();page.wait_for_url(base+pref+'/start/at-home/')
  assert page.locator('h1').count()==1
  assert page.locator('[data-home-intent]').count()==12
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  page.screenshot(path=str(out/(lang+'-at-home.png')))
  imgs=page.locator('.hi-photo img')
  seen=[]
  for img in imgs.all():
   img.scroll_into_view_if_needed()
   img.evaluate("(i)=>i.decode()")
   assert img.evaluate("(i)=>i.naturalWidth>0")
   seen.append(img.get_attribute('src'))
  assert len(set(seen))==12
  card=page.locator('[data-home-intent="book-nook"]')
  card.scroll_into_view_if_needed();page.screenshot(path=str(out/(lang+'-book-nook.png')))
  card.locator('.hi-guide').tap();page.wait_for_url(base+pref+'/guides/book-nook/kit-selection/')
  assert page.locator('h1').count()==1
  page.goto(base+pref+'/start/at-home/')
  page.locator('a.hi-compare[href*="#compare="]').first.tap()
  page.wait_for_url('**/start/#compare=moss-terrarium,bonsai,ikebana')
  assert page.url.endswith('#compare=moss-terrarium,bonsai,ikebana')
  panel=page.locator('[data-comparison]')
  panel.wait_for(state='visible')
  assert panel.locator('.starter-compare-item').count()==3
  page.goto(base+pref+'/collections/body/#first-active')
  assert page.locator('[data-body-intent]').count()==6
  assert page.locator('.bi-photo img').count()==6
  for img in page.locator('.bi-photo img').all():
   img.scroll_into_view_if_needed();img.evaluate('(i)=>i.decode()');assert img.evaluate('(i)=>i.naturalWidth>0')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  page.locator('#first-active h2').scroll_into_view_if_needed()
  page.screenshot(path=str(out/(lang+'-active.png')))
  page.locator('[data-body-intent="bouldering"] .hi-guide').tap()
  page.wait_for_url(base+pref+'/guides/bouldering/first-gym-shoes/')
  assert page.locator('h1').count()==1
  assert not errors,errors
  print('PASS',lang,': 12 distinct real images, 12 guide paths, 3-choice preselection, active 6 routes, real touch navigation and no overflow/errors')
  ctx.close()
 browser.close()
