// Supabase giả lập — đặc tả ở testcase/du-lieu-mau.md §4.
// Phần "server" chạy trong tiến trình Node; trang gọi qua window.__mockCall (exposeFunction)
// và nhận sự kiện realtime qua window.__mockEmit (page.evaluate).
import type { Page } from '@playwright/test';

export const SHARED_DEFAULT = {
  roomCode: 'TRO-130409', opened: {}, round: 0, playerNames: {}, notes: [],
};

/** Script thay cho thư viện supabase-js tải từ CDN. */
export const MOCK_CLIENT_JS = `
(() => {
  const channels = {}; let seq = 0;
  window.__mockEmit = (id, payload) => { const c = channels[id]; if (c && c.cb) c.cb(payload); };
  window.supabase = { createClient() { return {
    from() { return {
      select() { return {
        eq(_k, room) { return { maybeSingle: () => window.__mockCall({ op: 'select', room }) }; },
        in(_k, keys) { return window.__mockCall({ op: 'selectIn', keys }); },
      }; },
      upsert(row) { return window.__mockCall({ op: 'upsert', row }); },
    }; },
    channel() {
      const id = 'c' + (++seq) + '-' + Math.random().toString(36).slice(2, 7);
      const ch = {
        id,
        on(_type, opts, cb) {
          // filter: 'room_code=eq.X' hoặc 'room_code=in.(a,b,c)'
          const f = String(opts.filter || '');
          const at = f.indexOf('=in.(');
          ch.rooms = at >= 0 ? f.slice(at + 5, f.lastIndexOf(')')).split(',') : [f.split('eq.')[1]];
          ch.cb = cb; return ch;
        },
        subscribe(statusCb) {
          window.__mockCall({ op: 'subscribe', id, rooms: ch.rooms }).then(r => statusCb && statusCb(r.status));
          return ch;
        },
      };
      channels[id] = ch; return ch;
    },
    removeChannel(ch) { delete channels[ch.id]; return window.__mockCall({ op: 'unsubscribe', id: ch.id }); },
  }; } };
})();
`;

export const MOCK_CONFIG_JS = `window.SUPABASE_URL='https://mock.local'; window.SUPABASE_ANON_KEY='mock-key';`;
export const EMPTY_CONFIG_JS = `window.SUPABASE_URL=''; window.SUPABASE_ANON_KEY='';`;

type Channel = { page: Page; id: string; rooms: string[] };
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

export class MockSupabaseServer {
  rooms: Record<string, any> = {};
  upserts: any[] = [];
  channels: Channel[] = [];
  flags = { read: false, write: false, channel: false };
  emitDelayMs = 0;
  private pending = new Set<Promise<unknown>>();

  async handle(page: Page, arg: any) {
    switch (arg.op) {
      case 'select':
        if (this.flags.read) return { data: null, error: { message: 'mock read error' } };
        return { data: this.rooms[arg.room] ? { state: clone(this.rooms[arg.room]) } : null, error: null };
      case 'selectIn': {
        if (this.flags.read) return { data: null, error: { message: 'mock read error' } };
        const data = (arg.keys as string[]).filter(k => this.rooms[k]).map(k => ({ room_code: k, state: clone(this.rooms[k]) }));
        return { data, error: null };
      }
      case 'upsert': {
        if (this.flags.write) return { error: { message: 'mock write error' } };
        const row = clone(arg.row);
        this.upserts.push(row);
        this.rooms[row.room_code] = row.state;
        this.broadcast(row.room_code);
        return { error: null };
      }
      case 'subscribe':
        this.channels.push({ page, id: arg.id, rooms: arg.rooms });
        return { status: this.flags.channel ? 'CHANNEL_ERROR' : 'SUBSCRIBED' };
      case 'unsubscribe':
        this.channels = this.channels.filter(c => !(c.page === page && c.id === arg.id));
        return { error: null };
    }
    return { error: { message: 'unknown op' } };
  }

  /** Phát postgres_changes cho mọi kênh đang theo dõi phòng (kể cả máy vừa ghi — echo như thật). */
  broadcast(room: string) {
    const state = clone(this.rooms[room]);
    const payload = { new: { room_code: room, state, updated_at: new Date().toISOString() } };
    const targets = this.channels.filter(c => c.rooms.includes(room));
    const job = (async () => {
      if (this.emitDelayMs) await new Promise(r => setTimeout(r, this.emitDelayMs));
      await Promise.all(targets.map(c =>
        c.page.evaluate(([id, p]) => (window as any).__mockEmit(id, p), [c.id, payload] as const).catch(() => {})));
    })();
    this.pending.add(job);
    job.finally(() => this.pending.delete(job));
  }

  async idle() {
    for (let i = 0; i < 10 && this.pending.size; i++) await Promise.all([...this.pending]);
  }
}
