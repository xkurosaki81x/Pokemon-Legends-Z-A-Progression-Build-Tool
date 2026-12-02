import {defineConfig, devices} from '@playwright/test';
export default defineConfig({
  testDir: '.', testMatch: '**/*.spec.mjs', fullyParallel: false,
  workers: 1, retries: 0, timeout: 180000, expect: {timeout: 30000},
  reporter: [['list'], ['github']],
  use: {baseURL:'http://127.0.0.1:4173/Pokemon-Legends-Z-A-Progression-Build-Tool/', serviceWorkers:'allow', screenshot:'only-on-failure', trace:'retain-on-failure'},
  projects: [ {name:'Chromium desktop', use:{...devices['Desktop Chrome']}}, {name:'Chromium Android viewport', use:{...devices['Pixel 7'], defaultBrowserType:'chromium'}} ],
  webServer: { command:'node serve.mjs', url:'http://127.0.0.1:4173/Pokemon-Legends-Z-A-Progression-Build-Tool/', timeout:30000, reuseExistingServer:false }
});
