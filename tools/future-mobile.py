import asyncio,os
from playwright.async_api import async_playwright
base=os.getenv('TEST_BASE','http://127.0.0.1:8110')
async def check(b,l):
 c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
 p=await c.new_page();await p.goto(base+('/en/' if l=='en' else '/'),wait_until='domcontentloaded')
 f=p.locator('[data-future]')
 assert await f.locator('[data-future-choice]').count()==6
 assert await f.locator('[data-future-mode]').count()==3
 result=set()
 for choice in await f.locator('[data-future-choice]').all():
  key=await choice.get_attribute('data-future-choice')
  await choice.tap();scene=f.locator('[data-future-scene]:not([hidden])')
  assert await scene.count()==1
  assert await scene.get_attribute('data-future-scene')==key
  await scene.locator('img').scroll_into_view_if_needed()
  await p.wait_for_function('(key)=>{let im=document.querySelector("[data-future-scene="+key+"] img");return im.complete&&im.naturalWidth>0}',arg=key)
  for mode in await f.locator('[data-future-mode]').all():
   await mode.tap();m=await mode.get_attribute('data-future-mode')
   active=scene.locator('[data-future-route]:not([hidden])')
   assert await active.count()==2
   route=scene.locator('[data-future-route='+m+']')
   assert await route.is_visible()
   link=await route.locator('a').first.get_attribute('href')
   assert (await route.locator('a').last.get_attribute('href'))==link+'#gear'
   result.add((key,m,link))
  assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  if l=='ja' and key in ['body','adventure']:await scene.screenshot(path='/tmp/hw-future-'+key+'.png')
 assert len(result)==18
 await p.goto(base+('/en/' if l=='en' else '/')+'?self=adventure&start=challenge#future',wait_until='domcontentloaded')
 assert await p.locator('[data-future-choice=adventure]').get_attribute('aria-pressed')=='true'
 assert await p.locator('[data-future-mode=challenge]').get_attribute('aria-pressed')=='true'
 assert (await p.locator('[data-future-scene=adventure] [data-future-route=challenge] a').first.get_attribute('href')).endswith('/hobbies/surfing/')
 await c.close();return l,len(result)
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=os.environ['BROWSER_EXECUTABLE'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  print(await asyncio.gather(check(b,'ja'),check(b,'en')))
  await b.close()
asyncio.run(main())
