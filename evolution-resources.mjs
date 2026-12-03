// Reviewed repeatable evolution-item purchases; floors are conservative completed-mission proxies.
export const evolutionItemShops=[
 ...[82,83,84,85].map(id=>({id,mission:11,cost:3000,where:'Stone Emporium',source:'https://allthings.how/stone-emporium-in-pokemon-legends-z-a-location-prices-and-stock/'})),
 ...[80,81,107,108,109,849].map(id=>({id,mission:40,cost:3000,where:'Stone Emporium',source:'https://www.powerpyx.com/pokemon-legends-z-a-all-evolution-item-locations/'})),
 ...[221,233].map(id=>({id,mission:39,cost:4980,where:'Racine Construction',source:'https://bulbapedia.bulbagarden.net/wiki/Racine_Construction'}))
];
export const evolutionItemShop=(id,ctx)=>evolutionItemShops.find(x=>x.id===id&&ctx.mission>=x.mission);
