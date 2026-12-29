import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  use: {
    baseURL: 'http://127.0.0.1:8093',
    ...devices['Desktop Chrome'],
  },
  webServer: {
    command: 'npx expo start --web --port 8093',
    url: 'http://127.0.0.1:8093',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
