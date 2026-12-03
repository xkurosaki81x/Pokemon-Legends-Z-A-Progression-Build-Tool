import {formPortalExamples} from './form-availability.mjs';
import {portalExamples} from './portal-reference.mjs';
import {applyEligibility} from './acquisition-eligibility.mjs';
import {tierRows,tierSource,scanLegendaries,dlcProgress} from './dlc-progress.mjs';
import {data} from './game-data.mjs';
import {baseSlots,hyperspaceSlots,referenceSlots,baseDex,dlcDex} from './encounter-reference.mjs';
import {profileFor} from './form-reference.mjs';
import {evolutionRoutes} from './evolution-reference.mjs';
// Dev.8: audit of encounter locations, capture levels and progression constraints.
// National Dex IDs. Sources are recorded per route. Conditional routes are not
// treated as guaranteed encounters. No DLC objective is inferred from MM43 alone.
const ordinary=[
'13:3:4 16:3:5 172:4:5 179:3:5 659:3:4 661:3:4 664:3:4',
'14:7:8 120:5:7:n 129:5:7 406:5:6 504:5:7 688:5:8',
'25:6:8 667:6:8 669:5:7 672:6:8 674:7:8 677:7:8',
'23:8:10:d 92:9:10 167:7:8 504:8:9:n 665:9:10:d 679:10:11:n',
'16:11:13 17:18:20 63:12:14 69:11:13 309:16:19 504:11:13 543:14:15 659:11:13 661:11:13 662:18:20 688:13:14',
'129:17:20 180:19:20 228:17:18 307:19:20:d 333:17:19 427:17:18 688:19:20',
'14:19:20 92:19:21:n 315:20:22 353:20:22:n 449:20:22:d 531:20:22 582:19:21 670:20:22',
'66:24:26 322:23:24 443:24:25 529:23:25 551:23:24 552:29:30',
'703:28:30 677:27:29 662:27:30 64:28:30 302:28:30 303:27:29',
'79:30:32 24:31:33 505:30:32 69:29:31 318:30:31 319:30:32 120:31:33 602:31:32',
'130:31:32 692:30:31 676:30:32 686:31:33 79:30:31 618:31:32',
'225:32:35 66:32:33 459:32:33 712:32:33 582:35:35 673:32:34 361:32:34 67:34:35 713:34:35',
'708:36:37:n 666:36:37:d 214:36:38 127:36:38 70:36:37:d 123:37:39:n',
'694:37:38:d 529:28:37 95:37:39 304:28:37 305:38:39 530:38:39 587:36:37',
'15:41:42:d 93:40:41:n 246:40:43 353:40:41:n 544:40:41:d 545:42:43:d 710:42:43',
'870:41:42 180:40:41 121:41:43:n 689:41:43:n 308:40:42:d 671:42:43:d 656:20:25',
'707:44:46:d 608:45:46:n 227:45:46 663:45:46 668:44:47:f 660:44:46 650:20:25',
'714:44:45:n 653:20:25 371:44:45 334:46:47 715:48:49:n 333:44:45',
'133:48:49 676:48:51 780:49:51:d 115:50:51 531:50:51 35:48:50:n 173:49:50:n',
'306:54:55 560:54:56 569:53:55 1:53:54 152:54:55 407:53:54 282:53:54 4:53:54 498:54:55 450:54:55 448:54:55 7:53:54 158:54:55 687:54:55 691:53:54'];
export const zoneGate=[3,5,5,5,5,5,10,10,10,10,15,15,15,20,20,25,25,30,30,39];
const zoneRankCap=[0,0,0,0,0,0,60,60,60,60,65,65,65,70,70,75,75,80,80,100];
const zoneRankName={60:"F",65:"E",70:"D",75:"C",80:"B",100:"A"};
const alpha=[
'16:24:26::369','129:30:32:d:56 120:30:32:n','661:30:31 667:23:24','167:20:21','69:24:25 544:27:28','25:40:42 229:32:33 688:32:34','662:32:33','323:39:40 552:37:38','678:41:42 310:40:41','319:41:43 505:41:43 24:50:52','80:42:44 693:42:44','460:43:45 713:54:56','709:47:48:n 70:46:47:d','530:48:49','15:51:52:d 711:52:53 354:52:53:n','181:52:53','668:56:57:m 303:56:57','373:61:62 428:55:56','35:58:60:n 676:58:61:d',
'26:63:64 36:63:64 65:64:65 68:64:65 71:63:64 94:63:64 115:64:65 121:63:64 127:63:64 130:64:65 134:63:64 135:63:64 136:63:64 149:64:65 168:63:64 214:63:64 225:63:64 227:63:64 248:64:65 282:64:65 302:63:64 306:64:65 308:63:64 334:64:65 359:64:65 376:63:64 407:63:64 445:64:65 448:64:65 450:63:64 470:63:64 471:63:64 475:64:65 478:63:64 512:63:64 514:63:64 516:63:64 545:63:64 553:63:64 560:63:64 569:64:65 584:63:64 604:64:65 609:64:65 618:63:64 660:63:64 663:63:64 666:63:64 671:64:65 673:63:64 675:64:65 676:63:64 681:64:65 687:64:65 689:64:65 691:64:65 695:64:65 700:63:64 701:63:64 702:63:64 703:63:64 706:64:65 707:63:64 711:63:64 715:63:64 780:64:65 870:64:65'];
export const records=[];
function add(species,mission,where,lo,hi,opts={}){records.push({species,mission,where,lo:lo??null,hi:hi??null,status:lo?'reviewed':'catalog-only',...opts});}
const when={d:'Daytime',n:'Nighttime',f:'Female form',m:'Male form'};
function zoneRows(rows,isAlpha){rows.forEach((s,i)=>s.split(' ').forEach(v=>{const [id,lo,hi,time,special]=v.split(':');const zone=i+1,kind=isAlpha?(zone===20?'random-alpha-pool':'fixed-alpha'):'ordinary';const condition=[isAlpha?(zone===20?'Randomized central Alpha pool; reset spawns to find species':'Fixed Alpha after SM001'):null,when[time],isAlpha&&+id===678?'Day female; night male':null,zoneRankCap[i]?`Rank ${zoneRankName[zoneRankCap[i]]} required`:null].filter(Boolean).join('; ');add(+id,zoneGate[i],`Wild Zone ${zone}`,+lo,+hi,{zone,alpha:isAlpha,encounterKind:kind,condition,source:`https://bulbapedia.bulbagarden.net/wiki/Wild_Zone_${zone}`,...(special?{special:+special}:{}),...(zoneRankCap[i]?{minRankCap:zoneRankCap[i]}:{})});}));}
zoneRows(ordinary,false);zoneRows(alpha,true);
// Repeatable city encounters. Mission 5 is a conservative early-free-exploration floor.
const city=(id,m,where,lo,hi,condition,source,opts={})=>add(id,m,where,lo,hi,{encounterKind:'ordinary',condition,source,...opts});
city(280,5,'Vert Sector 4 · courtyard behind Café Classe',10,12,'Free city exploration','https://www.siliconera.com/where-to-find-ralts-in-pokemon-legends-z-a/');
city(280,6,'Vert Sector 4 · courtyard behind Café Classe',20,22,'Rare Alpha; not guaranteed; random Alphas after MM5','https://rotomlabs.net/dex/legends-z-a/ralts',{alpha:true,encounterKind:'random-alpha'});
city(447,5,'Magenta Sector 9 · blue rooftop, northeast ladder',17,19,'Sunny daytime; ladder access during free exploration','https://gamerpillar.com/where-to-find-riolu-in-pokemon-legends-z-a/');
city(447,17,'Rouge Sector 4 · Passage Ombrage rooftop',15,18,'Sunny daytime; documented Roto-Glide route after MM16','https://raiderking.com/pokemon-legends-z-a-riolu-locations/');
city(447,17,'Rouge Sector 4 · Passage Ombrage rooftop',25,28,'Sunny daytime; rare Alpha; Roto-Glide','https://rotomlabs.net/dex/legends-z-a/riolu',{alpha:true,encounterKind:'random-alpha'});
city(147,5,'Bleu Sector 9 · rooftop',28,29,'Free city exploration; rare encounter','https://rotomlabs.net/dex/legends-z-a/dratini');
city(147,6,'Bleu Sector 9 · rooftop',38,39,'Rare Alpha; random spawns after MM5','https://rotomlabs.net/dex/legends-z-a/dratini',{alpha:true,encounterKind:'random-alpha'});
city(246,5,'Vert Sector 2 · rooftop',20,22,'Daytime; ladder and precise roll across boxes; no Roto-Glide needed on documented route','https://rotomlabs.net/dex/legends-z-a/larvitar',{routeSource:'https://allthings.how/find-larvitar-and-evolve-it-to-tyranitar-in-pokemon-legends-z-a/'});
city(246,6,'Vert Sector 2 · rooftop',30,32,'Daytime; rare Alpha; rooftop access','https://rotomlabs.net/dex/legends-z-a/larvitar',{alpha:true,encounterKind:'random-alpha'});
city(133,5,'Vert Sector 9 · courtyard',14,16,'After Emma introduces side missions; Rock Smash; sunny weather','https://www.nintendolife.com/guides/pokemon-legends-z-a-where-to-catch-eevee',{requiresTM:4});
// Unresolved city routes remain visible in the database, not in the candidate engine.
for(const [id,where,lo,hi,district] of [[133,'Magenta Sector 9',16,18,'magenta'],[701,'Magenta Sector 1 · café rooftop',null,null,'magenta'],[303,'Bleu Sector 8',null,null,'bleu'],[704,'Vert Sector 9 · bridge; rain',null,null,'vert'],[280,'Bleu Sector 7',null,null,'bleu'],[280,'Magenta Sector 7',null,null,'magenta'],[280,'Rouge Sector 2',null,null,'rouge'],[447,'Bleu Sector 5 · rooftop',16,18,'bleu'],[447,'Vert Sector 8 · rooftop',15,17,'vert'],[511,'Bleu Sector 6 · northwest rooftop',24,27,'bleu'],[513,'Bleu Sector 6 · northwest rooftop',24,27,'bleu'],[515,'Bleu Sector 6 · northwest rooftop',24,27,'bleu'],[682,'City district encounters',null,null,null],[684,'City district encounters',null,null,null],[669,'City rooftop encounter',null,null,null],[63,'City district encounters',null,null,null],[353,'City district encounters',null,null,null],[333,'City district encounters',null,null,null],[120,'City district encounters',null,null,null],[303,'Magenta Sector 9',20,22,'magenta'],[568,'Magenta Sector 9',13,15,'magenta'],[701,'Magenta Sector 9',23,35,'magenta']])add(id,null,where,lo,hi,{status:'catalog-only',condition:'Exact earliest objective/traversal or ordinary vs Alpha range pending',source:district?`https://rotomlabs.net/locations/legends-z-a/${district}-district`:'https://www.serebii.net/pokearth/lumiosecity/'});
// One-time rewards are enabled only if a decoded quest state confirms unclaimed.
// Keep future target eligibility, but unknown or consumed current claims are not reoffered.
const gift=(id,m,sm,where,lv,condition,opts={})=>add(id,m,where,lv,lv,{sideMission:sm,oneOff:true,encounterKind:'gift',condition,source:'https://www.serebii.net/legendsz-a/sidemissions.shtml',...opts});
gift(214,5,2,'SM002 · trade Pikachu for Bois',12,'After Emma introduces side missions; trade spare Pikachu',{tradeFor:25,source:'https://www.serebii.net/legendsz-a/ingametrades.shtml'});
gift(659,5,1,'SM001 · A Big Ol’ Bunnelby',10,'Quest encounter',{alpha:true,special:414});
gift(302,5,3,'SM003 · Sableye in the Cemetery',10,'Catch during quest encounter');
gift(650,6,7,'SM007 · Chespin gift',14,'After MM5; complete side mission');
gift(653,6,8,'SM008 · Fennekin gift',14,'After MM5; complete side mission');
gift(656,17,9,'SM009 · Froakie gift',14,'After MM5; documented Roto-Glide route after MM16');
gift(179,6,17,'SM017 · shiny Mareep',11,'One-time quest encounter; exact opening objective pending',{futureOnly:true});
for(const id of [1,4,7])gift(id,9,22,'SM022 · choose ONE Kanto starter',5,'After MM8 promotion; register 30 species; one gift choice',{exclusive:'kanto',requiresRegistered:30,source:'https://advent.serebii.net/legendsz-a/sidemissions/acallfrommable.shtml'});
gift(447,11,24,'SM024 · trade Abra',25,'After rival battle in MM10; trade Abra',{tradeFor:63,source:'https://www.serebii.net/legendsz-a/sidemissions/anabraplaymate.shtml'});
// Fossil purchases and restoration repeatable after the introductory quest.
for(const [id,item,cost] of [[142,'Old Amber',50000],[696,'Jaw Fossil',20000],[698,'Sail Fossil',20000]])add(id,11,`Research Lab · restore ${item}`,20,20,{encounterKind:'fossil',requiresCompletedQuest:27,minMoney:cost,condition:`After SM027; ${item} ₽${cost.toLocaleString('en-US')} (first Jaw/Sail choice free during quest)`,source:'https://www.serebii.net/legendsz-a/sidemissions/restoredfromafossil.shtml'});
add(359,9,'Story · Absol gift after rogue Mega encounter',30,30,{status:'catalog-only',condition:'Confirm exact claim/objective flag before offering',source:'https://www.serebii.net/legendsz-a/giftpokemon.shtml'});
for(const [id,form,m,sm,lv,where] of [[79,'Galarian',15,39,30,'SM039 · Galarian Slowpoke'],[618,'Galarian',null,72,38,'SM072 · Galarian Stunfisk'],[26,'Alolan',39,108,64,'SM108 · Alolan Raichu']])add(id,m,where,lv,lv,{formName:form,sideMission:sm,status:'catalog-only',oneOff:true,condition:'Regional form-specific profile/quest gate pending',source:'https://www.serebii.net/legendsz-a/ingametrades.shtml'});
add(94,20,'MM20 · Rust Syndicate story encounter',null,null,{status:'catalog-only',condition:'Capture objective and level pending',source:'https://www.thonky.com/pokemon-legends-z-a/list-of-pokemon-locations'});
add(280,null,'Mystery Gift Ralts with Gardevoirite',null,null,{status:'expired',condition:'Distribution ended 2026-02-28; already owned still eligible',source:'https://www.serebii.net/legendsz-a/internetevents.shtml'});
for(const [id,m,lv,where] of [[716,40,75,'Wild Zone 11 · MM40 Xerneas'],[717,41,75,'Rouge Sector 2 · MM41 Yveltal'],[718,42,84,'Wild Zone 20 · MM42 Zygarde']])add(id,m,where,lv,lv,{status:'catalog-only',oneOff:true,encounterKind:'legendary',condition:'Story capture objective and one-time claim not decoded',source:'https://www.serebii.net/legendsz-a/legendary.shtml'});
// DLC encounter levels and prerequisites catalogued separately. MM43 is not proof of
// expansion ownership, survey progress, special scan availability, or unclaimed reward.
const dlcSource='https://www.serebii.net/legendsz-a/legendary.shtml';
for(const [id,lv,where,dlcMission] of [[485,80,'Heatran · Hyperspace survey 5','Survey 5'],[491,85,'Darkrai · Hyperspace survey 6','Survey 6'],[383,80,'Groudon · Hyperspace Mission 13','HM13'],[382,80,'Kyogre · Hyperspace Mission 14','HM14'],[384,85,'Rayquaza · Hyperspace Mission 12, after Groudon and Kyogre','HM12 after HM13+14'],[808,70,'Meltan · SM193','SM193'],[809,80,'Melmetal · SM193','SM193'],[801,80,'Magearna · 999 Mega Shards','Post-Rayquaza'],[720,80,'Hoopa','Post-Rayquaza'],[721,80,'Volcanion','Post-Rayquaza'],[649,60,'Genesect','Post-Rayquaza'],[802,80,'Marshadow','Post-Rayquaza'],[807,85,'Zeraora','Post-Rayquaza'],[380,60,'Latias · special scan','Post-Rayquaza'],[381,60,'Latios · special scan','Post-Rayquaza'],[638,60,'Cobalion · special scan','Post-Rayquaza'],[639,60,'Terrakion · special scan','Post-Rayquaza'],[640,60,'Virizion · special scan','Post-Rayquaza'],[647,60,'Keldeo · special scan','Post-Rayquaza'],[648,60,'Meloetta · special scan','Post-Rayquaza']])add(id,null,where,lv,lv,{status:'catalog-only',dlc:true,dlcMission,encounterKind:'legendary',condition:'Mega Dimension entitlement and exact quest/scan/claim gate not decoded; not a current recommendation',source:dlcSource});
// Dev.10 — source-level cross-check of all previously curated zone routes.
// Keep disputed records for audit, never offer them as a confirmed encounter.
for(const r of records.filter(r=>r.zone)){
 const matches=baseSlots.filter(x=>x.zone===r.zone&&x.species===r.species&&x.alpha===r.alpha);
 if(!matches.some(x=>x.lo<=r.hi&&x.hi>=r.lo)){r.status='catalog-only';r.reason='Prior guide row conflicts with PKHeX encounter slots';}
 // Preserve the narrower fixed-Alpha range: a reference range can combine random and fixed spawns.
 if(r.status==='reviewed'&&!r.alpha){const low=Math.min(...matches.map(x=>x.lo)),high=Math.max(...matches.map(x=>x.hi));r.lo=low;r.hi=high;}
}
// Explicitly researched additional routes; conservative entry after the relevant story unlock.
city(568,5,'Bleu Sector 3 · street / alley',12,14,'Free exploration; walking encounter','https://rotomlabs.net/dex/legends-z-a/trubbish');
for(const [id,lo,hi,where] of [[147,28,29,'Rouge Sector 8 · rooftop'],[148,31,32,'Rouge Sector 8 · rooftop'],[148,31,33,'Bleu Sector 9 · rooftop']])
 city(id,17,where,lo,hi,'Conservative access after Roto-Glide; rare spawn','https://rotomlabs.net/dex/legends-z-a/'+(id===147?'dratini':'dragonair'));
