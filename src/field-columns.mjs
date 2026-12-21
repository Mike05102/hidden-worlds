import {mossColumns} from './moss-columns.mjs';
import {bookNookColumns,cyanotypeColumns} from './column-expansion.mjs';
import {extraColumns} from './field-notes/materials-and-movement.mjs';

export const columnTopics={
 'moss-terrarium':{
  label:'MOSS',anchor:'moss-reading',heading:['苔のある暮らしを、もう少し深く','A closer look at life with moss'],
  short:['苔のコラム','Moss field notes'],articles:mossColumns
 },
 'cyanotype':{
  label:'CYANOTYPE',anchor:'cyanotype-reading',heading:['青写真を、もう少し深く','A closer look at cyanotype'],
  short:['青写真のコラム','Cyanotype field notes'],articles:cyanotypeColumns
 },
 'book-nook':{
  label:'BOOK NOOK',anchor:'book-nook-reading',heading:['本棚の小さな世界を、もう少し深く','A closer look at book nooks'],
  short:['ブックヌックのコラム','Book nook field notes'],articles:bookNookColumns
 }
};

function addColumns(group){
 for(const [slug,articles] of Object.entries(group)){
  if(Object.hasOwn(columnTopics,slug))throw Error('Duplicate field notes for '+slug);
  columnTopics[slug]={label:slug.toUpperCase().replaceAll('-',' '),anchor:slug+'-reading',short:['関連コラム','Field notes'],articles};
 }
}
addColumns(extraColumns);

import {paperColumns} from "./field-notes/paper-and-patterns.mjs";
addColumns(paperColumns);

import {textileColumns} from "./field-notes/textiles.mjs";
addColumns(textileColumns);

import {objectColumns} from "./field-notes/objects-and-optics.mjs";
addColumns(objectColumns);
