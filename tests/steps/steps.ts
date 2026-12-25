// Step definitions — ánh xạ 1-1 với testcase/buoc-kiem-thu.md (mã G/W/T ghi ở đầu mỗi bước).
// Mỗi câu được đăng ký hai lần: dạng thường (trang mặc định) và dạng "trên thiết bị {string}, …" (W27).
import { expect, type Page } from '@playwright/test';
import { Step, PINS, LS_KEY, type Ctx } from './fixtures';
import { SHARED_DEFAULT } from '../support/mock-supabase';

type Fn = (ctx: Ctx, page: Page, ...args: any[]) => Promise<unknown>;
function step(pattern: string, fn: Fn) {
  Step(pattern, async ({ ctx }, ...args: any[]) => { await fn(ctx, ctx.page, ...args); });
  Step(`trên thiết bị {string}, ${pattern}`, async ({ ctx }, device: string, ...args: any[]) => {
    await fn(ctx, ctx.device(device), ...args);
  });
}

// ---------- Tiện ích ----------
const list = (s: string) => s.split(',').map(x => x.trim()).filter(Boolean);
const FULL_DEFAULT = { ...SHARED_DEFAULT, filter: 'all', viewer: 'kieunhien', gmMode: true, session: null };
const LOCKED_TEXT = 'Thẻ đang đóng — GM chưa mở hoặc chưa trao kín.';
const CLOSED_DIALOG_TEXT = 'Thẻ này đang đóng. GM hãy mở thẻ hoặc trao đúng người chơi.';
const exact = (s: string) => new RegExp(`^\\s*${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`);

async function ensureOpen(page: Page) {
  if (page.url() === 'about:blank') await page.goto('/');
  await page.locator('#authScreen').waitFor({ state: 'attached' });
}
const isLoggedIn = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.getElementById('authScreen')!).display === 'none');
/** Các thao tác bấm trên trang: đóng cửa sổ chi tiết đang mở trước (quy ước chung của từ điển bước). */
const closeDialogs = (page: Page) =>
  page.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => (d as HTMLDialogElement).close()));
/**
 * Điện thoại dọc: phần tử có thể nằm trong ngăn "Thêm" (#drawer) hoặc trong một mục đang ẩn của thanh dưới
 * (data-panel = cards | forms | notes). Hàm này mở đúng chỗ như người dùng thật, rồi mới thao tác.
 * Trên desktop không làm gì.
 */
async function reveal(page: Page, target: string | ReturnType<Page['locator']>) {
  const loc = typeof target === 'string' ? page.locator(target) : target;
  if (!(await loc.count())) return;
  const need = await loc.first().evaluate(el => {
    if (!matchMedia('(max-width: 760px)').matches) return null;
    const inDrawer = !!el.closest('#drawer');
    const open = document.body.classList.contains('drawer-open');
    const panel = (el.closest('[data-panel]') as HTMLElement | null)?.dataset.panel || null;
    const view = document.body.dataset.view || 'cards';
    return { inDrawer, open, panel: panel && panel !== view ? panel : null };
  });
  if (!need) return;
  if (need.inDrawer) {
    if (!need.open) { await page.click('#moreBtn'); await page.locator('#drawer').evaluate(e => e.getAnimations().forEach(a => a.finish())); }
    return;
  }
  if (need.open) await page.click('#drawerClose');
  if (need.panel) await page.click(`#bottomNav [data-view="${need.panel}"]`);
}
async function click(page: Page, selector: string) {
  await closeDialogs(page);
  await reveal(page, selector);
  await page.click(selector);
}
async function fill(page: Page, selector: string, value: string) {
  await reveal(page, selector);
  await page.fill(selector, value);
}
async function loginForm(page: Page, room: string, id: string, pin: string) {
  await ensureOpen(page);
  await page.fill('#authRoom', room);
  await page.selectOption('#authAccount', id);
  await page.fill('#authPin', pin);
  await page.click('#loginBtn');
}
async function login(page: Page, id: string, room = 'TRO-130409') {
  await ensureOpen(page);
  if (await isLoggedIn(page)) await click(page, '#logoutBtn');
  await loginForm(page, room, id, PINS[id]);
}
const gridIds = (page: Page) => page.locator('#cardsGrid .card-code').allTextContents();
const cardArticle = (page: Page, id: string) =>
  page.locator('#cardsGrid article.card', { has: page.locator(`[data-card="${id}"]`) });
