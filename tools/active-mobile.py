import asyncio,os,json
from playwright.async_api import async_playwright
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8111')
slugs=['trail-running','mountain-biking','surfing','stand-up-paddleboarding','kayaking','street-dance','skateboarding','snowboarding']
async def check(browser,l,s,sem):
 async with sem:
  ctx=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
  page=await ctx.new_page()
  await page.goto(BASE+('/en/' if l=='en' else '/')+'hobbies/'+s+'/',wait_until='domcontentloaded')
  root=page.locator('[data-active-motion]');assert await root.count()==1,(l,s)
  v=root.locator('video')
  await root.scroll_into_view_if_needed()
  await page.wait_for_function('document.querySelector("[data-active-motion] video").readyState>=1',timeout=15000)
  duration=await v.evaluate('e=>e.duration');assert duration>=9.8,(l,s,duration)
  assert await v.evaluate('e=>e.muted&&e.paused&&e.playsInline')
  moments=root.locator('[data-motion-at]');assert await moments.count()>=3
  await moments.nth(1).tap()
  at=float(await moments.nth(1).get_attribute('data-motion-at'))
  await page.wait_for_function('(t)=>Math.abs(document.querySelector("[data-active-motion] video").currentTime-t)<.22',arg=at,timeout=17000)
  assert await moments.nth(1).get_attribute('aria-pressed')=='true'
  await root.locator('[data-motion-slow]').tap()
  assert await v.evaluate('e=>e.playbackRate===.5')
  await root.locator('[data-motion-loop]').tap()
  await page.wait_for_function('!document.querySelector("[data-active-motion] video").paused',timeout=10000)
  await page.wait_for_function('document.querySelector("[data-motion-loop]").getAttribute("aria-pressed")==="true"')
  # Force a near-end clock for deterministic observation of actual loop restart
  end=float(await moments.nth(1).get_attribute('data-motion-end'));start=float(await moments.nth(1).get_attribute('data-motion-start'))
  await v.evaluate('(e,t)=>e.currentTime=t',max(start,end-.08))
  await page.wait_for_function('(x)=>{let v=document.querySelector("[data-active-motion] video");return !v.paused&&v.currentTime>=x[0]-.1&&v.currentTime<x[0]+.6}',arg=[start,end],timeout=5000)
  await root.locator('[data-motion-loop]').tap()
  assert await v.evaluate('e=>e.paused')
  assert await page.locator('#gear [data-gear-index]').count()==5
  assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  if l=='ja':await root.screenshot(path='/tmp/hw-active-'+s+'.png')
  await ctx.close()
  return l,s,round(duration,2)
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=os.environ['BROWSER_EXECUTABLE'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--mute-audio'])
  sem=asyncio.Semaphore(4)
  print(await asyncio.gather(*(check(b,l,s,sem) for l in ['ja','en'] for s in slugs)))
  await b.close()
asyncio.run(main())
