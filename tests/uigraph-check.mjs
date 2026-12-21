// Kiểm UI graph (uigraph/ui-graph.json) với code, từ điển bước, spec và kịch bản.
// Chạy: node tests/uigraph-check.mjs [--write]   (--write: ghi uigraph/coverage.md)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const graph = JSON.parse(read('uigraph/ui-graph.json'));
const html = read('index.html');
const js = read('app.js');
const dict = read('testcase/buoc-kiem-thu.md');
const specText = fs.readdirSync(path.join(root, 'spec')).map(f => read(`spec/${f}`)).join('\n');
const featureDir = path.join(root, 'testcase/features');
const features = fs.readdirSync(featureDir).filter(f => f.endsWith('.feature'))
  .map(f => ({ file: f, text: fs.readFileSync(path.join(featureDir, f), 'utf8') }));

const errors = [];
const warns = [];

// ---- 1. Từ điển bước: mã → mẫu câu ----
const stepDefs = new Map();
for (const m of dict.matchAll(/^\| ([GWT]\d+b?) \| `([^`]+)`/gm)) stepDefs.set(m[1], m[2]);
const toRegex = pattern => new RegExp('^' + pattern
  .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  .replace(/\\\{chuỗi\\\}/g, '"[^"]*"')
  .replace(/\\\{số\\\}/g, '(?:\\d+|<[a-z_]+>)')
  .replace(/:$/, '') + ':?$');
const stepRegexes = [...stepDefs].map(([code, p]) => [code, toRegex(p)]);

// ---- 2. Bước được dùng trong kịch bản (bỏ @manual) ----
const usage = new Map(); // code → Set(file)
for (const { file, text } of features) {
  let tags = '', manual = false;
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim();
    if (t.startsWith('@')) { tags = t; continue; }
    if (/^(Scenario|Scenario Outline):/.test(t)) { manual = tags.includes('@manual'); tags = ''; continue; }
    const m = t.match(/^(Given|When|Then|And|But) (.*)$/);
    if (!m || manual) continue;
    const body = m[2].replace(/^trên thiết bị "[^"]*", /, '');
    const hit = stepRegexes.find(([, re]) => re.test(body));
    if (!hit) { warns.push(`${file}: câu không có trong từ điển bước: "${body}"`); continue; }
    if (!usage.has(hit[0])) usage.set(hit[0], new Set());
    usage.get(hit[0]).add(file);
  }
}

// ---- 3. Kiểm tham chiếu trong graph ----
const screens = new Map(graph.screens.map(s => [s.id, s]));
const elements = new Map();
for (const s of graph.screens) for (const e of s.elements || []) {
  if (elements.has(e.id)) errors.push(`Trùng id phần tử ${e.id}`);
  elements.set(e.id, { ...e, screen: s.id });
}
const checkCodes = (where, codes = []) => codes.forEach(c => { if (!stepDefs.has(c)) errors.push(`${where}: mã bước ${c} không có trong buoc-kiem-thu.md`); });
const checkSpec = (where, refs = []) => refs.forEach(r => {
  const base = r.replace(/-\*$/, '-');
  if (/^(FR|NFR|KI)-/.test(r) && !specText.includes(base)) errors.push(`${where}: ${r} không có trong spec/`);
});

// Selector: mọi #id, .class, [data-xxx] phải xuất hiện trong index.html hoặc app.js.
const source = html + '\n' + js;
function checkSelector(where, sel) {
  if (!sel) return;
  const clean = sel.replace(/\{[^}]+\}/g, 'x');
  for (const [, id] of clean.matchAll(/#([\w-]+)/g)) {
    if (!new RegExp(`id=["'\`]${id}["'\`]|getElementById\\(['"\`]${id}['"\`]\\)`).test(source)) errors.push(`${where}: không tìm thấy #${id} trong index.html/app.js`);
  }
  for (const [, cls] of clean.matchAll(/\.([a-zA-Z][\w-]*)/g)) {
    if (!new RegExp(`class=["'\`][^"'\`]*\\b${cls}\\b|classList\\.\\w+\\(['"\`]${cls}|className=['"\`][^'"\`]*\\b${cls}\\b`).test(source)) errors.push(`${where}: không tìm thấy .${cls}`);
  }
  for (const [, attr] of clean.matchAll(/\[(data-[\w-]+)/g)) {
    if (!source.includes(attr)) errors.push(`${where}: không tìm thấy thuộc tính ${attr}`);
  }
}

