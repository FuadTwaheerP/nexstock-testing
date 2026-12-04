import {defineConfig} from 'playwright/test';
import original from './playwright.config';
import {resolve} from 'node:path';
const stage=process.env.STAGE_C_RUN_DIR;
if(!stage)throw new Error('Use node scripts/run-stage-c.mjs; Stage C requires its own output and scope.');
const desktop={browserName:'chromium' as const,viewport:{width:1920,height:1080}};
export default defineConfig({
 ...original,testDir:'./tests/stage-c',workers:1,retries:0,fullyParallel:false,timeout:240000,expect:{timeout:20000},
 outputDir:resolve(stage,'artifacts'),
 reporter:[['list'],['json',{outputFile:resolve(stage,'results.json')}],['html',{outputFolder:resolve(stage,'playwright-report'),open:'never'}]],
 use:{...original.use,actionTimeout:20000,navigationTimeout:60000},
 projects:[
  {name:'stage-c-setup',testMatch:'auth.setup.ts',teardown:'stage-c-cleanup',use:desktop},
  {name:'chromium-stage-c',testMatch:'security-access.ui.spec.ts',dependencies:['stage-c-setup'],use:{...desktop,storageState:'test-results/phase3-auth.json'}},
  {name:'stage-c-cleanup',testMatch:'cleanup.teardown.ts',use:desktop},
 ],
});
