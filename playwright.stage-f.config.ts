import {defineConfig} from 'playwright/test';
import original from './playwright.config';
import {resolve} from 'node:path';
const stage=process.env.STAGE_F_RUN_DIR;
if(!stage)throw new Error('Use node scripts/run-stage-f.mjs; Stage F requires its own output and scope.');
const desktop={browserName:'chromium' as const,viewport:{width:1920,height:1080}};
export default defineConfig({
 ...original,testDir:'./tests/stage-f',workers:1,retries:0,fullyParallel:false,timeout:240000,expect:{timeout:20000},
 outputDir:resolve(stage,'artifacts'),
 reporter:[['list'],['json',{outputFile:resolve(stage,'results.json')}],['html',{outputFolder:resolve(stage,'playwright-report'),open:'never'}]],
 use:{...original.use,actionTimeout:20000,navigationTimeout:60000},
 projects:[
  {name:'stage-f-setup',testMatch:'auth.setup.ts',teardown:'stage-f-cleanup',use:desktop},
  {name:'chromium-stage-f',testMatch:'*.ui.spec.ts',dependencies:['stage-f-setup'],use:{...desktop,storageState:'test-results/phase3-auth.json'}},
  {name:'stage-f-cleanup',testMatch:'cleanup.teardown.ts',use:desktop},
 ],
});
