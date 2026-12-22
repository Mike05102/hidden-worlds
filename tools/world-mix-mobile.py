import asyncio,os
from playwright.async_api import async_playwright
base=os.getenv('TEST_BASE','http://127.0.0.1:8098')
async def test(browser,l):
 c=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 p=await c.new_page()
 await p.goto(base+('/en/' if l=='en' else '/'),wait_until='domcontentloaded')
 await p.locator('.world-portal').last.wait_for()
 assert await p.locator('.world-portal').count()==7
 assert await p.locator('#grid [data-card]:not([hidden])').count()==124
 if l=='ja':
  await p.locator('.mix-hero').screenshot(path='/tmp/hw-mix-hero-mobile.png')
  await p.locator('.world-portals').screenshot(path='/tmp/hw-mix-worlds-mobile.png')
 await p.locator('[data-goal=create]').tap()
 assert await p.locator('#grid [data-card]:not([hidden])[data-category=body], #grid [data-card]:not([hidden])[data-category=culture]').count()==0
 assert not await p.locator('.world-guide-details').evaluate('e=>e.open')
 await p.locator('[data-filter=body]').tap()
 assert await p.locator('[data-goal=all]').get_attribute('aria-pressed')=='true'
 assert await p.locator('#grid [data-card]:not([hidden])').count()==10
 await p.locator('[data-filter=culture]').tap()
 assert await p.locator('#grid [data-card]:not([hidden])').count()==6
 await p.locator('[data-filter=all]').tap()
 assert await p.locator('#grid [data-card]:not([hidden])').count()==124
 v=p.locator('[data-mix-video]')
 assert await v.evaluate('e=>e.paused&&e.currentTime==0&&e.src.endsWith("world-anime-characters.mp4")')
 assert await p.locator('[data-mix-choice=anime]').get_attribute('aria-pressed')=='true'
 await p.locator('[data-mix-play]').tap()
 await p.wait_for_function('document.querySelector("[data-mix-video]").currentTime>.6 && !document.querySelector("[data-mix-video]").paused',timeout=12000)
 assert await v.evaluate('e=>e.videoWidth===1280 && e.videoHeight===720 && !e.muted')
 await p.locator('[data-mix-sound]').tap();assert await v.evaluate('e=>e.muted')
 await p.locator('[data-mix-sound]').tap();assert await v.evaluate('e=>!e.muted')
 await p.locator('[data-mix-choice=real]').tap()
 assert await v.evaluate('e=>e.paused&&e.currentTime==0&&e.src.endsWith("world-people.mp4")')
 assert await p.locator('[data-mix-choice=real]').get_attribute('aria-pressed')=='true'
 assert await p.locator('[data-mix-play]').is_visible()
 await p.locator('[data-mix-play]').tap()
 await p.wait_for_function('document.querySelector("[data-mix-video]").currentTime>.6 && !document.querySelector("[data-mix-video]").paused',timeout=12000)
 assert await v.evaluate('e=>e.videoWidth===1280 && !e.muted')
 await p.locator('[data-mix-choice=anime]').tap()
 assert await v.evaluate('e=>e.paused&&e.currentTime==0&&e.src.endsWith("world-anime-characters.mp4")')
 await p.locator('[data-mix-play]').tap()
 await p.wait_for_function('document.querySelector("[data-mix-video]").currentTime>.6 && !document.querySelector("[data-mix-video]").paused',timeout=12000)
 # Play to the end rather than seeking: lightweight local HTTP servers may not support Range.
 await p.wait_for_function('document.querySelector("[data-mix-video]").ended',timeout=24000)
 await p.locator('[data-mix-play]').tap()
 await p.wait_for_function('!document.querySelector("[data-mix-video]").paused && document.querySelector("[data-mix-video]").currentTime<2')
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 await p.goto(base+('/en/' if l=='en' else '/')+'start/')
 assert await p.locator('.start-world').count()==7
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 await c.close();return l
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=os.environ['BROWSER_EXECUTABLE'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--mute-audio'])
  print(await asyncio.gather(test(browser,'ja'),test(browser,'en')))
  await browser.close()
asyncio.run(main())
