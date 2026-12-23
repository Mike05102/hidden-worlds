import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
// A small deterministic DOM contract test of the actual production script.
// Full touch browser coverage, where installed, is tools/starter-compare-mobile.py.
class Element {
 constructor(){this.hidden=false;this.children=[];this.dataset={};this.listeners={};this.attrs={};this.nodes={};this.value='all';}
 querySelector(k){return this.nodes[k]??=new Element()}
 querySelectorAll(){return []}
 addEventListener(k,fn){this.listeners[k]=fn}
 setAttribute(k,v){this.attrs[k]=v}
 getAttribute(k){return this.attrs[k]}
 replaceChildren(){this.children=[]}
 append(x){this.children.push(x)}
 cloneNode(){return new Element()}
 scrollIntoView(){this.scrolled=true}
 focus(){}
}
const slugs=['memory-palace','chess','fountain-pen-collecting','moss-terrarium','book-nook','sashiko'];
const cards=slugs.map(s=>{const e=new Element();e.dataset.starterOption=s;return e});
const root=new Element();root.querySelectorAll=k=>k==='[data-starter-option]'?cards:[];
const picks=[slugs.slice(0,3),slugs.slice(3)];const links=picks.map(p=>{const e=new Element();e.hash='#compare='+p.join(',');e.href='https://example.test/start/'+e.hash;return e});
const location={hash:'',pathname:'/start/',origin:'https://example.test'};const window=new Element();
const document={documentElement:{lang:'ja'},querySelector:()=>root,querySelectorAll:()=>links,createElement:()=>new Element(),activeElement:null};
let pushed=0;
vm.runInNewContext(fs.readFileSync('assets/starter-finder.mjs','utf8'),{document,window,location,history:{pushState(_a,_b,href){pushed++;location.hash=new URL(href).hash}},URL,requestAnimationFrame:fn=>fn()});
const panel=root.querySelector('[data-comparison]'),holder=root.querySelector('[data-compare-cards]');const selected=()=>holder.children.map(x=>x.children.at(-1).dataset.removeCompare);
function click(i,mods={}){let prevented=false;links[i].listeners.click({button:0,defaultPrevented:false,...mods,preventDefault(){prevented=true}});return prevented}
assert.equal(click(0),true);assert.deepEqual(selected(),picks[0]);assert.equal(panel.hidden,false);assert.equal(panel.scrolled,true);assert.equal(pushed,1);
cards[1].querySelector('[data-compare-toggle]').listeners.click();assert.deepEqual(selected(),[slugs[0],slugs[2]]);assert.equal(click(0),true);assert.deepEqual(selected(),picks[0]);assert.equal(pushed,1);
assert.equal(click(1,{ctrlKey:true}),false);assert.deepEqual(selected(),picks[0]);assert.equal(click(1),true);assert.deepEqual(selected(),picks[1]);assert.equal(pushed,2);
location.hash=links[0].hash;window.listeners.hashchange();assert.deepEqual(selected(),picks[0]);
console.log('PASS: production shortlist links open comparison, restore a partially altered same-hash selection, preserve modified-click navigation, replace choices, and restore choices on hash history.');