const readLS = (page: Page) => page.evaluate(k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch { return {}; } }, LS_KEY);
function getPath(obj: any, path: string) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}
function seedLS(page: Page, raw: string) {
  return page.addInitScript(([k, v]) => {
    if (!sessionStorage.getItem('__seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('__seeded', '1'); }
  }, [LS_KEY, raw] as const);
}
async function syncDone(ctx: Ctx, page: Page) {
  await ctx.server.idle();
  await page.waitForTimeout(250);
  await ctx.server.idle();
}

// ======================= 1. Chuẩn bị =======================
step('trình duyệt mới', async () => { /* G01: fixture ctx đã tạo context mới và gắn bộ giả lập mặc định */ });
step('Supabase giả lập đang bật', async ctx => { ctx.supabase = 'mock'; });                               // G02
step('Supabase không được cấu hình', async ctx => { ctx.supabase = 'off'; });                             // G15
step('phòng {string} trên server có trạng thái:', async (ctx, _p, room: string, json: string) => {        // G03
  ctx.server.rooms[room] = { ...SHARED_DEFAULT, roomCode: room, ...JSON.parse(json) };
});
step('phòng {string} chưa có trên server', async (ctx, _p, room: string) => { delete ctx.server.rooms[room]; }); // G04
step('máy này đang lưu trạng thái:', async (_c, page, json: string) =>                                     // G05
  seedLS(page, JSON.stringify({ ...FULL_DEFAULT, ...JSON.parse(json) })));
step('máy này đang lưu phòng {string} với các thẻ đã mở {string}', async (_c, page, room: string, ids: string) => // G06
  seedLS(page, JSON.stringify({ ...FULL_DEFAULT, roomCode: room, opened: Object.fromEntries(list(ids).map(i => [i, true])) })));
step('máy này đang lưu chuỗi thô:', async (_c, page, raw: string) => seedLS(page, raw));                  // G18
step('tôi đang mở trang', async (_c, page) => { await page.goto('/'); await page.locator('#authScreen').waitFor({ state: 'attached' }); }); // G07
step('tôi đã đăng nhập là {string}', async (_c, page, id: string) => login(page, id));                    // G08
step('tôi đã đăng nhập là {string} vào phòng {string}', async (_c, page, id: string, room: string) => login(page, id, room)); // G09
step('GM đã mở các thẻ {string}', async (_c, page, ids: string) => {                                       // G10
  await ensureOpen(page);
  const was = await isLoggedIn(page);
  if (!was) await login(page, 'gm');
  for (const id of list(ids)) {
    await click(page, `button.open-btn[data-card="${id}"]`);
  }
  await closeDialogs(page);
  if (!was) await click(page, '#logoutBtn');
});
Step('thiết bị {string} đã đăng nhập là {string} vào phòng {string}', async ({ ctx }, name: string, id: string, room: string) => { // G11
  const page = ctx.devices.get(name) ?? await ctx.createDevice(name);
  await page.goto('/');
  await login(page, id, room);
  await syncDone(ctx, page);
});
step('GM đã phát Phiếu A và Phiếu B', async (_c, page) => {                                                // G20
  await ensureOpen(page);
  const was = await isLoggedIn(page);
  if (!was) await login(page, 'gm');
  for (const f of ['a', 'b']) {
    await click(page, `.form-tab[data-form="${f}"]`);
    await click(page, `[data-issue="${f}"]`);
  }
  await click(page, '.form-tab[data-form="a"]');
  if (!was) await click(page, '#logoutBtn');
});
step('kích thước màn hình là {int}x{int}', async (_c, page, w: number, h: number) => page.setViewportSize({ width: w, height: h })); // G12
step('hàm in và clipboard được theo dõi', async (_c, page) => {                                            // G13
  const stub = () => {
    (window as any).__printCalls = 0;
    window.print = () => { (window as any).__printCalls++; };
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (s: string) => { (window as any).__clipboard = s; return Promise.resolve(); } } });
  };
  await page.addInitScript(stub);
  if (page.url() !== 'about:blank') await page.evaluate(stub);
});
step('server giả lập báo lỗi khi {string}', async (ctx, _p, what: string) => {                          // G14
  const key = ({ 'đọc': 'read', 'ghi': 'write', 'mở kênh': 'channel' } as const)[what as 'đọc'];
  if (!key) throw new Error(`Cờ lỗi không hợp lệ: ${what}`);
  ctx.server.flags[key] = true;
});
step('server giả lập trì hoãn phát sự kiện {int} ms', async (ctx, _p, ms: number) => { ctx.server.emitDelayMs = ms; }); // G16
step('server giả lập hết lỗi', async ctx => { ctx.server.flags = { read: false, write: false, channel: false }; }); // G17

// ======================= 2. Thao tác =======================
step('tôi nhập mã phòng {string}, chọn vai {string}, nhập PIN {string} và bấm Vào phòng',               // W01
  async (_c, page, room: string, id: string, pin: string) => loginForm(page, room, id, pin));
