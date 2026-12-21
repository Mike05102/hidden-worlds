export const P=(file,width,height,author,license,licenseUrl,sourceUrl,alt)=>({file:file+'.webp',width,height,author,license,licenseUrl,sourceUrl,alt});
export const W=(file,width,height,author,ver,filename,alt)=>P(file,width,height,author,'CC BY-SA '+ver,'https://creativecommons.org/licenses/by-sa/'+ver+'/','https://commons.wikimedia.org/wiki/File:'+filename,alt);
export const scene=(id,label,title,copy,photo)=>({id,label,title,copy,photo});
export const reveal=(s,label,note)=>({...s,reveal:[label,note]});
