import asyncio,os,json
from pathlib import Path
from playwright.async_api import async_playwright
base=os.getenv('TEST_BASE','http://127.0.0.1:8091')
profiles={}
for line in Path('src/discovery-paths.tsv').read_text().splitlines():
 s,g,*_=line.split('|');profiles[s]=g.split(',')
async def test_home(browser,lang):
 c=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True);p=await c.new_page()
 try:
  await p.goto(base+('/en/' if lang=='en' else '/'),wait_until='domcontentloaded')
  assert await p.locator('#grid [data-card]:not([hidden])').count()==len(profiles)
  for g in ['home','create','observe','focus','move','culture','connect']:
   await p.locator('[data-goal="'+g+'"]').tap()
   expected=sum(g in x for x in profiles.values())
   assert await p.locator('#grid [data-card]:not([hidden])').count()==expected,(g,expected)
   assert await p.locator('#grid [data-card]:not([hidden]) [data-path-reason]:not([hidden])').count()==expected
  await p.locator('[data-goal="move"]').tap();await p.locator('[data-filter="body"]').tap()
  assert await p.locator('#grid [data-card]:not([hidden])[data-category="body"]').count()==await p.locator('#grid [data-card]:not([hidden])').count()
  await p.locator('[data-filter="all"]').tap()
  if lang=='ja':await p.locator('[data-goal-finder]').screenshot(path='/tmp/hw-goals-mobile.png')
  await p.locator('[data-goal="all"]').tap();assert await p.locator('#grid [data-card]:not([hidden])').count()==len(profiles)
  assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 finally:await c.close()
 return 'home '+lang
async def test_lab(browser,slug,lang):
 c=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True);p=await c.new_page()
 try:
  url=base+('/en/' if lang=='en' else '/')+'hobbies/'+slug+'/'
  await p.goto(url,wait_until='domcontentloaded')
  root=p.locator('[data-depth-exhibit]');assert await root.count()==1
  await root.scroll_into_view_if_needed()
  await root.locator('[data-depth-controls]').wait_for(state='visible',timeout=10000)
  assert await p.locator('[data-discovery-bridge]').count()==1
  assert (await p.locator('[data-discovery-bridge]').inner_text()).strip()
  assert await p.locator('#gear [data-gear-index]').count()==5
  cv=root.locator('canvas');
  if slug!='watch-collecting':await cv.scroll_into_view_if_needed()
  digest=lambda :cv.evaluate('(e)=>e.toDataURL()')
  if slug=='stereoscopy':
   a=await digest();await root.locator('[data-depth-action="far"]').tap();await p.wait_for_function('(a)=>document.querySelector("[data-depth-canvas]").toDataURL()!==a',arg=a,timeout=4000);b=await digest();await root.locator('[data-depth-action="near"]').tap();await p.wait_for_function('(a)=>document.querySelector("[data-depth-canvas]").toDataURL()!==a',arg=b,timeout=4000)
   if lang=='ja':await root.screenshot(path='/tmp/hw-stereo-mobile.png')
  elif slug=='birdwatching':
   a=await digest();box=await cv.bounding_box();await p.touchscreen.tap(box['x']+box['width']*.524,box['y']+box['height']*.433)
   assert await digest()!=a
   await root.locator('[data-depth-action="check"]').tap()
   assert '1/3' in await root.locator('[data-depth-score]').inner_text()
   if lang=='ja':await root.screenshot(path='/tmp/hw-bird-mobile.png')
   await root.locator('[data-depth-action="next"]').tap();await p.wait_for_function('document.querySelector("[data-depth-score]").textContent.startsWith("2/3")',timeout=4000)
  elif slug=='cloud-spotting':
   a=await digest();await root.locator('[data-depth-action="save"]').tap();await root.locator('[data-depth-range]').evaluate('(e)=>{e.value=7;e.dispatchEvent(new Event("input",{bubbles:true}))}');await p.wait_for_function('document.querySelector("[data-depth-score]").textContent.startsWith("08")',timeout=8000)
   assert await digest()!=a;b=await digest();await root.locator('[data-depth-action="change"]').tap();await p.wait_for_function('(a)=>document.querySelector("[data-depth-canvas]").toDataURL()!==a',arg=b,timeout=8000)
   assert '%' in await root.locator('[data-depth-result]').inner_text()
   if lang=='ja':await root.screenshot(path='/tmp/hw-cloud-mobile.png')
  elif slug=='collage-art':
   a=await digest();await root.locator('[data-collage-add="37305"]').tap();assert await digest()!=a
   b=await digest();await root.locator('[data-depth-action="rotate-right"]').tap();assert await digest()!=b
   await root.locator('[data-collage-title]').fill('My iris collage')
   async with p.expect_download() as info:
    await root.locator('[data-depth-action="save"]').tap()
   dl=await info.value
   assert dl.suggested_filename=='hidden-worlds-collage.png'
   out=Path(await dl.path());assert out.read_bytes()[:8]==b'\x89PNG\r\n\x1a\n'
   if lang=='ja':await root.screenshot(path='/tmp/hw-collage-mobile.png')
  elif slug=='watch-collecting':
   v=root.locator('video');a=await v.evaluate('(e)=>e.style.transform');await root.locator('[data-depth-action="teeth"]').tap();b=await v.evaluate('(e)=>e.style.transform');assert a!=b and 'scale(2.5)' in b
   await root.locator('[data-depth-action="wheel"]').tap();assert await v.evaluate('(e)=>e.style.transform')!=b
   await root.locator('[data-depth-action="play"]').tap();await p.wait_for_function('document.querySelector("[data-depth-video]").currentTime>.5 && !document.querySelector("[data-depth-video]").paused',timeout=8000)
   assert await v.evaluate('(e)=>e.videoWidth>0&&e.readyState>=2')
   if lang=='ja':await root.screenshot(path='/tmp/hw-watch-mobile.png')
   await root.locator('[data-depth-action="overview"]').tap();assert 'scale(1)' in await v.evaluate('(e)=>e.style.transform')
  assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  return slug+' '+lang
 finally:await c.close()
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(executable_path=os.environ['BROWSER_EXECUTABLE'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--mute-audio'])
  results=await asyncio.gather(*(test_home(browser,l) for l in ('ja','en')),*[test_lab(browser,s,l) for s in ('stereoscopy','birdwatching','cloud-spotting','watch-collecting','collage-art') for l in ('ja','en')],return_exceptions=True)
  await browser.close()
  print(results);assert all(isinstance(r,str) for r in results)
asyncio.run(main())