step('tôi đăng nhập là {string}', async (_c, page, id: string) => loginForm(page, 'TRO-130409', id, PINS[id])); // W02
step('tôi đăng nhập là {string} vào phòng {string}', async (_c, page, id: string, room: string) => loginForm(page, room, id, PINS[id])); // W03
step('tôi bấm vòng {int}', async (_c, page, n: number) => click(page, `.round[data-round="${n}"]`)); // W04
step('tôi bấm tab lọc {string}', async (_c, page, label: string) => {                                    // W05
  await closeDialogs(page);
  const tab = page.locator('.tabs .tab').filter({ hasText: exact(label) });
  await reveal(page, tab);
  await tab.click();
});
step('tôi gõ {string} vào ô tìm kiếm', async (_c, page, q: string) => fill(page, '#searchInput', q));       // W06
step('tôi bấm nút trên thẻ {string}', async (_c, page, id: string) => {                                 // W07
  await click(page, `button.open-btn[data-card="${id}"]`);
});
step('tôi đóng cửa sổ chi tiết', async (_c, page) => page.click('#cardDialog button.ghost[data-close="cardDialog"]')); // W08
const setGm = (page: Page, on: boolean) => page.evaluate(v => {
  const el = document.getElementById('gmMode') as HTMLInputElement; el.checked = v; el.dispatchEvent(new Event('change'));
}, on);
step('tôi bật công tắc Chế độ GM', async (_c, page) => setGm(page, true));                                // W09
step('tôi tắt công tắc Chế độ GM', async (_c, page) => setGm(page, false));                               // W10
step('tôi bấm tên người chơi {string} ở thanh bên', async (_c, page, id: string) => {                    // W11
  await click(page, `#playerList [data-viewer="${id}"]`);
});
step('tôi đổi tên người chơi {string} thành {string} và lưu', async (_c, page, id: string, name: string) => { // W12
  await click(page, '#editPlayers');
  await page.fill(`[data-edit-player="${id}"]`, name);
  await page.click('#savePlayers');
});
step('tôi thêm ghi chú tiêu đề {string} nội dung {string}', async (_c, page, t: string, b: string) => {    // W13
  await click(page, '#newNoteBtn');
  await page.fill('#noteTitle', t);
  await page.fill('#noteBody', b);
  await page.click('#saveNote');
});
step('tôi mở tab phiếu {string}', async (_c, page, f: string) => {                                       // W14
  await click(page, `.form-tab[data-form="${f.toLowerCase()}"]`);
});
step('tôi điền Phiếu A câu {int} là {string}', async (_c, page, n: number, s: string) => fill(page, `textarea[data-a="${n - 1}"]`, s)); // W15
// W16 (ô "Chốt bắt buộc") đã bỏ 2026-12-22.                  // W16
step('tôi bấm nút lưu phiếu', async (_c, page) => click(page, '#formArea .save-form')); // W17
step('tôi chọn hướng {int} ở Phiếu B', async (_c, page, n: number) => { const sel = `input[name=choiceB][value="${n}"]`; await reveal(page, sel); await page.check(sel); }); // W18
step('tôi chọn xem phiếu của người chơi {string}', async (_c, page, id: string) => click(page, `[data-form-player="${id}"]`)); // W19 (GM)
const PNL: Record<string, string> = { round: '#pnlRound', goal: '#pnlGoal', question: '#pnlQuestion', answer: '#pnlAnswer' };
step('tôi điền PNL ô {string} là {string}', async (_c, page, f: string, s: string) => fill(page, PNL[f], s)); // W20
step('tôi bấm Đăng xuất', async (_c, page) => click(page, '#logoutBtn')); // W21
step('tôi bấm Xuất trạng thái', async (ctx, page) => {                                                   // W22
  await closeDialogs(page);
  await reveal(page, '#exportBtn');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#exportBtn')]);
  const stream = await dl.createReadStream();
  const chunks: Buffer[] = [];
  for await (const c of stream) chunks.push(c as Buffer);
  ctx.lastDownload = { name: dl.suggestedFilename(), body: Buffer.concat(chunks).toString('utf8') };
});
step('tôi bấm In thẻ', async (_c, page) => click(page, '#printBtn'));  // W23
step('tôi bấm sao chép mã phòng', async (_c, page) => click(page, '#copyRoom')); // W24
step('tôi tải lại trang', async (_c, page) => { await page.reload(); await page.locator('#authScreen').waitFor({ state: 'attached' }); }); // W25
step('server phát cập nhật cho phòng {string}:', async (ctx, page, room: string, json: string) => {        // W26
  ctx.server.rooms[room] = { ...(ctx.server.rooms[room] || {}), ...JSON.parse(json) };
  ctx.server.broadcast(room);
  await syncDone(ctx, page);
});
step('tôi gõ {string} vào Phiếu A câu {int} nhưng chưa lưu', async (_c, page, s: string, n: number) => { // W28
  const box = page.locator(`textarea[data-a="${n - 1}"]`);
  await reveal(page, box);
  await box.fill(s); await box.focus();
});
step('tôi bấm nút phát hoặc thu Phiếu {string}', async (_c, page, f: string) => click(page, `[data-issue="${f.toLowerCase()}"]`)); // W40
step('khu phiếu báo Phiếu {string} chưa được phát', async (_c, page, f: string) => {                     // T113
  await expect(page.locator('#formArea .form-locked')).toContainText(`Phiếu ${f} chưa được phát`);
  await expect(page.locator('#formArea textarea, #formArea input, #formArea .save-form, #formArea [data-issue]')).toHaveCount(0);
});
step('khu phiếu báo Hạ Vũ không bỏ phiếu', async (_c, page) => {                                        // T114
  await expect(page.locator('#formArea .form-no-vote')).toHaveCount(1);
  await expect(page.locator('#formArea input[name=choiceB]')).toHaveCount(0);
});
step('tôi đợi đồng bộ xong', async (ctx, page) => syncDone(ctx, page));                                   // W29
step('tôi bấm nút {string} trong cửa sổ chi tiết', async (_c, page, label: string) =>                     // W30
  page.locator('#cardDialog button').filter({ hasText: exact(label) }).click({ timeout: 2000 }));
