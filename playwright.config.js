import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  globalSetup: './tests/serve-build.js',
  timeout: 45_000,
  workers: 2,
  use: {
    baseURL: 'http://127.0.0.1:4181',
    browserName: 'chromium',
    trace: 'retain-on-failure',
  },
})
