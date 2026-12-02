import assert from 'node:assert/strict';
import {records,availableRecords,baseDex,dlcDex,referenceSlots,evolutionRoutes} from './acquisition.mjs';
import {context} from './checkpoint.mjs';
import {profileFor} from './form-reference.mjs';
const empty={party:[],boxes:[],sideQuests:{},inventory:[],money:0,alphaUnlocked:true};
const at=(m,s=empty,rank='A')=>availableRecords(context(s,m,rank),s,{development:true});
const has=(m,id,loc,s=empty)=>at(m,s).some(r=>r.species===id&&r.locationId===loc);
for(const id of [280,447,246]){assert(at(7).some(r=>r.species===id&&!r.zone&&!r.dlc));assert(!at(4).some(r=>r.species===id&&!r.zone));}
for(const id of [511,513,515]){assert(!has(5,id,15));assert(has(6,id,15));assert(has(7,id,87));}
assert(has(7,701,54));assert(has(7,704,31));assert(at(7).find(r=>r.species===704&&r.locationId===31).condition.includes('Rain'));
assert(!has(16,173,73));assert(has(17,173,73));assert(has(17,682,77));assert(has(17,684,77));
const quests={...empty,sideQuests:{21:0,27:0,39:0,72:0,108:0},boxes:[{species:79,form:0},{species:26,form:0}]};
const quest=(m,id,sm,s=quests)=>at(m,s).find(r=>r.species===id&&r.sideMission===sm);
assert(!quest(8,665,21));assert.equal(quest(9,665,21).form,8);assert(!quest(9,665,21,{...quests,sideQuests:{21:255}}));
assert(!quest(14,79,39));assert.equal(quest(15,79,39).form,1);assert(!quest(15,79,39,{...quests,boxes:[{species:79,form:1}]}));
assert(!quest(20,618,72));assert.equal(quest(21,618,72).form,1);assert.equal(quest(39,26,108).form,1);
for(const id of [696,698]){assert.equal(quest(11,id,27).exclusive,'first-fossil');assert(!quest(11,id,27,{...quests,sideQuests:{27:255}}));}
assert(!at(16).some(r=>r.alpha&&!r.zone&&r.species===14));assert(at(17).some(r=>r.alpha&&!r.zone&&r.species===14&&r.encounterKind==='fixed-alpha'));
assert(!at(17,{...empty,alphaUnlocked:false}).some(r=>r.alpha&&!r.zone&&r.species===14));
assert(!at(43).some(r=>r.dlc));const dlc={...empty,sideQuests:{120:255,167:1},boxes:[{species:137,form:0}]};assert(at(43,dlc).some(r=>r.species===233&&r.sideMission===167&&r.tradeFor===137));assert(!at(43,{...dlc,boxes:[]}).some(r=>r.species===233&&r.sideMission===167));assert(!at(43,{...dlc,sideQuests:{120:255,167:255}}).some(r=>r.species===233&&r.sideMission===167));
assert(records.some(r=>r.species===233&&r.encounterKind==='hyperspace'&&!r.oneOff&&!r.sideMission));
assert(records.filter(r=>r.status==='reviewed').every(r=>r.source&&r.mission!=null&&r.lo>0&&r.hi>=r.lo&&profileFor(r.species,r.form??0)));
const covered=new Set([...records.map(r=>r.species),...referenceSlots.map(r=>r.species),...evolutionRoutes.map(r=>r.to)]);assert([...baseDex,...dlcDex].every(id=>covered.has(id)));assert.equal(referenceSlots.length,2369);
console.log('PASS dev.17: early city gates, weather, conservative rooftop gates, regional form trade requirements, first fossil exclusivity, completed quest exclusions, fixed Alpha gate, DLC trade/portal separation, profile and catalog coverage.');
