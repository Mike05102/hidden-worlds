import asyncio, json, os, sys
from pathlib import Path
from playwright.async_api import async_playwright
motion=json.load(open('src/real-motion.json'))
photo={x['slug'] for x in json.load(open('src/real-photo-labs.json'))}
special={'pinhole-camera','urban-night-photography'}
revised=set(motion)|photo|special
allgear=json.load(open('src/gear-reviewed.json'))
base=os.getenv('TEST_BASE','http://127.0.0.1:8076')
fail=[]
async def check(browser,sem,slug,language):
 async with sem:
  ctx=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
  page=await ctx.new_page()
  try:
   await page.goto(f'{base}/{("en/" if language=="en" else "")}hobbies/{slug}/',wait_until='domcontentloaded',timeout=25000)
   assert await page.locator('[data-gear-index]').count()==5
   assert await page.locator('#gear a[href*="rakuten.co.jp"]').count()==5
   assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   if slug in motion:
    p=page.locator('[data-real-motion]');assert await p.count()==1
    video=p.locator('video');await video.scroll_into_view_if_needed()
    await video.evaluate('(e)=>{e.preload="auto";e.load()}')
    await page.wait_for_function('document.querySelector("[data-real-motion] video").readyState >= 1',timeout=12000)
    assert await video.evaluate('(e)=>e.videoWidth>0 && e.videoHeight>0')
    assert await p.locator('[data-motion-at]').count()==3
    cue=p.locator('[data-motion-at]').nth(1);v=float(await cue.get_attribute('data-motion-at'));await cue.tap()
    await page.wait_for_function('(x)=>Math.abs(document.querySelector("[data-real-motion] video").currentTime-x)<.12',arg=v,timeout=4000)
    assert await cue.get_attribute('aria-pressed')=='true'
    assert await p.locator('[data-motion-result]').inner_text()==await cue.get_attribute('data-motion-detail')
    await p.locator('[data-motion-slow]').tap();assert await video.evaluate('(e)=>e.playbackRate')==.5
    slider=p.locator('[data-motion-scrub]');await slider.evaluate('(e)=>{e.value=e.max/2;e.dispatchEvent(new Event("input",{bubbles:true}))}')
    await page.wait_for_function('Math.abs(document.querySelector("[data-real-motion] video").currentTime-document.querySelector("[data-motion-scrub]").value)<.2')
    if slug=='parkour' and language=='ja':
     await p.scroll_into_view_if_needed();await p.screenshot(path='/tmp/hw-parkour-mobile.png')
   elif slug in photo:
    p=page.locator('[data-hwl]'); assert await p.count()==1
    await p.locator('[data-hwl-pick]').nth(1).tap()
    assert await p.locator('[data-hwl-panel="1"]').is_visible()
    await p.locator('[data-hwl-lens]').tap(); assert await p.locator('[data-hwl-panel="1"]').evaluate('(e)=>e.classList.contains("hwl-magnified")')
   elif slug=='pinhole-camera':
    p=page.locator('[data-obscura]');await p.locator('[data-obscura-rotate]').tap();assert await p.evaluate('(e)=>e.classList.contains("is-rotated")');await p.locator('[data-obscura-zoom]').tap();assert await p.evaluate('(e)=>e.classList.contains("is-zoomed")')
   elif slug=='urban-night-photography':
    p=page.locator('[data-real5-night]');await p.locator('[data-zoom]').nth(1).tap();assert await p.locator('[data-zoom]').nth(1).get_attribute('aria-pressed')=='true'
   return True
  except Exception as e:
   fail.append((slug,language,str(e)));return False
  finally: await ctx.close()
async def run():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=os.getenv('BROWSER_EXECUTABLE','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--mute-audio'])
  items=list(sorted(revised)) if '--all' not in sys.argv else list(allgear)
  checks=await asyncio.gather(*[check(b,asyncio.Semaphore(4) if False else sem,s,lang) for s in items for lang in ('ja','en')])
  await b.close()
  print(f'{sum(checks)}/{len(checks)} pass | {len(items)} themes')
  for x in fail:print(x)
  if fail:sys.exit(1)
sem=asyncio.Semaphore(5)
asyncio.run(run())
