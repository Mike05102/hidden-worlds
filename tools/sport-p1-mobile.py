import asyncio,os,io,hashlib,pathlib
from playwright.async_api import async_playwright
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8122')
BROWSER=os.getenv('BROWSER_EXECUTABLE','/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell')
FIXTURE=os.getenv('TEST_FIXTURE','1')=='1'
QA=pathlib.Path(os.getenv('QA_DIR','/tmp/sport-qa'));QA.mkdir(exist_ok=True)
def url(l,s):return BASE+('/'+l+'-'+s+'.html' if FIXTURE else ('/en' if l=='en' else '')+'/hobbies/'+s+'/')
async def wait(p,key,at):
 await p.wait_for_function('(x)=>{let v=document.querySelector("[data-sp-view="+x.k+"] video");return v.readyState>=2&&!v.seeking&&Math.abs(v.currentTime-x.t)<.16}',arg={'k':key,'t':at},timeout=14000)
async def play(p,root,key,at):
 pane=root.locator('[data-sp-view='+key+']');v=pane.locator('video')
 assert await v.is_visible() and await v.evaluate('v=>v.paused&&v.playsInline&&v.muted')
 await pane.locator('[data-motion-play]').tap();await p.wait_for_function('(k)=>{let v=document.querySelector("[data-sp-view="+k+"] video");return v.currentTime>.35&&!v.paused&&v.videoWidth>=720}',arg=key,timeout=14000)
 await pane.locator('[data-motion-slow]').tap();assert await v.evaluate('v=>v.playbackRate===.5')
 await pane.locator('[data-motion-at]').nth(1).tap();await wait(p,key,at);assert await v.evaluate('v=>v.paused')
 slider=pane.locator('[data-motion-scrub]');await slider.scroll_into_view_if_needed();box=await slider.bounding_box();await slider.tap(position={'x':box['width']*.25,'y':box['height']/2});await p.wait_for_function('(k)=>{let v=document.querySelector("[data-sp-view="+k+"] video");return v.readyState>=2&&!v.seeking&&Math.abs(v.currentTime-v.duration*.25)<v.duration*.12}',arg=key)
 await pane.locator('[data-motion-at]').nth(1).tap();await wait(p,key,at)
 await pane.locator('[data-motion-loop]').tap();await p.wait_for_function('(k)=>!document.querySelector("[data-sp-view="+k+"] video").paused',arg=key);await p.wait_for_timeout(180);await pane.locator('[data-motion-loop]').tap()
 assert await v.evaluate('v=>v.paused')
 print('PASS',key,'actual playing/seek/slow/loop')
async def run(b,l):
 ctx=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=1)
 p=await ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 async def root(s):
  await p.goto(url(l,s),wait_until='domcontentloaded')
  r=p.locator('[data-sp-motion='+s+']');assert await r.count()==1
  assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  return r
 r=await root('bouldering');await play(p,r,'climb',11)
 q=r.locator('[data-sp-view=climb]');await q.locator('[data-motion-at]').nth(1).tap();await wait(p,'climb',11);await q.locator('[data-sp-focus=hand]').tap();c=q.locator('canvas');await p.wait_for_function('document.querySelector("[data-sp-crop]").dataset.crop')
 a=await c.evaluate('e=>e.toDataURL()');ac=await c.get_attribute('data-crop')
 await q.locator('[data-sp-focus=foot]').tap();await p.wait_for_function('(a)=>document.querySelector("[data-sp-crop]").dataset.crop!==a',arg=ac)
 z=await c.evaluate('e=>e.toDataURL()');assert a!=z
 await c.scroll_into_view_if_needed();await p.screenshot(path=str(QA/f'{l}-boulder-live-zoom.png'))
 await r.locator('[data-sp-choice=climbWide]').tap();assert await q.locator('video').evaluate('v=>v.paused');await play(p,r,'climbWide',7)
 r=await root('kettlebell-sport');await play(p,r,'kettle',8)
 q=r.locator('[data-sp-view=kettle]');await q.locator('[data-motion-at]').nth(0).tap();await wait(p,'kettle',4);await q.locator('[data-sp-count-tap]').tap()
 await q.locator('[data-motion-at]').nth(1).tap();await wait(p,'kettle',8);await q.locator('[data-sp-count-tap]').tap()
 assert await q.locator('[data-sp-count-output]').evaluate('e=>e.value')=='2'
 await q.locator('[data-sp-count-reveal]').tap();assert await q.locator('[data-sp-count-marks] button').count()==3
 await q.locator('[data-sp-count-marks] button').last.tap();await wait(p,'kettle',12)
 await q.locator('[data-sp-tool=count]').scroll_into_view_if_needed();await p.screenshot(path=str(QA/f'{l}-kettle-count.png'))
 r=await root('gymnastics-rings');await play(p,r,'rings',8);q=r.locator('[data-sp-view=rings]')
 await q.locator('[data-motion-at]').nth(0).tap();await wait(p,'rings',2.1);await q.locator('[data-sp-timer=a]').tap()
 await q.locator('[data-motion-at]').nth(1).tap();await wait(p,'rings',8);await q.locator('[data-sp-timer=b]').tap()
 assert '5.9' in (await q.locator('[data-sp-timer-output]').inner_text())
 await q.locator('[data-sp-tool=timer]').scroll_into_view_if_needed();await p.screenshot(path=str(QA/f'{l}-rings-timer.png'))
 await r.locator('[data-sp-choice=ringsClose]').tap();assert await q.locator('video').evaluate('v=>v.paused');await play(p,r,'ringsClose',8)
 r=await root('slacklining');await play(p,r,'slackWide',12)
 await r.locator('[data-sp-choice=slackFoot]').tap();await play(p,r,'slackFoot',9)
 q=r.locator('[data-sp-view=slackFoot]');await q.locator('[data-sp-sag="1"]').tap();await wait(p,'slackFoot',1)
 await p.wait_for_function('!document.querySelector(".sp-sag-marker").hasAttribute("hidden")');a=await q.locator('.sp-sag-marker circle').get_attribute('cy')
 await q.locator('[data-sp-sag="17"]').tap();await wait(p,'slackFoot',17);await p.wait_for_function('(a)=>document.querySelector(".sp-sag-marker circle").getAttribute("cy")!==a',arg=a)
 await q.locator('.motion-screen').scroll_into_view_if_needed();await p.screenshot(path=str(QA/f'{l}-slackline-line.png'))
 assert not errors,errors
 await ctx.close();print('PASS',l,'4 distinct sport tools and all 7 clips')
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=BROWSER,headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--mute-audio'])
  await asyncio.gather(run(b,'ja'),run(b,'en'));await b.close()
asyncio.run(main())
