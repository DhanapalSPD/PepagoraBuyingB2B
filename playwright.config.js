const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  reporter: [['html', { open: 'on-failure' }]],

  use: {
    video: 'on',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    viewport: null,
    launchOptions: {
      args: ['--start-maximized']
    }
  }
});