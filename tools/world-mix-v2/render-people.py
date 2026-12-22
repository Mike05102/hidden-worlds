"""23.33-second editorial live-action cut. 24fps, 144BPM; actual video from licensed makers.
The portrait photo is paired with footage from the same terrarium-making collection.
"""
from pathlib import Path
import subprocess as sp
import os
base=Path(__file__).parent;site=Path(os.environ.get('HW_ASSETS','../../dist/assets')).resolve();seg=base/'segments';seg.mkdir(exist_ok=True)
fps=24; W=1280;H=720
font='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def src(n):return str((site/n[1:]) if n.startswith('@') else (base/n))
def opts(name,t):
 if name.endswith('.jpg'):return ['-loop','1','-i',src(name)]
 return ['-ss',str(t),'-i',src(name)]
def filt(w,h,zoom=1,ox=.5,oy=.5,grade=''):
 # crop at the intended focal point, not just a center-fit.
 sw=int(w*zoom//2*2);sh=int(h*zoom//2*2)
 return f'scale={sw}:{sh}:force_original_aspect_ratio=increase,crop={w}:{h}:(iw-{w})*{ox}:(ih-{h})*{oy},setsar=1,fps=24'+(','+grade if grade else '')
def textfilter(title):
 return f",drawtext=fontfile={font}:text='{title}':x=35:y=38:fontsize=54:fontcolor=white:shadowcolor=black@.85:shadowx=3:shadowy=3"
normal='eq=contrast=1.035:saturation=1.08:brightness=0.005'
moss='huesaturation=colors=m:saturation=-0.55:strength=2,eq=contrast=1.035:saturation=1.07:brightness=0.012'
def one(i,n,t,frames,zoom=1,ox=.5,oy=.5,grade=normal,title=''):
 vf=filt(W,H,zoom,ox,oy,grade)+ (textfilter(title) if title else '')
 command=['ffmpeg','-hide_banner','-loglevel','error','-y']+opts(n,t)+['-vf',vf,'-frames:v',str(frames),'-an','-c:v','libx264','-crf','22','-preset','fast','-pix_fmt','yuv420p','-threads','2',str(seg/f'{i:02}.mp4')]
 sp.run(command,check=True)
def split(i,ins,frames,title='',end=False):
 widths=[640,640] if len(ins)==2 else [426,428,426]
 command=['ffmpeg','-hide_banner','-loglevel','error','-y'];f=[]
 for j,(n,t,z,x,y,g) in enumerate(ins):
  command+=opts(n,t)
  f.append(f'[{j}:v]'+filt(widths[j],H,z,x,y,g)+f'[v{j}]')
 joined=''.join(f'[v{j}]' for j in range(len(ins)))+f'hstack=inputs={len(ins)}'
 if end:
  joined+=f",drawbox=x=0:y=258:w=iw:h=204:color=black@0.70:t=fill,drawtext=fontfile={font}:text='HIDDEN WORLDS':fontcolor=white:fontsize=72:x=(w-tw)/2:y=295,drawtext=fontfile={font}:text='FIND A NEW SIDE OF YOU':fontcolor=0xddebb0:fontsize=25:x=(w-tw)/2:y=386"
 elif title:joined+=textfilter(title)
 f.append(joined+'[out]')
 command+=['-filter_complex_threads','1','-filter_complex',';'.join(f),'-map','[out]','-frames:v',str(frames),'-an','-c:v','libx264','-crf','22','-preset','fast','-pix_fmt','yuv420p','-threads','2',str(seg/f'{i:02}.mp4')]
 sp.run(command,check=True)
# Quiet intro: face, craft, concentration. No lip-sync or implied endorsement.
split(0,[('bodypose.mp4',4.3,1,.5,.22,normal),('bodyday.mp4',.7,1,.5,.5,normal)],40,'FOCUS')
one(1,'calligraphy.mp4',5.0,40,1.32,.52,.43,normal,'CREATE')
split(2,[('photo-5830818.jpg',0,1,.43,.36,normal),('mossclose.mp4',3.0,1,.5,.54,moss)],40,'NURTURE')
one(3,'mossman.mp4',28,40,1.16,.38,.45,moss)
one(4,'motoprep.mp4',1.2,40,1,.5,.5,normal,'EXPLORE')
# Pre-chorus: the hand prepares for each activity, then the beat drops at 10 seconds.
one(5,'brush.mp4',13,20,1.05,.52,.41,normal)
one(6,'mossdetail.mp4',12,20,1.12,.5,.48,normal)
one(7,'rope.mp4',5.5,40,1.14,.61,.45,normal,'MOVE')
one(8,'kettlebell.mp4',12.6,20,1.08,.50,.47,normal)
one(9,'@real-parkour.mp4',4.84,20,1,.5,.5,normal)
one(12,'pottery.mp4',8.4,40,1,.48,.51,normal)
one(13,'calligraphy.mp4',11.5,20,1.50,.48,.37,normal)
one(14,'brush.mp4',25,20,1.1,.45,.60,normal)
one(15,'bonsai.mp4',6.0,40,1.05,.50,.39,normal)
one(16,'bodylift.mp4',9.1,20,1.3,.5,.58,normal)
one(17,'bodyday.mp4',2.5,20,1,.5,.5,normal)
one(18,'biker.mp4',.4,20,1,.5,.5,normal)
one(19,'pottery.mp4',16.8,20,1.10,.46,.36,normal,'CONNECT')
split(20,[('bodyday.mp4',6.2,1,.5,.51,normal),('calligraphy.mp4',13,1.12,.5,.41,normal),('mossman.mp4',29,1.1,.39,.39,moss)],40,end=True)
# Total 560 frames, 14 bars at 144 BPM.
files=[p for p in sorted(seg.glob('*.mp4')) if p.stem not in ('10','11')]
(base/'concat.txt').write_text('\n'.join("file '"+str(f)+"'" for f in files))
sp.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',str(base/'concat.txt'),'-i',str(base/'people-score.wav'),'-c:v','libx264','-preset','fast','-crf','22','-maxrate','2100k','-bufsize','3900k','-threads','3','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',str(base/'world-people.mp4')],check=True)
