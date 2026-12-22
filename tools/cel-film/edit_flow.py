from pathlib import Path
import subprocess,json,hashlib
P=Path(__file__).resolve().parent
clips=[('cafe',0,180),('moss',0,100),('calligraphy',0,80),('moss',100,180),('calligraphy',80,180),('future',0,180)]
assert sum(b-a for _,a,b in clips)==720
# Use every source frame no more than once, no speed loops, image layers or still-animation composites.
used=set()
for name,a,b in clips:
 for f in range(a,b):
  assert (name,f) not in used
  used.add((name,f))
inputs=['cafe','moss','calligraphy','future'];f=[]
for i,(name,a,b) in enumerate(clips):
 f.append(f'[{inputs.index(name)}:v]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS,format=yuv420p[v{i}]')
f.append(''.join(f'[v{i}]' for i in range(len(clips)))+f'concat=n={len(clips)}:v=1:a=0[cat]')
# Brand is the only overlay; the animated characters and backgrounds were generated together as videos.
f.append("[cat]drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf:text='HIDDEN WORLDS':fontsize=64:fontcolor=white:shadowcolor=black@0.8:shadowx=2:shadowy=3:x=(w-tw)/2:y=(h-th)/2-14:alpha='if(lt(t,28.333),0,min(1,(t-28.333)/0.35))'[v]")
args=['ffmpeg','-hide_banner','-loglevel','error','-y']
for name in inputs:args+=['-i',str(P/(name+'.mp4'))]
args+=['-i',str(P.parent/'cel-art/anime-rock-30.wav'),'-filter_complex',';'.join(f),'-map','[v]','-map','4:a','-c:v','libx264','-preset','medium','-crf','21','-maxrate','2450k','-bufsize','4900k','-pix_fmt','yuv420p','-r','24','-c:a','aac','-b:a','160k','-t','30','-movflags','+faststart',str(P/'world-flow-film.mp4')]
subprocess.run(args,check=True)
# Attractive opening frame art for the poster, without duplicating other site photos.
subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-ss','3.1','-i',str(P/'cafe.mp4'),'-frames:v','1','-c:v','libwebp','-quality','91',str(P/'world-flow-film-poster.webp')],check=True)
manifest={'sources':inputs,'six_shots_unique_frames':clips,'length_seconds':30,'frames':720,'audio':'Exhilarate (Kevin MacLeod), CC BY 4.0, edited 30s','excluded':'crystal clip: mismatched character count, failed editorial consistency','assets':{n:{'bytes':(P/n).stat().st_size,'sha256':hashlib.sha256((P/n).read_bytes()).hexdigest()} for n in ['world-flow-film.mp4','world-flow-film-poster.webp']}}
(P/'flow-edit-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(manifest)