for(const [locationId,mission,source,condition] of [[235,20,'https://bulbapedia.bulbagarden.net/wiki/The_Sewers','After MM19; enter via Bleu Sector 1 sewer gate or Magenta Street entrance'],[234,36,'https://bulbapedia.bulbagarden.net/wiki/Lysandre_Labs','After MM35; Lysandre Labs accessible']]){
 const bySpecies=new Map();for(const x of baseSlots.filter(x=>x.locationId===locationId&&!x.alpha&&!x.form)){const y=bySpecies.get(x.species);if(y){y.lo=Math.min(y.lo,x.lo);y.hi=Math.max(y.hi,x.hi);}else bySpecies.set(x.species,{...x});}
 for(const x of bySpecies.values())city(x.species,mission,x.where,x.lo,x.hi,condition,source,{locationId});
}
// Additional gifts, static captures, trades and event routes. Unverified one-time flags remain catalog-only.
const special=(id,lv,where,opts={})=>add(id,opts.mission??null,where,lv,lv,{status:'catalog-only',oneOff:true,encounterKind:'gift',condition:'Exact one-time claim or DLC unlock not decoded',source:'https://bulbapedia.bulbagarden.net/wiki/List_of_in-game_event_Pok%C3%A9mon_in_Pok%C3%A9mon_Legends%3A_Z-A',...opts});
for(const id of [152,158,498])special(id,5,'MM1 · starter choice (one only)',{mission:1,exclusive:'starter'});
special(665,9,'SM021 · Marine-pattern Spewpa gift',{mission:8,sideMission:21,form:8});
special(448,50,'Hotel Z · Korrina’s Lucario, after credits',{mission:38});
special(670,72,'Hotel Z · Eternal Flower Floette, after 15 Infinite Royale reward matches',{mission:39,form:5});
special(707,40,'MM19 · story Klefki, sewers',{mission:19,encounterKind:'static'});
special(719,70,'EX1 · Shine Bright like a Gemstone; event-unlocked',{mission:39,encounterKind:'legendary'});
special(150,70,'EX2 · Project M; event-unlocked',{mission:39,encounterKind:'legendary'});
special(233,50,'DLC SM167 · Porygon trade; held Upgrade',{dlc:true,sideMission:167,tradeFor:137,encounterKind:'trade',source:'https://www.serebii.net/legendsz-a/ingametrades.shtml'});
special(999,5,'DLC SM122 · Gimmighoul gift',{dlc:true,sideMission:122});
for(const [id,label] of [[142,'Old Amber'],[696,'Jaw Fossil'],[698,'Sail Fossil']])special(id,20,`Research Lab · rare Alpha from ${label}`,{mission:11,oneOff:false,alpha:true,encounterKind:'random-alpha',condition:'Rare restoration result; not guaranteed',source:'https://www.serebii.net/legendsz-a/giftpokemon.shtml'});
for(const [id,lv,where] of [[13,45,'Alpha Weedle quest'],[505,50,'Alpha Watchog quest'],[569,50,'Garbodor quest'],[587,53,'Emolga quest'],[660,28,'Diggersby quest'],[303,52,'Mawile quest'],[92,40,'Old Building · story Gastly'],[94,42,'Old Building · story Gengar'],[703,66,'EX1 · Carbink']])special(id,lv,where,{encounterKind:'static',alpha:[13,505].includes(id),source:'https://github.com/kwsch/PKHeX/blob/master/PKHeX.Core/Legality/Encounters/Data/Gen9/Encounters9a.cs'});
for(const [id,lv,where] of [[359,75,'DLC · Rogue Mega Absol'],[398,75,'DLC · Rogue Mega Staraptor'],[678,75,'DLC · Rogue Mega Meowstic'],[978,75,'DLC · Rogue Mega Tatsugiri'],[551,38,'DLC · Sandile quest'],[552,50,'DLC · Krokorok quest'],[769,40,'DLC · Sandygast quest'],[827,15,'DLC · Nickit quest'],[932,40,'DLC · Nacli quest']])special(id,lv,where,{dlc:true,encounterKind:'static',source:'https://github.com/kwsch/PKHeX/blob/master/PKHeX.Core/Legality/Encounters/Data/Gen9/Encounters9a.cs'});
// Catalogued star examples from the published Hyperspace guide, not earliest-tier proof.
const starExamples={1:[56,104,971,769,433,509,517,562,767,827,852,821,396,325,931,739,316,41,942,944,439],2:[52,83,951,957,211,252,253,254,255,258,349,174,926,397,935,848,335,590],3:[57,137,952,958,969,615,256,259,358,876,510,538,539,768,828,778,877,622,822,39,927,932,933,42,945,336,122],4:[53,863,105,959,967,970,972,770,352,973,977,978,257,260,518,563,853,900,623,823,40,398,326,740,934,317,169,943,849,866,591],5:[479,996,997,998,380,381,638,639,640,647,648]};
export const hyperspaceTierExamples=Object.entries(starExamples).flatMap(([tier,ids])=>ids.map(species=>({species,tier:+tier,status:'catalog-only',source:'https://www.nintendolife.com/guides/pokemon-legends-z-a-mega-dimension-hyperspace-pokedex-all-dlc-exclusive-pokemon',condition:+tier===5?'Post-Rayquaza special scan; SM Special Scanning and 25000 survey points':'A documented tier; exact type pool, form and story unlock not inferred'})));
// Fill missing ordinary zone species/form ranges with reference-backed zone access.
// Rare/puzzle/static entries are kept as conditional, not guaranteed. Reference-only Alpha slots
// never masquerade as fixed spawns; known fixed rows remain the preferred guaranteed route.
const groupedSlots=new Map();for(const r of baseSlots){if(!r.zone||r.alpha||r.zone===20&&r.species===661)continue;const k=[r.zone,r.species,r.form].join(':');const a=groupedSlots.get(k);if(a){a.lo=Math.min(a.lo,r.lo);a.hi=Math.max(a.hi,r.hi);}else groupedSlots.set(k,{...r});}
for(const r of groupedSlots.values()){if(records.some(x=>x.status==='reviewed'&&x.zone===r.zone&&x.species===r.species&&!x.alpha&&(x.form??0)===r.form))continue;if(r.zone===18&&[92,94].includes(r.species))continue;add(r.species,zoneGate[r.zone-1],r.where,r.lo,r.hi,{zone:r.zone,form:r.form,encounterKind:'ordinary',condition:'Zone open; check local spawn/time conditions',minRankCap:zoneRankCap[r.zone-1],source:r.source,gatePrecision:'zone floor only'});}
// Verified tier examples with reference capture ranges (aggregate ranges are NOT tier-specific).
for(const t of tierRows){const slots=hyperspaceSlots.filter(x=>x.species===t.species&&x.form===t.form&&!x.alpha);if(!slots.length)continue;add(t.species,43,`Hyperspace ${t.tier}★ wild zone`,Math.min(...slots.map(x=>x.lo)),Math.max(...slots.map(x=>x.hi)),{form:t.form,dlc:true,tier:t.tier,encounterKind:'hyperspace',condition:'Random type-matching portal; appropriate donut required; capture range spans all referenced tiers',source:tierSource,gatePrecision:'documented tier, not exact earliest'});}
for(const r of records.filter(x=>x.dlc&&scanLegendaries.includes(x.species))){r.status='reviewed';r.mission=43;r.tier=5;r.oneOff=true;r.condition='SM188 completed; random special scan (25,000 survey points); appropriate donut and unclaimed capture';r.requiresCompletedQuest=188;r.encounterKind='special-scan';r.conditional=true;}
// Known exact side mission IDs; active quest only, to avoid offering previously claimed gifts.
for(const [id,quest] of [[649,191],[802,192],[808,193],[809,193],[720,196],[721,194],[801,195],[999,122],[233,167]])for(const r of records.filter(x=>x.dlc&&x.species===id&&x.encounterKind!=='hyperspace')){r.mission=43;r.sideMission=quest;r.status='reviewed';r.oneOff=true;r.condition=`Active SM${quest}; complete capture/reward requirements`;r.conditional=true;}
add(349,43,'Vert Sector 4 waterway',17,19,{dlc:true,requiresCompletedQuest:160,encounterKind:'ordinary',condition:'Complete SM160; allow time for new spawns',source:'https://bulbapedia.bulbagarden.net/wiki/Mission_(Legends:_Z-A)',gatePrecision:'completed side mission'});
for(const r of records.filter(x=>x.dlc&&x.sideMission===191)){r.minShards=2160;r.condition+='; four drives cost 540 shards each (conservative full cost)';}for(const r of records.filter(x=>x.dlc&&x.sideMission===195)){r.minShards=999;r.condition+='; 999 Mega Shards';}
// Dev.17: documented city routes cross-checked against bundled exact location/form/level slots.
const missionRef='https://bulbapedia.bulbagarden.net/wiki/Mission_(Legends:_Z-A)';
const giftRef='https://www.serebii.net/legendsz-a/giftpokemon.shtml';
const tradeRef='https://www.serebii.net/legendsz-a/ingametrades.shtml';
const cityRef=(id,locationId,m,detail,condition,source,form=0)=>{
 const hits=baseSlots.filter(x=>!x.zone&&!x.alpha&&x.species===id&&x.locationId===locationId&&x.form===form);
 if(!hits.length)throw Error(`No reference slot for city route ${id}/${locationId}/${form}`);
 add(id,m,`${hits[0].where} · ${detail}`,Math.min(...hits.map(x=>x.lo)),Math.max(...hits.map(x=>x.hi)),{form,locationId,encounterKind:'ordinary',condition,source,referenceSource:hits[0].source,gatePrecision:m===17?'Conservative post-Glide floor; exact earlier access unknown':'Documented early access; objective within mission not decoded',conditional:true});
};
const monkeys='https://gametyrant.com/news/where-to-find-pansage-pansear-and-panpour-in-pokmon-legends-z-a';
for(const id of [511,513,515])for(const loc of [15,87])cityRef(id,loc,6,'street trees','Random alternating species; inspect trees after free exploration',monkeys);
for(const id of [511,513,515])cityRef(id,41,17,'Pokémon Center rooftop','Scaffolding and rock obstruction; conservative post-Glide access',monkeys);
cityRef(701,54,6,'Café Gallant rooftop','Rare rooftop spawn; climb ladder; reroll spawns','https://www.gamespot.com/gallery/pokemon-legends-za-best-early-game-pokemon-to-catch-early-and-where-to-find-them/2900-7138/');
cityRef(701,31,17,'courtyard ladder to rooftop','Rare rooftop spawn; alternative holovator may need quest','https://www.powerpyx.com/pokemon-legends-z-a-hawlucha-location/');
cityRef(704,31,6,'bridge','Rain only; rare; capture level may exceed obedience cap','https://allthings.how/find-goomy-in-pokemon-legends-z-a-sewer-route-and-rainy-spawn/');
cityRef(173,73,17,'east rooftop','Rooftop spawn; conservative post-Glide access','https://www.gamerguides.com/pokemon-legends-z-a/guide/getting-started/pokemon-locations');
cityRef(702,77,17,'rooftop','Rare rooftop spawn; conservative post-Glide access','https://www.pkmza.com/news/pokemon-legends-z-a-lumiose-city-rare-pokemon-locations-guide');
for(const id of [682,684])cityRef(id,77,17,'market stalls / rooftops','Alternating spawn; conservative post-Glide access','https://www.pkmza.com/news/pokemon-legends-z-a-lumiose-city-rare-pokemon-locations-guide');
// More Ralts/Riolu alternatives: raw slot confirms the levels, but use a deliberately late floor
// where no early traversal walkthrough was established. The existing MM5 routes are retained.
for(const [id,loc,detail] of [[280,41,'district encounter'],[280,61,'district encounter'],[280,75,'district encounter'],[447,40,'rooftop'],[447,30,'rooftop']])cityRef(id,loc,17,detail,id===447?'Sunny daytime; conservative post-Glide access':'Rare encounter; conservative post-Glide access',`https://rotomlabs.net/dex/legends-z-a/${id===280?'ralts':'riolu'}`);
// Fixed city Alphas: distinguish the published fixed range from random Alpha legality slots.
const fixedRef='https://bulbapedia.bulbagarden.net/wiki/Alpha_Pok%C3%A9mon';
for(const [id,where,lo,hi,m] of [[14,'Magenta District',19,21,17],[18,'Jaune District',40,42,17],[504,'Vert District',21,24,17],[568,'Vert District',21,23,17],[569,'Jaune District',38,40,17],[682,'Rouge District',26,29,17],[684,'Magenta District',28,31,17],[24,'Lysandre Labs',59,60,36]])add(id,m,where,lo,hi,{alpha:true,encounterKind:'fixed-alpha',condition:'Published fixed Alpha; exact local traversal not established; conservative access floor',source:fixedRef,gatePrecision:'Conservative access floor'});
for(const id of [511,513,515])for(const [where,lo,hi] of [['Rouge District',23,26],['Bleu District',24,27]])add(id,17,where,lo,hi,{alpha:true,encounterKind:'random-alpha-pool',condition:'Published Alpha slot; species may rotate; conservative rooftop access',source:fixedRef,gatePrecision:'Conservative post-Glide floor',conditional:true});
// Known one-off quest flags and forms. Require a known uncompleted quest state; form matters.
const promote=(pred,fields)=>{const r=records.find(pred);if(!r)throw Error('Missing audited route');Object.assign(r,fields);};
promote(r=>r.species===665&&r.sideMission===21,{status:'reviewed',mission:9,form:8,condition:'After MM8 Lida battle; recover 12 Spewpa; one Marine-pattern gift',source:giftRef,encounterKind:'gift'});
for(const [id,sm,m,tradeFor] of [[79,39,15,79],[618,72,21,null],[26,108,39,26]])promote(r=>r.species===id&&r.sideMission===sm,{status:'reviewed',mission:m,form:1,encounterKind:tradeFor?'trade':'gift',...(tradeFor?{tradeFor,tradeForm:0}:{}),condition:tradeFor?'Trade the ordinary regional form; one-time quest reward':'Find the missing Stunfisk in Wild Zone 11; one-time gift',source:id===618?giftRef:tradeRef});
for(const id of [696,698])add(id,11,'SM027 · first fossil restoration (choose one)',20,20,{sideMission:27,oneOff:true,exclusive:'first-fossil',encounterKind:'fossil',condition:'Introductory quest provides purchase money for one Jaw or Sail Fossil',source:giftRef});
promote(r=>r.species===233&&r.sideMission===167,{tradeForm:0,condition:'Active SM167; trade owned Porygon; received Porygon evolves holding Upgrade',source:tradeRef});
// Story gifts are recorded, but automatic claim state is not known. Do not re-offer after release.
promote(r=>r.species===359&&r.where.startsWith('Story'),{oneOff:true,encounterKind:'gift',condition:'Automatically joins after Rogue Mega Absol in MM9; not a repeatable catch',source:giftRef});
promote(r=>r.species===670&&r.form===5,{where:'Quasartico Inc. · Eternal Flower Floette',condition:'After 15 Infinite Royale reward matches and rival battle; claim state unknown',source:giftRef});
for(const [id,zone] of [[208,3],[475,5],[675,9]])add(id,40,`MM40 · Wild Zone ${zone} anomalous Alpha`,70,70,{status:'catalog-only',oneOff:true,alpha:true,encounterKind:'static',condition:'Catch or defeat during MM40; does not respawn; exact claim flag unknown',source:fixedRef});

