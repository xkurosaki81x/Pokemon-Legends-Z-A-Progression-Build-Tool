// Dev.19: selected source-verified single-type portal clusters. Each row identifies one
// example pool, not an exclusive pool or a probability of rolling that portal.
// Capture levels are base (not temporary donut-boosted levels). Alpha variants remain catalog-only.
const source='https://www.serebii.net/legendsz-a/hyperspacewildzone/fighting.shtml';
const pools=[
 [1,1,'Clobbopus / Pancham / Meditite',[[852,21,23],[674,17,19],[307,19,21]]],
 [1,2,'Clobbopus / Machop / Meditite',[[66,16,18]]],
 [1,4,'Mankey / Pancham / Meditite',[[56,16,18]]],
 [4,1,'Machamp / Pangoro / Scrafty',[[68,42,44],[67,39,41],[675,40,42],[674,36,38],[560,42,44],[559,37,39]]],
 [4,2,'Machamp / Heracross / Lucario',[[214,39,41],[448,40,42],[447,34,36]]],
 [4,4,'Machamp / Scrafty / Emboar',[[500,41,43],[499,36,38]]],
 [4,5,'Pangoro / Scrafty / Chesnaught',[[652,41,43],[651,36,38]]],
 [4,6,'Blaziken / Pangoro / Lucario',[[257,41,43],[256,36,38]]],
 [4,7,'Crabominable / Machamp / Heracross',[[740,38,40],[739,35,37]]],
 [4,8,'Crabominable / Heracross / Gallade',[[475,39,41],[281,37,39]]],
 [4,10,'Grapploct / Machamp / Pangoro',[[853,41,43],[852,37,39]]]
];
export const portalExamples=pools.flatMap(([tier,pool,focus,rows])=>rows.map(([species,lo,hi])=>({species,form:0,tier,pool,focus,lo,hi,type:'Fighting',source})));
