// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Thư mục chứa test files (giữ như bạn đang dùng)
  testDir: './src/tests',

  // Timeout tổng cho 1 test & cho expect()
  timeout: 60_000,
  expect: { timeout: 10_000 },

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI nếu lỡ để test.only */
  forbidOnly: !!process.env.CI,

  /* Retry nhiều hơn trên CI */
  retries: process.env.CI ? 2 : 0,

  /* Hạn chế worker trên CI để ổn định */
  workers: process.env.CI ? 1 : undefined,

  /* Reporter:
     - list: log gọn trong terminal
     - html: báo cáo HTML (local)
     - github: annotation đẹp trên GitHub Actions
     - junit: xuất XML cho CI tools
     - allure-playwright: Allure report (cần `npm i -D allure-playwright`)
  */
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['github'],
    ['junit', { outputFile: 'test-results/junit/results.xml' }],
    ['allure-playwright']
  ],

  /* Shared settings */
  use: {
    // Cho phép dùng page.goto('/') thay vì URL đầy đủ
    baseURL: 'https://www.saucedemo.com',

    testIdAttribute: 'data-test',

    // Thu trace khi retry để debug
    trace: 'on-first-retry',

    // Lưu ảnh/video khi fail
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    headless: true
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
    },

    /* Test against mobile viewports.
       → Bỏ comment để bật kiểm thử responsive/mobile:
    */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers (chạy trên trình duyệt thật đã cài).
       → Cần có Chrome/Edge trên máy/runner; bỏ comment để bật:
    */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests
     → Dùng khi test app nội bộ. Với saucedemo (public) thì không cần.
  */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },

  /* Sharding (tùy chọn, thường bật qua CLI/CI):
     - Ví dụ CI: `npx playwright test --shard=1/3` để chia 3 phần chạy song song.
     - Có thể cấu hình tĩnh ở đây, nhưng khuyến nghị điều khiển bằng CLI cho linh hoạt.
  */
  // shard: { total: 2, current: 1 },
});
