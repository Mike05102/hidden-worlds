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
  columnTopics[slug]={label:slug.toUpperCase().replaceAll('-',' '),anchor:slug==='macrame'?'macrame-field-notes':slug+'-reading',short:['関連コラム','Field notes'],articles};
 }
}
addColumns(extraColumns);

import {paperColumns} from "./field-notes/paper-and-patterns.mjs";
addColumns(paperColumns);

import {textileColumns} from "./field-notes/textiles.mjs";
addColumns(textileColumns);

import {objectColumns} from "./field-notes/objects-and-optics.mjs";
addColumns(objectColumns);

import {potential} from './potential.mjs';
for(const t of potential){
 const articles=Object.fromEntries(t.guides.map((g,i)=>[g.slug,{
 title:g.title,heading:g.title,link:g.title,lead:g.intro,
 photo:t.images[(i+1)%t.images.length].file.replace(/\.webp$/,''),
 alt:t.images[(i+1)%t.images.length].alt,
 sections:g.sections.map(s=>[s.heading,s.body]),sources:g.sources.map(s=>[s.name,s.url]),
 cta:['展示を見る・道具を選ぶ','See the exhibit and choose tools','#gear']
 }]));
 columnTopics[t.slug]={label:t.slug.toUpperCase().replaceAll('-',' '),anchor:t.slug+'-reading',short:['関連コラム','Field notes'],articles};
}

// Practical, source-backed clusters for expansion exhibits.
import {readFileSync} from 'node:fs';
export const expansionGuideTopics=JSON.parse(readFileSync(new URL('./field-notes/next-seo-guides.json',import.meta.url),'utf8'));
for(const [slug,guides] of Object.entries(expansionGuideTopics)){
 const articles=Object.fromEntries(guides.map(g=>[g.slug,{title:g.title,heading:g.title,link:g.title,lead:g.intro,photo:g.photo,alt:g.alt,photoCredit:g.photoCredit,sections:g.sections.map(s=>[s.heading,s.body]),sources:g.sources.map(s=>[s.name,s.url]),cta:['展示を体験する・道具を選ぶ','Explore the exhibit and choose gear','#gear']} ]));
 if(Object.hasOwn(columnTopics,slug))throw Error('Duplicate expanded guide '+slug);
 columnTopics[slug]={label:slug.toUpperCase().replaceAll('-',' '),anchor:slug==='macrame'?'macrame-field-notes':slug+'-reading',short:['関連コラム','Field notes'],articles};
}

// Enrich established purchase-intent and science guides without creating duplicate URLs.
import {upgradeRevenueIntent} from './field-notes/revenue-intent.mjs';
upgradeRevenueIntent(columnTopics);

// Purchase decisions on established beginner guide URLs, with source-backed examples.
import {upgradeBeginnerBuying} from './field-notes/beginner-buying.mjs';
upgradeBeginnerBuying(columnTopics);

// First-session decisions for existing outdoor and active purchase guides.
import {upgradeActiveBuying} from './field-notes/active-buying.mjs';
upgradeActiveBuying(columnTopics);

// Six source-backed first-experience decisions on existing guide routes.
import {upgradeFirstExperience} from './field-notes/first-experience.mjs';
upgradeFirstExperience(columnTopics);

// Another cohort of established practical decision guides; no extra routes.
import {upgradeCreativeFirstPurchase} from './field-notes/creative-first-purchase.mjs';
upgradeCreativeFirstPurchase(columnTopics);

// Nine decision-focused equipment guides on canonical beginner URLs.
import {upgradeEquipmentDecisions} from './field-notes/equipment-decisions.mjs';
upgradeEquipmentDecisions(columnTopics);

// Eight practical existing guides, including source-backed safety criteria.
import {upgradePracticalChoice} from './field-notes/practical-choice.mjs';
upgradePracticalChoice(columnTopics);

// Existing hands-on beginner project guides, without new URLs.
import {upgradeMakeAndLearn} from './field-notes/make-and-learn.mjs';
upgradeMakeAndLearn(columnTopics);

// Existing observational comparisons and safe repeatable experiences.
import {upgradeCompareObserve} from './field-notes/compare-and-observe.mjs';
upgradeCompareObserve(columnTopics);

// Existing sport observation, craft comparison and plant display guides.
import {upgradeSeeChoose} from './field-notes/see-and-choose.mjs';
upgradeSeeChoose(columnTopics);

// Existing project and observation guides with source-backed comparisons.
import {upgradeCompareDetails} from './field-notes/compare-details.mjs';
upgradeCompareDetails(columnTopics);

// Practical failure diagnosis and observational techniques.
import {upgradeFirstFixes} from './field-notes/first-fixes.mjs';
upgradeFirstFixes(columnTopics);

// Foundational comparisons and first-project material choices.
import {upgradeCorePrinciples} from './field-notes/core-principles.mjs';
upgradeCorePrinciples(columnTopics);

// Practical craft adjustments and appropriate event choice.
import {upgradeCraftAdjustments} from './field-notes/craft-adjustments.mjs';
upgradeCraftAdjustments(columnTopics);

// Established comparison and safety guides.
import {upgradeSelectCare} from './field-notes/select-with-care.mjs';
upgradeSelectCare(columnTopics);

// Documented cultural observation and practical craft guides.
import {upgradeReadingObjects} from './field-notes/reading-objects.mjs';
upgradeReadingObjects(columnTopics);

// Structural comparisons and documented cultural context.
import {upgradeStructureCulture} from './field-notes/structure-and-culture.mjs';
upgradeStructureCulture(columnTopics);

// Spectator literacy and documented cultural observations.
import {upgradeObserveRecord} from './field-notes/observe-and-record.mjs';
upgradeObserveRecord(columnTopics);

// Cultural history, spectator reading and conservative safety information.
import {upgradeCultureSafety} from './field-notes/culture-and-safety.mjs';
upgradeCultureSafety(columnTopics);

// Reading official competition records and safe conceptual comparisons.
import {upgradeReadingCompetition} from './field-notes/reading-competition.mjs';
upgradeReadingCompetition(columnTopics);
