import assert from 'node:assert/strict';
import fs from 'node:fs';
import {records,availableRecords,evolutionRoutes} from './acquisition.mjs';
import {formAvailability,formPortalExamples} from './form-availability.mjs';
import {evolutionItemSources,evolutionItemShops} from './evolution-resources.mjs';
import {hyperspaceSlots} from './encounter-reference.mjs';
import {context} from './checkpoint.mjs';
const empty={party:[],boxes:[],sideQuests:{},inventory:[],money:0,alphaUnlocked:true};
const dlc={...empty,sideQuests:{120:255,188:255}};
const at=(s,m,tier,confirmed=[])=>{const c=context(s,m,'A');return availableRecords({...c,confirmedAcquisitions:confirmed,dlc:{...c.dlc,tier}},s,{development:true});};
for(const p of formPortalExamples){
 assert(hyperspaceSlots.some(r=>r.species===p.species&&r.form===p.form&&!r.alpha&&r.lo<=p.lo&&r.hi>=p.hi));
 const match=r=>r.species===p.species&&r.form===p.form&&r.tier===p.tier&&r.portalType===p.type;
 assert(records.some(match),JSON.stringify(p));assert(at(dlc,43,p.tier).some(match),JSON.stringify(p));assert(!at(dlc,43,p.tier-1).some(match));assert(!at(empty,43,p.tier).some(match));if(p.tier===5)assert(!at({...dlc,sideQuests:{120:255}},43,5).some(match));
}
assert(!records.some(r=>[664,665,666].includes(r.species)&&r.zone&&!r.dlc&&r.status==='reviewed'&&(r.form??0)===0));
assert(records.some(r=>r.species===664&&r.form===6&&r.status==='reviewed'&&!r.dlc));
assert.equal(formAvailability(666,0).category,'past-event-or-transfer');assert.equal(formAvailability(666,19).category,'time-limited-event');assert.equal(formAvailability(999,1).category,'transfer-only-documented');assert(!at(dlc,43,5,[666]).some(r=>r.species===666&&r.form===19));
for(const [form,loc] of [[1,17],[2,94],[3,24],[4,22]]){const match=r=>r.species===669&&r.form===form&&r.locationId===loc;assert(at(empty,7,0).some(match));assert(!at(empty,6,0).some(match));}
for(const [id,form,m] of [[670,5,39],[448,0,39],[707,0,29]]){const match=r=>r.species===id&&(r.form??0)===form&&r.requiresConfirmation;assert(!at(empty,m,0).some(match));assert(at(empty,m,0,[id]).some(match));assert(!at(empty,m-1,0,[id]).some(match));assert(!at({...empty,boxes:[{species:id,form}]},m,0,[id]).some(match));if(id===707)assert(!at(empty,m+1,0,[id]).some(match));}
const items=new Set(evolutionRoutes.filter(r=>[6,8,17,18].includes(r.method)).map(r=>r.arg));assert.equal(items.size,22);assert.equal(evolutionItemSources.length,22);for(const id of items)assert(evolutionItemSources.some(r=>r.id===id));assert.equal(evolutionItemShops.length,12);
const audit=JSON.parse(fs.readFileSync(new URL('./ELIGIBILITY-AUDIT.json',import.meta.url)));assert.equal(audit.curated,records.length);assert.equal(audit.unclassifiedUnreachableFormKeys.length,0);for(const r of audit.unresolvedFormKeys)assert(formAvailability(r.id,r.form));
console.log(`PASS dev.20: ${formPortalExamples.length} form-specific portal examples; tier/DLC/SM188 gates; native Meadow and non-native pattern distinction; four city flower colors; three one-time routes; 22 item source classifications; ${audit.classifiedUnreachableFormKeys} classified unreachable keys.`);
