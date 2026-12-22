"""Actual media test, never uses substitute video or mock player.
Usage: after npm run build, python -m http.server 8098 --directory dist
In another shell: TEST_BASE=http://127.0.0.1:8098 python tools/world-cel-mobile.py
BROWSER_ENGINE=webkit requires Playwright WebKit installed; defaults to Chromium.
"""
import asyncio, os, pathlib, shutil, subprocess, json
from playwright.async_api import async_playwright
BASE=os.getenv('TEST_BASE','http://127.0.0.1:8098')
DIST=pathlib.Path(os.getenv('TEST_DIST','dist'))
NAMES={'real':'world-people-rock-v2','cel':'world-flow-film'}

def media_preflight():
    for kind,name in NAMES.items():
        movie=DIST/'assets'/(name+'.mp4')
        poster=DIST/'assets'/(name+'-poster.webp')
        assert movie.is_file() and poster.is_file(),f'Final media missing: {kind} (no substitutes accepted)'
        m=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',movie]))
        vid=next(s for s in m['streams'] if s['codec_type']=='video')
        aud=next(s for s in m['streams'] if s['codec_type']=='audio')
        duration=float(m['format']['duration'])
        assert vid['width']==1280 and vid['height']==720,(name,vid['width'],vid['height'])
        assert vid['codec_name']=='h264' and aud['codec_name']=='aac',(vid['codec_name'],aud['codec_name'])
        assert (28<=duration<=32) if kind=='cel' else (23<=duration<=24),(name,duration)
        print(f'{name}: H.264 + AAC, {duration:.2f}s; {movie.stat().st_size:,} bytes')
    assert (DIST/'assets'/'world-flow-film.mp4').read_bytes()!=(DIST/'assets'/'world-people-rock-v2.mp4').read_bytes()
    for old in ['world-anime.mp4','world-anime-characters.mp4','world-cel-film.mp4']:
        p=DIST/'assets'/old
        assert not p.exists() or p.read_bytes()!=(DIST/'assets'/'world-flow-film.mp4').read_bytes(),f'Old CG content reused: {old}'

async def test(browser,lang,engine):
    opts={'viewport':{'width':390,'height':844},'device_scale_factor':2,'is_mobile':True,'has_touch':True}
    ctx=await browser.new_context(**opts)
    page=await ctx.new_page()
    await page.goto(BASE+('/en/' if lang=='en' else '/'),wait_until='domcontentloaded')
    root=page.locator('[data-mix-player]'); v=root.locator('[data-mix-video]')
    launch=root.locator('[data-mix-play]'); sound=root.locator('[data-mix-sound]')
    real=root.locator('[data-mix-choice=real]'); cel=root.locator('[data-mix-choice=cel]')
    assert await v.count()==1 and await root.locator('[data-mix-choice=anime]').count()==0
    assert await root.get_attribute('data-mix-kind')=='real'
    assert await real.get_attribute('aria-pressed')=='true' and await cel.get_attribute('aria-pressed')=='false'
    assert await v.evaluate('e=>e.paused&&e.currentTime===0&&e.src.endsWith("world-people-rock-v2.mp4")')
    assert 'world-anime' not in (await root.inner_html())
    assert await cel.evaluate('e=>e.getBoundingClientRect().height>=44')
    assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    await launch.tap()
    await page.wait_for_function('document.querySelector("[data-mix-video]").currentTime>.6 && !document.querySelector("[data-mix-video]").paused',timeout=12000)
    assert await v.evaluate('e=>!e.muted&&e.videoWidth===1280&&e.videoHeight===720')
    await sound.tap();assert await v.evaluate('e=>e.muted')
    await page.wait_for_function('document.querySelector("[data-mix-sound]").getAttribute("aria-pressed")==="true"')
    # Switch while actual live action playing. Single element must pause with time reset.
    await cel.tap()
    assert await cel.get_attribute('aria-pressed')=='true' and await real.get_attribute('aria-pressed')=='false'
    await page.wait_for_function('(()=>{const v=document.querySelector("[data-mix-video]");return v.paused&&v.currentTime===0&&v.src.endsWith("world-flow-film.mp4")})()')
    assert await v.get_attribute('poster')=='/assets/world-flow-film-poster.webp'
    assert await launch.is_visible()
    await launch.tap()
    await page.wait_for_function('document.querySelector("[data-mix-video]").currentTime>.6 && !document.querySelector("[data-mix-video]").paused',timeout=15000)
    assert await v.evaluate('e=>e.muted&&e.videoWidth===1280&&e.videoHeight===720&&e.duration>=28&&e.duration<=32')
    await sound.tap();assert await v.evaluate('e=>!e.muted')
    # Real decoder plays through to the end; no time-seek or simulated ended event.
    await page.wait_for_function('document.querySelector("[data-mix-video]").ended',timeout=40000)
    assert await launch.is_visible()
    await launch.tap()
    await page.wait_for_function('(()=>{const v=document.querySelector("[data-mix-video]");return !v.paused&&v.currentTime>.2&&v.currentTime<2})()',timeout=15000)
    # Switch back midway through real replay; must stop this one before another user gesture.
    await real.tap()
    await page.wait_for_function('(()=>{const v=document.querySelector("[data-mix-video]");return v.paused&&v.currentTime===0&&v.src.endsWith("world-people-rock-v2.mp4")})()')
    await launch.tap()
    await page.wait_for_function('document.querySelector("[data-mix-video]").currentTime>.6 && !document.querySelector("[data-mix-video]").paused',timeout=12000)
    assert await v.evaluate('e=>!e.muted&&e.duration>=23&&e.duration<=24')
    assert await v.count()==1 and await page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    await ctx.close()
    print(f'PASS {engine} {lang}: actual playback, two-way mid-play switch, mute state, natural completion/replay, 390px layout')

async def main():
    media_preflight()
    engine=os.getenv('BROWSER_ENGINE','chromium')
    async with async_playwright() as pw:
        if engine=='webkit':
            browser=await pw.webkit.launch(headless=True)
        else:
            browser=await pw.chromium.launch(executable_path=os.getenv('BROWSER_EXECUTABLE') or shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--mute-audio'])
        await asyncio.gather(*(test(browser,l,engine) for l in ['ja','en']))
        await browser.close()

if __name__=='__main__':
    asyncio.run(main())
