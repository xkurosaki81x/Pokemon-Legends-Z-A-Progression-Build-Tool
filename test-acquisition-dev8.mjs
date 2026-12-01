// Run locally from the dev.7 root after applying this update: node test-acquisition-dev8.mjs [path-to-save]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {records,availableRecords} from './acquisition.mjs';
import {parseSave,sideQuestRecords} from './save-parser.mjs';
import {data} from './game-data.mjs';
const c=(mission,cap,alpha=true)=>({mission,cap,alpha});
const s={party:[],boxes:[],inventory:[],money:50000,sideQuests:{1:255,2:255,3:255,7:0,8:0,9:0,22:0,24:0,27:255}};
const a=(m,cap,save=s,alpha=true)=>availableRecords(c(m,cap,alpha),save);
assert.equal(new Set(records.filter(r=>r.zone).map(r=>r.zone)).size,20);
assert.equal(records.filter(r=>r.encounterKind==='random-alpha-pool').length,67);
assert.equal(records.filter(r=>r.zone===20&&r.encounterKind==='ordinary').length,15);
assert(records.filter(r=>r.status==='reviewed').every(r=>data.has(r.species)&&r.lo>0&&r.hi>=r.lo&&r.mission>0));
assert(a(5,25).some(r=>r.species===246&&r.where.includes('Vert Sector 2')));
assert(!a(4,20).some(r=>r.species===246));
assert(!a(5,25).some(r=>r.sideMission===7||r.sideMission===8));
assert(a(6,25).some(r=>r.sideMission===7));assert(a(6,25).some(r=>r.sideMission===8));
assert(!a(6,25).some(r=>r.sideMission===9));assert(a(17,65).some(r=>r.sideMission===9));
assert(!a(6,25,{...s,sideQuests:{...s.sideQuests,7:255}}).some(r=>r.sideMission===7));
assert(!a(6,25,{...s,sideQuests:{}}).some(r=>r.oneOff));
assert(!a(5,25).some(r=>r.sideMission===1||r.sideMission===2||r.sideMission===3));
assert(a(5,25,{...s,sideQuests:{1:0}},false).some(r=>r.sideMission===1));
assert(!a(5,25,s,false).some(r=>r.alpha));
assert(!a(5,25).some(r=>r.encounterKind==='random-alpha'));
for(const [mission,cap,prior,zones] of [[10,60,40,[7,8,9,10]],[14,65,60,[11,12,13]],[19,70,65,[14,15]],[24,75,70,[16,17]],[30,80,75,[18,19]]]){
 assert(!a(mission,prior).some(r=>zones.includes(r.zone)));assert(zones.every(z=>a(mission,cap).some(r=>r.zone===z)));
}
assert(!a(38,100).some(r=>r.zone===20));assert(a(39,100).some(r=>r.zone===20));
assert(!a(43,100).some(r=>r.dlc));
assert(a(11,60).some(r=>r.species===142&&r.encounterKind==='fossil'));
assert(!a(11,60,{...s,money:49999}).some(r=>r.encounterKind==='fossil'&&r.species===142));
assert(!a(11,60,{...s,sideQuests:{27:0}}).some(r=>r.encounterKind==='fossil'));
assert(!a(5,25).some(r=>r.requiresTM));assert(a(5,25,{...s,inventory:[{tm:4,count:1}]}).some(r=>r.requiresTM===4));
assert.equal(sideQuestRecords(null)[1],null);
if(process.argv[2]){const save=await parseSave(readFileSync(process.argv[2]));assert(save.party.length+save.boxes.length>0);console.log('Read-only save decode:',save.format,'party:',save.party.length,'boxes:',save.boxes.length,'known side quest states:',Object.values(save.sideQuests).filter(v=>v!==null).length);}
console.log('PASS: acquisition gates, levels, profile membership, one-time quests, DLC isolation, fossil affordability and Alpha behavior.');
console.log({records:records.length,reviewed:records.filter(r=>r.status==='reviewed').length,catalogOnly:records.filter(r=>r.status==='catalog-only').length,expired:records.filter(r=>r.status==='expired').length});
