from playwright.sync_api import sync_playwright
from pathlib import Path
import time,os
root=Path(__file__).parent;frames=root/'frames-characters';frames.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ['BROWSER_EXECUTABLE'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 pg=b.new_page(viewport={'width':1280,'height':720});pg.on('pageerror',lambda e:print('ERROR',e,flush=True));pg.goto(os.getenv('ANIME_BASE','http://127.0.0.1:8120')+'/animation.html');pg.wait_for_function('window.ready===1',timeout=45000)
 start=time.time()
 for i in range(400):
  pg.evaluate('(t)=>window.frame(t)',i/24);pg.screenshot(path=str(frames/f'{i:04}.jpg'),type='jpeg',quality=92)
  if i%40==0:print(i,round(time.time()-start,2),flush=True)
 b.close()
