// Source-checked form distinctions. These are acquisition annotations, not legality flags.
const wiki='https://bulbapedia.bulbagarden.net/wiki/List_of_Pok%C3%A9mon_in_Pok%C3%A9mon_Legends:_Z-A';
const viv='https://bulbapedia.bulbagarden.net/wiki/Vivillon_(Pok%C3%A9mon)';
const event='https://www.pokemon.com/us/news/receive-a-spewpa-that-can-evolve-into-a-random-vivillon-pattern-in-pokemon-legends-z-a';
const pokeball='https://www.pokemon.com/br/noticias/receba-vivillon-com-padrao-poke-ball-no-pokemon-legends-z-a';
const regional='https://www.dexerto.com/wikis/pokemon-legends-z-a/all-regional-forms-and-evolutions/';
const patterns=['Icy Snow','Polar','Tundra','Continental','Garden','Elegant','Meadow','Modern','Marine','Archipelago','High Plains','Sandstorm','River','Monsoon','Savanna','Sun','Ocean','Jungle','Fancy','Poké Ball'];
export function formAvailability(id,f){
 if([664,665,666].includes(id)){
  const name=patterns[f]??'Unknown pattern';
  if(f===6)return {name,category:'native-wild',detail:'Lumiose Meadow pattern; evolves preserving pattern',source:viv};
  if(f===4)return {name,category:'dlc-wild',detail:'Garden pattern in Hyperspace; evolves preserving pattern',source:viv};
  if(f===8)return {name,category:id===664?'external-or-unverified':'native-quest',detail:id===664?'SM021 gives Spewpa, not Scatterbug; no reviewed native Scatterbug route':'SM021 gives Marine Spewpa; evolves preserving pattern',source:viv};
  if(f===19)return {name,category:id===666?'time-limited-event':'external-or-unverified',detail:id===666?'Poké Ball Vivillon Mystery Gift distribution Nov 6 2026 to Feb 26 2027 01:59 UTC; claim not decoded; not an automatic candidate':'Gift gives evolved Vivillon, not its pre-evolutions; no reviewed native route',source:pokeball};
  return {name,category:id===664?'external-or-unverified':'past-event-or-transfer',detail:id===664?'No reviewed native capture; past distribution gave Spewpa, not Scatterbug':'Random Spewpa event ended Nov 19 2026 01:59 UTC; no repeatable native route established; HOME/owned specimens not excluded',source:id===664?viv:event};
 }
 if([669,670,671].includes(id)&&f<=4)return {name:['Red','Yellow','Orange','Blue','White'][f]+' Flower',category:'native-wild-or-evolution',detail:'Flower color persists through evolution; reviewed routes or owned resource required',source:'https://allthings.how/pokemon-legends-z-a-where-to-find-every-flabebe-flower-color/'};
 if(id===670&&f===5)return {name:'Eternal Flower',category:'native-quest',detail:'One-time postgame gift after 15 Infinite Royale reward matches; manual unclaimed confirmation',source:'https://www.thonky.com/pokemon-legends-z-a/post-game'};
 if(id===479&&f>=1&&f<=5)return {name:['','Heat','Wash','Frost','Fan','Mow'][f],category:'dlc-wild-or-form-change',detail:'Five-star captures; Rotom Catalog from SM170 also enables changing form; owned transformation not yet modeled',source:'https://allthings.how/how-to-get-rotom-and-all-rotom-forms-in-pokemon-legends-z-a-mega-dimension/'};
 if(id===52)return {name:['Kantonian','Alolan','Galarian'][f],category:'dlc-wild',detail:'Regional form-specific Hyperspace encounters',source:regional};
 if([122,705,706,713].includes(id)&&f===1)return {name:id===122?'Galarian':'Hisuian',category:'dlc-wild',detail:id===122?'Galarian Mr. Mime in Hyperspace':'Hisuian form requires five-star special scans',source:id===122?regional:'https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Legends:_Z-A_%E2%80%93_Mega_Dimension'};
 if(id===876)return {name:['Male','Female'][f],category:'dlc-wild',detail:'Both forms occur in Normal Hyperspace zones',source:'https://www.serebii.net/legendsz-a/hyperspacewildzone/normal.shtml'};
 if(id===931)return {name:['Green','Blue','Yellow','White'][f]+' Plumage',category:'dlc-wild',detail:'Four plumages in one-star Hyperspace; exact color per cluster not asserted',source:wiki};
 if(id===978)return {name:['Curly','Droopy','Stretchy'][f],category:'dlc-wild',detail:'Three forms in four-star Water Hyperspace; exact form per cluster not asserted',source:'https://bulbapedia.bulbagarden.net/wiki/Tatsugiri'};
 if(id===999&&f===1)return {name:'Roaming',category:'transfer-only-documented',detail:'HOME transfer route documented, no native capture slot; already owned usable',source:'https://bulbapedia.bulbagarden.net/wiki/Gimmighoul_(Pok%C3%A9mon)'};
 return null;
}
// Source-checked examples; all ranges must be contained by a bundled legality slot.
// pool null means documented type/tier but not exact per-form cluster assignment.
const portal=(species,form,tier,type,lo,hi,pool,focus)=>({species,form,tier,type,lo,hi,pool,focus,source:`https://www.serebii.net/legendsz-a/hyperspacewildzone/${type.toLowerCase()}.shtml`});
export const formPortalExamples=[
 portal(52,0,1,'Normal',16,18,3,'Meowth / Bunnelby / Patrat'),
 portal(52,1,1,'Dark',17,19,3,'Meowth / Sandile / Scraggy'),
 portal(52,2,2,'Steel',19,21,null,'Galarian Meowth clusters'),
 portal(122,1,3,'Ice',33,35,null,'Galarian Mr. Mime clusters'),
 portal(122,1,4,'Ice',40,42,8,'Mr. Rime / Glalie / Amaura'),
 portal(705,1,5,'Dragon',55,57,1,'Goodra / Arctibax / Baxcalibur'),
 portal(706,1,5,'Dragon',56,58,1,'Goodra / Arctibax / Baxcalibur'),
 portal(713,1,5,'Ice',55,57,1,'Avalugg / Arctibax / Baxcalibur'),
 portal(664,4,1,'Bug',12,14,2,'Wimpod / Vivillon / Vivillon'),
 portal(665,4,1,'Bug',13,15,2,'Wimpod / Vivillon / Vivillon'),
 portal(666,4,1,'Bug',15,17,2,'Wimpod / Vivillon / Vivillon'),
 ...[0,1].map(f=>portal(876,f,3,'Normal',24,26,null,'Indeedee clusters')),
 ...[0,1,2,3].map(f=>portal(931,f,1,'Normal',17,19,null,'Squawkabilly clusters')),
 ...[0,1,2].map(f=>portal(978,f,4,'Water',38,40,null,'Tatsugiri clusters')),
 ...[1,2,3,4,5].map(f=>portal(479,f,5,'Electric',54,56,null,'Rotom appliance form'))
];