for (const s of graph.screens) {
  checkSelector(s.id, s.root);
  checkSpec(s.id, s.spec);
  for (const r of s.portrait?.regions || []) checkSelector(`${s.id} vùng ${r.region}`, r.selector);
  for (const e of s.elements || []) {
    for (const part of String(e.selector).split('|')) checkSelector(e.id, part.trim());
    checkSelector(`${e.id}.container`, e.container);
    checkCodes(e.id, [...(e.steps || []), ...(e.asserts || [])]);
    checkSpec(e.id, e.ki);
  }
  checkCodes(s.id, s.asserts);
}
for (const t of graph.transitions) {
  if (!screens.has(t.from)) errors.push(`${t.id}: from ${t.from} không tồn tại`);
  if (!screens.has(t.to)) errors.push(`${t.id}: to ${t.to} không tồn tại`);
  const el = t.trigger?.element;
  if (el && !elements.has(el)) errors.push(`${t.id}: phần tử ${el} không tồn tại`);
  for (const alt of t.trigger?.alt || []) if (alt.startsWith('E.') && !elements.has(alt)) errors.push(`${t.id}: phần tử ${alt} không tồn tại`);
  checkCodes(t.id, [...(t.steps || []), ...(t.asserts || [])]);
  checkSpec(t.id, [...(t.spec || []), ...(t.ki || [])]);
}
for (const t of graph.syncMachine.transitions) checkCodes(`sync ${t.from}→${t.to}`, t.steps);
for (const f of graph.portraitFindings) checkSpec(f.id, [f.ki]);

// ---- 4. Độ phủ ----
const rows = graph.transitions.map(t => {
  const ws = (t.steps || []).filter(c => c.startsWith('W'));
  const files = new Set(ws.flatMap(c => [...(usage.get(c) || [])]));
  return { id: t.id, from: t.from, to: t.to, ws, files: [...files].sort(), covered: files.size > 0, portrait: t.portrait || '' };
});
const uncovered = rows.filter(r => !r.covered);
const graphCodes = new Set([...graph.transitions, ...graph.screens.flatMap(s => s.elements || [])]
  .flatMap(x => [...(x.steps || []), ...(x.asserts || [])]));
for (const c of [...Object.keys(graph.globals?.steps || {}), ...Object.keys(graph.globals?.asserts || {})]) {
  if (!stepDefs.has(c)) errors.push(`globals: mã bước ${c} không có trong buoc-kiem-thu.md`);
  graphCodes.add(c);
}
const notInGraph = [...stepDefs.keys()].filter(c => /^[WT]/.test(c) && !graphCodes.has(c));

// ---- 5. Báo cáo ----
console.log(`UI graph: ${graph.screens.length} màn hình/lớp, ${elements.size} phần tử, ${graph.transitions.length} chuyển tiếp`);
console.log(`Độ phủ chuyển tiếp bởi kịch bản: ${rows.length - uncovered.length}/${rows.length}`);
if (uncovered.length) console.log('  Chưa có kịch bản: ' + uncovered.map(r => r.id).join(', '));
if (notInGraph.length) console.log(`Bước W/T chưa gắn vào graph (${notInGraph.length}): ${notInGraph.join(', ')}`);
warns.forEach(w => console.log('CẢNH BÁO ' + w));
errors.forEach(e => console.log('LỖI ' + e));

if (process.argv.includes('--write')) {
  const md = [
    '# Độ phủ UI graph',
    '',
    '> File sinh tự động bởi `node tests/uigraph-check.mjs --write`. Không sửa tay.',
    '',
    `Chuyển tiếp có kịch bản: **${rows.length - uncovered.length}/${rows.length}**.`,
    '',
    '| Chuyển tiếp | Từ → Đến | Bước | Kịch bản (file) | Điện thoại dọc |',
    '|---|---|---|---|---|',
    ...rows.map(r => `| ${r.covered ? '✅' : '❌'} ${r.id} | ${r.from} → ${r.to} | ${r.ws.join(', ') || '—'} | ${r.files.join(', ') || '—'} | ${r.portrait || 'được'} |`),
    '',
    notInGraph.length ? `Bước W/T chưa gắn vào graph: ${notInGraph.join(', ')}` : 'Mọi bước W/T đều gắn vào graph.',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(root, 'uigraph/coverage.md'), md);
  console.log('Đã ghi uigraph/coverage.md');
}
process.exit(errors.length ? 1 : 0);