// Dev.19: corroborated early Eevee rooftop routes and one-time story / quest routes.
cityRef(133,41,6,'scaffolding near Nouveau Café truck 2','Sunny daytime; climb scaffolding; early exploration floor, exact first objective unresolved','https://raiderking.com/pokemon-legends-z-a-eevee-locations-how-to-evolve/');
const eeveeRoof=records.find(r=>r.species===133&&r.status==='catalog-only'&&r.where==='Magenta Sector 9');
const eeveeSlot=baseSlots.find(r=>r.species===133&&r.locationId===64&&!r.alpha&&r.lo===16&&r.hi===18);
if(!eeveeRoof||!eeveeSlot)throw Error('Missing Eevee Magenta reference');
Object.assign(eeveeRoof,{mission:6,status:'reviewed',form:0,locationId:64,where:'Magenta Sector 9 · rooftop opposite Café Triste',encounterKind:'ordinary',condition:'Sunny daytime; scaffolding and ladder, then one-way drop; early exploration floor',source:'https://raiderking.com/pokemon-legends-z-a-eevee-locations-how-to-evolve/',referenceSource:eeveeSlot.source,gatePrecision:'Published early rooftop route; conservative MM6 floor; precise objective unresolved',conditional:true});
promote(r=>r.species===179&&r.sideMission===17,{mission:9,status:'reviewed',futureOnly:false,encounterKind:'quest-capture',condition:'After MM8 promotion battle; SM017; catch guaranteed shiny Mareep; one-time quest',source:'https://www.serebii.net/legendsz-a/sidemissions/ashinymareep.shtml',gatePrecision:'Documented after MM8 promotion; conservative next-mission floor'});
promote(r=>r.species===359&&r.where.startsWith('Story'),{status:'reviewed',maxMission:9,requiresConfirmation:true,condition:'MM9 · defeat Rogue Mega Absol; Lv.30 Absol automatically joins; confirm objective not yet completed',source:'https://bulbapedia.bulbagarden.net/wiki/List_of_in-game_event_Pok%C3%A9mon_in_Pok%C3%A9mon_Legends:_Z-A',gatePrecision:'MM9 only; manual unclaimed objective confirmation'});
// Dev.19: use exact base-level ranges for documented representative portal pools.
// Replace aggregate ranges only for the matching species/form/tier, retaining other routes.
for(const t of portalExamples){
 const slot=hyperspaceSlots.find(x=>x.species===t.species&&x.form===t.form&&!x.alpha&&x.lo===t.lo&&x.hi===t.hi);
 if(!slot)throw Error(`Portal example lacks exact reference slot: ${t.species}/${t.tier}`);
 const fields={form:t.form,dlc:true,tier:t.tier,encounterKind:'hyperspace',condition:`Random ${t.type}-type portal; example focus: ${t.focus}; appropriate donut; base capture level (temporary boost excluded)`,source:t.source,referenceSource:slot.source,gatePrecision:'Exact documented example pool and base level; earliest alternative pool not established',portalType:t.type,portalPool:t.pool,portalFocus:t.focus,conditional:true};
 const existing=records.find(r=>r.encounterKind==='hyperspace'&&r.species===t.species&&(r.form??0)===t.form&&r.tier===t.tier);
 if(existing)Object.assign(existing,fields,{where:`Hyperspace ${t.tier}★ ${t.type} · example pool ${t.pool}`,lo:t.lo,hi:t.hi});
 else add(t.species,43,`Hyperspace ${t.tier}★ ${t.type} · example pool ${t.pool}`,t.lo,t.hi,fields);
}
// Documented one-time story routes, requiring explicit unclaimed confirmation.
promote(r=>r.species===448&&r.where.includes('after credits'),{mission:39,status:'reviewed',requiresConfirmation:true,condition:'Postgame Hotel Z Lucario gift; confirm unlocked and unclaimed',gatePrecision:'Postgame conservative MM39 floor',source:'https://www.thonky.com/pokemon-legends-z-a/post-game'});
promote(r=>r.species===707&&r.where.includes('story Klefki'),{mission:29,maxMission:29,where:'MM29 · story Klefki, sewers',status:'reviewed',requiresConfirmation:true,condition:'MM29 story capture; confirm objective still available',gatePrecision:'MM29 only; explicit claim confirmation',source:'https://www.thonky.com/pokemon-legends-z-a/'});
for(const [id,sm,alpha] of [[13,43,true],[505,71,true],[569,74,false]])promote(r=>r.species===id&&r.where.endsWith('quest'),{sideMission:sm,alpha,condition:`SM${sm} quest capture; exact earliest objective and retention conditions not decoded; catalog only`,gatePrecision:'Quest identity documented; runtime gate unresolved',source:'https://www.serebii.net/legendsz-a/sidemissions.shtml'});
// Dev.20: wild Lumiose Vivillon family is Meadow, not default form 0 (Icy Snow).
for(const r of records.filter(r=>[664,665,666].includes(r.species)&&r.zone&&!r.dlc&&(r.form??0)===0&&r.status==='reviewed')){
 const existing=records.find(x=>x!==r&&x.species===r.species&&x.form===6&&x.zone===r.zone&&!!x.alpha===!!r.alpha&&x.status==='reviewed');
 if(existing){r.status='superseded';r.reason='Correct Meadow form already has reviewed route';}else{r.form=6;r.condition=(r.condition??'')+'; Meadow pattern';}
}
// City color routes cross-checked against exact local slots; conservative MM7 floor.
for(const [form,loc] of [[1,17],[2,94],[3,24],[4,22]])cityRef(669,loc,7,'flower-color encounter','Match flower color; city traversal and respawn conditions apply; conservative MM7 floor','https://raiderking.com/pokemon-legends-z-a-all-flabebe-flower-color-locations/',form);
// One-time Eternal Flower gift; never infer its claim status from absence alone.
promote(r=>r.species===670&&r.form===5,{status:'reviewed',requiresConfirmation:true,condition:'MM39+ · win 15 Infinite Royale reward matches and rival battle; explicitly confirm gift unlocked and unclaimed',gatePrecision:'Confirmed objective; manual claim state',source:'https://www.thonky.com/pokemon-legends-z-a/post-game'});
for(const t of formPortalExamples){
 const slot=hyperspaceSlots.find(x=>x.species===t.species&&x.form===t.form&&!x.alpha&&x.lo<=t.lo&&x.hi>=t.hi);
 if(!slot)throw Error(`Form portal lacks exact slot: ${t.species}/${t.form}/${t.tier}`);
 const fields={form:t.form,dlc:true,tier:t.tier,encounterKind:'hyperspace',condition:`Random ${t.type}-type portal; ${t.focus}; appropriate donut; base capture level; exact color/form cluster may vary`,source:t.source,referenceSource:slot.source,gatePrecision:t.pool?'Documented example pool and exact base level':'Documented type/tier and reference range; per-form cluster unverified',portalType:t.type,portalPool:t.pool,portalFocus:t.focus,conditional:true};
 const where=`Hyperspace ${t.tier}★ ${t.type}${t.pool?' · example pool '+t.pool:''}`;
 const r=records.find(x=>x.encounterKind==='hyperspace'&&x.species===t.species&&(x.form??0)===t.form&&x.tier===t.tier);
 if(r)Object.assign(r,fields,{where,lo:t.lo,hi:t.hi});else add(t.species,43,where,t.lo,t.hi,fields);
}
add(666,5,'Mystery Gift · Poké Ball Pattern Vivillon',66,66,{form:19,status:'catalog-only',oneOff:true,encounterKind:'event',condition:'Distribution Nov 6 2026 to Feb 26 2027 01:59 UTC; Mable research rewards unlock, internet and unclaimed gift required; date/claim gate not implemented',source:'https://www.pokemon.com/br/noticias/receba-vivillon-com-padrao-poke-ball-no-pokemon-legends-z-a',referenceSource:'https://playtested.guide/pokemon-legends-z-a/guides/mystery-gift-codes/',gatePrecision:'Event documented; not automatic eligibility'});
applyEligibility(records);
// Late-game reference planning is independent from current eligibility. Only documented DLC captures
// and ordinary slots appear in the hypothetical endgame pool; actual current routes require save evidence.
export const dlcFutureRecords=[...new Map(hyperspaceSlots.filter(x=>!x.alpha).map(x=>[x.species+'.'+x.form,{...x,mission:43,status:'future-only',encounterKind:'hyperspace',condition:'Hypothetical DLC endgame portal; precise tier unresolved'}])).values(),...records.filter(x=>x.dlc&&x.lo&&x.encounterKind==='legendary')].map(x=>({...x,mission:43,dlc:true}));
// The full reference is deliberately separate from reviewed runtime routes.
// All raw slots are preserved, including multiple ranges and forms, without pretending legality data proves access.
export {referenceSlots,evolutionRoutes,baseDex,dlcDex};
export const acquisitionCatalog=[...records,...referenceSlots];
for(const r of records){if(r.status==='reviewed'&&!profileFor(r.species,r.form??0)){r.status='catalog-only';r.reason='Species profile not yet bundled';}}
// Dev.14: guaranteed Alpha mastery move, from PKHeX personal_za (blob 022653cf69cc732a73f5200087ff167599200ef5).
const alphaMove=new Map('16:369 129:56 120:58 661:129 667:422 167:91 69:92 544:317 25:231 229:188 688:404 662:369 323:444 552:332 678:85 310:423 319:428 505:441 24:89 80:58 693:58 460:414 713:444 709:157 70:412 530:411 15:200 711:126 354:605 181:605 668:528 303:444 373:89 428:370 35:94 676:428 659:414'.split(' ').map(x=>x.split(':').map(Number)));
for(const r of records.filter(r=>r.encounterKind==='fixed-alpha')) {r.special=alphaMove.get(r.species)??r.special; if(r.zone)r.source='https://www.serebii.net/legendsz-a/alphapokemon.shtml';}
export function availableRecords(ctx,save,{future=false,development=false}={}){
 const owned=[...(save?.party??[]),...(save?.boxes??[])];
 return records.filter(r=>{
  if(!Number.isInteger(ctx.mission)||ctx.mission<1||r.status!=='reviewed'||r.mission==null||ctx.mission<r.mission||(r.lo>ctx.cap&&!development&&!future)||(!future&&r.futureOnly)||(!future&&r.minRankCap&&ctx.cap<r.minRankCap))return false;
  if(!future&&r.maxMission&&ctx.mission>r.maxMission)return false;
  if(!future&&r.requiresConfirmation&&!ctx.confirmedAcquisitions?.includes(r.species))return false;
  if(!future&&r.requiresCompletedQuest2&&save?.sideQuests?.[r.requiresCompletedQuest2]!==255)return false;
  if(r.dlc){const d=ctx.dlc??dlcProgress(save);if(!future&&(!d.started||r.tier&&r.tier>d.tier))return false;if(future&&ctx.mission!==43)return false;if(!future&&r.conditional&&r.sideMission&&!(save?.sideQuests?.[r.sideMission]>0&&save.sideQuests[r.sideMission]<255))return false;}
  if(r.alpha&&!ctx.alpha&&r.sideMission!==1)return false;
  if(r.requiresTM&&!future&&!save?.inventory?.some(i=>i.tm===r.requiresTM&&i.count>0))return false;
  if(r.exclusive==='kanto'&&!future){if(!save)return false;const q=save.sideQuests?.[22];if(!Number.isInteger(q)||q>=255||q<0)return false;const n=save.registeredSpecies??new Set(owned.filter(m=>!m.egg&&baseDex.includes(m.species)).map(m=>m.species)).size;if(q===0&&n<30)return false;}
  if(r.oneOff&&owned.some(m=>!m.egg&&m.species===r.species&&(m.form??0)===(r.form??0)&&(!r.alpha||m.alpha)))return false;
  if(r.sideMission&&!future){const v=save?.sideQuests?.[r.sideMission];if(!Number.isInteger(v)||v<0||v>=255)return false;}
  if(r.requiresCompletedQuest&&!future&&save?.sideQuests?.[r.requiresCompletedQuest]!==255)return false;
  if(r.minShards&&!future&&(save?.inventory??[]).filter(x=>x.id===2618).reduce((n,x)=>n+x.count,0)<r.minShards)return false;
  if(r.minMoney&&!future&&(!Number.isFinite(save?.money)||save.money<r.minMoney))return false;
  if(r.tradeFor&&!future&&!owned.some(m=>m.species===r.tradeFor&&!m.egg&&(r.tradeForm==null||(m.form??0)===r.tradeForm)))return false;
  return true;
 });
}
