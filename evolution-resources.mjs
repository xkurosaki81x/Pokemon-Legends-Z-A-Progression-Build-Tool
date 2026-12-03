// Reviewed repeatable evolution-item purchases; floors are conservative completed-mission proxies.
export const evolutionItemShops=[
 ...[82,83,84,85].map(id=>({id,mission:11,cost:3000,where:'Stone Emporium',source:'https://allthings.how/stone-emporium-in-pokemon-legends-z-a-location-prices-and-stock/'})),
 ...[80,81,107,108,109,849].map(id=>({id,mission:40,cost:3000,where:'Stone Emporium',source:'https://www.powerpyx.com/pokemon-legends-z-a-all-evolution-item-locations/'})),
 ...[221,233].map(id=>({id,mission:39,cost:4980,where:'Racine Construction',source:'https://bulbapedia.bulbagarden.net/wiki/Racine_Construction'}))
];
export const evolutionItemShop=(id,ctx)=>evolutionItemShops.find(x=>x.id===id&&ctx.mission>=x.mission);
// Other documented sources are informational only; do not assume one-time pickups or random drops are available.
const itemSource='https://www.serebii.net/legendsz-a/items.shtml';
export const evolutionItemSources=[
 [82,'Jaune 5, Magenta 7, Vert 2; SM26/57'],[83,'Magenta 7, Vert 4; SM53'],[84,'Bleu 4; city pickups'],[85,'Wild Zone 5; SM44'],[81,'Wild Zone 16'],[80,'Bleu 4/6; SM93'],[107,'Jaune 7, Magenta 3, sewers'],[108,'Vert 4/6/8; SM83'],[109,'Bleu 5, Jaune 6; SM90'],[849,'Wild Zone 12; SM102'],[221,'SM84; Infinite Royale rewards'],[233,'SM101/114'],[1691,'DLC 4–5-star item drops; appropriate Item Power'],[252,'DLC Hyperspace item drops; appropriate Item Power'],[324,'DLC Hyperspace item drops; appropriate Item Power'],[537,'DLC 4–5-star item drops; SM160'],[647,'SM10; Infinite Royale rewards'],[646,'SM14; Infinite Royale rewards'],[2344,'Vert 6; DLC five-star item drops'],[1861,'Vert 6; DLC five-star item drops'],[1582,'SM75; DLC 2–5-star item drops'],[1592,'SM75; DLC 2–5-star item drops']
].map(([id,locations])=>({id,locations,source:itemSource,policy:evolutionItemShops.some(x=>x.id===id)?'Owned or verified purchase; other sources informational':'Inventory only; pickup/quest/drop not assumed'}));
