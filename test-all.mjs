import fs from 'node:fs';import {spawnSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('./',import.meta.url));let failed=false;
for(const file of fs.readdirSync(root).filter(x=>/\.m?js$/.test(x))){const r=spawnSync(process.execPath,['--check',file],{cwd:root,encoding:'utf8'});if(r.status!==0){failed=true;console.error(r.stderr);}}
console.log('Syntax checks: '+(failed?'FAIL':'PASS'));
for(const [heading,file,args] of [['Dev.14 baseline policy','test-dev14.mjs',[]],['Historical dev.15 helper and nature regression','test-dev15.mjs',[]],['Current dev.16 training and anti-starvation policy','test-dev16.mjs',[]],['Dev.17 acquisition audit','test-dev17.mjs',[]],['Dev.18 acquisition eligibility','test-dev18.mjs',[]],['Dev.19 trade and portal eligibility','test-dev19.mjs',[]],['Dev.20 form and source eligibility','test-dev20.mjs',[]],['Battle builds','test-build-dev12.mjs',[]],...(process.argv.length>2?[['Actual save snapshots','test-saves-dev12.mjs',process.argv.slice(2)]]:[])]){console.log('\n## '+heading);const r=spawnSync(process.execPath,[file,...args],{cwd:root,encoding:'utf8'});process.stdout.write(r.stdout??'');process.stderr.write(r.stderr??'');if(r.status!==0)failed=true;}
if(process.argv.length<=2)console.log('\nActual save tests: NOT RUN (no fixtures supplied; none bundled).');
console.log('\nBrowser tests: separate command, node test-browser-dev20.mjs [save]. Historical tests retain old count/cache/policy expectations.');
process.exitCode=failed?1:0;
