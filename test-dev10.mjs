import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {data} from './game-data.mjs';
import {formData,profileFor} from './form-reference.mjs';
import {baseDex,dlcDex,baseSlots,hyperspaceSlots,referenceSlots,zoneLocations} from './encounter-reference.mjs';
import {records,acquisitionCatalog,availableRecords,evolutionRoutes} from './acquisition.mjs';
import {parseSave} from './save-parser.mjs';
import {context,rankForMission,rankCaps} from './checkpoint.mjs';
import {optimize,inspectCandidates} from './optimizer.mjs';
import {species} from './names.mjs';
assert.equal(data.size,364);assert.equal(baseDex.length,232);assert.equal(dlcDex.length,132);assert.equal(new Set([...baseDex,...dlcDex]).size,364);assert([...baseDex,...dlcDex].every(x=>data.has(x)&&species[x]));
assert.equal(baseSlots.length,1121);assert.equal(hyperspaceSlots.length,1248);assert.equal(zoneLocations.length,20);assert.equal(new Set(baseSlots.map(r=>r.locationId)).size,99);assert(referenceSlots.every(r=>profileFor(r.species,r.form)&&r.lo>0&&r.hi>=r.lo&&r.hi<=100&&r.status==='catalog-only'));
assert.equal(formData.size,127);assert.equal(evolutionRoutes.length,242);assert(evolutionRoutes.every(e=>data.has(e.from)&&data.has(e.to)));
const reachable=new Set(acquisitionCatalog.filter(x=>x.status!=='expired').map(x=>x.species));for(let i=0;i<8;i++)for(const e of evolutionRoutes)if(reachable.has(e.from))reachable.add(e.to);assert([...data.keys()].every(x=>reachable.has(x)));
assert.equal(records.filter(r=>r.reason==='Prior guide row conflicts with PKHeX encounter slots').length,8);
assert(records.filter(r=>r.status==='reviewed').every(r=>profileFor(r.species,r.form??0)&&r.mission>0&&r.lo>0&&r.hi>=r.lo));
const fixture={party:[],boxes:[],inventory:[],research:{level:7,claimed:6},money:100000,sideQuests:{1:255,27:255}};const c=(mission,cap)=>({mission,cap,alpha:true,rank:rankForMission(mission)});
assert(!availableRecords(c(5,25),fixture).some(r=>r.species===147));assert(availableRecords(c(7,35),fixture).some(r=>r.species===147&&r.lo===28&&r.hi===29));
assert(availableRecords(c(5,25),fixture).some(r=>r.species===568&&r.where.includes('Bleu Sector 3')));assert(!availableRecords(c(19,70),fixture).some(r=>r.locationId===235));assert(availableRecords(c(20,70),fixture).some(r=>r.species===690&&r.locationId===235));assert(!availableRecords(c(35,100),fixture).some(r=>r.locationId===234));assert(availableRecords(c(36,100),fixture).some(r=>r.species===374&&r.locationId===234));assert(availableRecords(c(11,60),fixture).some(r=>r.species===696&&r.encounterKind==='fossil'));assert(!availableRecords(c(43,100),fixture).some(r=>r.dlc));assert(availableRecords(c(43,100),fixture).every(r=>r.status==='reviewed'));
const files=process.argv.slice(2);let save=fixture;if(files.length){save=await parseSave(readFileSync(files[0]));assert(save.party.length>0);console.log(`Latest save decoded: ${save.party.length} party + ${save.boxes.length} boxed; automatic mission ${context(save,null).mission??'unknown'}.`)}
for(const mission of [1,3,5,7,10,14,19,20,24,30,36,37,39,42,43]){const ctx={...context(save,mission),alpha:true};const result=optimize(save,ctx);for(const [name,team] of [['owned',result.owned],['obtainable',result.obtainable]]){assert(team.length<=6);assert.equal(new Set(team.map(x=>x.family)).size,team.length);for(const m of team){assert(data.has(m.id));assert(m.chosen.length<=4);assert.equal(new Set(m.chosen.map(x=>x.id)).size,m.chosen.length);assert(m.chosen.every(x=>Number.isFinite(x.quality)));if(name==='owned')assert(m.owned&&m.obedient);} }console.log(`MM${mission} / ${ctx.rank}: owned ${result.owned.length}, obtainable ${result.obtainable.length}, candidates ${result.candidateCount}`);}
const sw=readFileSync(new URL('./sw.js',import.meta.url),'utf8');for(const [,path] of sw.matchAll(/'\.\/([^']+)'/g))assert(existsSync(new URL('./'+path,import.meta.url)),`Missing offline asset ${path}`);assert(sw.includes('dev.10'));
console.log('PASS: full profile/slot/evolution coverage, corrected gates, 15 checkpoint optimizer runs, offline cache assets.');
