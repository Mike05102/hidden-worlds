from playwright.async_api import async_playwright
import os,asyncio
base=os.getenv('TEST_BASE','http://127.0.0.1:8110')
async def test(browser,lang,slug):
 c=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 p=await c.new_page();await p.goto(base+('/en/' if lang=='en' else '/')+'hobbies/'+slug+'/',wait_until='domcontentloaded')
 root=p.locator('[data-people-world="'+slug+'"]');assert await root.count()==1
 v=root.locator('video');assert await v.evaluate('e=>e.paused && e.preload==="none" && e.muted')
 await root.scroll_into_view_if_needed()
 # Native media element is deliberately silent/no autoplay; user click invokes it.
 await root.locator('[data-people-play]').tap();await p.wait_for_function('(slug)=>{const e=document.querySelector("[data-people-world="+slug+"] video");return e.currentTime>.3&&!e.paused}',arg=slug,timeout=10000)
 if slug=='moss-terrarium':
  assert await v.evaluate('e=>e.duration>=44.9 && e.videoWidth===1280')
  await v.evaluate('e=>e.pause()'); assert await v.evaluate('e=>e.paused')
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 assert await p.locator('#gear [data-gear-index]').count()==5
 if lang=='ja':await root.screenshot(path='/tmp/hw-people-'+slug+'.png')
 await c.close();return lang+' '+slug
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=os.environ['BROWSER_EXECUTABLE'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--mute-audio'])
  print(await asyncio.gather(*(test(b,l,s) for l in ['ja','en'] for s in ['moss-terrarium','calligraphy-brush','kettlebell-sport'])))
  await b.close()
asyncio.run(main())
