"""From the repository root: node tools/render-checklist-print.mjs /tmp/hw-checklist-pdf
Then run this script. Uses a locally installed Chromium/Chrome; no paid service."""
import asyncio, pathlib, json, os, hashlib, base64
from playwright.async_api import async_playwright
import fitz
P=pathlib.Path(os.getenv('CHECKLIST_DIR','/tmp/hw-checklist-pdf'))
TARGET=pathlib.Path(os.getenv('CHECKLIST_TARGET','src/learn-checklist-pdf.json'))
browser=os.getenv('BROWSER_EXECUTABLE','/tmp/hw-chrome/chrome-headless-shell-linux64/chrome-headless-shell')
async def main():
 meta=json.load(open(P/'metadata.json'));meta['files']={}
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=browser,headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  for l in ['ja','en']:
   pg=await b.new_page(viewport={'width':1123,'height':794})
   await pg.goto((P/(l+'.html')).absolute().as_uri());await pg.evaluate('document.fonts.ready')
   sizes=await pg.locator('.page').evaluate_all('els=>els.map(e=>({w:e.clientWidth,h:e.clientHeight,sw:e.scrollWidth,sh:e.scrollHeight}))')
   assert all(x['sh']<=x['h']+2 and x['sw']<=x['w']+2 for x in sizes),sizes
   name='hobby-discovery-checklist-'+l+'.pdf';file=P/name
   await pg.pdf(path=str(file),prefer_css_page_size=True,print_background=True,tagged=True,outline=True)
   d=fitz.open(file);assert len(d)==meta['pages'],len(d)
   links=[link['uri'] for page in d for link in page.get_links() if 'uri' in link and '/hobbies/' in link['uri']]
   assert len(set(links))==len(links)==meta['count'],(len(links),len(set(links)))
   text=''.join(page.get_text() for page in d);assert len(text.strip())>1200,(l,len(text))
   assert 'HIDDEN WORLDS' in text
   for i,page in enumerate(d):
    pix=page.get_pixmap(matrix=fitz.Matrix(1.15,1.15),alpha=False);pix.save(str(P/f'{l}-print-page-{i+1}.png'))
   bytes=file.read_bytes()
   meta['files'][name]={'sha256':hashlib.sha256(bytes).hexdigest(),'base64':base64.b64encode(bytes).decode()}
   print(l,len(d),'pages,',len(links),'unique clickable hobby links,',len(text),'text characters,',len(bytes),'bytes',sizes)
   await pg.close()
  await b.close()
 TARGET.write_text(json.dumps(meta,ensure_ascii=False,separators=(',',':'))+'\n')
asyncio.run(main())
