import asyncio,os,pathlib,json,csv,io
from playwright.async_api import async_playwright
import fitz
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8131');QA=pathlib.Path(os.getenv('QA_DIR','/tmp/checklist-qa'));QA.mkdir(parents=True,exist_ok=True)
BROWSER=os.getenv('BROWSER_EXECUTABLE','/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell')
async def dl(p,l,ext):
 link=p.locator('[data-learn-checklist] a[download][href$=".'+ext+'"]')
 async with p.expect_download(timeout=15000) as d:await link.tap()
 f=await d.value;target=QA/f'{l}-download.{ext}';await f.save_as(target)
 assert f.suggested_filename=='hobby-discovery-checklist-'+l+'.'+ext
 if ext=='pdf':
  d=fitz.open(target);assert len(d)==3
  links=[x['uri'] for pg in d for x in pg.get_links() if 'uri' in x and '/hobbies/' in x['uri']]
  assert len(links)==len(set(links))==132
 else:
  rows=list(csv.reader(io.StringIO(target.read_text(encoding='utf-8-sig'))));assert len(rows)==133 and all(len(x)==7 for x in rows)
  assert len({x[-1] for x in rows[1:]})==132 and all('/hobbies/' in x[-1] for x in rows[1:])
 print('PASS',l,ext,'real download')
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=BROWSER,headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True,accept_downloads=True)
  await ctx.grant_permissions(['clipboard-read','clipboard-write'],origin=BASE)
  p=await ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  async def openlearn(l):
   await p.goto(BASE+('/en' if l=='en' else '')+'/learn/',wait_until='domcontentloaded')
   root=p.locator('[data-learn-checklist]');assert await root.count()==1
   assert await root.locator('[data-lc-row]').count()==132 and await root.locator('[data-lc-world-group]').count()==8
   assert await p.locator('[data-learning-item]').count()==132
   assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   c=await p.locator('link[rel=canonical]').get_attribute('href');assert c=='https://hidden-worlds-91b.pages.dev'+('/en' if l=='en' else '')+'/learn/'
   await root.scroll_into_view_if_needed();await p.screenshot(path=str(QA/(l+'-resource.png')))
   return root
  root=await openlearn('ja')
  await dl(p,'ja','pdf');await dl(p,'ja','csv')
  await root.locator('[data-lc-interactive]>summary').tap()
  await root.locator('[data-lc-goal]').select_option('move')
  assert await root.locator('[data-lc-row]:not([hidden])').count()>0
  assert await root.locator('[data-lc-row=bouldering]').is_visible()
  await root.locator('[data-lc-check=bouldering]').tap()
  await root.locator('[data-lc-check=calisthenics]').tap()
  assert await root.locator('[data-lc-count]').inner_text()=='2'
  assert await root.locator('[data-lc-progress]').evaluate('e=>e.value')==2
  await root.locator('[data-lc-selected-only]').tap()
  assert await root.locator('[data-lc-row]:not([hidden])').count()==2
  assert await root.locator('[data-lc-row=bouldering] a').get_attribute('href')=='/hobbies/bouldering/'
  await root.locator('[data-lc-share]').tap()
  data=await p.evaluate('navigator.clipboard.readText()')
  assert '/hobbies/bouldering/' in data and '/hobbies/calisthenics/' in data
  async with p.expect_download() as d:await root.locator('[data-lc-save]').tap()
  dlfile=await d.value;await dlfile.save_as(QA/'selected-ja.txt');assert 'ボルダリング' in (QA/'selected-ja.txt').read_text()
  # Verify selected print output, not the rest of the page; the native dialog is
  # intercepted only in headless QA, while the actual print CSS is exercised.
  await p.evaluate('window.print=()=>{document.body.dataset.testPrinted="yes";}')
  await root.locator('[data-lc-print]').tap();assert await p.locator('body').get_attribute('data-test-printed')=='yes'
  assert await p.locator('#lc-print-sheet li').count()==2
  await p.emulate_media(media='print');assert await p.locator('#lc-print-sheet').is_visible()
  await p.pdf(path=str(QA/'selected-print.pdf'),print_background=True,tagged=True)
  d=fitz.open(QA/'selected-print.pdf');txt=''.join(x.get_text() for x in d);assert 'ボルダリング' in txt and 'カリステニクス' in txt and '苔テラリウム' not in txt
  await p.emulate_media(media='screen');await p.evaluate('window.dispatchEvent(new Event("afterprint"))')
  await root.locator('[data-lc-row=bouldering]').scroll_into_view_if_needed();await p.screenshot(path=str(QA/'ja-interactive.png'))
  await p.reload();assert await p.locator('[data-lc-check=bouldering]').is_checked()
  root=await openlearn('en');await root.locator('[data-lc-interactive]>summary').tap()
  assert await root.locator('[data-lc-count]').inner_text()=='2'
  await root.locator('[data-lc-selected-only]').tap()
  assert await root.locator('[data-lc-row=bouldering] a').get_attribute('href')=='/en/hobbies/bouldering/'
  await root.locator('[data-lc-row=bouldering]').scroll_into_view_if_needed();await p.screenshot(path=str(QA/'en-interactive.png'))
  await dl(p,'en','pdf');await dl(p,'en','csv')
  await root.locator('[data-lc-clear]').tap();assert await root.locator('[data-lc-count]').inner_text()=='0'
  assert await root.locator('[data-lc-share]').is_disabled()
  await root.locator('[data-lc-search]').fill('bonsai')
  assert await root.locator('[data-lc-row]:not([hidden])').count()==1
  await root.locator('[data-lc-row=bonsai] a').tap()
  await p.wait_for_url('**/en/hobbies/bonsai/',timeout=15000)
  assert not errors,errors
  await ctx.close();await b.close()
 print('PASS 132 rows and eight worlds, 4 downloads, JA/EN selections persist, filtering, clipboard/share, text download, selected print PDF, canonical topic navigation and no overflow')
asyncio.run(main())
