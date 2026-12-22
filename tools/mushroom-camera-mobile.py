#!/usr/bin/env python3
"""Touch + pixel-level QA against real built site; no test stubs."""
import asyncio,os,hashlib,json,shutil,sys
from pathlib import Path
from playwright.async_api import async_playwright
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8121')
BROWSER=os.getenv('BROWSER_EXECUTABLE') or '/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell'
OUT=Path(os.getenv('TEST_OUT','/tmp/mushroom-test-qa'));OUT.mkdir(exist_ok=True)
async def test(b,lang):
 c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 p=await c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 await p.goto(BASE+('/en/' if lang=='en' else '/')+'hobbies/mushroom-photography/',wait_until='domcontentloaded')
 r=p.locator('[data-mushroom-camera]');await r.wait_for();await r.scroll_into_view_if_needed();await p.wait_for_function('document.querySelector("[data-mushroom-camera]").dataset.mcReady==="true"')
 canvas=r.locator('[data-mc-view]');nav=r.locator('[data-mc-map]')
 async def digest():return hashlib.sha256((await canvas.evaluate('x=>x.toDataURL("image/png")')).encode()).hexdigest()
 async def crop():return await r.get_attribute('data-crop')
 async def ready(i):await p.wait_for_function(f'document.querySelector("[data-mushroom-camera]").dataset.mcReady==="true"&&document.querySelector("[data-mushroom-camera]").dataset.mcScene==="{i}"')
 async def alter(sel,callback):
  before=await digest();rc=await crop();await callback();await p.wait_for_timeout(180);assert await digest()!=before,(lang,sel,"canvas unchanged");return rc,await crop()
 assert await r.locator('[data-mc-scene]').count()==4
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),lang
 await p.wait_for_function("Array.from(document.querySelectorAll('[data-mc-scene] img')).every(i=>i.complete&&i.naturalWidth>0)");await r.screenshot(path=OUT/f'{lang}-initial.png')
 await nav.scroll_into_view_if_needed()
 box=await nav.bounding_box()
 await alter('navigator',lambda: p.touchscreen.tap(box['x']+box['width']*.73,box['y']+box['height']*.32))
 r0=await crop()
 await alter('zoom',lambda:r.locator('[data-mc-zoom]').evaluate("x=>{x.value=3.8;x.dispatchEvent(new Event('input',{bubbles:true}))}"))
 assert await crop()!=r0
 await alter('square',lambda:r.locator('[data-mc-ratio="1"]').tap())
 assert await canvas.evaluate('x=>x.width===x.height')
 await alter('edge detection',lambda:r.locator('[data-mc-peaking]').tap())
 assert await r.locator('[data-mc-peaking]').get_attribute('aria-pressed')=='true'
 await alter('edge sensitivity',lambda:r.locator('[data-mc-sensitivity]').evaluate("x=>{x.value=92;x.dispatchEvent(new Event('input',{bubbles:true}))}"))
 await r.locator('[data-mc-peaking]').tap()
 await p.wait_for_timeout(150)
 # Actual synthesized multi-touch via Chrome's touch input events, not a click/DOM stub.
 await canvas.scroll_into_view_if_needed();box=await canvas.bounding_box();cc=await c.new_cdp_session(p)
 x=box['x']+box['width']/2;y=box['y']+box['height']/2
 before_zoom=float(await r.locator('[data-mc-zoom]').input_value())
 await cc.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x-42,'y':y,'id':1},{'x':x+42,'y':y,'id':2}]})
 await cc.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x-64,'y':y,'id':1},{'x':x+64,'y':y,'id':2}]})
 await cc.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 await p.wait_for_timeout(160)
 assert float(await r.locator('[data-mc-zoom]').input_value())>before_zoom,(lang,'pinch')
 # Panning main preview changes true crop coordinates after zoom.
 await canvas.scroll_into_view_if_needed();box=await canvas.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2;old=await crop()
 await cc.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y,'id':1}]})
 await cc.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+42,'y':y+17,'id':1}]})
 await cc.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 await p.wait_for_timeout(150);assert await crop()!=old,(lang,'pan')
 saved=await crop()
 await r.locator('[data-mc-capture]').tap();await p.wait_for_function("document.querySelectorAll('[data-mushroom-camera] .mc-shot').length===1",timeout=5000);assert await r.locator('.mc-shot').count()==1
 first=await r.locator('.mc-shot img').first.get_attribute('src');assert first.startswith('data:image/jpeg;base64,')
 for i in [1,3]:
  await r.locator(f'[data-mc-scene="{i}"]').tap();await ready(i)
  await r.locator('[data-mc-capture]').tap();await p.wait_for_timeout(180)
 assert await r.locator('.mc-shot').count()==3
 assert await r.locator('[data-mc-capture]').is_disabled()
 assert len(set(await r.locator('.mc-shot img').evaluate_all('els=>els.map(x=>x.src)')))==3
 await r.locator('.mc-shot-restore').first.tap();await ready(0);assert await crop()==saved,(lang,'restore crop',await crop(),saved)
 await r.locator('.mc-remove').nth(1).tap();await p.wait_for_timeout(180);assert await r.locator('.mc-shot').count()==2
 assert await r.locator('[data-mc-capture]').is_enabled()
 await r.locator('[data-mc-scene="2"]').tap();await ready(2)
 await r.locator('[data-mc-ratio="0.8"]').tap();await p.wait_for_timeout(120);assert await canvas.evaluate('x=>x.height>x.width')
 await r.locator('[data-mc-capture]').tap();await p.wait_for_timeout(180);assert await r.locator('.mc-shot').count()==3
 await r.screenshot(path=OUT/f'{lang}-gallery.png')
 assert not errors,(lang,errors)
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 await c.close()
 print('PASS',lang,'390px touch: real crop pixels, zoom, aspect, Sobel edges, sensitivity, two-finger pinch, pan, 4 photos, 3 real saved compositions, exact restore, delete and recapture, no overflow/errors.')
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=BROWSER,headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  await asyncio.gather(test(b,'ja'),test(b,'en'))
  await b.close()
asyncio.run(main())
