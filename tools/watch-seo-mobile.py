import asyncio,os
from playwright.async_api import async_playwright
B=os.getenv('TEST_BASE','http://127.0.0.1:8112')
SLUGS=['moss-terrarium','trail-running','mountain-biking','surfing','stand-up-paddleboarding','kayaking','street-dance','skateboarding','snowboarding']
async def run(b,l,s,sem):
 async with sem:
  ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
  p=await ctx.new_page();prefix='/en/' if l=='en' else '/'
  await p.goto(B+prefix+'watch/'+s+'/',wait_until='domcontentloaded')
  root=p.locator('[data-watch-page]');assert await root.count()==1
  v=root.locator('video');assert await v.count()==1 and await v.evaluate('e=>e.paused&&e.muted&&e.playsInline')
  moment=root.locator('[data-watch-time]').nth(1)
  t=float(await moment.get_attribute('data-watch-time'))
  await moment.tap()
  await p.wait_for_function('(t)=>Math.abs(document.querySelector("[data-watch-page] video").currentTime-t)<.24',arg=t,timeout=16000)
  await p.goto(B+prefix+'watch/'+s+'/?t='+str(t),wait_until='domcontentloaded')
  await p.wait_for_function('(t)=>Math.abs(document.querySelector("[data-watch-page] video").currentTime-t)<.24',arg=t,timeout=16000)
  assert await v.evaluate('e=>e.paused')
  await root.locator('[data-motion-play]').tap()
  await p.wait_for_function('(t)=>!document.querySelector("[data-watch-page] video").paused&&document.querySelector("[data-watch-page] video").currentTime>t+.15',arg=t,timeout=10000)
  await root.locator('[data-motion-play]').tap();assert await v.evaluate('e=>e.paused')
  assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  if l=='ja' and s in ['surfing','moss-terrarium']:await root.screenshot(path='/tmp/hw-seo-watch-'+s+'.png')
  await ctx.close();return l,s
async def index(b,l):
 c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 p=await c.new_page();prefix='/en/' if l=='en' else '/'
 await p.goto(B+prefix+'learn/',wait_until='domcontentloaded')
 assert await p.locator('[data-learning-item]').count()==132
 await p.locator('[data-learning-find]').fill('surfing' if l=='en' else 'サーフィン')
 assert await p.locator('[data-learning-item]:not([hidden])').count()>=1
 assert await p.locator('[data-learning-item]:not([hidden])').count()<132
 await p.locator('[data-learning-find]').fill('');assert await p.locator('[data-learning-item]:not([hidden])').count()==132
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 await c.close();return l+' learning index'
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=os.environ['BROWSER_EXECUTABLE'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--mute-audio'])
  sem=asyncio.Semaphore(4)
  out=await asyncio.gather(*(run(b,l,s,sem) for l in ['ja','en'] for s in SLUGS));print(out)
  print(await asyncio.gather(index(b,'ja'),index(b,'en')))
  await b.close()
asyncio.run(main())