step('tôi bấm nút {string}', async (_c, page, label: string) => {                                       // W31
  await closeDialogs(page);
  const btn = page.locator('button').filter({ hasText: exact(label) });
  await reveal(page, btn);
  await btn.locator('visible=true').first().click({ timeout: 2000 });
});

// ======================= 3. Kiểm tra =======================
step('tôi thấy màn đăng nhập', async (_c, page) => expect(await isLoggedIn(page)).toBe(false));          // T01
step('tôi không thấy màn đăng nhập', async (_c, page) => expect(await isLoggedIn(page)).toBe(true));      // T02
step('thông báo đăng nhập là {string}', async (_c, page, s: string) => {                                 // T03
  await expect(page.locator('#pinHelp')).toBeVisible();
  await expect(page.locator('#pinHelp')).toHaveText(s);
});
step('nhãn phiên là {string}', async (_c, page, s: string) => expect(page.locator('#sessionLabel')).toHaveText(s)); // T04
step('ô PIN đang trống', async (_c, page) => expect(page.locator('#authPin')).toHaveValue(''));          // T05
step('không có nút {string} trên màn đăng nhập', async (_c, page, s: string) =>                          // T06
  expect(page.locator('#authScreen button').filter({ hasText: s })).toHaveCount(0));
step('ô chọn vai có các lựa chọn {string}', async (_c, page, s: string) =>                               // T07
  expect(await page.locator('#authAccount option').allTextContents()).toEqual(list(s)));
step('lưới thẻ có đúng {int} thẻ', async (_c, page, n: number) => expect(page.locator('#cardsGrid .card-code')).toHaveCount(n)); // T10
step('lưới thẻ có các thẻ {string}', async (_c, page, s: string) => {                                    // T11
  const ids = await gridIds(page); for (const id of list(s)) expect(ids, id).toContain(id);
});
step('lưới thẻ không có thẻ {string}', async (_c, page, s: string) => {                                  // T12
  const ids = await gridIds(page); for (const id of list(s)) expect(ids, id).not.toContain(id);
});
step('lưới thẻ chỉ gồm các thẻ {string}', async (_c, page, s: string) =>                                 // T13
  expect([...(await gridIds(page))].sort()).toEqual(list(s).sort()));
step('lưới thẻ trống với thông báo {string}', async (_c, page, s: string) => {                           // T14
  await expect(page.locator('#cardsGrid .card-code')).toHaveCount(0);
  await expect(page.locator('#cardsGrid .empty')).toHaveText(s);
});
step('thẻ {string} đang khóa', async (_c, page, id: string) => {                                         // T15
  const a = cardArticle(page, id);
  await expect(a).toHaveClass(/\blocked\b/);
  await expect(a.locator('p')).toHaveText(LOCKED_TEXT);
});
step('thẻ {string} hiện nội dung', async (_c, page, id: string) => {                                      // T16
  const a = cardArticle(page, id);
  await expect(a).toHaveCount(1);
  await expect(a).not.toHaveClass(/\blocked\b/);
  await expect(a.locator('p')).not.toHaveText(LOCKED_TEXT);
});
step('nút trên thẻ {string} ghi {string}', async (_c, page, id: string, s: string) =>                    // T17
  expect(page.locator(`button.open-btn[data-card="${id}"]`)).toHaveText(s));
step('chân thẻ {string} ghi {string}', async (_c, page, id: string, s: string) =>                        // T18
  expect(cardArticle(page, id).locator('.card-footer span').first()).toHaveText(s));
step('nút vòng {int} ghi số {string}', async (_c, page, n: number, s: string) => {                        // T19
  await expect(page.locator(`.round[data-round="${n}"] b`)).toHaveText(s);
  const real = await page.evaluate(r => (window as any).eval('cards').filter((c: any) => !r || c.round === r).length, n);
  expect(String(real)).toBe(s);
});
step('cửa sổ chi tiết đang mở', async (_c, page) => expect(page.locator('#cardDialog')).toHaveAttribute('open', '')); // T20
step('cửa sổ chi tiết không mở', async (_c, page) => expect(page.locator('#cardDialog')).not.toHaveAttribute('open')); // T21
step('cửa sổ chi tiết hiện nội dung thẻ {string}', async (_c, page, id: string) => {                      // T22
  const body = await page.evaluate(i => (window as any).eval('cards').find((c: any) => c.id === i).body, id);
  expect(await page.locator('#cardDialog .detail-body').textContent()).toBe(body);
});
step('cửa sổ chi tiết báo thẻ đang đóng', async (_c, page) =>                                            // T23
  expect(page.locator('#cardDialog .detail-body')).toHaveText(CLOSED_DIALOG_TEXT));
