"""Original instrumental music with a real change of arrangement, melody, and dynamics.
Two edits: 14 bars for PEOPLE, 10 bars for WORLD JUMP. No samples or copied melody.
"""
import numpy as np, wave,sys
from pathlib import Path
from scipy.signal import lfilter
SR=44100; BPM=144; BEAT=60/BPM
CHORDS={'F#m':[42,54,57,61,64],'D':[38,50,54,57,61],'A':[45,57,61,64,69],'E':[40,52,56,59,64],'Bm':[47,59,62,66,69],'Esus':[40,52,57,59,64]}
def hz(n):return 440*2**((n-69)/12)
def time(d):return np.arange(int(SR*d))/SR
def envelope(t,d,a=.008,r=.08):return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,(d-t)/r))
def note(n,d,kind,rng,detune=0):
 t=time(d);f=hz(n+detune/100);ph=2*np.pi*f*t
 if kind=='piano':
  y=np.zeros_like(t)
  for k,a in enumerate([1,.43,.21,.10,.065,.035],1):
   freq=k*np.sqrt(1+.00025*k*k)
   y+=a*(np.sin(ph*freq)+.45*np.sin(ph*freq*1.0017))*np.exp(-t*(2.8+k*.65))
  y=y*.57+(.045*rng.standard_normal(len(t))*np.exp(-t*100))
  return y*envelope(t,d,.0015,.075)
 if kind=='bass':
  y=np.sin(ph)+.38*np.sin(2*ph)+.17*np.sin(3*ph)+.06*np.sin(4*ph)
  return y*.66*envelope(t,d,.005,.05)*(.55+.45*(1-np.exp(-t*15)))
 if kind=='strings':
  y=np.zeros_like(t)
  for j in range(1,11):y+=(np.sin(ph*j)+.33*np.sin(ph*j*1.003))/j**1.35
  return y*.52*envelope(t,d,.07,.15)*(1+.06*np.sin(t*34))
 if kind=='brass':
  phi=ph+.12*np.sin(2*np.pi*5*t)
  y=sum(np.sin(phi*k)/k**1.12 for k in range(1,13))
  return y*.65*envelope(t,d,.013,.065)*(1-.22*np.exp(-t*12))
 if kind=='lead':
  # Bright, vocal-like lead: stacked band-limited oscillators, moderate vibrato.
  phi=ph+.12*np.sin(2*np.pi*5.3*t)*(1-np.exp(-t*7));y=np.zeros_like(t)
  for k in range(1,10):
   a=(1/k**1.25)*(1+.75*np.exp(-((f*k-1100)/450)**2))
   y+=a*np.sin(phi*k)
  return y*.68*envelope(t,d,.014,.065)*(1-.14*np.exp(-t*9))
 return (np.sin(ph)+.22*np.sin(2*ph)+.09*np.sin(3*ph))*envelope(t,d,.003,.05)*np.exp(-t*7)
