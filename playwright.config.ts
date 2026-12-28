import { defineConfig } from '@playwright/test'

/** Runs the production build against a throwaway database. Run `npm run build` first. */
export default defineConfig({
  testDir: 'tests',
  workers: 1,
  timeout: 60_000,
  use: {
    baseURL: 'http://localhost:3111',
    launchOptions: { executablePath: process.env.CHROME_PATH || undefined },
  },
  webServer: {
    command: 'rm -f test.db test.db-* && npm run setup && npm run start -- -p 3111',
    url: 'http://localhost:3111',
    timeout: 120_000,
    env: { DATABASE_URL: 'file:./test.db', PAYLOAD_SECRET: 'test-only-secret', SMTP_HOST: '' },
  },
})
