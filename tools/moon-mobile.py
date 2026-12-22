import asyncio,os,hashlib
from pathlib import Path
from playwright.async_api import async_playwright
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8146')
DIR=Path(os.getenv('SCREENSHOT_DIR','/workspace/shared/hw-review/moon-real-phase/screenshots'))
CHROME=os.getenv('BROWSER_EXECUTABLE','/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell')
async def verify(browser,lang):
 c=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 p=await c.new_page(); errors=[];p.on('pageerror',lambda err:errors.append(str(err)))
 await p.goto(BASE+('/en' if lang=='en' else '')+'/hobbies/lunar-observing/',wait_until='domcontentloaded')
 s=p.locator('.sg-moon');canvas=s.locator('canvas')
 await p.wait_for_function("document.querySelector('.sg-moon')?.dataset.frame==='589'")
 await s.screenshot(path=str(DIR/f'quarter-{lang}.png'))
 before=hashlib.sha256(await canvas.screenshot()).hexdigest()
 await s.locator('[data-day="15"]').tap()
 await p.wait_for_function("document.querySelector('.sg-moon').dataset.frame==='757'")
 assert '99.7%' in await s.locator('output').inner_text()
 after=hashlib.sha256(await canvas.screenshot()).hexdigest();assert before!=after
 await canvas.screenshot(path=str(DIR/f'full-{lang}.png'))
 await s.locator('[data-spot="tycho"]').tap()
 await p.wait_for_function("document.querySelector('.sg-moon').dataset.spot==='tycho'")
 zoom=hashlib.sha256(await canvas.screenshot()).hexdigest();assert zoom!=after
 await canvas.screenshot(path=str(DIR/f'tycho-{lang}.png'))
 await s.locator('[data-spot="copernicus"]').tap()
 await p.wait_for_function("document.querySelector('.sg-moon').dataset.spot==='copernicus'")
 assert hashlib.sha256(await canvas.screenshot()).hexdigest()!=zoom
 await s.locator('[data-day="8"]').tap()
 await p.wait_for_function("document.querySelector('.sg-moon').dataset.frame==='589'")
 await canvas.screenshot(path=str(DIR/f'copernicus-quarter-{lang}.png'))
 await s.locator('[data-spot="all"]').tap()
 await canvas.scroll_into_view_if_needed()
 b=await canvas.bounding_box();x=b['x']+60;y=b['y']+b['height']/2;cdp=await c.new_cdp_session(p)
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+70,'y':y}]})
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+130,'y':y}]})
 await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 await p.wait_for_function("document.querySelector('.sg-moon').dataset.frame!=='589'")
 await s.locator('input').evaluate('(e)=>{e.value=28;e.dispatchEvent(new Event("input"))}')
 await p.wait_for_function("document.querySelector('.sg-moon').dataset.frame==='1069'")
 await s.locator('[data-play]').tap()
 await p.wait_for_function("document.querySelector('.sg-moon').dataset.frame==='1093'")
 assert not errors,errors
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 print(lang,'PASS: 30-frame phase value; image changes; Tycho/Copernicus optical crops; touch swipe; slider; auto-play; no overflow or JS errors')
 await c.close()
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=CHROME,headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  try: await asyncio.gather(verify(b,'ja'),verify(b,'en'))
  finally: await b.close()
asyncio.run(main())
