import {dlcProgress} from './dlc-progress.mjs';
// Serebii Main Missions: rank on entry, before promotion battles.
export const promotionRanks=[[4,'Y'],[6,'X'],[7,'W'],[8,'V'],[10,'F'],[14,'E'],[19,'D'],[24,'C'],[30,'B'],[35,'A']];
export const rankCaps={Z:20,Y:25,X:30,W:35,V:40,F:60,E:65,D:70,C:75,B:80,A:100};
export function rankForMission(m){return promotionRanks.filter(([i])=>i<m).at(-1)?.[1]??'Z'}
export const isPromotion=m=>promotionRanks.some(([i])=>i===m);
export function phaseForMission(m){return m<=5?1:m<=10?2:m<=18?3:m<=24?4:m<=31?5:m<=37?6:m<=42?7:8}
// Only the exact confirmed MM5 fingerprint is inferred, not a general mission decoder.
export function inferredMission(s){if(!s||s.laterQuest)return null;const a=s.earlyQuest??[],v=id=>a.find(x=>x.label===id)?.value;return v('01_01')==='255'&&v('01_02')==='255'&&v('02_01')==='255'&&v('02_02')==='255'&&v('03_01')==='255'&&v('03_02')==='10'&&!v('03_03')&&!v('03_04')&&!v('03_05')?5:null;}
export function context(s,manualMission,rankOverride=null,alphaOverride=false){const dlc=dlcProgress(s),inferred=dlc.started?43:inferredMission(s),mission=manualMission??inferred,rank=rankOverride??(mission?rankForMission(mission):null);return {mission,dlc,missionSource:manualMission?'Manual':inferred?(dlc.started?'SM120 completed: DLC access detected':'Inferred from verified MM5 snapshot pattern'):'Unknown',rank,rankSource:rankOverride?'Manual override':rank?'Derived from mission entry':'Unknown',cap:rankCaps[rank]??20,alpha:s?!!s.alphaUnlocked:!!alphaOverride,phase:mission?phaseForMission(mission):null}}
// Training targets are estimates of a practical preparation level, not a hard cap or an obedience rule.
export function trainingLevel(m){if(!m)return 0;return m<=2?6:m===3?10:m===4?14:m===5?20:m===6?24:m===7?27:m===8?30:m===9?32:m<=13?35:m<=18?42:m<=24?48:m<=30?54:m<=35?60:m<=42?65:75}
