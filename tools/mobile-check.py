"""Run after npm run build. Requires Python Playwright and Chromium, only for QA."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from pathlib import Path
import asyncio,sys,shutil
from playwright.async_api import async_playwright

class Local(SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw):
        super().__init__(*a,directory="dist",**kw)
    def log_message(self,*a):
        pass

server=ThreadingHTTPServer(("127.0.0.1",0),Local)
Thread(target=server.serve_forever,daemon=True).start()
failures=[]
limit=asyncio.Semaphore(3)
async def check(ctx,slug,prefix):
    async with limit:
        page=await ctx.new_page()
        page.set_default_timeout(12000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
        try:
            await page.goto('http://127.0.0.1:%d/%shobbies/%s/'%(server.server_port,prefix,slug))
            anchor=page.locator('.atlas-jumps a').first
            target=await anchor.get_attribute('href')
            await anchor.tap()
            panel=page.locator(target)
            await panel.wait_for(state='visible')
            await page.wait_for_timeout(130)
            assert await page.evaluate('document.documentElement.scrollWidth<=390'), 'overflow'
            if not prefix and '--capture' in sys.argv:
                await page.screenshot(path='/tmp/qa/'+slug+'.jpg',quality=72)
            if slug=='coin-collecting':
                await panel.locator('summary').first.tap()
            sliders=panel.locator('input[type=range]:visible')
            buttons=panel.locator('button:visible:enabled:not([aria-pressed=true])')
            canvas=panel.locator('canvas:visible')
            signature="""el=>[el.innerText, ...Array.from(el.querySelectorAll('canvas'),c=>{
              const a=document.createElement('canvas');a.width=96;a.height=60;
              a.getContext('2d').drawImage(c,0,0,96,60);return a.toDataURL()
            }),...Array.from(el.querySelectorAll('[aria-pressed],[style],img,video'),n=>[n.outerHTML.slice(0,500),n.currentTime])]"""
            before=await panel.evaluate(signature)
            changed=False
            taps=0
            if await sliders.count():
                s=sliders.first
                rect=await s.bounding_box()
                await s.tap(position=dict(x=rect['width']*.71,y=rect['height']/2))
                taps+=1
                await page.wait_for_timeout(85)
                changed |= before!=await panel.evaluate(signature)
            if await canvas.count():
                await canvas.first.tap()
                taps+=1
                await page.wait_for_timeout(85)
                changed |= before!=await panel.evaluate(signature)
            if await buttons.count() and not changed:
                await buttons.first.tap()
                taps+=1
                await page.wait_for_timeout(85)
                changed |= before!=await panel.evaluate(signature)
            await page.wait_for_timeout(180)
            if await page.locator('.field-plate').count():
                await page.locator('.field-plate a.variant-photo').tap()
                await page.locator('dialog[open] img').evaluate("img=>img.decode()")
                await page.locator('[data-g-close]').tap()
            assert taps, 'no controls'
            assert await page.evaluate('document.documentElement.scrollWidth<=390'), 'overflow after tap'
            assert changed or before!=await panel.evaluate(signature),'unchanged'
        except Exception as e:
            errors.append(str(e)[:210])
        finally:
            await page.close()
        if errors:
            failures.append((prefix,slug,errors))
            print('FAIL',prefix,slug,errors,flush=True)
        else:
            print('OK',prefix,slug,flush=True)

async def main():
    slugs=[p.name for p in Path('dist/hobbies').iterdir() if p.is_dir()]
    only=[s for s in sys.argv[1:] if not s.startswith('--')]
    async with async_playwright() as pw:
        b=await pw.chromium.launch(executable_path=shutil.which("chromium"))
        print('Chromium',b.version,flush=True)
        ctx=await b.new_context(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True,device_scale_factor=2)
        jobs=[check(ctx,s,prefix) for prefix in ('','en/') for s in (only or slugs)]
        await asyncio.gather(*jobs)
        print(len(jobs),'pages,',len(failures),'failures')
        await b.close()
    server.shutdown()
    sys.exit(bool(failures))
asyncio.run(main())
