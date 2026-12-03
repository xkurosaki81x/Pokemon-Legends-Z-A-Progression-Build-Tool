// Dev.18: documented one-time encounters; the user confirms the currently unclaimed route.
// Do not infer claims from absence in party/boxes or from an assumed story flag.
const source='https://bulbapedia.bulbagarden.net/wiki/List_of_in-game_event_Pok%C3%A9mon_in_Pok%C3%A9mon_Legends:_Z-A';
export const oneTimeRoutes=[
 [716,40,'MM40 · defeat anomalous Alphas, then catch Xerneas in Wild Zone 11'],
 [717,40,'MM41 · complete three Rogue Mega simulations, then catch Yveltal in Rouge Sector 2'],
 [718,42,'MM42 · after Xerneas and Yveltal, catch Zygarde in Wild Zone 20'],
 [719,39,'EX1 · redeem Diancite Mystery Gift, then catch Diancie in Magenta Sector 8'],
 [150,39,'EX2 · redeem both Mewtwonite Mystery Gifts, then catch Mewtwo in Lysandre Labs B3F'],
 [485,43,'HM09 · complete survey and catch Heatran in Hyperspace Infernal Arena'],
 [491,43,'HM11 · prepare the Bad Dreams Cruller and catch Darkrai'],
 [383,43,'HM13 · prepare Omega Old-Fashioned and catch Groudon'],
 [382,43,'HM14 · prepare Alpha Old-Fashioned and catch Kyogre'],
 [384,43,'HM12 · after HM13 and HM14, prepare Delta Old-Fashioned and catch Rayquaza'],
 [807,43,'EX3 · complete all Hyperspace missions and EX1/EX2; prepare Plasma Donut and catch Zeraora']
].map(([species,mission,condition])=>({species,mission,condition,source,requiresConfirmation:true,gatePrecision:'Documented objective; current unclaimed status must be confirmed'}));
export function applyEligibility(records){
 for(const route of oneTimeRoutes){const r=records.find(x=>x.species===route.species&&x.encounterKind==='legendary'&&x.status==='catalog-only');if(r)Object.assign(r,route,{status:'reviewed',oneOff:true});}
 for(const r of records.filter(x=>x.encounterKind==='special-scan')){r.requiresConfirmation=true;r.gatePrecision='SM188 completed; confirm unclaimed scan route';if([380,381].includes(r.species)){r.requiresCompletedQuest2=189;r.condition+='; SM189 completed';}}
 for(const r of records.filter(x=>x.encounterKind==='hyperspace'&&x.tier===5)){r.requiresCompletedQuest=188;r.condition+='; random special scan costs 25,000 survey points; no guaranteed portal';}
}
export function eligibleConfirmationRoutes(records,ctx,save){const owned=[...(save?.party??[]),...(save?.boxes??[])];return records.filter(r=>r.requiresConfirmation&&r.status==='reviewed'&&ctx.mission>=r.mission&&(!r.maxMission||ctx.mission<=r.maxMission)&&(!r.dlc||ctx.dlc?.started)&&(!r.requiresCompletedQuest||save?.sideQuests?.[r.requiresCompletedQuest]===255)&&(!r.requiresCompletedQuest2||save?.sideQuests?.[r.requiresCompletedQuest2]===255)&&!owned.some(m=>!m.egg&&m.species===r.species&&(m.form??0)===(r.form??0)));}
