// Transparent, conservative heuristic: current ownership, known attack roles, diversity,
// level, phase target fit, effective nature and avoiding unnecessary swaps. Not a battle simulator.
const profiles=new Map();
function family(ids,types,role,preferred=[],bonus=0){ids.forEach((id,i)=>profiles.set(id,{family:ids[0],types:types[i]??types[0],role,preferred,bonus:bonus+i*2}));}
family([158,159,160],[['Water']],'physical',['Adamant','Jolly'],6);
family([179,180,181],[['Electric']],'special',['Modest','Timid'],4);
family([172,25,26],[['Electric']],'mixed',[],0);
family([661,662,663],[['Normal','Flying'],['Fire','Flying'],['Fire','Flying']],'physical',['Adamant','Jolly'],2);
family([16,17,18],[['Normal','Flying']],'physical',['Adamant','Jolly']);
family([659,660],[['Normal'],['Normal','Ground']],'physical',['Adamant','Jolly'],1);
family([677,678],[['Psychic']],'special',['Modest','Timid'],2);
family([669,670,671],[['Fairy']],'special',['Modest','Timid'],2);
family([129,130],[['Water'],['Water','Flying']],'physical',['Adamant','Jolly'],0);
family([664,665,666],[['Bug'],['Bug'],['Bug','Flying']],'special',['Modest','Timid'],-2);
family([13,14,15],[['Bug','Poison']],'physical',['Adamant','Jolly'],-3);
family([406,315,407],[['Grass','Poison']],'special',['Modest','Timid'],1);
family([688,689],[['Rock','Water']],'physical',['Adamant','Jolly']);
family([504,505],[['Normal']],'physical',['Adamant','Jolly']);
family([43,44,45],[['Grass','Poison']],'special',['Modest','Timid']);
family([672,673],[['Grass']],'physical',['Adamant','Jolly'],2);
family([667,668],[['Fire','Normal']],'special',['Modest','Timid'],2);
family([674,675],[['Fighting'],['Fighting','Dark']],'physical',['Adamant','Jolly'],2);
family([228,229],[['Dark','Fire']],'special',['Modest','Timid'],3);
family([280,281,282],[['Psychic','Fairy']],'special',['Modest','Timid'],5);
family([447,448],[['Fighting'],['Fighting','Steel']],'physical',['Adamant','Jolly'],4);
family([529,530],[['Ground'],['Ground','Steel']],'physical',['Adamant','Jolly'],4);
family([4,5,6],[['Fire'],['Fire'],['Fire','Flying']],'special',['Modest','Timid'],4);
family([147,148,149],[['Dragon'],['Dragon'],['Dragon','Flying']],'physical',['Adamant','Jolly']);
family([92,93,94],[['Ghost','Poison']],'special',['Modest','Timid'],3);
family([214],[['Bug','Fighting']],'physical',['Adamant','Jolly'],3);
family([133,134,135,136,196,197,470,471,700],[['Normal'],['Water'],['Electric'],['Fire'],['Psychic'],['Dark'],['Grass'],['Ice'],['Fairy']],'mixed');
family([152,153,154],[['Grass']],'special',['Modest','Timid'],5);
family([498,499,500],[['Fire'],['Fire','Fighting'],['Fire','Fighting']],'physical',['Adamant','Jolly'],5);
// Only known damaging move types are credited, not unverified IDs or status moves.
const attackTypes=new Map();for(const [type,ids] of Object.entries({Normal:[1,29,33,34,36,38,98,129,163,162],Water:[55,56,57,61,127,250,352,401,453,618,710,812],Fire:[7,52,53,83,126,172,257,315,394,424,488],Electric:[9,84,85,87,209,422,435,451,521,609],Grass:[22,71,75,76,202,331,345,348,402,412,437,438],Psychic:[60,93,94,248,473,540],Fairy:[574,577,583,584,585,605],Flying:[16,17,19,64,65,332,403,413,512,620],Ground:[89,91,189,328,341,414,523,529,619],Fighting:[249,280,370,396,409,410,411,612],Rock:[88,157,317,350,408,444],Dark:[44,242,282,399,400,555,693],Ghost:[122,247,421,425,506],Poison:[40,51,188,305,398,441],Bug:[41,42,141,369,404,405,450,611],Steel:[211,232,418,430,442,484],Ice:[8,58,59,196,423],Dragon:[225,337,406,407,784]}))for(const id of ids)attackTypes.set(id,type);
// Nuzzle is damaging despite low power. Unrecognized moves receive no coverage credit.
export function profile(id){return profiles.get(id)??null;}
// Rank thresholds: Bulbapedia, Obedience / Z-A Royale. Unknown rank is not inferred from phase.
export const ranks=Object.freeze([['Z',20],['Y',25],['X',30],['W',35],['V',40],['F',60],['E',65],['D',70],['C',75],['B',80],['A',100]]);
export function requiredRank(level){return Number.isInteger(level)&&level>0?ranks.find(([,cap])=>level<=cap)?.[0]??'A':null;}
const evolution=new Map([[129,[130,20,'High-priority candidate: Gyarados offers strong physical Water/Flying offense; compare with Feraligatr, not an automatic replacement.']],[16,[17,18,'Pidgeotto now, then Pidgeot at Lv36; Mega Pidgeot is a later option.']],[17,[18,36,'Pidgeot has a later Mega option.']],[661,[662,17,'Fletchinder gains Fire/Flying; Talonflame at Lv35.']],[662,[663,35,'Talonflame is a fast Fire/Flying attacker.']],[158,[159,18,'Starter investment; Croconaw then Feraligatr at Lv30.']],[159,[160,30,'Feraligatr is a long-term candidate.']],[179,[180,15,'Flaaffy then Ampharos at Lv30.']],[180,[181,30,'Ampharos is a long-term candidate.']],[659,[660,20,'Diggersby gains Ground typing.']],[677,[678,25,'Meowstic is a potential Psychic attacker.']],[669,[670,19,'Floette; Florges requires a Shiny Stone.']]]);
export const alphaOptions=[
 {id:659,zone:'Side Mission 001',lo:10,hi:10,when:'During MM5: A Big Ol’ Bunnelby',note:'Can catch the mission Alpha; Diggersby at Lv20.'},
 {id:16,zone:'Wild Zone 1',lo:24,hi:26,when:'After Alpha unlock (SM001); check access',note:'Evolve to Pidgeotto immediately; Pidgeot at Lv36. Compare with Fletchling.'},
 {id:129,zone:'Wild Zone 2',lo:30,hi:32,when:'After Alpha unlock (SM001); daytime',note:'Already eligible to evolve into Gyarados. Compare ordinary Magikarp training cost.'},
 {id:120,zone:'Wild Zone 2',lo:30,hi:32,when:'After Alpha unlock (SM001); nighttime',note:'Water Stone evolution to Starmie; verify stone access.'},
 {id:661,zone:'Wild Zone 3',lo:30,hi:31,when:'After Alpha unlock (SM001); check access',note:'Already eligible for Fletchinder; Talonflame at Lv35.'},
 {id:667,zone:'Wild Zone 3',lo:23,hi:24,when:'After Alpha unlock (SM001); check access',note:'Fire/Normal alternative; Pyroar at Lv35.'}
];
export function recommendParty(save,phase,rank=null){if(!save)return null;const all=[...save.party.map(m=>({...m,origin:'Party',key:'p'+m.slot})),...save.boxes.map(m=>({...m,origin:'Box',key:'b'+m.slot}))].filter(m=>m.species>0&&m.level>0&&!m.egg);const targets=phase.rows??[];const pool=all.map(m=>{const p=profile(m.species),target=targets.find(r=>r.line.includes(m.species)),attacks=[...new Set(m.moves.map(id=>attackTypes.get(id)).filter(Boolean))];const family=p?.family??m.species;const cap=ranks.find(([r])=>r===rank)?.[1]??null,ob=Number.isInteger(m.obedienceLevel)&&m.obedienceLevel>0?m.obedienceLevel:null;const obedience=ob===null?'unknown':cap===null?(ob<=20?'within minimum rank':'rank check needed'):ob<=cap?'within rank':'above rank';const ivQuality=m.ivs?.reduce((a,b)=>a+b,0)/186||0,evHP=m.evs?.[0]??0;let base=Math.min(m.level,100)*.8+(p?.bonus??0)*.35+(target?1:0)+(m.origin==='Party'?1.5:0)+(p?.preferred.includes(m.statNature)?1.5:0)+Math.min(attacks.length,3)*2.5-(attacks.length===0?18:0)+ivQuality*3+Math.min(evHP,252)/126-(obedience==='above rank'?30:obedience==='rank check needed'?5:0);const evo=evolution.get(m.species);return {...m,p,target,attacks,family,base,obedience,requiredRank:requiredRank(ob),evolution:evo?{id:evo[0],level:evo[1],remaining:Math.max(0,evo[1]-m.level),note:evo[2]}:null};});const team=[],families=new Set(),types=new Set(),coverage=new Set();while(team.length<6){let best=null,bestScore=-Infinity;const hasNewFamily=pool.some(m=>!team.includes(m)&&m.obedience!=='above rank'&&!families.has(m.family));for(const m of pool){if(team.includes(m)||m.obedience==='above rank')continue;const duplicate=families.has(m.family);if(duplicate&&hasNewFamily)continue;const score=m.base+(m.p?.types.filter(t=>!types.has(t)).length??0)*4+m.attacks.filter(t=>!coverage.has(t)).length*5-(duplicate?35:0);if(score>bestScore){best=m;bestScore=score}}if(!best)break;team.push(best);families.add(best.family);for(const t of best.p?.types??[])types.add(t);for(const t of best.attacks)coverage.add(t)}return {team,allCount:all.length,profileCount:pool.filter(x=>x.p).length,coverage:[...coverage],bench:pool.filter(x=>x.origin==='Party'&&!team.includes(x)),unknown:pool.filter(x=>!x.p).length,development:pool.filter(x=>x.evolution&&(!team.includes(x)||x.evolution.remaining===0||x.species===129)).sort((a,b)=>Number(b.species===129)-Number(a.species===129)||a.evolution.remaining-b.evolution.remaining),outsideTarget:pool.filter(x=>!x.target).sort((a,b)=>b.base-a.base),all:pool};}
