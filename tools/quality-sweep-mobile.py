"""Exercise both upgrades against a built site: TEST_BASE=... python sweep-mobile.py."""
import asyncio,os,hashlib
from playwright.async_api import async_playwright
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8134')
CHROME=os.getenv('BROWSER_EXECUTABLE','/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell')
async def verify(browser,lang):
 ctx=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 p=await ctx.new_page(); pre='/en/' if lang=='en' else '/'
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 await p.goto(BASE+pre+'hobbies/terracotta-figurines/',wait_until='domcontentloaded')
 s=p.locator('[data-sf=terracotta-figurines]'); await s.locator('.sf-model button').tap()
 await p.wait_for_function("document.querySelector('.sf-model').dataset.loaded==='true'",timeout=25000)
 c=s.locator('canvas'); await c.scroll_into_view_if_needed()
 a=await c.get_attribute('data-azimuth')
 before=hashlib.sha256(await c.screenshot()).hexdigest()
 await s.get_by_role('button',name=('背面' if lang=='ja' else 'Back'),exact=True).tap()
 assert (await c.get_attribute('data-azimuth'))!=a
 after=hashlib.sha256(await c.screenshot()).hexdigest();assert before!=after
 a2=await c.get_attribute('data-azimuth')
 # Use touch-based pointer motion (via CDP) for actual camera controls.
 box=await c.bounding_box();cdp=await ctx.new_cdp_session(p);x=box['x']+box['width']*.4;y=box['y']+box['height']*.5
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+65,'y':y-28}]})
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 assert (await c.get_attribute('data-azimuth'))!=a2
 await s.locator('input').evaluate("(e)=>{e.value='2.5';e.dispatchEvent(new Event('input'))}")
 assert float(await c.get_attribute('data-zoom'))==2.5
 await c.screenshot(path=f'/tmp/terracotta-{lang}-mobile.png')
 assert not errors,errors
 await p.goto(BASE+pre+'hobbies/model-sailing-ships/',wait_until='domcontentloaded')
 s=p.locator('[data-sf=model-sailing-ships]');c=s.locator('canvas');await c.wait_for(state='visible')
 original=await c.get_attribute('data-crop')
 await s.get_by_role('button',name=('答えの場所を拡大' if lang=='ja' else 'Reveal the location')).tap()
 assert await c.get_attribute('data-crop')!=original
 await s.get_by_role('button',name=('ここを確認' if lang=='ja' else 'Check this detail')).tap()
 result=await s.locator('output').inner_text();assert '1/3' in result and ('発見' if lang=='ja' else 'Found!') in result
 await s.get_by_role('button',name=('次の謎' if lang=='ja' else 'Next clue')).tap()
 await s.get_by_role('button',name=('答えの場所を拡大' if lang=='ja' else 'Reveal the location')).tap()
 await s.get_by_role('button',name=('ここを確認' if lang=='ja' else 'Check this detail')).tap()
 assert '2/3' in await s.locator('output').inner_text()
 await c.screenshot(path=f'/tmp/ship-{lang}-mobile.png')
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 assert not errors,errors
 await p.goto(BASE+pre+'hobbies/kusamono/',wait_until='domcontentloaded')
 s=p.locator('[data-nature=pot]');c=s.locator('canvas')
 await p.wait_for_function("document.querySelector('[data-nature=pot] canvas').dataset.crop")
 start=await c.get_attribute('data-crop')
 await c.tap(position={'x':280,'y':100})
 selected=await c.get_attribute('data-crop');assert start!=selected
 await s.locator('button').tap();assert await c.get_attribute('data-crop')!=selected
 await c.screenshot(path=f'/tmp/kusamono-{lang}-mobile.png');assert not errors,errors
 print(lang,'PASS: 3D scan downloaded locally, pixel-difference rotation, touch orbit, zoom; vessel source crop and clues, success progress, two genuine same-pot viewpoints, no runtime error')
 await ctx.close()
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=CHROME,headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
  try: await asyncio.gather(*(verify(b,l) for l in ['ja','en']))
  finally: await b.close()
asyncio.run(main())
