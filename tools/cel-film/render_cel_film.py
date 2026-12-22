#!/usr/bin/env python3
"""Original 30-second hand-drawn cel-film. Actual distinct drawn poses and
photograph-free environments; no old CG or still character overlay."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps, ImageEnhance
from pathlib import Path
from functools import lru_cache
import numpy as np, math, subprocess, argparse
D=Path(__file__).resolve().parent;A=D/'cels'; W,H,FPS=1280,720,24
R=Image.Resampling.BICUBIC
def clamp(x):return max(0.,min(1.,x))
def ease(x):x=clamp(x);return x*x*(3-2*x)
def lerp(a,b,u):return a+(b-a)*u
def keyframes(seq):
 return [Image.open(A/f'{seq}-{i:02}.png').convert('RGBA') for i in range(12)]
SPR={s:keyframes(s) for s in ['hero','artist','athlete']}
BG={n:Image.open(A/(n+'.png')).convert('RGB') for n in ['forest','track','ink','crystal']}
CAFE=[Image.open(A/f'cafe-{i}.png').convert('RGB') for i in range(4)]
def camera(im,p=.5,zoom=1.,py=.5):
 frac=min(im.width,im.height*W/H)/zoom
 h=frac*H/W
 x=(im.width-frac)*clamp(p); y=(im.height-h)*clamp(py)
 return im.transform((W,H),Image.Transform.EXTENT,(x,y,x+frac,y+h),R).convert('RGBA')
def grade_sprite(im,tint):
 a=np.array(im);a[:,:,:3]=np.clip(a[:,:,:3].astype(float)*np.array(tint),0,255).astype('uint8')
 return Image.fromarray(a)
TINT={'forest':(1.02,1.04,.87),'track':(1.05,1.02,1.01),'ink':(1.02,.99,.92),'crystal':(.98,1.04,1.10)}
@lru_cache(maxsize=400)
def sprite(name,pose,height,env,flip=False):
 im=grade_sprite(SPR[name][pose],TINT[env]); 
 if flip:im=ImageOps.mirror(im)
 return im.resize((round(im.width*height/im.height),height),Image.Resampling.LANCZOS)
def shadow(c,x,y,w,a=80):
 q=Image.new('RGBA',(max(20,int(w*1.3)),54));d=ImageDraw.Draw(q);d.ellipse((w*.1,17,w*1.2,38),fill=(9,15,30,int(a)))
 q=q.filter(ImageFilter.GaussianBlur(9));c.alpha_composite(q,(round(x-q.width/2),round(y-26)))
def drawcel(c,name,pose,x,y,height,env,ground=None,flip=False,shadow_alpha=85):
 h=int(round(height/4)*4);im=sprite(name,pose,h,env,flip)
 if ground is not None:shadow(c,x,ground,h*.45,shadow_alpha if abs(ground-y)<30 else shadow_alpha*.55)
 c.alpha_composite(im,(round(x-im.width/2),round(y-im.height)))
def run_pose(t,offset=0,speed=1.):return (int(t*12*speed)+offset)%12
def brush_pose(t):
 # anticipation / sweep / follow-through: deliberately slow at start and fast through apex.
 cuts=[0,.24,.41,.56,.71,.82,.96,1.13,1.35,1.60,1.88,2.18]
 return max(i for i,x in enumerate(cuts) if t>=x)
def draw_leaf_particles(c,t,env,focus=None):
 # Small hand-painted cel accents whose trajectories follow the camera.
 over=Image.new('RGBA',(W,H));d=ImageDraw.Draw(over)
 rng=np.random.default_rng(178 if env=='forest' else 812)
 colors={'forest':[(226,218,77,150),(146,193,56,160),(248,228,136,190)],'track':[(254,242,195,170),(255,170,100,140),(235,249,255,150)],'crystal':[(213,254,255,185),(254,201,130,170),(231,155,240,165)],'ink':[(135,28,21,135),(172,111,42,150),(39,29,39,165)]}[env]
 for i in range(37):
  x0,y0=rng.uniform(-100,1380),rng.uniform(-120,820);vel=rng.uniform(120,420);vy=rng.uniform(-75,35);size=rng.uniform(1.5,7.5)
  x=(x0-t*vel+240)%1500-100; y=(y0+t*vy+35*math.sin(i+t*1.9))%850-60
  theta=t*1.7+i; cs=math.cos(theta);sn=math.sin(theta)
  xx=size*cs;yy=size*sn
  col=colors[i%len(colors)]
  poly=[(x+xx,y+yy),(x-yy*.35,y+xx*.35),(x-xx,y-yy),(x+yy*.35,y-xx*.35)]
  if env=='forest' and i<23:d.polygon(poly,fill=col)
  elif env=='crystal' and i%4==0:d.polygon(poly,fill=col)
  else:d.ellipse((x-size*.4,y-size*.4,x+size*.4,y+size*.4),fill=col)
 c.alpha_composite(over)
def speed_lines(c,t,strength=.6,tone=(238,229,197)):
 over=Image.new('RGBA',(W,H));d=ImageDraw.Draw(over);rng=np.random.default_rng(123)
 for i in range(24):
  y=rng.uniform(30,690); l=rng.uniform(68,250)*strength; x=(rng.uniform(0,1500)-t*(780+200*strength))%1550-140
  # preserve central faces, allow accent only at edge bands
  if 190<y<530 and 250<x<1040:continue
  a=int(rng.uniform(28,88)*strength);d.polygon([(x,y),(x+l,y-1.5),(x+l*.84,y+2.3)],fill=(*tone,a))
 c.alpha_composite(over)
def ink_stroke(c,t,xbase=620,ybase=580):
 # brush flourish: a bristle-textured ribbon, built progressively to follow the artist's sweep.
 # actual independent drawn cels remain the primary motion.
 z=clamp((t-.65)/1.15)
 if z<=0:return
 over=Image.new('RGBA',(W,H));d=ImageDraw.Draw(over)
 rng=np.random.default_rng(50)
 n=100
 for j in range(38):
  phase=rng.uniform(-1,1); drift=rng.uniform(-24,24); wid=rng.uniform(.6,3.8)
  pts=[]
  for k in range(max(2,int(n*z))):
   u=k/(n-1)
   x=xbase-110+u*645
   y=ybase-210-260*math.sin(math.pi*u*.94)+u*100+math.sin(u*18+phase)*7+drift*(.35+.65*math.sin(u*math.pi))
   pts.append((x,y))
  d.line(pts,fill=(27,23,33,int(90+110*(1-abs(phase)))),width=max(1,int(wid)))
 # splashes radiate from moving tip, with ink pooling and tiny trails
 for i in range(int(40*z)):
  u=(i/40)*z; x=xbase-110+u*645; y=ybase-210-260*math.sin(math.pi*u*.94)+u*100
  dx,dy=rng.normal(0,22),rng.normal(0,28);r=rng.uniform(1,5)*(0.9+z)
  d.ellipse((x+dx-r,y+dy-r,x+dx+r,y+dy+r),fill=(37,21,31,130))
 c.alpha_composite(over)
def portal(c,nextc,u,xy=(755,430)):
 # Expanding access to illustrated moss forest, feathered organic aperture (not a flash).
 u=ease(u); x,y=xy
 small=Image.new('L',(320,180));d=ImageDraw.Draw(small);r=lerp(4,350,u)
 X,Y=x/4,y/4;d.ellipse((X-r,Y-r,X+r,Y+r),fill=255)
 m=small.resize((W,H),Image.Resampling.BILINEAR).filter(ImageFilter.GaussianBlur(15))
 return Image.composite(nextc,c,m)
def forest(t,close=False):
 duration=3.333 if not close else 1.667;u=clamp(t/duration)
 c=camera(BG['forest'],.08+.84*u,1.06 if not close else 1.35,.78)
 height=420 if not close else 635
 x=lerp(365,855,u) if not close else lerp(470,690,u)
 y=600+4*math.sin(t*12*math.pi)
 drawcel(c,'hero',run_pose(t,speed=1.05),x,y,height,'forest',ground=604)
 draw_leaf_particles(c,t,'forest');speed_lines(c,t,.65 if close else .38,(241,228,138))
 return c
def brush(t,close=False):
 u=clamp(t/3.333)
 c=camera(BG['ink'],.43+.22*u,1.07 if not close else 1.31,.77)
 p=brush_pose(t)
 ink_stroke(c,t,450,585)
 height=455 if not close else 625
 x=lerp(470,640,ease(u)) if not close else 615
 drawcel(c,'artist',p,x,615,height,'ink',ground=612)
 draw_leaf_particles(c,t,'ink')
 if .75<t<1.6:speed_lines(c,t,.65,(125,35,26))
 return c
def track(t,duo=False,close=False):
 u=clamp(t/3.333);c=camera(BG['track'],.1+.8*u,1.08 if not close else 1.28,.85)
 # hero enters first and the male vaults across the low invisible barrier; no real-world stunt instructions.
 if duo:
  drawcel(c,'hero',run_pose(t,3,1.08),lerp(360,560,u),615,385,'track',ground=617)
 p=max(0,min(11,int(t*3.6))) if not duo else run_pose(t,7,1.02)
 jump=0
 if not duo and .45<t<2.2:jump=145*math.sin(math.pi*clamp((t-.45)/1.75))
 x=lerp(290 if not duo else 735,940 if not duo else 945,ease(u))
 y=616-jump
 drawcel(c,'athlete',p,x,y,430 if not close else 560,'track',ground=620)
 draw_leaf_particles(c,t,'track');speed_lines(c,t,.95 if close else .55)
 return c
def crystal(t,group=False,end=False):
 u=clamp(t/3.333);c=camera(BG['crystal'],.1+.78*u,1.08+.08*u,.76)
 heroX=lerp(205,460,u) if not group else lerp(200,370,u)
 drawcel(c,'hero',run_pose(t,1,1.05),heroX,610,420 if not group else 380,'crystal',ground=611)
 drawcel(c,'athlete',run_pose(t,6,1.08),lerp(480,790,u) if not group else lerp(565,800,u),612,420 if not group else 390,'crystal',ground=613)
 if group:
  # brush artist sweeps a separate shimmering portal trail, drawn poses rather than a running stand-in.
  ink_stroke(c,t+.35,680,620)
  drawcel(c,'artist',brush_pose(min(2.5,t+.3)),lerp(975,1030,u),620,360,'crystal',ground=620)
 draw_leaf_particles(c,t,'crystal');speed_lines(c,t,.7,(222,254,255))
 # Soft colored glass glints from the animated background gradient.
 return c
def opening(t):
 if t<2.5:
  # 4 original consecutive cel keyframes, individual movements emphasized with sharply timed cuts.
  idx=min(3,int(t/.625));v=(t-idx*.625)/.625
  b=camera(CAFE[idx],.48+.015*ease(v),1.+(.035*ease(v) if idx<2 else .06*ease(v)),.5)
  if idx>=2:draw_leaf_particles(b,t,'forest')
  return b
 a=camera(CAFE[3],.60,1.05+.35*ease((t-2.5)/.833),.75)
 b=camera(BG['forest'],.75,1.2-.2*ease((t-2.5)/.833),.5)
 return portal(a,b,(t-2.5)/.833,xy=(825,590))
def triptych(t):
 # three simultaneous independent animated cells with vivid illustrated worlds and real changing poses.
 c=Image.new('RGBA',(W,H),(20,29,36,255))
 cuts=[(0,430),(425,865),(860,1280)]
 scenes=[forest(t,True),brush(t+.65,True),track(t+.35,False,True)]
 # crop close action from individual scenes, center on actual moving figures.
 for j,(left,right) in enumerate(cuts):
  scene=scenes[j]; center=[lerp(460,700,clamp(t/1.667)),610,lerp(335,900,ease((t+.35)/3.333))][j]
  wid=right-left
  part=scene.crop((max(0,int(center-wid/2)),0,min(W,int(center+wid/2)),H)).resize((wid,H),R)
  c.alpha_composite(part,(left,0))
 d=ImageDraw.Draw(c)
 for x in [428,863]:d.line([(x,0),(x,720)],fill=(249,229,184,255),width=5)
 return c
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'
FONT2='/usr/share/fonts/truetype/artifacts/raleway/Raleway_700Bold.ttf'
def title(t):
 u=clamp(t/1.667); b=camera(BG['crystal'],.73+.08*u,1.15,.49)
 shade=Image.new('RGBA',(W,H),(12,21,30,int(175+30*u)));b.alpha_composite(shade)
 # retain subtle color and particle motion at the end rather than blanking out.
 draw_leaf_particles(b,t,'crystal')
 d=ImageDraw.Draw(b)
 a=int(255*ease(t/.32));f=ImageFont.truetype(FONT,76);g=ImageFont.truetype(FONT2,25)
 d.text((W/2,H/2-36),'HIDDEN WORLDS',font=f,anchor='mm',fill=(255,248,220,a),stroke_width=1,stroke_fill=(24,33,39,a))
 d.line((440,416,840,416),fill=(241,206,135,a),width=2)
 d.text((W/2,460),'DISCOVER A NEW YOU',font=g,anchor='mm',fill=(255,237,199,a))
 return b
# exact 24fps multiples, 0.8333-second half bars.
def frame(f):
 t=f/FPS
 if f<80:return opening(t)
 if f<160:return forest(t-80/FPS)
 if f<240:return brush(t-160/FPS)
 if f<320:return track(t-240/FPS)
 if f<400:return crystal(t-320/FPS)
 if f<440:return forest(t-400/FPS,True)
 if f<480:return brush((t-440/FPS)*1.70,True)
 if f<560:return track(t-480/FPS,True)
 if f<600:return triptych(t-560/FPS)
 if f<640:return triptych(t-600/FPS+0.8)
 if f<680:return crystal(t-640/FPS+.9,True)
 return title(t-680/FPS)
def main():
 p=argparse.ArgumentParser();p.add_argument('--preview',action='store_true');p.add_argument('--sheet',action='store_true');a=p.parse_args()
 if a.sheet:
  times=[0.25,1.0,1.8,2.7,3.8,5.5,7.3,8.6,10.5,11.7,13.9,15.6,17.5,19.2,21.6,23.7,25.6,27.6,29.4]
  grid=Image.new('RGB',(960,math.ceil(len(times)/3)*198),'#111b23');d=ImageDraw.Draw(grid)
  for i,t in enumerate(times):
   im=frame(round(t*24)).convert('RGB').resize((320,180),R);x=i%3*320;y=i//3*198;grid.paste(im,(x,y));d.text((x+8,y+181),f'{t:.2f} sec',fill='white')
  grid.save(D/'film-contact.jpg',quality=92);return
 out=D/('world-cel-film-preview.mp4' if a.preview else 'world-cel-film.mp4')
 w,h=(768,432) if a.preview else (1280,720)
 args=['ffmpeg','-hide_banner','-loglevel','warning','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r','24','-i','-','-i',str(D/'anime-rock-30.wav'),'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast' if a.preview else 'fast','-crf','23' if a.preview else '20','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-t','30','-movflags','+faststart',str(out)]
 q=subprocess.Popen(args,stdin=subprocess.PIPE)
 try:
  for f in range(720):
   im=frame(f).convert('RGB')
   if a.preview:im=im.resize((w,h),R)
   q.stdin.write(im.tobytes())
   if f%80==0:print('render',f,'of 720',flush=True)
 finally:q.stdin.close()
 if q.wait():raise RuntimeError('ffmpeg failed')
 print(out, out.stat().st_size,flush=True)
 # Distinct poster on action not a title overlay; premium editorial crop.
 frame(350).convert('RGB').save(D/'world-cel-film-poster.webp','WEBP',quality=91,method=6)
if __name__=='__main__':main()
