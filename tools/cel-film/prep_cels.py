from pathlib import Path
from PIL import Image,ImageOps,ImageDraw
import numpy as np
from scipy import ndimage as ndi
D=Path(__file__).parent
out=D/'cels';out.mkdir(exist_ok=True)
for name,short in [('explorer-run','hero'),('artist-brush','artist'),('athlete-leap','athlete')]:
 im=Image.open(D/(name+'.png')).convert('RGB')
 for i in range(12):
  c,r=i%4,i//4
  a=np.asarray(im.crop((round(c*im.width/4),round(r*im.height/3),round((c+1)*im.width/4),round((r+1)*im.height/3)))).astype(float)
  key=np.median(np.concatenate([a[:4].reshape(-1,3),a[-4:].reshape(-1,3),a[:,:4].reshape(-1,3),a[:,-4:].reshape(-1,3)]),axis=0)
  diff=np.linalg.norm(a-key,axis=2)
  mask=diff>24
  # Largest object component with additional connected details, remove stray grey JPEG noise.
  lab,n=ndi.label(ndi.binary_closing(mask,iterations=1))
  counts=np.bincount(lab.ravel());counts[0]=0
  keep=lab==counts.argmax()
  keep=ndi.binary_dilation(keep,iterations=2)
  alpha=np.clip((diff-8)/22,0,1)*keep
  # Decontaminate edges against the sheet's pale background for compositing.
  rgb=np.clip((a-(1-alpha[:,:,None])*key)/np.maximum(alpha[:,:,None],.05),0,255)
  rgba=np.dstack([rgb,np.round(alpha*255)]).astype(np.uint8)
  Image.fromarray(rgba).save(out/f'{short}-{i:02d}.png')
for source,labels in [('forest-track',('forest','track')),('ink-crystal',('ink','crystal'))]:
 im=Image.open(D/(source+'.png')).convert('RGB');h=im.height//2
 im.crop((0,0,im.width,h-1)).save(out/(labels[0]+'.png'))
 im.crop((0,h+1,im.width,im.height)).save(out/(labels[1]+'.png'))
im=Image.open(D/'cafe-opening.png').convert('RGB')
for i in range(4):
 c,r=i%2,i//2; im.crop((c*im.width//2,r*im.height//2,(c+1)*im.width//2,(r+1)*im.height//2)).save(out/f'cafe-{i}.png')
# contact sheet over a saturated background, previews only
sheet=Image.new('RGB',(1152,768),'#eae1cf')
for ri,short in enumerate(('hero','artist','athlete')):
 for i in range(12):
  p=Image.open(out/f'{short}-{i:02d}.png');p.thumbnail((96,240));col=i%12; x=col*96; y=ri*256
  ImageDraw.Draw(sheet).rectangle((x,y,x+95,y+255),fill=['#306a4a','#8c6d4d','#278a9c'][ri]);sheet.paste(p,(x,y+(256-p.height)//2),p)
sheet.save(D/'cel-contact.jpg',quality=93)