step('cửa sổ chi tiết có ghi chú điều kiện phát', async (_c, page) => expect(page.locator('#cardDialog .detail-note')).toHaveCount(1)); // T24
step('cửa sổ chi tiết không có ghi chú điều kiện phát', async (_c, page) => expect(page.locator('#cardDialog .detail-note')).toHaveCount(0)); // T25
step('cửa sổ chi tiết có nhãn {string}', async (_c, page, s: string) =>                                  // T26
  expect(await page.locator('#cardDialog .detail-meta span').allTextContents()).toContain(s));
step('các thẻ đã mở là {string}', async (_c, page, s: string) =>                                         // T30
  expect(Object.keys((await readLS(page)).opened || {}).sort()).toEqual(list(s).sort()));
step('thẻ {string} đã mở', async (_c, page, id: string) => expect((await readLS(page)).opened?.[id]).toBe(true)); // T31
step('thẻ {string} chưa mở', async (_c, page, id: string) => expect((await readLS(page)).opened?.[id]).toBeUndefined()); // T32
step('máy này lưu trường {string} bằng:', async (_c, page, path: string, json: string) =>               // T33
  // Chờ tối đa 3 giây: dữ liệu từ server (giả lập) có thể về sau bước trước.
  expect.poll(async () => getPath(await readLS(page), path), { timeout: 3000 }).toEqual(JSON.parse(json)));
step('công tắc Chế độ GM đang hiện', async (_c, page) => { await reveal(page, '.switch-row'); await expect(page.locator('.switch-row')).toBeVisible(); });  // T40
step('công tắc Chế độ GM bị ẩn', async (_c, page) => { await reveal(page, '.switch-row'); await expect(page.locator('.switch-row')).toBeHidden(); });       // T41
const STAT: Record<string, string> = { 'Đã mở': '#openedCount', 'Công khai': '#publicCount', 'Thẻ kín': '#secretCount', 'Đang ở': '#currentRoundLabel' };
step('số liệu {string} là {string}', async (_c, page, k: string, v: string) => expect(page.locator(STAT[k])).toHaveText(v)); // T42
step('tiêu đề bảng là {string}', async (_c, page, s: string) => expect(page.locator('#viewTitle')).toHaveText(s)); // T43
step('phụ đề bảng là {string}', async (_c, page, s: string) => expect(page.locator('#viewSubtitle')).toHaveText(s)); // T44
step('vòng {int} đang được chọn', async (_c, page, n: number) => {                                       // T45
  await expect(page.locator(`.round[data-round="${n}"]`)).toHaveClass(/\bactive\b/);
  await expect(page.locator('.round.active')).toHaveCount(1);
});
step('tab lọc {string} đang được chọn', async (_c, page, s: string) =>                                  // T46
  expect(page.locator('.tabs .tab').filter({ hasText: exact(s) })).toHaveClass(/\bactive\b/));
step('mã phòng hiển thị là {string}', async (_c, page, s: string) => expect(page.locator('#roomCode')).toHaveText(s)); // T47
step('thanh bên hiện tên người chơi {string} là {string}', async (_c, page, id: string, s: string) =>    // T48
  expect(page.locator(`#playerList [data-viewer="${id}"]`)).toContainText(s));
step('thông báo nhanh {string} hiện ra', async (_c, page, s: string) => expect(page.locator('.toast')).toHaveText(s)); // T49
step('nhãn mạng là {string}', async (_c, page, s: string) => expect(page.locator('#syncState')).toHaveText(s)); // T50
step('nhãn lưu bắt đầu bằng {string}', async (_c, page, s: string) =>                                    // T51
  expect(page.locator('#saveState')).toHaveText(new RegExp('^' + s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))));
const topBtn = (page: Page, s: string) => page.locator('.top-actions button').filter({ hasText: exact(s) });
step('nút {string} trên thanh trên đang hiện', async (_c, page, s: string) => expect(topBtn(page, s)).toBeVisible()); // T52
step('nút {string} trên thanh trên bị ẩn', async (_c, page, s: string) => expect(topBtn(page, s)).toBeHidden());     // T52b
step('danh sách ghi chú hiện ghi chú {string}', async (_c, page, s: string) => {                         // T53
  const item = page.locator('#notesList').getByText(s, { exact: true });
  await reveal(page, item);
  await expect(item.first()).toBeVisible({ timeout: 1500 });
});
step('ô PNL {string} đang hiện', async (_c, page, f: string) => expect(page.locator(PNL[f])).toBeVisible()); // T54
step('ô PNL {string} bị ẩn', async (_c, page, f: string) => expect(page.locator(PNL[f])).toBeHidden());       // T54b
step('ô PNL {string} không sửa được', async (_c, page, f: string) => {                                   // T55
  const el = page.locator(PNL[f]);
  const ok = !(await el.isVisible()) || !(await el.isEditable());
  expect(ok, `ô ${f} vẫn sửa được`).toBe(true);
});
step('Phiếu A câu {int} đang có chữ {string}', async (_c, page, n: number, s: string) =>                  // T56
  expect(page.locator(`textarea[data-a="${n - 1}"]`)).toHaveValue(s));
