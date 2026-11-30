import {data} from './game-data.mjs';
// Acquisition audit, 2026-12-01. National dex IDs. Zone rosters & mission gates:
// https://www.serebii.net/legendsz-a/wildzones.shtml
// Ordinary and Alpha ranges: https://rotomlabs.net/locations/legends-z-a/wild-zone-N
// Guaranteed Alpha: https://www.serebii.net/legendsz-a/alphapokemon.shtml
// Roster inclusion is not proof of a particular spawn level or objective gate.
// format id:low:high, or id alone when level/access details still need verification.
const ordinary=[
'659:3:4 661:3:4 179:3:5 16:3:5 664:3:4 13:3:4 172:4:5',
'406:5:6 129:5:7 504:5:7 688:5:8 120:5:7 14:7:8',
'25:6:8 661 667:6:8 669:5:7 672:6:8 674:7:8 677:7:8',
'23:8:10 92:9:10 167:7:8 504:8:9 665:9:10 679:10:11',
'16:11:13 17:18:20 63:12:14 69:11:13 309:16:19 504:11:13 543:14:15 659:11:13 661:11:13 662:18:20 688:13:14',
'129:17:20 180:19:20 228:17:18 307:19:20 333:17:19 427:17:18 688:19:20',
'14:19:20 92 315:20:22 353:20:22 449:20:22 531:20:22 582:19:21 662 670:20:22',
'66:24:24 322:23:23 323 443:24:24 529:23:23 551:23:23 552:29:29',
'64:28:30 302:28:30 303:27:29 662:27:30 677:27:29 678 703:28:30 310',
'79:30:32 120:31:33 318:30:31 602:31:32 69:29:31 319 505:30:32 24:31:33',
'79:30:31 80 130:31:32 618:31:32 676:30:32 686:31:33 692:30:31 693',
'225:32:32 361:32:32 459:32:32 460 582:35:35 673:32:32 712:32:32 713 66:32:32 67:34:34',
'123:37:39 127:36:38 214:36:38 708:36:37 709 70:36:37 666:36:37',
'95:37:39 304:28:30 305:38:39 529:28:30 530:38:39 587:36:37 694:37:38',
'15:41:41 246:40:40 544:40:40 545:42:42 93:40:40 710:42:42 711 353:40:40 354 709:40:41 714',
'180:40:41 181 308:40:42 671:42:43 121:41:43 689:41:43 656:20:25 870:41:42',
'650:20:25 660:44:46 668:44:47 303 227:45:46 608:45:46 707:44:46',
'333:44:45 334:46:47 371:44:45 373 428 653:20:25 714:44:45 715:48:49',
'35:48:50 115:50:51 133:48:49 173:49:50 531:50:51 676:48:51 780:49:51',
'306:54:55 560:54:56 569:53:55 1:53:54 152:54:55 407:53:54 282:53:54 4:53:54 498:54:55 450:54:55 448:54:55 7:53:54 158:54:55 687:54:55 691:53:54'];
export const zoneGate=[3,5,5,5,5,5,10,10,10,10,15,15,15,20,20,25,25,30,30,39];
export const records=[];
function add(species,mission,where,lo,hi,opts={}){records.push({species,mission,where,lo:lo??null,hi:hi??null,status:lo?'reviewed':'catalog-only',...opts})}
ordinary.forEach((s,i)=>s.split(' ').forEach(v=>{const [id,lo,hi]=v.split(':').map(Number);add(id,zoneGate[i],`Wild Zone ${i+1}`,lo,hi,{zone:i+1,source:[4,5,19].includes(i)?`https://bulbapedia.bulbagarden.net/wiki/Wild_Zone_${i+1}`:`https://rotomlabs.net/locations/legends-z-a/wild-zone-${i+1}`,status:lo?'reviewed':'catalog-only',lowerBound:!!lo&&lo===hi,...(id===679?{condition:'Night'}:{})})}));
// Guaranteed Alpha rows; never synthesize a random Alpha as a guaranteed spawn.
const alpha=[
'16:24:26:369','129:30:32:56 120:30:32','661:30:31 667:23:24','167:20:21','69:24:25 544:27:28','25:40:42 229:32:33 688:32:34','662:32:33','323:39:40 552:37:38','678:41:42 310:40:41','319:41:43 505:41:43 24:50:52','80:42:44 693:42:44','460:43:45 713:54:56','709:47:48 70:46:47','530:48:49','15:51:52 711:52:53 354:52:53','181:52:53','668:56:57 303:56:57','373:61:62 428:55:56','35:58:60 676:58:61','26:63:64 36:63:64 65:64:65 68:64:65 71:63:64 94:63:64 115:64:65 121:63:64 127:63:64 130:64:65 134:63:64 135:63:64 136:63:64 149:64:65 168:63:64 214:63:64 225:63:64 227:63:64 248:64:65 282:64:65 302:63:64 306:64:65 308:63:64 334:64:65 359:64:65 376:63:64 407:63:64 445:64:65 448:64:65 450:63:64 470:63:64 471:63:64 475:64:65 478:63:64 512:63:64 514:63:64 516:63:64 545:63:64 553:63:64 560:63:64 569:64:65 584:63:64 604:64:65 609:64:65 618:63:64 660:63:64 663:63:64 666:63:64 671:64:65 673:63:64 675:64:65 676:63:64 681:64:65 687:64:65 689:64:65 691:64:65 695:64:65 700:63:64 701:63:64 702:63:64 703:63:64 706:64:65 707:63:64 711:63:64 715:63:64 780:64:65 870:64:65'];
alpha.forEach((s,i)=>s.split(' ').forEach(v=>{const [id,lo,hi,special]=v.split(':').map(Number);add(id,Math.max(5,zoneGate[i]),`Wild Zone ${i+1}`,lo,hi,{zone:i+1,alpha:true,special,condition:i===19?'Randomized central Alpha pool; reset spawns to find species':'Guaranteed Alpha after SM001',encounterKind:i===19?'random-alpha-pool':'fixed-alpha',source:'https://www.serebii.net/legendsz-a/alphapokemon.shtml'})}));
// These individual city routes have independent early-game documentation. Mission 5
// is a conservative entry point; free exploration during the mission is required.
const citySource='https://www.siliconera.com/where-to-find-ralts-in-pokemon-legends-z-a/';
add(280,5,'Vert Sector 4 · courtyard behind Café Classe',10,12,{condition:'Free city exploration',source:citySource});
add(280,5,'Vert Sector 4 · courtyard behind Café Classe',20,22,{alpha:true,encounterKind:'random-alpha',condition:'Rare Alpha; not a guaranteed spawn',source:'https://rotomlabs.net/dex/legends-z-a/ralts'});
add(447,5,'Magenta Sector 9 · blue rooftop, northeast ladder',17,19,{condition:'Sunny daytime; ladder access during free exploration',source:'https://rotomlabs.net/locations/legends-z-a/magenta-district?pokemon=ralts',routeSource:'https://gamerpillar.com/where-to-find-riolu-in-pokemon-legends-z-a/'});
add(447,17,'Rouge Sector 4 · Passage Ombrage rooftop',15,18,{condition:'Sunny daytime; documented Roto-Glide route after MM16',source:'https://raiderking.com/pokemon-legends-z-a-riolu-locations/'});
add(447,17,'Rouge Sector 4 · Passage Ombrage rooftop',25,28,{alpha:true,encounterKind:'random-alpha',condition:'Sunny daytime; rare Alpha, not guaranteed; Roto-Glide',source:'https://rotomlabs.net/dex/legends-z-a/riolu'});
add(147,5,'Bleu Sector 9 · rooftop',20,23,{condition:'Free city exploration; rare encounter',source:'https://www.gamespot.com/gallery/best-pokemon-to-catch-early-in-pokemon-legends-z-a-and-where-to-find-them/2900-7138/'});
add(133,5,'Vert Sector 9 · courtyard',14,16,{condition:'After Emma introduces side missions; Rock Smash; sunny weather',source:'https://www.nintendolife.com/guides/pokemon-legends-z-a-where-to-catch-eevee',requiresTM:4});
// Other district encounters catalogued without assuming earliest access, levels, or traversal.
for(const [id,where] of [[133,'Vert Sector 9 courtyard / Magenta Sector 9 roof'],[701,'Magenta Sector 1 · rooftop'],[303,'Bleu Sector 8'],[704,'Vert Sector 9 bridge · rain'],[280,'Bleu Sector 7 / Magenta Sector 7 / Rouge Sector 2'],[447,'Bleu Sector 5 / Magenta Sector 9 / Vert Sector 8 rooftops'],[511,'City district encounters'],[513,'City district encounters'],[515,'City district encounters'],[682,'City district encounters'],[684,'City district encounters'],[700,'Evolution of Eevee'],[669,'City rooftop encounter'],[63,'City district encounters'],[353,'City district encounters'],[333,'City district encounters'],[120,'City district encounters']])add(id,null,where,null,null,{source:'https://www.serebii.net/pokearth/lumiosecity/',status:'catalog-only',condition:'Exact mission/traversal gate pending'});
add(214,5,'SM002 · trade Pikachu for Bois',12,12,{condition:'After Emma assigns side missions; requires spare Pikachu',tradeFor:25,oneOff:true,source:'https://www.serebii.net/legendsz-a/ingametrades.shtml'});
add(659,5,'SM001 · A Big Ol’ Bunnelby',10,10,{alpha:true,special:414,oneOff:true,condition:'Complete the required Alpha side mission',source:'https://www.serebii.net/legendsz-a/alphapokemon.shtml'});
add(447,11,'SM024 · trade Abra',25,25,{tradeFor:63,oneOff:true,condition:'After rival battle in MM10; requires Abra',source:'https://www.serebii.net/legendsz-a/sidemissions/anabraplaymate.shtml'});
for(const id of [1,4,7])add(id,9,'SM022 · choose ONE Kanto starter',5,5,{exclusive:'kanto',oneOff:true,futureOnly:true,condition:'After MM8 promotion; one gift choice; claimed status not decoded',source:'https://advent.serebii.net/legendsz-a/sidemissions/acallfrommable.shtml'});
add(302,5,'SM003 · Sableye in the Cemetery',10,10,{oneOff:true,futureOnly:true,condition:'Catch during quest encounter; completion not decoded',source:'https://bulbapedia.bulbagarden.net/wiki/Walkthrough%3APok%C3%A9mon_Legends%3A_Z-A/Side_Missions_1-20'});
for(const id of [511,513,515])add(id,null,'Bleu Sector 6 · northwest rooftop',24,27,{status:'catalog-only',condition:'Alternating elemental monkey encounter; earliest traversal gate pending',source:'https://pokemaps.net/maps/lza/lumiose/bleu-sector-6'});
for(const [id,lo,hi,where,source] of [[447,16,18,'Bleu Sector 5 rooftop','bleu-district'],[447,15,17,'Vert Sector 8 rooftop','vert-district'],[133,16,18,'Magenta Sector 9','magenta-district'],[303,20,22,'Magenta Sector 9','magenta-district'],[568,13,15,'Magenta Sector 9','magenta-district'],[701,23,35,'Magenta Sector 9','magenta-district']])add(id,null,where,lo,hi,{status:'catalog-only',condition:'Exact earliest objective/access gate pending; range may include alpha',source:'https://rotomlabs.net/locations/legends-z-a/'+source});
for(const id of [142,696,698])add(id,11,'SM027 · fossil restoration at Research Lab',null,null,{condition:'After MM10 rogue Mega unlock; requires fossil',source:'https://www.serebii.net/legendsz-a/sidemissions/restoredfromafossil.shtml'});
add(94,20,'MM20 · Rust Syndicate story encounter',null,null,{condition:'Exact objective and capture level pending',source:'https://www.thonky.com/pokemon-legends-z-a/list-of-pokemon-locations'});
add(280,null,'Mystery Gift Ralts with Gardevoirite',null,null,{status:'expired',condition:'Distribution ended 2026-02-28; already owned still eligible',source:'https://www.serebii.net/legendsz-a/internetevents.shtml'});
for(const [id,m] of [[716,40],[717,41],[718,42]])add(id,m,'Postgame legendary mission',null,null,{condition:'Completion of capture objective required',source:'https://www.serebii.net/legendsz-a/legendary.shtml'});
for(const r of records){if(r.status==='reviewed'&&!data.has(r.species)){r.status='catalog-only';r.reason='Species profile not yet bundled';}if(r.zone===20&&r.alpha)r.source='https://bulbapedia.bulbagarden.net/wiki/Wild_Zone_20';}
export function availableRecords(ctx,save,{future=false}={}){const owned=[...(save?.party??[]),...(save?.boxes??[])];return records.filter(r=>r.status==='reviewed'&&(!r.futureOnly||future)&&r.mission!=null&&ctx.mission>=r.mission&&r.lo<=ctx.cap&&(!r.alpha||ctx.alpha)&&(!r.requiresTM||future||save?.inventory.some(i=>i.tm===r.requiresTM&&i.count>0))&&(!r.oneOff||!owned.some(m=>m.species===r.species&&(!r.alpha||m.alpha)))&&(!r.tradeFor||future||owned.some(m=>m.species===r.tradeFor)));}
