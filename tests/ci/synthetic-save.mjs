// Deterministic, fabricated binary fixture. No real save bytes, trainer data or user IDs.
// Format constants match the ZA parser / PKHeX-compatible block format, not a private save.
import {createHash} from 'node:crypto';
const hex=s=>Buffer.from(s,'hex');
const intro=hex('9ec99cd70ed33c44fb9303dceb39b42a1947e9634ba2334416bf82a2ba6355b63d9df24b5f7b6ab2621dc21b68e5c8b53a059000e8a8103de2ecf00cb2ed4f6d');
const outro=hex('d6c01c598bc8b8cb46e153fc828c757513e045df32693c75f059f8d9a25fb217e08052dbea8973997579afcb2e8007e6f126e0030ae66ff641bf7e59c2ae55fd');
const pad=hex('a092d10607db32a1ae01f5c51e844fe353ca37f4a7b04da018b7c297da5f532b75fa4816f8d48a6f6105f4e2fd04b5a30ffc4492cb32e61bb9b12e01b0565336d2d1503dde5b2e0e52fddf2f7bca6350a4675d2317c052e1a6307c2bb670365b2a276933f5637b363f269ba3ed7a5300a448b3509e14a052de7e102b1b776e');
const total=0x309fb3;
const rng=seed=>{const step=s=>{s=(s^(s<<2))>>>0;s=(s^(s>>>15))>>>0;return(s^(s<<13))>>>0;};let n=0;for(let s=seed;s;s=(s&(s-1))>>>0)n++;while(n--)seed=step(seed);let i=0;return()=>{const b=(seed>>>(8*i))&255;if(++i===4){i=0;seed=step(seed)}return b;};};
function encode(key,data){const b=Buffer.alloc(9+data.length);b.writeUInt32LE(key);b[4]=4;b.writeUInt32LE(data.length,5);data.copy(b,9);const next=rng(key);for(let i=4;i<b.length;i++)b[i]^=next();return b;}
function mon(species,level,nature,alpha,moves){const b=Buffer.alloc(344);b.writeUInt32LE(0x12345678);b.writeUInt16LE(species,8);b[0x20]=nature;b[0x21]=nature;b[0x23]=alpha?1:0;b[0x112]=100;b[0x11f]=level;b[0x125]=level;b[0x148]=level;b.writeUInt32LE(0x3fffffff,0x8c);if(alpha)b[0x26]=252;moves.forEach((id,i)=>b.writeUInt16LE(id,0x72+i*2));let sum=0;for(let i=8;i<0x148;i+=2)sum=(sum+b.readUInt16LE(i))&65535;b.writeUInt16LE(sum,6);return b;}
export function syntheticSave(){
 const party=Buffer.alloc(480*6), box=Buffer.alloc(408), items=Buffer.alloc(48000), mable=Buffer.alloc(12), money=Buffer.alloc(4), quest=Buffer.alloc(16);
 [[159,22,3,false,[55,44]],[281,20,15,false,[93,574]],[448,29,15,true,[396,232]],[246,21,18,false,[44,88]],[130,32,3,true,[44,56]],[214,22,3,false,[33,42]]].forEach((args,i)=>mon(...args).copy(party,i*480));
 mon(280,8,15,false,[93]).copy(box);
 mable.writeUInt32LE(7,0);mable.writeUInt32LE(6,4);mable.writeUInt32LE(4900,8);money.writeUInt32LE(10000);quest.writeBigUInt64LE(0x58145be185020df7n,0);quest.writeBigUInt64LE(255n,8);
 const blocks=[[0x3aa1a9ad,party],[0x0d66012c,box],[0x21c9bd44,items],[0x85dbdce9,mable],[0x4f35d0dd,money],[0xb9b223b9,quest]];
 const filler=total-32-blocks.reduce((n,[,b])=>n+9+b.length,0)-9;
 blocks.push([0x01020304,Buffer.alloc(filler)]);blocks.sort((a,b)=>a[0]-b[0]);
 const payload=Buffer.concat(blocks.map(([k,b])=>encode(k,b)));for(let i=0;i<payload.length;i++)payload[i]^=pad[i%127];
 return Buffer.concat([payload,createHash('sha256').update(intro).update(payload).update(outro).digest()]);
}
