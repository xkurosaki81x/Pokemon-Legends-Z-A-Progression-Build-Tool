import assert from 'node:assert/strict';
import {records,availableRecords} from './acquisition.mjs';
import {oneTimeRoutes,eligibleConfirmationRoutes} from './acquisition-eligibility.mjs';
import {context} from './checkpoint.mjs';
import {dlcProgress,confirmedTier} from './dlc-progress.mjs';
const empty={party:[],boxes:[],sideQuests:{},inventory:[],money:0,alphaUnlocked:true};
const dlc={...empty,sideQuests:{120:255}},post={...dlc,sideQuests:{120:255,188:1}},scan={...dlc,sideQuests:{120:255,188:255,189:255}};
const at=(s,m,ids=[],tier=0)=>{const c=context(s,m,'A');return availableRecords({...c,confirmedAcquisitions:ids,dlc:confirmedTier(c.dlc,tier)},s,{development:true});};
const has=(s,m,id,ids=[],kind='legendary')=>at(s,m,ids).some(r=>r.species===id&&r.encounterKind===kind);
assert.equal(oneTimeRoutes.length,11);
for(const r of oneTimeRoutes){const s=r.mission===43?dlc:empty;assert(!has(s,r.mission,r.species));assert(has(s,r.mission,r.species,[r.species]));assert(!has(s,r.mission-1,r.species,[r.species]));assert(!has({...s,boxes:[{species:r.species,form:0}]},r.mission,r.species,[r.species]));if(r.mission===43)assert(!has(empty,43,r.species,[r.species]));}
assert.equal(dlcProgress(empty).tier,0);assert.equal(dlcProgress(dlc).tier,1);assert.equal(dlcProgress(post).tier,4);assert.equal(dlcProgress(scan).tier,5);
assert.equal(confirmedTier(dlcProgress(empty),4).tier,0);assert.equal(confirmedTier(dlcProgress(dlc),5).tier,1);assert.equal(confirmedTier(dlcProgress(dlc),3).tier,3);assert.equal(confirmedTier(dlcProgress(post),2).tier,4);
assert(!at(dlc,43).some(r=>r.tier>1));assert(at(dlc,43,[],3).some(r=>r.tier===3));assert(!at(dlc,43,[],3).some(r=>r.tier>3));assert(at(post,43).some(r=>r.tier===4));assert(!at(post,43).some(r=>r.tier===5));assert(at(scan,43).some(r=>r.tier===5&&r.encounterKind==='hyperspace'&&!r.oneOff));
for(const id of [380,381,638,639,640,647,648]){assert(!has(scan,43,id,[],'special-scan'));assert(has(scan,43,id,[id],'special-scan'));assert(!has(post,43,id,[id],'special-scan'));}
assert(!has({...scan,sideQuests:{120:255,188:255,189:1}},43,380,[380],'special-scan'));
assert(!eligibleConfirmationRoutes(records,context(empty,7,'X'),empty).length);assert(!eligibleConfirmationRoutes(records,context({...empty,boxes:[{species:716}]},40,'A'),{...empty,boxes:[{species:716}]}).some(r=>r.species===716));
console.log('PASS dev.18: 11 one-time routes with explicit claim confirmation, early and no-DLC rejection, ownership exclusion, portal tier overrides, post-Rayquaza floor, repeatable five-star scans and unique scan gates.');
