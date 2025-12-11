import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  timeout: 2000 * 1000,
  use: {
    headless: false, // open browser instead of headless
    viewport: { width: 1280, height: 720 },
    launchOptions: { slowMo: 2000 } ,
    video: 'on' ,
  },
});
