import { defineConfig } from '@playwright/test';
import { apiConfig } from './api-tests/config/env';

export default defineConfig({
  testDir: './api-tests/specs',
  timeout: 30_000,
  retries: 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: apiConfig.baseUrl,
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  },
});