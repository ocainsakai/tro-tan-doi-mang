// Fixture "ctx": trạng thái dùng chung của một kịch bản (trang, thiết bị, Supabase giả lập, log).
import { test as base, createBdd } from 'playwright-bdd';
import type { Browser, Page } from '@playwright/test';
import {
  MockSupabaseServer, MOCK_CLIENT_JS, MOCK_CONFIG_JS, EMPTY_CONFIG_JS,
} from '../support/mock-supabase';

export const PINS: Record<string, string> = {
  gm: '130409', kieunhien: '1101', havu: '1102', lamtich: '1103', bachsa: '1104', ninan: '1105', thamdo: '1106',
};
export const LS_KEY = 'tro-tan-tra-mang-state-v1';

export class Ctx {
  server = new MockSupabaseServer();
  /** 'off' = bộ giả lập mặc định (không Supabase); 'mock' = Supabase giả lập. Đọc lúc trang tải script. */
  supabase: 'off' | 'mock' = 'off';
  devices = new Map<string, Page>();
  consoleErrors: string[] = [];
  scripts: { url: string; body: string }[] = [];
  lastDownload?: { name: string; body: string };

  constructor(public page: Page, private browser: Browser, private baseURL: string,
    private deviceOpts: { viewport: { width: number; height: number } | null; isMobile: boolean; hasTouch: boolean }) {}

  async setupPage(page: Page) {
    await page.route(/cdn\.jsdelivr\.net\/npm\/@supabase\//, route =>
      route.fulfill({ contentType: 'text/javascript', body: this.supabase === 'mock' ? MOCK_CLIENT_JS : '' }));
    await page.route(/\/supabase-config\.js(\?|$)/, route =>
      route.fulfill({ contentType: 'text/javascript', body: this.supabase === 'mock' ? MOCK_CONFIG_JS : EMPTY_CONFIG_JS }));
    // Không bao giờ chạm Supabase thật.
    await page.route(/supabase\.co/, route => route.abort());
    await page.exposeFunction('__mockCall', (arg: any) => this.server.handle(page, arg));
    page.on('console', m => { if (m.type() === 'error') this.consoleErrors.push(m.text()); });
    page.on('pageerror', e => this.consoleErrors.push(String(e)));
    page.on('response', async r => {
      const url = r.url();
      if (/jsdelivr|supabase-config/.test(url)) return;
      if (!/javascript/.test(r.headers()['content-type'] || '')) return;
      try { this.scripts.push({ url, body: await r.text() }); } catch { /* bỏ qua */ }
    });
  }

  async createDevice(name: string): Promise<Page> {
    // Thiết bị thêm dùng cùng khung với dự án đang chạy (điện thoại dọc hoặc desktop).
    const context = await this.browser.newContext({ baseURL: this.baseURL, ...this.deviceOpts });
    const page = await context.newPage();
    await this.setupPage(page);
    this.devices.set(name, page);
    return page;
  }

  device(name: string): Page {
    const p = this.devices.get(name);
    if (!p) throw new Error(`Chưa có thiết bị "${name}" (dùng bước G11 trước)`);
    return p;
  }

  async dispose() {
    for (const p of this.devices.values()) await p.context().close().catch(() => {});
  }
}

export const test = base.extend<{ ctx: Ctx }>({
  ctx: async ({ page, browser, baseURL, viewport, isMobile, hasTouch }, use) => {
    const ctx = new Ctx(page, browser, baseURL!, { viewport, isMobile, hasTouch });
    await ctx.setupPage(page);
    await use(ctx);
    await ctx.dispose();
  },
});

export const { Given, When, Then, Step, Before } = createBdd(test);

// @known-bug: mô tả hành vi mong muốn mà app chưa đạt → dự kiến thất bại.
Before(async ({ $tags, $testInfo }) => {
  if ($tags.includes('@known-bug')) $testInfo.fail();
});
