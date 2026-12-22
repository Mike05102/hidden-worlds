import asyncio,os,io,math,shutil
from playwright.async_api import async_playwright
from PIL import Image,ImageChops,ImageStat
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8113')
BROWSER=os.getenv('BROWSER_EXECUTABLE','/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell')
FIXTURE=os.getenv('TEST_FIXTURE','1')=='1'
def url(l):
 return BASE+('/'+l+'.html' if FIXTURE else ('/en' if l=='en' else '')+'/hobbies/bismuth-crystals/')
async def state(root):return list(map(float,(await root.get_attribute('data-view')).split(',')))
def changed(a,b):
 x=Image.open(io.BytesIO(a)).convert('RGB');y=Image.open(io.BytesIO(b)).convert('RGB')
 return sum(ImageStat.Stat(ImageChops.difference(x,y)).mean)/3
async def touch(cdp,points,typ):
 await cdp.send('Input.dispatchTouchEvent',{'type':typ,'touchPoints':[{'x':x,'y':y,'id':i} for i,(x,y) in enumerate(points)]})
async def test(browser,l):
 ctx=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 p=await ctx.new_page()
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 await p.goto(url(l));root=p.locator('[data-bi-three]');canvas=root.locator('canvas');stage=root.locator('[data-three-stage]')
 await root.evaluate("e=>e.scrollIntoView({block:'center'})")
 await p.wait_for_function('document.querySelector("[data-bi-three]").dataset.threeState==="ready"',timeout=20000)
 assert await root.get_attribute('data-near-links')=='3' and await root.get_attribute('data-next-links')=='3'
 assert int(await root.get_attribute('data-atom-count'))>=30
 assert await p.locator('img[src*="bi-atlas-atomic-"]').count()==0
 cdp=await ctx.new_cdp_session(p)
 for mode in ['crystal','atoms']:
  await root.locator('[data-three-mode='+mode+']').tap()
  await canvas.evaluate("e=>e.scrollIntoView({block:'center'})")
  await p.wait_for_timeout(500)
  box=await canvas.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2
  assert 30<x<360 and 70<y<770,box
  start=await state(root);before=await p.screenshot()
  await touch(cdp,[(x-45,y)],'touchStart')
  for k in range(1,8):
   await touch(cdp,[(x-45+12*k,y+3*k)],'touchMove');await p.wait_for_timeout(30)
  await touch(cdp,[],'touchEnd');await p.wait_for_timeout(400)
  end=await state(root);after=await p.screenshot()
  assert abs(end[0]-start[0])>.3 and abs(end[1]-start[1])>.08,(start,end)
  assert changed(before,after)>1.0,(l,mode,changed(before,after))
  before=await p.screenshot()
  await touch(cdp,[(x-35,y),(x+35,y)],'touchStart')
  for k in range(1,7):
   await touch(cdp,[(x-35-k*7,y),(x+35+k*7,y)],'touchMove');await p.wait_for_timeout(30)
  await touch(cdp,[],'touchEnd');await p.wait_for_timeout(400)
  zoomed=await state(root);assert zoomed[2]>end[2]*1.65,(end,zoomed)
  assert changed(before,await p.screenshot())>1.0
  await root.locator('[data-three-reset]').tap();await p.wait_for_timeout(200)
  reset=await state(root);assert all(abs(a-b)<.01 for a,b in zip(start,reset)),(start,reset)
  await root.locator('[data-three-zoom="1"]').tap();await p.wait_for_timeout(200)
  assert (await state(root))[2]>1.1
  await root.locator('[data-three-reset]').tap();await p.wait_for_timeout(200)
  await canvas.evaluate("e=>e.scrollIntoView({block:'center'})");await p.wait_for_timeout(200)
  await p.screenshot(path='/tmp/bismuth-'+mode+'-mobile-'+l+'.png')
  print('PASS',l,mode,'touch rotation + actual pixels, pinch + actual pixels, reset and button zoom')
 if await root.locator('[data-three-links]').is_visible():
  await root.locator('[data-three-links]').tap();assert await root.locator('[data-three-links]').get_attribute('aria-pressed')=='false'
 assert not errors,errors
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 await ctx.close()
async def fallback(b):
 p=await b.new_page(viewport={'width':390,'height':844})
 await p.goto(url('ja'));root=p.locator('[data-bi-three]');await root.evaluate("e=>e.scrollIntoView({block:'center'})")
 await p.wait_for_function('document.querySelector("[data-bi-three]").dataset.threeState==="fallback"',timeout=15000)
 assert await root.locator('[data-three-fallback]').is_visible()
 assert not await root.locator('canvas').is_visible()
 await p.close();print('PASS no WebGL fallback')
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=BROWSER,headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for l in ['ja','en']:await test(b,l)
  await b.close()
  b=await p.chromium.launch(executable_path=BROWSER,headless=True,args=['--no-sandbox','--disable-webgl'])
  await fallback(b);await b.close()
asyncio.run(main())
