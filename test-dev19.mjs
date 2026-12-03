import assert from 'node:assert/strict';
import {evolutionVariants} from './evolution-engine.mjs';
import {evolutionItemShop,evolutionItemShops} from './evolution-resources.mjs';
import {portalExamples} from './portal-reference.mjs';
import {records,availableRecords,hyperspaceTierExamples} from './acquisition.mjs';
import {hyperspaceSlots} from './encounter-reference.mjs';
import {context} from './checkpoint.mjs';
import {assignItems} from './held-items.mjs';
import {evolutionRoutes} from './evolution-reference.mjs';
const empty={party:[],boxes:[],inventory:[],money:0,sideQuests:{},alphaUnlocked:true};
const ctx=(mission,tradeConfirmed=false)=>({...context(empty,mission,'A'),tradeConfirmed});
const variants=(species,mission,save=empty,trade=false,effort=true,form=0)=>evolutionVariants({species,form,level:60,gender:0,owned:true,moves:[]},60,ctx(mission,trade),save,false,effort);
const has=(v,id)=>v.some(x=>x.id===id);
assert(!has(variants(93,7),94));assert(!has(variants(93,3,empty,true),94));assert(!has(variants(93,7,empty,true,false),94));assert(has(variants(93,7,empty,true),94));
assert(variants(93,7,empty,true).find(x=>x.id===94).steps.join(' ').includes('trade back'));
const bag={...empty,inventory:[{id:233,count:1}]};assert(!has(variants(123,7,bag,false),212));assert(!has(variants(123,7,empty,true),212));assert(!has(variants(123,7,bag,true,false),212));assert.deepEqual(variants(123,7,bag,true).find(x=>x.id===212).resources,[233]);
assert(!has(variants(123,38,{...empty,money:4980},true),212));assert(!has(variants(123,39,{...empty,money:4979},true),212));const purchased=variants(123,39,{...empty,money:4980},true).find(x=>x.id===212);assert.equal(purchased.cash,4980);assert.deepEqual(purchased.resources,[]);assert(purchased.steps.join(' ').includes('Racine Construction'));
assert.equal(evolutionItemShops.length,12);assert(!evolutionItemShop(647,ctx(43)));assert(!evolutionItemShop(646,ctx(43)));assert(!evolutionItemShop(82,ctx(10)));assert.equal(evolutionItemShop(82,ctx(11)).cost,3000);assert(!evolutionItemShop(109,ctx(39)));assert.equal(evolutionItemShop(109,ctx(40)).cost,3000);
assert(!has(variants(137,43,{...empty,inventory:[{id:252,count:1}]},true),474));assert(has(variants(137,43,{...empty,inventory:[{id:252,count:1},{id:324,count:1}]},true),474));
const m={id:212,types:['Steel'],chosen:[{type:'Steel',quality:70}],resources:[233]};assert.equal(assignItems([m],bag,ctx(7),false)[0].itemId,0);assert.equal(assignItems([m],{...bag,inventory:[{id:233,count:2}]},ctx(7),false)[0].itemId,233);
const dlc={...empty,sideQuests:{120:255}};const portalCtx=(tier,save=dlc)=>({...context(save,43,'A'),dlc:{...context(save,43,'A').dlc,tier}});
for(const p of portalExamples){assert(hyperspaceSlots.some(r=>r.species===p.species&&r.form===p.form&&!r.alpha&&r.lo===p.lo&&r.hi===p.hi));const match=r=>r.species===p.species&&r.tier===p.tier&&r.portalPool===p.pool&&r.portalType===p.type;assert(records.some(match));assert(availableRecords(portalCtx(p.tier),dlc,{development:true}).some(match));assert(!availableRecords(portalCtx(p.tier-1),dlc,{development:true}).some(match));assert(!availableRecords(portalCtx(p.tier,empty),empty,{development:true}).some(match));}
const byLoc=(m,id,loc)=>availableRecords(ctx(m),empty,{development:true}).some(r=>r.species===id&&r.locationId===loc);
for(const loc of [41,64]){assert(!byLoc(5,133,loc));assert(byLoc(6,133,loc));}
const mareep={...empty,sideQuests:{17:1}};const shiny=(m,s)=>availableRecords(context(s,m,'A'),s,{development:true}).some(r=>r.species===179&&r.sideMission===17);assert(!shiny(8,mareep));assert(shiny(9,mareep));assert(!shiny(9,{...mareep,sideQuests:{17:255}}));
const absol=(m,confirmed)=>availableRecords({...ctx(m),confirmedAcquisitions:confirmed?[359]:[]},empty,{development:true}).some(r=>r.species===359&&r.where.startsWith('Story'));assert(!absol(8,true));assert(!absol(9,false));assert(absol(9,true));assert(!absol(10,true));
assert(variants(133,7).find(x=>x.id===196).steps.join(' ').includes('remove any Fairy-type move'));
assert.equal(evolutionRoutes.length,242);console.log(`PASS dev.19: trade confirmation and effort-only restriction, trade-back instructions, cash/item gates, chained trades, consumed held-item exclusion; early Eevee and one-time MM9/SM17 gates; Eevee move priority; ${portalExamples.length} exact portal examples with slot/tier/DLC checks.`);
