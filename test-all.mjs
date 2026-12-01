import fs from 'node:fs';import {spawnSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('./',import.meta.url));let failed=false;
for(const file of fs.readdirSync(root).filter(x=>/\.m?js$/.test(x))){const r=spawnSync(process.execPath,['--check',file],{cwd:root,encoding:'utf8'});if(r.status!==0){failed=true;console.error(r.stderr);}}
console.log('Syntax checks: '+(failed?'FAIL':'PASS'));
for(const [heading,file,args] of [['Battle builds','test-build-dev12.mjs',[]],['Full data, evolutions, DLC and checkpoint simulation','test-full-dev12.mjs',[]],['Alpha, obedience, retention and item regressions','test-dev9.mjs',[]],['Acquisition regressions','test-acquisition-dev8.mjs',[]],...(process.argv.length>2?[['Actual save snapshots','test-saves-dev12.mjs',process.argv.slice(2)]]:[])]){console.log('\n## '+heading);const r=spawnSync(process.execPath,[file,...args],{cwd:root,encoding:'utf8'});process.stdout.write(r.stdout??'');process.stderr.write(r.stderr??'');if(r.status!==0)failed=true;}
if(process.argv.length<=2)console.log('\nActual save tests: NOT RUN (no fixtures supplied; none bundled).');
console.log('\nBrowser tests: separate command, node test-browser-dev12.mjs [save]. Historical dev.5–11 scripts retain old count/cache expectations; test-full-dev12 supersedes their full-data checks.');
process.exitCode=failed?1:0;
