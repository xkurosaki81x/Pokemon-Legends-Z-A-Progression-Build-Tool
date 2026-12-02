import assert from 'node:assert/strict';
import fs from 'node:fs';
import {syntheticSave} from './tests/ci/synthetic-save.mjs';
import {parseSave} from './save-parser.mjs';
import {optimize,inspectCandidates,selectEffort,LOCKED_FINALE} from './optimizer.mjs';
import {context} from './checkpoint.mjs';
import {profileFor} from './form-reference.mjs';
import {effectiveStats} from './battle-build.mjs';
const s=await parseSave(syntheticSave()),ctx=context(s,7,'X'),r=optimize(s,ctx),pool=inspectCandidates(s,ctx,true);
assert.deepEqual(r.target.map(m=>m.id),LOCKED_FINALE);
const larvitar=pool.find(m=>m.family===246&&m.owned);assert(larvitar?.obedient);
// A deliberately stronger temporary replacement from a hypothetical battle table
// must not reinsert the same weak Larvitar simply because Tyranitar is locked.
const replacement={...pool.find(m=>m.family===214&&m.owned),score:larvitar.score+50,temporaryFor:248,displacedFamily:246,displacedScore:larvitar.score};
const ordinary=selectEffort(pool,r.target,s,[replacement]);assert(!ordinary.some(m=>m.family===246));
// A genuinely stronger reachable evolution/capture can reopen the family.
const upgrade={...larvitar,score:replacement.score+20,developmentScore:replacement.score+20};
const restored=selectEffort([...pool,upgrade],r.target,s,[replacement]);assert(restored.some(m=>m.family===246&&m.score>=replacement.score));
// Dominated recapture is not a reward simply for being a fixed Alpha encounter.
const owned=pool.find(m=>m.family===214&&m.owned),inferior={...owned,owned:false,score:owned.score-1,developmentScore:999,encounterKind:'fixed-alpha'};
assert(!selectEffort([owned,inferior],[],s,[]).some(m=>!m.owned));
// Disobedient required family remains in effort plan when it was not displaced.
const early=optimize(s,context(s,5,'Y'));assert(!early.owned.some(m=>!m.obedient));assert(early.obtainable.some(m=>m.id===448&&!m.obedient));
for(const team of [r.owned,r.obtainable,early.owned,early.obtainable])for(const m of team){assert.equal(m.preferred,m.selectedNature);assert.deepEqual(m.effectiveStats,effectiveStats(profileFor(m.id,m.form??0).stats,m,m.levelTarget,m.preferred,m.plannedEVs));for(const x of m.chosen)if(x.kind)assert.equal(x.effectiveAttack,(m.battleStats??m.effectiveStats)[x.kind==='P'?1:4]);}
const app=fs.readFileSync(new URL('./app.mjs',import.meta.url),'utf8');assert(app.includes('Current nature:')&&app.includes('Recommended nature:'));assert(!app.includes('Compared training target:'));
console.log('PASS dev.15: shared temporary exception, stronger upgrade restores family, dominated recapture, disobedient protected family, nature/move coherence and simple UI labels.');
if(process.argv[2]){const real=await parseSave(fs.readFileSync(process.argv[2])),actual=optimize(real,context(real,7,'X'));assert(actual.owned.some(m=>m.temporaryFor===248&&m.id===71));assert(!actual.owned.some(m=>m.family===246));assert(!actual.obtainable.some(m=>m.family===246));assert(actual.target.some(m=>m.id===248));console.log('PASS private MM7/X reproduction: obedient Larvitar omitted in both, Alpha Victreebel temporary in owned plan, Tyranitar locked.');}