step('nút {string} không hiển thị', async (_c, page, s: string) => {                                     // T57
  const btn = page.locator('button').filter({ hasText: exact(s) });
  await reveal(page, btn);
  await expect(btn.locator('visible=true')).toHaveCount(0);
});
step('nút {string} đang hiển thị', async (_c, page, s: string) => {                                      // T58
  const btn = page.locator('button').filter({ hasText: exact(s) });
  await reveal(page, btn);
  await expect(btn.locator('visible=true').first()).toBeVisible({ timeout: 1500 });
});
step('server không nhận lần ghi nào', async ctx => expect(ctx.server.upserts).toHaveLength(0));           // T60
step('server nhận {int} lần ghi cho phòng {string}', async (ctx, _p, n: number, room: string) =>         // T61
  expect(ctx.server.upserts.filter(u => u.room_code === room)).toHaveLength(n));
step('trên server, phòng {string} có các thẻ đã mở là {string}', async (ctx, _p, room: string, s: string) => { // T62
  expect(ctx.server.rooms[room], `phòng ${room} chưa có trên server`).toBeTruthy();
  expect(Object.keys(ctx.server.rooms[room].opened || {}).sort()).toEqual(list(s).sort());
});
step('trên server, phòng {string} có trường {string} bằng:', async (ctx, _p, room: string, path: string, json: string) => // T63
  expect(getPath(ctx.server.rooms[room], path) ?? null).toEqual(JSON.parse(json)));
step('trên server, phòng {string} không chứa trường {string}', async (ctx, _p, room: string, f: string) => { // T64
  expect(ctx.server.rooms[room], `phòng ${room} chưa có trên server`).toBeTruthy();
  expect(Object.keys(ctx.server.rooms[room])).not.toContain(f);
});
step('một file được tải về tên {string}', async (ctx, _p, s: string) => expect(ctx.lastDownload?.name).toBe(s)); // T70
step('file tải về là JSON có trường {string} bằng:', async (ctx, _p, path: string, json: string) =>     // T71
  expect(getPath(JSON.parse(ctx.lastDownload!.body), path)).toEqual(JSON.parse(json)));
step('hộp thoại in được gọi {int} lần', async (_c, page, n: number) =>                                    // T72
  expect(await page.evaluate(() => (window as any).__printCalls)).toBe(n));
step('clipboard chứa {string}', async (_c, page, s: string) =>                                           // T73
  expect.poll(() => page.evaluate(() => (window as any).__clipboard)).toBe(s));
step('không có lỗi trong console', async ctx => expect(ctx.consoleErrors).toEqual([]));                  // T80
step('không có đoạn mã lạ nào được chạy', async (_c, page) => {                                          // T81
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => (window as any).__xss)).toBeUndefined();
});
step('trang không bị tràn ngang', async (_c, page) =>                                                    // T82
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true));
step('trang có thuộc tính ngôn ngữ {string}', async (_c, page, s: string) => expect(page.locator('html')).toHaveAttribute('lang', s)); // T83
step('tiêu đề tab là {string}', async (_c, page, s: string) => expect(page).toHaveTitle(s));              // T84
step('lưới thẻ hiển thị {int} cột', async (_c, page, n: number) => {                                     // T85
  const lefts = await page.locator('#cardsGrid article.card').evaluateAll(els => [...new Set(els.map(e => (e as HTMLElement).offsetLeft))]);
  expect(lefts.length).toBe(n);
});
step('thẻ {string} có màu loại {string}', async (_c, page, id: string, v: string) =>                      // T86
  expect(await cardArticle(page, id).getAttribute('style')).toContain(`--card-color:var(${v})`));
