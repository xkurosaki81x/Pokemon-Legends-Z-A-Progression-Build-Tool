import assert from 'node:assert/strict';
import fs from 'node:fs';
import {syntheticSave} from './tests/ci/synthetic-save.mjs';
import {parseSave} from './save-parser.mjs';
import {optimize,effortCandidates,selectEffort,parityScore,LOCKED_FINALE,EXTRA_TRAINING_LEVELS} from './optimizer.mjs';
import {context,trainingLevel} from './checkpoint.mjs';
import {effectiveStats} from './battle-build.mjs';
import {profileFor} from './form-reference.mjs';
const s=await parseSave(syntheticSave()),ctx=context(s,7,'X'),r=optimize(s,ctx);
assert.deepEqual(r.target.map(m=>m.id),LOCKED_FINALE);
const ownLarvitar=[...s.party,...s.boxes].find(m=>m.species===246);assert(ownLarvitar);
const larvitar={...ownLarvitar,owned:true,origin:'Party',level:21,obedienceLevel:21};
const pool=effortCandidates([larvitar],ctx,s,r.target),base=pool.find(m=>m.id===246&&m.levelTarget===27),pup=pool.find(m=>m.id===247&&m.levelTarget===30);
assert(base&&pup);assert.equal(pup.train,9);assert.equal(pup.obedient,true);assert.equal(pup.actual,246);assert.equal(pup.level,21);assert.equal(pup.levelTarget,30);assert(pup.steps.some(x=>x.includes('Pupitar')));assert(!pool.some(m=>m.id===248));assert(pool.every(m=>m.levelTarget<=trainingLevel(7)+EXTRA_TRAINING_LEVELS));
// Artificially stronger temporary repeatedly gains score; protected plan must not starve.
for(const score of [120,180,400,1000]){const temporary={id:71,family:69,score,displacedFamily:246,temporaryFor:248};const selected=selectEffort(pool,r.target,s,[temporary],ctx);const m=selected.find(m=>m.family===246);assert(m);assert.equal(m.id,247);assert.equal(m.levelTarget,30);assert.equal(m.developmentLevels,9);assert.equal(m.developmentGoal,55);assert(m.developmentPlan.includes('Development slot'));}
// Farther evolution milestone: bounded incremental progress, not a false evolution.
const far={...larvitar,level:5,obedienceLevel:5},c3=context(s,3,'Z'),farPool=effortCandidates([far],c3,s,r.target);const planned=selectEffort(farPool,r.target,s,[{id:71,family:69,score:1000,displacedFamily:246,temporaryFor:248}],c3).find(m=>m.family===246);assert.equal(planned.id,246);assert.equal(planned.levelTarget,16);assert.equal(planned.developmentGoal,30);
// Final evolution at a later legal checkpoint even if old specimen has not trained in the interim.
const c30=context(s,30,'C'),late=effortCandidates([larvitar],c30,s,r.target);const tyr=late.find(m=>m.id===248&&m.levelTarget===55);assert(tyr&&tyr.owned&&tyr.obedient);assert.equal(tyr.train,34);
// Capture level, not trained level, determines obedience.
const high={...larvitar,level:31,obedienceLevel:31};const highPlan=effortCandidates([high],ctx,s,r.target);assert(highPlan.every(m=>!m.obedient));assert(!r.owned.some(m=>!m.obedient));
const clone={...pup,score:pup.score+1000,levelTarget:99};assert.equal(parityScore(clone,30),parityScore(pup,30));
// Current final team and branch protection persist. Every move uses the displayed nature's stats.
for(const mission of [5,7,9,37]){const x=optimize(s,context(s,mission));assert.deepEqual(x.target.map(m=>m.id),LOCKED_FINALE);assert(!x.obtainable.some(m=>m.id===475));for(const team of [x.owned,x.obtainable]){assert.equal(new Set(team.map(m=>m.family)).size,team.length);for(const m of team){assert.equal(m.preferred,m.selectedNature);assert.deepEqual(m.effectiveStats,effectiveStats(profileFor(m.id,m.form??0).stats,m,m.levelTarget,m.preferred,m.plannedEVs));for(const move of m.chosen)if(move.kind)assert.equal(move.effectiveAttack,(m.battleStats??m.effectiveStats)[move.kind==='P'?1:4]);}}}
const app=fs.readFileSync(new URL('./app.mjs',import.meta.url),'utf8');assert(app.includes('Current nature:')&&app.includes('Recommended nature:')&&app.includes('Next finale milestone:'));assert(!app.includes('Compared training target:'));assert(!app.includes('a displaced target returns when a competitive build becomes accessible'));
console.log('PASS dev.16: bounded evolution milestones, repeated temporary-score increases cannot starve target, incremental distant milestone, capture obedience, equal-level comparison, locked roster and nature/moves coherence.');
if(process.argv[2]){const real=await parseSave(fs.readFileSync(process.argv[2])),x=optimize(real,context(real,7,'X'));const m=x.obtainable.find(m=>m.family===246);assert(m&&m.owned&&m.id===247&&m.actual===246&&m.levelTarget===30&&m.developmentLevels===9&&m.obedient);assert(x.owned.some(m=>m.id===71&&m.temporaryFor===248));assert(x.target.some(m=>m.id===248));console.log('PASS private MM7/X: Alpha Victreebel temporary in owned; owned Lv.21 Larvitar -> Lv.30 Pupitar (9 levels) in obtainable; Tyranitar Lv.55 next.');console.log('Owned IDs: '+x.owned.map(m=>m.id).join(', ')+'; effort IDs: '+x.obtainable.map(m=>m.id).join(', '));for(const lv of [25,40,60,90]){const simulated=structuredClone(real);for(const mon of [...simulated.party,...simulated.boxes])if([69,70,71,16,17,18].includes(mon.species))mon.level=Math.max(mon.level,lv);const y=optimize(simulated,context(simulated,7,'X'));const planned=y.obtainable.find(m=>m.family===246);assert(planned?.id===247&&planned.levelTarget===30);}console.log('PASS four simulated temporary-level escalation scenarios (25/40/60/90); stationary Larvitar still receives Lv.30 Pupitar plan.');}
