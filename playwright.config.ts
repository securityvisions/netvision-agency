import { defineConfig, devices } from '@playwright/test';

/**
 * Runs against the real production build: `vite build` then `vite preview`.
 * The brand spec is a customer-facing check, so it must never see the dev server.
 *
 * The preview is pinned to 127.0.0.1 rather than `localhost` so the suite cannot
 * accidentally attach to whatever else resolves for that name (a stale preview from
 * another checkout is the usual culprit), and so CI does not depend on whether
 * `localhost` resolves to ::1 or 127.0.0.1.
 *
 * Set PW_PORT when 4173 is genuinely taken on 127.0.0.1.
 */
const PORT = Number(process.env.PW_PORT ?? 4173);
const BASE_URL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: process.env.CI ? [['list'], ['github']] : [['list']],
  use: {
    baseURL: BASE_URL,
    trace: 'off',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run build && npm run preview -- --host 127.0.0.1 --port ${PORT} --strictPort`,
    url: BASE_URL,
    reuseExistingServer: false,
    timeout: 180_000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
});
