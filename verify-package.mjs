import fs from 'node:fs';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
const manifest=JSON.parse(fs.readFileSync(new URL('./PACKAGE-MANIFEST.json',import.meta.url),'utf8'));
assert.equal(manifest.version,'1.1.0-dev.17');
for(const file of manifest.files){assert(!/(^|\/)(main|backup)$|\.bak$|\.pa9$/i.test(file.path));assert(!file.path.includes('..'));const b=fs.readFileSync(new URL('./'+file.path,import.meta.url));assert.equal(b.length,file.bytes);assert.equal(createHash('sha256').update(b).digest('hex'),file.sha256,file.path);}
for(const required of ['index.html','app.mjs','optimizer.mjs','battle-build.mjs','move-metadata.mjs','sw.js','README.md','DEV14-AUDIT.md','DEV15-AUDIT.md','DEV16-AUDIT.md','test-dev16.mjs','test-dev17.mjs','DEV17-AUDIT.md','generate-acquisition-audit.mjs','.github/workflows/validation.yml','tests/ci/browser.spec.mjs','TEST-RESULTS.txt','LICENSE.txt'])assert(manifest.files.some(x=>x.path===required));
console.log(`PASS package manifest: ${manifest.files.length} source/data/test/artwork/documentation files, content hashes verified; root entry and no save fixtures.`);
