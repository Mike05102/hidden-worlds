# Original high-energy electronic-pop score: 144 BPM, 10 bars. No samples.
import numpy as np, wave
from pathlib import Path
sr=44100; bpm=144;beat=60/bpm;dur=beat*40;N=round(sr*dur);out=np.zeros((N,2));rng=np.random.default_rng(124)
def add(start,y,amp=1,pan=0):
 i=round(sr*start)
 if i>=N:return
 y=y[:N-i]*amp
 out[i:i+len(y)]+=np.stack([y*np.sqrt((1-pan)/2),y*np.sqrt((1+pan)/2)],1)
def env(t,d,a=.007,rel=.065):
 return np.minimum(t/a,1)*np.minimum(np.maximum(d-t,0)/rel,1)
def note(n,d,typ='lead'):
 t=np.arange(int(sr*d))/sr;f=440*2**((n-69)/12);p=2*np.pi*f*t
 if typ=='bass': y=np.sin(p)+.28*np.sin(2*p)+.16*np.sin(3*p)+.10*np.sin(4*p);e=env(t,d,.006,.055)*np.exp(-t*2)
 elif typ=='pad': y=sum((np.sin(p*(1+j*.002))+.18*np.sin(p*2*(1+j*.001))) for j in [-1,0,1])/3;e=env(t,d,.035,.12)
 elif typ=='pluck':y=np.sin(p)+.35*np.sin(p*2)+.21*np.sin(p*3);e=env(t,d,.002,.06)*np.exp(-t*9)
 else:
  y=(np.sin(p)+.46*np.sin(p*2)+.24*np.sin(p*3)+.12*np.sin(p*4)+.30*np.sin(p*1.006))/2.0;e=env(t,d,.005,.07)*np.exp(-t*1.2)
 return y*e
chords=[[50,57,60,64],[46,53,57,60],[53,60,65,69],[48,55,60,64],[50,57,62,65],[46,53,58,62],[53,60,65,69],[48,55,60,64],[46,53,58,62],[48,55,60,64]]
# A repeated identifiable syncopated hook and a soaring second phrase.
hooks=[[74,77,None,81,79,None,77,74],[72,None,74,77,81,79,None,77],[74,77,None,81,84,None,81,77],[76,None,79,81,79,76,None,74]]
for bar in range(10):
 start=bar*beat*4;c=chords[bar]
 for j,n in enumerate(c):add(start,note(n+12,beat*3.96,'pad'),.058 if bar<2 else .08,[-.65,-.2,.2,.65][j])
 for k in range(4):
  s=start+k*beat;t=np.arange(int(sr*.26))/sr
  kick=np.sin(2*np.pi*(47*t+85*(1-np.exp(-t*32))/32))*np.exp(-t*17)
  add(s,kick,.66 if bar>0 else .5)
  add(s+.02,note(c[0]-12,beat*.86,'bass'),.28)
  if k in (1,3):
   t=np.arange(int(sr*.18))/sr;white=rng.standard_normal(len(t));sn=((white-.60*np.r_[0,white[:-1]])*.44+np.sin(2*np.pi*186*t)*.35)*np.exp(-t*22);add(s,sn,.34,.08)
  for sub in range(4):
   t=np.arange(int(sr*.06))/sr;noise=rng.standard_normal(len(t));hat=(noise-np.r_[0,noise[:-1]])*.3*np.exp(-t*62);add(s+sub*beat/4,hat,.14 if sub%2==0 else .075,(-.55 if sub%2==0 else .55))
  add(s+beat*.5,note(c[(k+1)%4]+24,beat*.46,'pluck'),.09,.62)
 hook=hooks[bar%4]
 for j,n in enumerate(hook):
  if n is None:continue
  d=beat*.43 if j%2 else beat*.65;s=start+j*beat*.5
  add(s,note(n,d),.20 if bar>=2 else .13,-.17)
  add(s+beat*.32,note(n,d*.82),.06,.65)
  if bar>=6:add(s,note(n-12,d,'lead'),.075,.35)
 # rise and whoosh precisely at each new scene.
 if bar%2==1 and bar<9:
  d=beat*1.0;t=np.arange(int(sr*d))/sr;noise=rng.standard_normal(len(t));who=(noise-.7*np.r_[0,noise[:-1]])*.35*(t/d)**2
  add(start+beat*3,who,.20,.1)
  f=247;add(start+beat*3,np.sin(2*np.pi*(f*t+900*t*t))*((t/d)**2),.045,-.3)
 # small impact on each scene downbeat.
 if bar%2==0:
  t=np.arange(int(sr*.42))/sr;noise=rng.standard_normal(len(t));add(start,(noise*.18+np.sin(2*np.pi*(30*t+45*(1-np.exp(-18*t))/18)))*np.exp(-t*11),.13)
# Resolve with a bright major chord and final cymbal decay.
for j,n in enumerate([62,69,74,78,81]):add(dur-.82,note(n,.82,'pad'),.09,-.8+j*.4)
out*=np.minimum(np.arange(N)/(sr*.025),1)[:,None]*np.minimum(np.arange(N)[::-1]/(sr*.23),1)[:,None]
out=np.tanh(1.4*out);out*=.9/max(abs(out).max(),1e-8)
with wave.open('anime-score.wav','wb') as w:w.setparams((2,2,sr,0,'NONE','not compressed'));w.writeframes((out*32767).astype('<i2').tobytes())
