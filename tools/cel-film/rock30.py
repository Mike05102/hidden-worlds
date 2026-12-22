from scipy.io.wavfile import read, write
import numpy as np
from pathlib import Path
import hashlib, json
base=Path(__file__).parent
src=base.parent/'media'/'anime-rock.wav'
dest=base/'anime-rock-30.wav'
sr,s=read(src)
assert sr==48000 and s.shape==(1920000,2) and s.dtype==np.int16
x=s.astype(np.float64)/32768
# 144 BPM: 4 beats/measure => 80000 samples/measure.
measure=80000
parts=[x[:4*measure].copy(),x[8*measure:12*measure].copy(),x[14*measure:24*measure].copy()]
# Introduce an unobtrusive 3 dB build in the drum/bass interlude.
parts[1]*=10**(np.linspace(-2,1,len(parts[1]))/20)[:,None]
# Symmetric, grid-locked very short raised-cosine ramps at the two internal joins.
# No time contraction or overlapping bars; musical starts stay sample-exact.
n=sr*6//1000
fade=np.sin(np.linspace(0,np.pi/2,n))**2
for i in range(2):
 parts[i][-n:]*=fade[::-1,None]
 parts[i+1][:n]*=fade[:,None]
y=np.concatenate(parts,axis=0)
assert y.shape==(1440000,2)
assert np.max(np.abs(y))<1
write(dest,sr,np.round(y*32768).astype(np.int16))
def db(z):return float(20*np.log10(np.sqrt(np.mean(z**2))+1e-15))
data={'duration_seconds':30,'samples_per_channel':len(y),'sample_rate_hz':sr,'channels':2,'tempo_bpm':144,'bar_samples':measure,'source_spans_seconds':[[0,20/3],[40/3,20],[70/3,40]],'joins_output_seconds':[20/3,40/3],'rms_dbfs_parts':[round(db(t),2) for t in parts],'rms_dbfs_by_bar':[round(db(y[i*measure:(i+1)*measure]),2) for i in range(18)],'peak_dbfs':round(float(20*np.log10(np.max(np.abs(y)))),2),'sha256':hashlib.sha256(dest.read_bytes()).hexdigest()}
(base/'anime-rock-30-audit.json').write_text(json.dumps(data,indent=2))
print(json.dumps(data,indent=2))
