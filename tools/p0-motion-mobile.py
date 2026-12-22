import asyncio,os,io,math
from playwright.async_api import async_playwright
from PIL import Image,ImageChops,ImageStat
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8121')
BROWSER=os.getenv('BROWSER_EXECUTABLE','/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell')
FIXTURE=os.getenv('TEST_FIXTURE','1')=='1'
def url(l,s):return BASE+('/'+l+'-'+s+'.html' if FIXTURE else ('/en' if l=='en' else '')+'/hobbies/'+s+'/')
async def wait_time(p,sel,at,tolerance=.15):
 await p.wait_for_function('(x)=>{const v=document.querySelector(x.sel);return v.readyState>=2&&Math.abs(v.currentTime-x.at)<x.tol&&!v.seeking}',arg={'sel':sel,'at':at,'tol':tolerance},timeout=14000)
async def verify_clips(p,r,view,at,slow=True):
 pane=r.locator('[data-p0-view='+view+']');video=pane.locator('video');assert await video.is_visible()
 assert await video.evaluate('e=>e.paused&&e.muted&&e.playsInline')
 await pane.locator('[data-motion-play]').tap();await p.wait_for_function('(sel)=>{let v=document.querySelector(sel);return v.currentTime>.3&&!v.paused&&v.videoWidth>0}',arg='[data-p0-view='+view+'] video',timeout=12000)
 await pane.locator('[data-motion-slow]').tap();assert await video.evaluate('e=>e.playbackRate===.5')
 if await video.evaluate('e=>!e.paused'):await pane.locator('[data-motion-play]').tap()
 await pane.locator('[data-motion-at]').nth(1).tap()
 await wait_time(p,'[data-p0-view='+view+'] video',at)
 assert await video.evaluate('e=>e.paused')
 # Actual scrub with a finger tap on a position of the input range.
 slider=pane.locator('[data-motion-scrub]'); await slider.scroll_into_view_if_needed()
 box=await slider.bounding_box();await slider.tap(position={'x':box['width']*.27,'y':box['height']*.5})
 await p.wait_for_function('(s)=>{const e=document.querySelector(s+" video");return e.paused&&e.readyState>=2&&!e.seeking&&Math.abs(e.currentTime-e.duration*.27)<Math.max(.75,e.duration*.1)}',arg='[data-p0-view='+view+']',timeout=14000)
 await pane.locator('[data-motion-at]').nth(1).tap();await wait_time(p,'[data-p0-view='+view+'] video',at)
 await pane.locator('[data-motion-loop]').tap();await p.wait_for_function('(s)=>!document.querySelector(s).paused',arg='[data-p0-view='+view+'] video')
 await p.wait_for_timeout(250);assert await video.evaluate('e=>e.playbackRate===.5')
 await pane.locator('[data-motion-loop]').tap();await p.wait_for_function('(s)=>document.querySelector(s).paused',arg='[data-p0-view='+view+'] video')
 print('PASS',view,'actual play, scrub, slow, selected segment loop')
async def run(browser,lang):
 ctx=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True)
 p=await ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 await p.goto(url(lang,'hand-balancing'),wait_until='domcontentloaded');r=p.locator('[data-p0-motion=hand-balancing]')
 assert await r.count()==1 and await p.locator('[data-hw-special=hand-balancing]').count()==0
 await verify_clips(p,r,'floor',13)
 await r.locator('[data-p0-choice=stage]').tap()
 assert await r.locator('[data-p0-view=floor] video').evaluate('e=>e.paused')
 await verify_clips(p,r,'stage',11.5)
 await r.locator('[data-p0-choice=floor]').tap()
 assert await r.locator('[data-p0-view=stage] video').evaluate('e=>e.paused')
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 await p.goto(url(lang,'indoor-rc-drift'),wait_until='domcontentloaded');r=p.locator('[data-p0-motion=indoor-rc-drift]')
 assert await r.count()==1 and await p.locator('[data-event=indoor-rc-drift]').count()==0
 await verify_clips(p,r,'rc',1.05)
 pane=r.locator('[data-p0-view=rc]')
 await pane.locator('[data-motion-at]').nth(1).tap();await wait_time(p,'[data-p0-view=rc] video',1.05)
 await r.locator('[data-p0-overlay]').tap();await p.wait_for_function('document.querySelector(".p0-track").style.display==="block"')
 a=await r.locator('.p0-track circle').get_attribute('cx')
 await pane.locator('[data-motion-at]').nth(2).tap();await wait_time(p,'[data-p0-view=rc] video',1.85)
 await p.wait_for_function('(a)=>Math.abs(Number(document.querySelector(".p0-track circle").getAttribute("cx"))-Number(a))>60',arg=a)
 assert await r.locator('[data-p0-legend]').is_visible()
 await r.locator('[data-p0-overlay]').tap();assert not await r.locator('.p0-track').is_visible()
 assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 assert not errors,errors
 await ctx.close();print('PASS',lang,'both themes; RC measured-overlay change; no old fake labs')
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=BROWSER,headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--mute-audio'])
  await asyncio.gather(run(b,'ja'),run(b,'en'));await b.close()
asyncio.run(main())