def make(bars,path):
 N=round(SR*BEAT*bars*4);mix=np.zeros((N,2));music=np.zeros((N,2));rng=np.random.default_rng(20261222+bars)
 def add(arr,s,y,vol=1,pan=0):
  i=round(s*SR)
  if i>=N:return
  if i<0:y=y[-i:];i=0
  y=y[:N-i]*vol
  arr[i:i+len(y),0]+=y*np.sqrt((1-pan)/2);arr[i:i+len(y),1]+=y*np.sqrt((1+pan)/2)
 def inst(s,n,d,kind,vol,pan=0,detune=0,echo=0):
  y=note(n,d,kind,rng,detune);add(music,s,y,vol,pan)
  if echo:
   add(music,s+BEAT*.75,y,vol*echo,-pan if pan else .7);add(music,s+BEAT*1.5,y,vol*echo*.40,pan if pan else -.6)
 def kick(s,vol=.65):
  t=time(.37);x=np.sin(2*np.pi*(44*t+103*(1-np.exp(-t*42))/42))*np.exp(-t*13)
  x+=.11*rng.standard_normal(len(t))*np.exp(-t*220)
  add(mix,s,x,vol)
 def clap(s,vol=.30):
  t=time(.23);n=rng.standard_normal(len(t));f=lfilter([.37,-.37],[1,-.58],n);e=np.exp(-t*21)*(1+.65*np.exp(-((t-.022)/.008)**2)+.38*np.exp(-((t-.041)/.008)**2));y=f*e+.17*np.sin(2*np.pi*190*t)*np.exp(-t*30);add(mix,s,y,vol,.05)
  add(mix,s+.011,y,vol*.21,-.82);add(mix,s+.019,y,vol*.19,.80)
 def hat(s,vol=.10,pan=.35,op=False):
  t=time(.24 if op else .065);n=rng.standard_normal(len(t));x=lfilter([.25,-.50,.25],[1,-.12],n);add(mix,s,x*np.exp(-t*(20 if op else 75)),vol,pan)
 def crash(s,vol=.15):
  t=time(1.1);n=rng.standard_normal(len(t));y=lfilter([.2,-.4,.2],[1,-.24],n)*np.exp(-t*3.5);add(mix,s,y,vol,-.3);add(mix,s+.018,y,vol*.45,.65)
 def tom(s,n,vol):
  t=time(.22);x=np.sin(2*np.pi*(n*t+35*(1-np.exp(-t*20))/20))*np.exp(-t*15);add(mix,s,x,vol,-.2)
 def riser(s,d,vol=.16):
  t=time(d);n=rng.standard_normal(len(t));y=lfilter([.3,-.3],[1,-.55],n)*(t/d)**2;add(mix,s,y,vol,-.08)
  y=np.sin(2*np.pi*(186*t+850*t*t/d))*((t/d)**3);add(mix,s,y,vol*.12,.6)
 # Four-note identity grows into the chorus. Distinct quiet/build/drop sections.
 drop=4 if bars==10 else 6; sequence=(['F#m','D','A','Esus'] if bars==10 else ['F#m','D','A','E','Bm','Esus'])+['A','E','F#m','D','A','E','D','A'][:bars-drop]
 quiet_notes=[[73,76,78,81],[69,73,78,76],[73,76,81,83],[71,76,80,83],[74,78,81,86],[76,80,83,85]]
 # each tuple is an offset in beats, note, duration in beats; a melodic hook,
 # with upward answer, wider leap, suspension and cadence (not an arpeggio loop).
 hook=[
 [(0,76,.44),(.5,78,.44),(1,81,.85),(2,85,.72),(2.75,83,.24),(3,81,.9)],
 [(0,80,.67),(.75,81,.22),(1,83,1.25),(2.5,81,.42),(3,76,.82)],
 [(0,78,.42),(.5,81,.42),(1,85,.86),(2,88,1.28),(3.5,85,.40)],
 [(0,86,.62),(.75,85,.24),(1,81,.85),(2,78,.72),(3,76,.91)],
 [(0,76,.44),(.5,78,.44),(1,81,.85),(2,85,.72),(2.75,88,.24),(3,90,.9)],
 [(0,88,.75),(1,85,.72),(2,83,.55),(2.75,81,.25),(3,83,.8)],
 [(0,81,.42),(.5,83,.42),(1,86,1.3),(2.5,85,.40),(3,81,.75)],
 [(0,76,.4),(.5,78,.4),(1,81,2.75)]
 ]
 for b in range(bars):
  s=b*4*BEAT;c=CHORDS[sequence[b]];final=b==bars-1
  if b<drop:
   # Piano-led introduction, then an ascending pre-chorus and mounting rolls.
   for j,n in enumerate([c[1],c[2],c[3],c[4],c[2],c[3],c[4],c[2]]):
    inst(s+j*BEAT*.5,n+12,BEAT*1.2,'piano',.14+min(b,2)*.025,(-.48 if j%2 else .45),echo=.13)
   for j,n in enumerate(quiet_notes[b%len(quiet_notes)]):
    inst(s+j*BEAT,n,BEAT*.92,'piano',.19+min(b,3)*.02,.02,echo=.18)
   if b>=1:
    for j,n in enumerate(c[1:]):inst(s,n,BEAT*3.96,'strings',.025+.014*b,(-.8+j*.5))
   if b>=2:
    for k in [0,2]:kick(s+k*BEAT,.27+.05*b);inst(s+k*BEAT,c[0]-12,BEAT*1.7,'bass',.13,.0)
    for k in [1,3]:clap(s+k*BEAT,.13+.025*b)
    for k in range(8):hat(s+k*BEAT*.5,.075,(-.45 if k%2 else .5))
   if b==drop-2:riser(s+BEAT*2,BEAT*2,.09)
   if b==drop-1:
    for k in range(12):
     if k<10:clap(s+BEAT*(.5+k*.30),.10+.013*k)
    riser(s,BEAT*3.5,.18)
    # deliberate half-beat vacuum just before the downbeat
    tom(s+BEAT*3.30,110,.18)
   continue
  j=b-drop
  # Chorus: bright major tonality, open bass, stereo brass accents and a soaring lead.
  # A short fourth-bar variation briefly removes the kick; the last phrase resolves.
  for a,n in enumerate(c[1:]):
   inst(s,n+12,BEAT*(3.9 if not final else 3.6),'strings',.102 if not final else .078,-.8+a*.52)
   for bt,d in [(0,.36),(1.5,.28),(2.5,.42)]:
    if not final:inst(s+bt*BEAT,n+12,d*BEAT,'brass',.046,-.7+a*.45,detune=-2,echo=.08)
  for k in ([0,1.5,2.5,3.5] if j%4==3 else [0,.99,2,3]):
   if final and k>2:continue
   kick(s+k*BEAT,.63 if j else .71)
  for k in [1,3]:
   if not(final and k==3):clap(s+k*BEAT,.38)
  for k in range(16):
   if final and k>=12:continue
   hat(s+k*.25*BEAT,.13 if k%2==0 else .065,(-.65 if k%2 else .52),k%4==2)
  for k in range(8):
   n=c[0]-12 if k in (0,1,4,5) else (c[0] if k in (2,6) else c[0]-5)
   if final and k>5:continue
   inst(s+k*BEAT*.5,n,BEAT*.44,'bass',.27)
  # Use cadence phrase in last bar. On second chorus half, lift the melody.
  motif=hook[-1] if final else hook[j%7]
  for bt,n,d in motif:
   inst(s+bt*BEAT,n,d*BEAT,'lead',.31,0,echo=.19)
   inst(s+bt*BEAT,n-12,d*BEAT,'brass',.10,-.30,detune=-4)
   inst(s+bt*BEAT,n,d*BEAT,'lead',.075,.58,detune=5)
   if j>=2 and not final:inst(s+bt*BEAT,n-5,d*BEAT,'lead',.08,-.6,detune=-6)
  if j in (0,4):crash(s,.22)
  if j==3 and not final:riser(s+BEAT*2.75,BEAT*1.2,.12)
  if final:
   for a,n in enumerate([57,61,64,69,73]):inst(s+BEAT*.85,n+12,BEAT*3.0,'piano',.16,-.7+a*.35,echo=.09)
   crash(s+BEAT*1.0,.10)
 # Add stereo width and mild ducking around chorus kick positions for a pronounced dance pulse.
 t=np.arange(N)/SR;phase=(t/BEAT)%1;duck=.76+.24*(1-np.exp(-phase*11))
 drop_i=round(drop*4*BEAT*SR);music[drop_i:]*=duck[drop_i:,None]
 mix+=music
 # A gentle mix bus limiter; no aggressive flattening of the quiet section.
 mix=np.tanh(mix*.9);fade=np.minimum(t/.04,1)*np.minimum(np.arange(N)[::-1]/(SR*.20),1);mix*=fade[:,None]
 mix*=.9/max(np.max(np.abs(mix)),1e-8)
 with wave.open(str(path),'wb') as w:w.setparams((2,2,SR,0,'NONE','not compressed'));w.writeframes((mix*32767).astype('<i2').tobytes())
 for i in range(0,bars,2):
  y=mix[round(i*4*BEAT*SR):round(min(i+2,bars)*4*BEAT*SR)]
  print(path,i,'RMS dB',round(20*np.log10(np.sqrt(np.mean(y*y))),1))
if __name__=='__main__':
 make(10,Path('anime-score-v2.wav'));make(14,Path('people-score.wav'))
