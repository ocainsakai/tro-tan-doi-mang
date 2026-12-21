import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

// Kịch bản Gherkin ở testcase/features là nguồn gốc duy nhất của test.
const testDir = defineBddConfig({
  features: 'testcase/features/*.feature',
  steps: 'tests/steps/*.ts',
  // Kịch bản @manual kiểm bằng tay, viết câu tự do nên không sinh test.
  tags: 'not @manual',
});

export default defineConfig({
  testDir,
  // Kịch bản @manual kiểm bằng tay, không chạy tự động.
  grepInvert: /@manual/,
  fullyParallel: true,
  timeout: 30_000,
  expect: { timeout: 3_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:5180',
    actionTimeout: 3_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  // Điện thoại dọc là ưu tiên số 1 (spec NFR-03): mọi kịch bản chạy ở cả hai khung.
  projects: [
    {
      name: 'phone-portrait',
      use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
    },
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
    },
  ],
  webServer: {
    command: 'node tests/serve.mjs',
    url: 'http://127.0.0.1:5180/index.html',
    reuseExistingServer: true,
  },
});
