"""Audit every bilingual exhibit in an actual 390px touch layout.
Test navigation semantics and visible controls without opening paid/external links.
The specific hands-on interactions have independent touch tests."""
import asyncio,os,pathlib,json
from playwright.async_api import async_playwright
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8140')
BROWSER=os.getenv('BROWSER_EXECUTABLE','/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell')
SLUGS=sorted(x.parent.name for x in pathlib.Path('dist/hobbies').glob('*/index.html'))
JS=r"""() => {
 const visible = el => {const r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'&&!el.closest('[hidden]')&&!el.closest('details:not([open])');};
 const issues=[], near=[]; const main=document.querySelector('main'); 
 const forbidden=['この未来への最初の道具','Find the tools to get started','写真の、ここが面白い。','Here’s what to look for.','CHOOSE A DIRECTION'];
 for (const phrase of forbidden) if(main.innerText.includes(phrase)) issues.push('retired wording '+phrase);
 for(const query of ['.expansion-styles','.type-in-lab','.bridge-link','.atlas-jumps','[data-lab-photo]'])
  if(main.querySelector(query))issues.push('retired UI '+query);
 if(document.documentElement.scrollWidth>innerWidth+1)issues.push('horizontal overflow '+document.documentElement.scrollWidth);
 for(const a of main.querySelectorAll('a[href^="#"]')){
   const dest=a.getAttribute('href');if(dest==='#'){issues.push('empty anchor');continue;}
   const target=document.getElementById(dest.slice(1));if(!target){issues.push('missing target '+dest);continue}
   if(!visible(a)||!visible(target))continue;
   const da=Math.abs(target.getBoundingClientRect().top-a.getBoundingClientRect().top);
   if(da<240&&!a.closest('.journey-nav, .journey-tabs'))near.push({text:a.textContent.trim().slice(0,65),dest,pixels:Math.round(da)});
 }
 for(const e of main.querySelectorAll('li,article,div')){
   if(!visible(e)||e.querySelector('a,button,input,select,video,audio,canvas')||e.closest('a,button,fieldset,details'))continue;
   const st=getComputedStyle(e); if(st.cursor==='pointer'&& (e.className||'').toString().match(/chip|btn|button|tab|option|portal|card/))issues.push('looks interactive but no semantic control '+(e.className||''));
 }
 const gear=[...main.querySelectorAll('[data-gear-index] a')];
 if(gear.length!==5||gear.some(a=>!a.href.startsWith('https://hb.afl.rakuten.co.jp/')))issues.push('gear links '+gear.length);
 const cards=main.querySelectorAll('a.card-link').length;
 return {issues,near,gear:gear.length,cards};
}"""
async def worker(browser,queue,results):
 ctx=await browser.new_context(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 await ctx.route('https://static.cloudflareinsights.com/**',lambda route: route.abort())
 page=await ctx.new_page()
 while True:
  try:l,s=queue.get_nowait()
  except asyncio.QueueEmpty:break
  try:
   pref='/en/' if l=='en' else '/'
   res=await page.goto(BASE+pref+'hobbies/'+s+'/',wait_until='domcontentloaded',timeout=20000)
   if not res or res.status!=200:raise RuntimeError('HTTP '+str(res.status if res else None))
   val=await page.evaluate(JS);results.append({'locale':l,'slug':s,**val})
  except Exception as e:results.append({'locale':l,'slug':s,'issues':[str(e)],'near':[]})
  queue.task_done()
 await ctx.close()
async def main():
 q=asyncio.Queue();results=[]
 for l in ('ja','en'):
  for s in SLUGS:q.put_nowait((l,s))
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=BROWSER,headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--mute-audio','--disable-background-timer-throttling'])
  await asyncio.gather(*(worker(b,q,results) for _ in range(int(os.getenv('AUDIT_WORKERS','3')))));await b.close()
 results.sort(key=lambda r:(r['slug'],r['locale']))
 out=pathlib.Path(os.getenv('AUDIT_OUT','/tmp/hw-ui-audit-132.json'));out.write_text(json.dumps(results,ensure_ascii=False,indent=2))
 issues=[x for x in results if x['issues']]
 near=[x for x in results if x['near']]
 print('PAGES',len(results),'ISSUES',len(issues),'NEAR',len(near),'report',out)
 print('ISSUES',json.dumps(issues[:20],ensure_ascii=False))
 print('NEAR',json.dumps(near[:12],ensure_ascii=False))
 assert len(results)==len(SLUGS)*2
 assert not issues
asyncio.run(main())
