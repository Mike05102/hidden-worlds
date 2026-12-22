import asyncio,os
from playwright.async_api import async_playwright
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8112')
CASES=[
 ('birdwatching','binoculars-magnification','binocular','b','10,42','4.2'),
 ('lunar-observing','moon-binoculars-telescope','telescope','focal','1200','48'),
 ('model-railways','model-scale-gauge','rail','cars','5','66.7'),
 ('analog-film-photography','used-film-camera-choosing','film','shots','25','140'),
 ('urban-night-photography','night-shutter-light-trails','exposure','newISO','100','0.49'),
 ('cross-stitch','cross-stitch-fabric-count-first-kit','cross','w','70','12.7'),
 ('quilting','quilting-beginner-materials-tools','quilt','cols','6','60'),
 ('paper-model-making','papercraft-paper-glue-tools','paperScale','target','50','24'),
 ('model-sailing-ships','first-sailing-ship-model-kit','ship','scale','50','110'),
 ('mosaic-art','first-mosaic-kit-pieces','mosaic','w','18','195'),
 ('flipbook-animation','flipbook-first-kit','flipbook','seconds','4','48'),
 ('zine-making','zine-starter-paper-staples','zine','pages','17','40')
]
async def run(b,l,case,sem):
 async with sem:
  slug,key,kind,name,value,expected=case;c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
  p=await c.new_page();pre='/en/' if l=='en' else '/';await p.goto(BASE+pre+'guides/'+slug+'/'+key+'/',wait_until='domcontentloaded')
  f=p.locator('[data-guide-calc='+kind+']');assert await f.count()==1
  o=f.locator('[data-calc-out]');before=await o.all_text_contents()
  fld=f.locator('[name='+name+']')
  if kind=='binocular':await fld.select_option(value)
  else:await fld.fill(value)
  await p.wait_for_function('([old])=>JSON.stringify([...document.querySelectorAll("[data-calc-out]")].map(x=>x.textContent))!==JSON.stringify(old)',arg=[before])
  after=await o.all_text_contents()
  assert any(expected in s for s in after),(l,slug,after)
  assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  if kind!='binocular':
   await fld.fill('-1')
   await p.wait_for_function('Array.from(document.querySelectorAll("[data-calc-out]")).every(x=>x.textContent==="—")')
   await fld.fill(value)
  assert await p.locator('a[href="'+pre+'hobbies/'+slug+'/#gear"]').count()>=1
  if l=='ja' and kind in ['rail','binocular']:await f.screenshot(path='/tmp/hw-calc-'+kind+'.png')
  await c.close();return l,kind,after
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=os.environ['BROWSER_EXECUTABLE'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  sem=asyncio.Semaphore(4);print(await asyncio.gather(*(run(b,l,c,sem) for l in ['ja','en'] for c in CASES)));await b.close()
asyncio.run(main())
