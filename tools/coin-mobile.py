import asyncio,hashlib,os
from pathlib import Path
from playwright.async_api import async_playwright
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8159')
OUT=Path(os.getenv('SCREENSHOT_DIR','/workspace/shared/hw-review/quality-p0/coin/screenshots'))
async def run(browser,lang):
 c=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 p=await c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 target=BASE+('/en' if lang=='en' else '')+'/hobbies/coin-collecting/'
 await p.goto(target,wait_until='domcontentloaded');s=p.locator('.coin-atlas');cv=s.locator('.coin-plate canvas')
 await p.wait_for_function("document.querySelector('.coin-plate canvas')?.dataset.image==='owl-a'")
 await cv.scroll_into_view_if_needed()
 hash1=hashlib.sha256(await cv.screenshot()).hexdigest()
 await s.locator('[data-side="b"]').tap();await p.wait_for_function("document.querySelector('.coin-plate canvas').dataset.image==='owl-b'")
 assert hashlib.sha256(await cv.screenshot()).hexdigest()!=hash1
 await s.locator('[data-detail]').tap();await p.wait_for_function("document.querySelector('[data-zoom-label]').textContent==='2.1×'")
 old=await cv.get_attribute('data-crop')
 await cv.scroll_into_view_if_needed();b=await cv.bounding_box();x=b['x']+b['width']*.5;y=b['y']+b['height']*.5;cdp=await c.new_cdp_session(p)
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+55,'y':y-28}]})
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 assert await cv.get_attribute('data-crop')!=old
 await cv.screenshot(path=str(OUT/f'owl-detail-{lang}.png'))
 for id in ['owl','gold','india']:
  await s.locator(f'[data-select="{id}"]').tap();await s.locator('[data-add]').tap()
 assert await s.locator('[data-shelf-id]').count()==3
 await s.locator('[data-shelf-id="india"] button').nth(0).tap()
 assert await s.locator('[data-shelf-id]').nth(1).get_attribute('data-shelf-id')=='india'
 await s.locator('[data-save]').tap()
 await s.locator('.coin-vault').screenshot(path=str(OUT/f'vault-{lang}.png'))
 await p.reload(wait_until='domcontentloaded')
 assert await s.locator('[data-shelf-id]').count()==3 and await s.locator('[data-shelf-id]').nth(1).get_attribute('data-shelf-id')=='india'
 assert await s.locator('[data-source]').get_attribute('href')=='https://www.clevelandart.org/art/1941.296'
 await s.locator('[data-scan-load]').tap()
 await p.wait_for_function("document.querySelector('.coin-stage3d').dataset.loaded==='true'",timeout=30000)
 cv3=s.locator('.coin-stage3d canvas');await cv3.scroll_into_view_if_needed()
 await cv3.screenshot(path=str(OUT/f'coin-3d-front-{lang}.png'))
 initial=hashlib.sha256(await cv3.screenshot()).hexdigest()
 await s.locator('[data-view="edge"]').tap();assert await cv3.get_attribute('data-azimuth')=='90.00'
 assert hashlib.sha256(await cv3.screenshot()).hexdigest()!=initial
 await cv3.screenshot(path=str(OUT/f'coin-3d-edge-{lang}.png'))
 await s.locator('[data-view="back"]').tap();await cv3.screenshot(path=str(OUT/f'coin-3d-back-{lang}.png'))
 b=await cv3.bounding_box();x=b['x']+b['width']*.5;y=b['y']+b['height']*.5;old=await cv3.get_attribute('data-azimuth')
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+60,'y':y+20}]})
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 assert await cv3.get_attribute('data-azimuth')!=old
 assert not errors,errors;assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 print(lang,'PASS: genuine obverse/reverse pixel changes, photo crop pan on touch, three selections, reorder, storage reload, museum link, 3D local scan load, edge and turn, no errors')
 await c.close()
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path='/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell',headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
  try:await asyncio.gather(run(b,'ja'),run(b,'en'))
  finally:await b.close()
asyncio.run(main())