step('thẻ đầu tiên nằm trong màn hình đầu', async (_c, page) => {                                       // T89
  const r = await page.evaluate(() => {
    scrollTo(0, 0);
    const c = document.querySelector('#cardsGrid article.card');
    return { top: c ? Math.round(c.getBoundingClientRect().top) : null, h: innerHeight };
  });
  expect(r.top, `thẻ đầu tiên ở y=${r.top}, màn hình cao ${r.h}`).not.toBeNull();
  expect(r.top!).toBeLessThan(r.h);
});
step('mọi nút đang hiển thị có vùng bấm ít nhất {int}x{int}', async (_c, page, w: number, h: number) => { // T90
  const bad = await page.evaluate(([mw, mh]) => [...document.querySelectorAll('button, .round, .tab')]
    .filter(e => (e as HTMLElement).offsetParent && !e.closest('dialog:not([open])') && !e.closest('#authScreen'))
    .map(e => { const b = e.getBoundingClientRect(); return { n: (e.id || e.className || e.textContent || '').toString().trim().slice(0, 24), w: Math.round(b.width), h: Math.round(b.height) }; })
    .filter(x => x.w < mw || x.h < mh), [w, h] as const);
  const uniq = [...new Map(bad.map(b => [`${b.n} ${b.w}x${b.h}`, b])).keys()];
  expect(uniq, `nút nhỏ hơn ${w}x${h}: ${uniq.join('; ')}`).toEqual([]);
});
step('chữ hiển thị trên màn đăng nhập không chứa {string}', async (_c, page, s: string) =>               // T87
  expect(await page.locator('#authScreen').innerText()).not.toContain(s));
step('các file script mà trang đã tải không chứa chuỗi {string}', async (ctx, _p, s: string) => {         // T88
  const hits = ctx.scripts.filter(x => x.body.includes(s)).map(x => x.url);
  expect(hits, `chuỗi nằm trong: ${hits.join(', ')}`).toEqual([]);
});

// ======================= 4. Điện thoại dọc: thanh dưới & ngăn "Thêm" =======================
const NAV: Record<string, string> = { 'Thẻ': 'cards', 'Phiếu': 'forms', 'Ghi chú': 'notes', 'Thêm': 'more' };
const navKey = (s: string) => { const k = NAV[s]; if (!k) throw new Error(`Mục thanh dưới không hợp lệ: ${s}`); return k; };
step('tôi mở mục {string} ở thanh dưới', async (_c, page, s: string) => {                                 // W32
  await closeDialogs(page);
  if (navKey(s) !== 'more' && await page.evaluate(() => document.body.classList.contains('drawer-open'))) await page.click('#drawerClose');
  await page.click(`#bottomNav [data-view="${navKey(s)}"]`);
  if (navKey(s) === 'more') await page.locator('#drawer').evaluate(e => e.getAnimations().forEach(a => a.finish()));
});
step('tôi đóng ngăn Thêm', async (_c, page) => page.click('#drawerClose'));                               // W33
step('tôi bấm ra ngoài ngăn Thêm', async (_c, page) => page.mouse.click(20, 400));                        // W34
step('thanh dưới đang hiện', async (_c, page) => expect(page.locator('#bottomNav')).toBeVisible());        // T91
step('thanh dưới bị ẩn', async (_c, page) => expect(page.locator('#bottomNav')).toBeHidden());            // T91b
step('mục {string} ở thanh dưới đang được chọn', async (_c, page, s: string) =>                          // T92
  expect(page.locator(`#bottomNav [data-view="${navKey(s)}"]`)).toHaveClass(/\bactive\b/));
step('ngăn Thêm đang mở', async (_c, page) => expect(page.locator('#drawer')).toBeVisible());             // T93
step('ngăn Thêm đang đóng', async (_c, page) => {                                                        // T93b
  await page.locator('#drawer').evaluate(e => e.getAnimations().forEach(a => a.finish()));
  await expect(page.locator('#drawer')).toBeHidden();
});
step('khu {string} đang hiển thị', async (_c, page, s: string) =>                                         // T94
  expect(page.locator(`.content [data-panel="${navKey(s)}"]`)).toBeVisible());
step('khu {string} bị ẩn', async (_c, page, s: string) =>                                                 // T94b
  expect(page.locator(`.content [data-panel="${navKey(s)}"]`)).toBeHidden());
step('ngăn Thêm hiện tên {string}', async (_c, page, s: string) => expect(page.locator('#drawerWho')).toHaveText(s)); // T95

// ======================= 5. Phiếu kín theo từng người chơi =======================
step('trên server có bản ghi {string}:', async (ctx, _p, key: string, json: string) => {                // G19
  ctx.server.rooms[key] = JSON.parse(json);
});
step('không có nút lưu phiếu', async (_c, page) => expect(page.locator('#formArea .save-form')).toHaveCount(0)); // T96
step('Phiếu A câu {int} không sửa được', async (_c, page, n: number) =>                                  // T97
  expect(page.locator(`textarea[data-a="${n - 1}"]`)).toHaveAttribute('readonly', ''));
step('khu phiếu đang hiện phiếu của {string}', async (_c, page, id: string) =>                          // T98
  expect(page.locator('#formArea [data-form-owner]')).toHaveAttribute('data-form-owner', id));
step('máy này không lưu phiếu của {string}', async (_c, page, id: string) => {                           // T99
  const ls = await readLS(page);
  expect(ls.forms?.[id], `forms.${id}`).toBeUndefined();
  expect(ls.answers?.[id], `answers.${id}`).toBeUndefined();
});
step('ô PNL {string} có chữ {string}', async (_c, page, f: string, v: string) =>                         // T100
  expect(page.locator(PNL[f])).toHaveValue(v));
