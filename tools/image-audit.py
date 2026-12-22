from pathlib import Path
from lxml import html
from collections import defaultdict,Counter
from PIL import Image,ImageOps
import hashlib,json,numpy as np
from scipy.fft import dctn
from itertools import combinations
dist=Path('dist'); assets=dist/'assets'
exclude={'related','extension-related','bridge-connections','bridge-link','card','guide-links','variant-link','mix-credits','people-world-credit'}
def classes(e):return set(e.get('class','').split())
def record(p):
 doc=html.fromstring(p.read_text())
 rr=[]
 for e in doc.xpath('//main//img[@src]|//main//video[@poster]'):
  aa=list(e.iterancestors())
  if any(a.tag=='template' or (classes(a)&exclude) or a.get('hidden') is not None for a in aa):continue
  if e.get('hidden') is not None:continue
  src=e.get('src') if e.tag=='img' else e.get('poster')
  if not src.startswith('/assets/'):continue
  f=src[8:].split('?')[0]
  role=' / '.join((a.get('class') or a.get('id') or a.tag) for a in aa[:4])
  rr.append({'file':f,'role':role,'alt':e.get('alt') or e.get('aria-label') or '', 'tag':e.tag})
 return rr
pages={p.parent.name:record(p) for p in sorted((dist/'hobbies').glob('*/index.html'))}
def get_hash(f):
 p=assets/f
 if not p.exists():return None,None,None
 try:
  im=Image.open(p).convert('RGB')
  # Universal exact pixel hash (independent of metadata), and two visual hashes.
  ph=dctn(np.asarray(ImageOps.grayscale(im.resize((32,32),Image.Resampling.LANCZOS)),dtype=float))[:8,:8].flatten();mb=np.median(ph[1:]);h=sum(int(v>mb)<<i for i,v in enumerate(ph))
  smaller=ImageOps.grayscale(im.resize((9,8),Image.Resampling.LANCZOS));a=np.asarray(smaller);dh=sum(int(x)<<i for i,x in enumerate((a[:,1:]>a[:,:-1]).flatten()))
  return hashlib.sha256(im.tobytes()).hexdigest(),h,dh
 except:return None,None,None
allfiles=sorted({r['file'] for rows in pages.values() for r in rows}); hashes={f:get_hash(f) for f in allfiles}
within={};similar={};across=defaultdict(set)
for slug,rows in pages.items():
 a=defaultdict(list)
 for r in rows:
  f=r['file'];h=hashes[f][0] or f;a[h].append(r);across[h].add((slug,f))
 same=[v for v in a.values() if len(v)>1]
 if same:within[slug]=same
 near=[]
 for x,y in combinations(rows,2):
  h1,p1,d1=hashes[x['file']];h2,p2,d2=hashes[y['file']]
  if not h1 or h1==h2:continue
  hp=(p1^p2).bit_count();hd=(d1^d2).bit_count()
  if hp<=6 and hd<=8:near.append({'a':x,'b':y,'p':hp,'d':hd})
 if near:similar[slug]=near
cross=[sorted(v) for v in across.values() if len({x[0] for x in v})>1]
print('pages',len(pages),'rows',sum(len(x) for x in pages.values()),'unique assets',len(allfiles),'duplicate themes',len(within),'duplicate occurrences',sum(sum(len(v)-1 for v in x) for x in within.values()),'similar themes',len(similar),'similar pairs',sum(map(len,similar.values())),'cross',len(cross))
for slug,groups in within.items():
 print(slug, ' / '.join(g[0]['file']+' x'+str(len(g))+' ('+'; '.join(r['role'].split(' / ')[1] if ' / ' in r['role'] else r['role'] for r in g)+')' for g in groups))
print('SIMILAR'); 
for slug,ps in similar.items(): print(slug,[(x['a']['file'],x['b']['file'],x['p'],x['d']) for x in ps])
print('CROSS',cross)

en={p.parent.name:record(p) for p in sorted((dist/'en'/'hobbies').glob('*/index.html'))}
mismatches=[slug for slug in pages if Counter(r['file'] for r in pages[slug])!=Counter(r['file'] for r in en.get(slug,[]))]
cross_near=[]
owners=defaultdict(set)
for slug,rows in pages.items():
 for r in rows: owners[r['file']].add(slug)
for f,g in combinations(allfiles,2):
 if owners[f]==owners[g] or owners[f]&owners[g]:continue
 h1,p1,d1=hashes[f]; h2,p2,d2=hashes[g]
 if not h1 or not h2 or h1==h2:continue
 hp=(p1^p2).bit_count();hd=(d1^d2).bit_count()
 if hp<=6 and hd<=8:cross_near.append({'a':f,'b':g,'p':hp,'d':hd,'themes':[sorted(owners[f]),sorted(owners[g])]})
print('language mismatches',mismatches,'cross near',cross_near)
known={'fluorescent-minerals','kintsugi'}
unexpected=[slug for slug in within if slug not in known]
summary={'baseline':{'themes':124,'imagePlacements':755,'uniqueAssets':557,'themesWithRepeats':61,'repeatedPlacements':198},'current':{'themes':len(pages),'englishThemes':len(en),'imagePlacements':sum(len(x) for x in pages.values()),'uniqueAssets':len(allfiles),'repeatedPlacements':sum(sum(len(v)-1 for v in x) for x in within.values()),'unexpectedRepeatThemes':unexpected,'languageMismatches':mismatches,'exactAcross':cross,'nearAcross':cross_near},'intentionalRepeats':{'fluorescent-minerals':'Three aligned fluorescence overlays within one controlled comparison','kintsugi':'One magnifying lens over the actual photograph','insect-macro-photography':'Three deliberately related focus-depth images'},'themes':{slug:{'placements':len(rows),'uniqueFiles':len(set(r['file'] for r in rows)),'files':[r['file'] for r in rows]} for slug,rows in pages.items()},'exactWithin':within,'similarWithin':similar}
Path('docs/image-audit-'+str(len(pages))+'.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
assert len(pages)==len(en) and len(pages)>=124 and not mismatches and not unexpected and not cross
