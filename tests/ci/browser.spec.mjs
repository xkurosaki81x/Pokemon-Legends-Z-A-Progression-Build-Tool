import {test,expect} from '@playwright/test';
import {syntheticSave} from './synthetic-save.mjs';
import fs from 'node:fs';
const version=JSON.parse(fs.readFileSync(new URL('../../package.json',import.meta.url),'utf8')).version;
const cache=`za-root-v${version}`;
const finale=/Locked finale: Feraligatr · Gardevoir · Lucario · Garchomp · Tyranitar · Charizard/;
async function importFixture(page){
 await page.locator('[data-tab=smart]').click();
 await page.locator('#file').setInputFiles({name:'ci-synthetic-main',mimeType:'application/octet-stream',buffer:syntheticSave()});
 await expect(page.locator('#save')).toContainText('Validated snapshot');
 await expect(page.locator('#save')).toContainText('ci-synthetic-main');
 await page.locator('[data-tab=guide]').click();
 // Dev.14 shows this control inside a details element. Open it when needed.
 const details=page.locator('.checkpoint-controls');
 if(!(await details.evaluate(el=>el.open)))await details.locator('summary').click();
 await page.locator('[data-field=mission]').selectOption('5');
 await expect(page.locator('#phase-tabs')).toBeHidden();
 await expect(page.locator('#phase .build-table')).toHaveCount(2);
 await expect(page.locator('#phase')).toContainText(finale);
 await expect(page.getByRole('heading',{name:/Best Currently Obtained/})).toBeVisible();
 await expect(page.getByRole('heading',{name:/Best Currently Obtainable/})).toBeVisible();
}
test('guide, import, two tables, cache upgrade and offline re-import',async({page,context})=>{
 const errors=[];page.on('pageerror',err=>errors.push(String(err)));
 await page.goto('__ci_seed.html');
 await page.evaluate(async()=>{await caches.open('za-root-ci-stale');});
 await page.goto('./');
 await expect(page.locator('#version')).toContainText(version);
 await expect(page.locator('#phase .build-table')).toHaveCount(1);
 await expect(page.locator('#phase')).toContainText(finale);
 await expect(page.locator('#phase')).toContainText('Recommended nature:');
 await expect(page.locator('#phase')).toContainText('Current nature:');
 await expect(page.locator('#phase')).not.toContainText('Compared training target:');
 await expect(page.locator('#phase')).toContainText('Projected stats');
 await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller),{timeout:30000}).toBe(true);
 const keys=await page.evaluate(()=>caches.keys());expect(keys).toContain(cache);expect(keys).not.toContain('za-root-ci-stale');
 const cached=await page.evaluate(async cache=>{const c=await caches.open(cache);return(await c.keys()).map(x=>new URL(x.url).pathname.split('/').at(-1));},cache);
 for(const file of ['index.html','optimizer.mjs','battle-build.mjs','save-parser.mjs','acquisition-eligibility.mjs','evolution-resources.mjs','portal-reference.mjs','form-availability.mjs','app.mjs','style.css','158.png'])expect(cached).toContain(file);
 await importFixture(page);
 const tables=page.locator('#phase .build-table');await expect(tables.nth(1)).toContainText('Lucario');await expect(tables.nth(1)).toContainText('Above current obedience limit');
 // Selecting a mission re-renders and closes the checkpoint details. Reopen through the UI.
 const controls=page.locator('.checkpoint-controls');
 if(!(await controls.evaluate(el=>el.open)))await controls.locator('summary').click();
 await page.locator('[data-field=mission]').selectOption('7');
 await expect(page.locator('#phase .build-table')).toHaveCount(2);
 await expect(page.locator('#phase .build-table').nth(1)).toContainText('Pupitar');
 await expect(page.locator('#phase .build-table').nth(1)).toContainText('Next finale milestone: Tyranitar');
 // Check trade opt-in and reset through normal UI; both tables must still render.
 const eligibility=page.locator('.eligibility-controls');
 if(!(await eligibility.evaluate(el=>el.open)))await eligibility.locator('summary').click();
 const trade=page.locator('[data-field=tradeConfirmed]');await expect(trade).not.toBeChecked();await trade.check();await expect(trade).toBeChecked();await expect(page.locator('#phase .build-table')).toHaveCount(2);await trade.uncheck();await expect(trade).not.toBeChecked();
 // A corrupt import must preserve the last validated snapshot.
 await page.locator('[data-tab=smart]').click();const corrupt=syntheticSave();corrupt[100]^=1;
 await page.locator('#file').setInputFiles({name:'ci-corrupt',mimeType:'application/octet-stream',buffer:corrupt});
 await expect(page.locator('#banner')).toContainText('Import rejected');await expect(page.locator('#save')).toContainText('ci-synthetic-main');
 // Save bytes are intentionally RAM-only. Reloading must not persist the snapshot.
 await context.setOffline(true);
 try{
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.locator('#version')).toContainText(version);
  await expect(page.locator('#phase .build-table')).toHaveCount(1);
  await expect(page.locator('#save')).toContainText('No snapshot decoded');
  await importFixture(page);
 }finally{await context.setOffline(false);}
 expect(errors).toEqual([]);
});