step('khu phiếu không có nút chọn người chơi', async (_c, page) =>                                       // T101
  expect(page.locator('#formArea [data-form-player]')).toHaveCount(0));

// ======================= 6. Ảnh thẻ, bản đồ, khung xem phóng to =======================
const imgLoaded = (loc: ReturnType<Page['locator']>) => expect.poll(() => loc.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0), { timeout: 3000 }).toBe(true);
step('thẻ {string} có ảnh', async (_c, page, id: string) => {                                              // T102
  const img = cardArticle(page, id).locator('img.card-img');
  await expect(img).toHaveCount(1);
  await img.scrollIntoViewIfNeeded();
  await imgLoaded(img);
});
step('thẻ {string} không có ảnh', async (_c, page, id: string) =>                                          // T103
  expect(cardArticle(page, id).locator('img.card-img')).toHaveCount(0));
step('cửa sổ chi tiết có ảnh {string}', async (_c, page, file: string) => {                              // T104
  const img = page.locator('#cardDialog .detail-figure img');
  await expect(img).toHaveAttribute('src', new RegExp(file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$'));
  await imgLoaded(img);
});
step('cửa sổ chi tiết không có ảnh', async (_c, page) => expect(page.locator('#cardDialog .detail-figure')).toHaveCount(0)); // T104b
step('tôi bấm phóng to ảnh trong cửa sổ chi tiết', async (_c, page) => page.click('#dialogContent .zoom-open')); // W35
step('tôi bấm nút phóng to {int} lần', async (_c, page, n: number) => { for (let i = 0; i < n; i++) await page.click('#zoomIn'); }); // W36
step('tôi bấm vừa khung', async (_c, page) => page.click('#zoomReset'));                                   // W37
step('tôi đóng khung xem ảnh', async (_c, page) => page.click('#viewerClose'));                            // W38
step('khung xem ảnh đang mở', async (_c, page) => {                                                       // T105
  await expect(page.locator('#imageViewer')).toHaveAttribute('open', '');
  await imgLoaded(page.locator('#viewerImg'));
});
step('khung xem ảnh đang đóng', async (_c, page) => expect(page.locator('#imageViewer')).not.toHaveAttribute('open')); // T105b
step('mức phóng là {string}', async (_c, page, s: string) => expect(page.locator('#zoomLevel')).toHaveText(s)); // T106
step('ảnh trong khung xem rộng gấp ít nhất {int} lần khung', async (_c, page, n: number) => {              // T107
  const r = await page.evaluate(() => document.getElementById('viewerImg')!.getBoundingClientRect().width / document.getElementById('viewerStage')!.getBoundingClientRect().width);
  expect(r).toBeGreaterThanOrEqual(n);
});
step('mọi ảnh thẻ trên lưới đều tải được', async (_c, page) => {                                           // T108
  const srcs = await page.locator('#cardsGrid img.card-img').evaluateAll(els => els.map(e => (e as HTMLImageElement).src));
  expect(srcs.length).toBeGreaterThan(0);
  const bad = await page.evaluate(async list => {
    const out: string[] = [];
    for (const s of list) { const r = await fetch(s); const t = r.headers.get('content-type') || ''; if (!r.ok || !/svg/.test(t)) out.push(`${s} ${r.status} ${t}`); }
    return out;
  }, srcs);
  expect(bad).toEqual([]);
});

// ======================= 7. Ván mới =======================
step('tôi xác nhận {string}', async (_c, page, label: string) =>                                         // W39
  page.locator('#confirmDialog button').filter({ hasText: exact(label) }).click());
step('hộp xác nhận ván mới đang mở', async (_c, page) => expect(page.locator('#confirmDialog')).toHaveAttribute('open', '')); // T109

// ======================= 8. Ẩn tiêu đề thẻ chưa mở =======================
const realTitle = (page: Page, id: string) => page.evaluate(i => (window as any).eval('cards').find((c: any) => c.id === i)?.title as string, id);
step('thẻ {string} không lộ tiêu đề', async (_c, page, id: string) => {                                 // T110
  const title = await realTitle(page, id);
  const card = cardArticle(page, id);
  await expect(card.locator('h3')).toHaveText('Thẻ chưa mở');
  expect(await card.innerText()).not.toContain(title);
});
step('thẻ {string} hiện đúng tiêu đề', async (_c, page, id: string) =>                                   // T111
  expect(cardArticle(page, id).locator('h3')).toHaveText(await realTitle(page, id)));
step('cửa sổ chi tiết không lộ tiêu đề của thẻ {string}', async (_c, page, id: string) => {              // T112
  const title = await realTitle(page, id);
  await expect(page.locator('#cardDialog h3')).toHaveText('Thẻ chưa mở');
  expect(await page.locator('#cardDialog').innerText()).not.toContain(title);
});
