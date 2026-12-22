"""Independent mobile smoke test of all 24 new bilingual exhibits."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from pathlib import Path
import asyncio,json,os,sys,shutil
from playwright.async_api import async_playwright
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory="dist",**kw)
 def log_message(self,*a):pass
server=ThreadingHTTPServer(("127.0.0.1",0),Handler);Thread(target=server.serve_forever,daemon=True).start()
topics=json.load(open('src/potential/topics.json'));limit=asyncio.Semaphore(4);failed=[]
async def one(ctx,slug,prefix):
 async with limit:
  p=await ctx.new_page();p.set_default_timeout(12000);errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('response',lambda r:errors.append(f'{r.status} {r.url}') if r.status>=400 else None)
  try:
   await p.goto(f'http://127.0.0.1:{server.server_port}/{prefix}hobbies/{slug}/')
   await p.locator('a[href="#hands-on"]').first.tap(); panel=p.locator('#hands-on')
   await panel.wait_for(state='visible')
   await p.wait_for_timeout(120)
   assert await p.evaluate('document.documentElement.scrollWidth<=390'), 'overflow'
   signature="""el=>[el.innerText,...[...el.querySelectorAll('canvas')].map(c=>{let a=document.createElement('canvas');a.width=96;a.height=60;a.getContext('2d').drawImage(c,0,0,96,60);return a.toDataURL()}),...Array.from(el.querySelectorAll('svg,[aria-pressed],[style],img,video,output'),n=>[n.outerHTML.slice(0,2200),n.currentTime])]"""
   before=await panel.evaluate(signature);changed=False
   sliders=panel.locator('input[type=range]:visible')
   if await sliders.count():
    s=sliders.first;rect=await s.bounding_box();await s.tap(position={'x':rect['width']*.78,'y':rect['height']/2});await p.wait_for_timeout(80);changed=before!=await panel.evaluate(signature)
   if not changed:
    controls=panel.locator('button:visible:enabled:not([aria-pressed=true]),select:visible:enabled')
    for i in range(min(await controls.count(),3)):
     c=controls.nth(i);tag=await c.evaluate('e=>e.tagName')
     if tag=='SELECT':
      if await c.locator('option').count()>1:await c.select_option(index=1)
     else:await c.tap()
     await p.wait_for_timeout(120)
     if before!=await panel.evaluate(signature):changed=True;break
   if not changed and await panel.locator('canvas:visible').count(): await panel.locator('canvas:visible').first.tap();changed=before!=await panel.evaluate(signature)
   assert changed, 'representative controls produced no observable result'
   assert await p.evaluate('document.documentElement.scrollWidth<=390'), 'overflow after interaction'
   bad=await p.evaluate("""async()=>{const images=[...document.querySelectorAll('.potential-plate img,.potential-type-grid img')];for(const x of images)x.loading='eager';return (await Promise.all(images.map(async x=>{try{await x.decode();return x.naturalWidth>0?null:x.src}catch{return x.src}}))).filter(Boolean)}""")
   assert not bad,str(bad)
   if prefix=='':
    Path('/tmp/hw124-mobile').mkdir(exist_ok=True)
    await panel.scroll_into_view_if_needed();await p.screenshot(path='/tmp/hw124-mobile/'+slug+'.jpg',quality=75)
  except Exception as e:errors.append(str(e)[:250])
  finally:await p.close()
  if errors:failed.append((prefix,slug,errors));print('FAIL',prefix,slug,errors,flush=True)
  else:print('OK',prefix,slug,flush=True)
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('BROWSER_EXECUTABLE') or shutil.which('chromium'))
  ctx=await b.new_context(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True,device_scale_factor=2)
  select=[t['slug'] for t in topics if not sys.argv[1:] or t['slug'] in sys.argv[1:]]
  await asyncio.gather(*(one(ctx,s,p) for p in ('','en/') for s in select))
  await b.close()
 print(f'{len(select)*2} pages, {len(failed)} failures')
 server.shutdown()
 if failed:sys.exit(1)
asyncio.run(main())
