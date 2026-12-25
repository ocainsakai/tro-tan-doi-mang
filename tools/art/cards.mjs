// Ảnh minh hoạ cho từng thẻ manh mối — nét mảnh dạng vector, tông tro/than của app.
// Mỗi hàm vẽ trong khung 320×180. Sửa ở đây rồi chạy: node tools/gen-art.mjs
const W = 320, H = 180;
const INK = '#eadcc4', SOFT = '#bfae98', GOLD = '#d8a85f', RUST = '#b4553f', ASH = '#8d8178', DARK = '#1b1514', PAPER = '#3a2d29', SILVER = '#c9ccd1';

const NUM = v => Math.round(v * 10) / 10;
const p = (d, o = {}) => `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.stroke || INK}" stroke-width="${o.sw || 2}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}/>`;
const c = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill || 'none'}" stroke="${o.stroke || INK}" stroke-width="${o.sw ?? 2}"${o.op ? ` opacity="${o.op}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const r = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 0}" fill="${o.fill || 'none'}" stroke="${o.stroke || INK}" stroke-width="${o.sw ?? 2}"${o.op ? ` opacity="${o.op}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const e = (x, y, rx, ry, o = {}) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${o.fill || 'none'}" stroke="${o.stroke || INK}" stroke-width="${o.sw ?? 2}"${o.op ? ` opacity="${o.op}"` : ''}/>`;
const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="'Noto Serif','Times New Roman',serif" font-size="${o.size || 14}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'middle'}"${o.italic ? ' font-style="italic"' : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.rotate ? ` transform="rotate(${o.rotate} ${x} ${y})"` : ''}>${String(s).normalize('NFC')}</text>`;
const lines = (x, y, w, n, gap = 9, o = {}) => Array.from({ length: n }, (_, i) => p(`M${x},${y + i * gap} h${w * (i === n - 1 ? 0.6 : 1)}`, { stroke: o.stroke || ASH, sw: o.sw || 1.6 })).join('');

// ---- Mảnh ghép dùng chung ----
const smoke = (x, y, o = {}) => [0, 1, 2].map(i => p(`M${x + i * 12},${y} c-8,-12 8,-20 0,-32 c-8,-12 8,-20 0,-30`, { stroke: o.stroke || ASH, sw: 1.6, op: 0.7 - i * 0.15 })).join('');
const embers = (x, y, w) => Array.from({ length: 7 }, (_, i) => c(x + (i * w) / 6, y + ((i * 7) % 5) - 2, 2 + (i % 3), { fill: i % 2 ? RUST : GOLD, stroke: 'none' })).join('');
const jar = (x, y, label, fillColor) => [
  p(`M${x - 34},${y - 50} h68 M${x - 30},${y - 50} v-10 h60 v10`, { stroke: SOFT }),
  p(`M${x - 34},${y - 50} q-8,10 -6,26 v40 q0,16 16,16 h48 q16,0 16,-16 v-40 q2,-16 -6,-26`, { fill: PAPER }),
  p(`M${x - 38},${y + 2} q38,-14 76,0 v18 q0,10 -10,10 h-56 q-10,0 -10,-10 z`, { fill: fillColor, stroke: 'none', op: 0.9 }),
  r(x - 22, y - 34, 44, 24, { fill: '#efe3cf', stroke: SOFT, sw: 1.2, rx: 2 }),
  tx(x, y - 17, label, { size: 12, fill: DARK, weight: 700 }),
].join('');
const doc = (x, y, w, h, o = {}) => [r(x, y, w, h, { fill: o.fill || '#e9dcc4', stroke: SOFT, sw: 1.4, rx: 3 }), o.title ? tx(x + w / 2, y + 18, o.title, { size: 11, fill: DARK, weight: 700 }) : '', lines(x + 12, y + (o.title ? 32 : 18), w - 24, o.n || 5, 9, { stroke: '#8f7f70', sw: 1.4 })].join('');
const ring = (x, y, rr, o = {}) => [c(x, y, rr, { stroke: o.stroke || SILVER, sw: o.sw || 7 }), c(x, y, rr - 4, { stroke: '#fff', sw: 1, op: 0.35 }), p(`M${x - rr * 0.6},${y - rr * 0.75} a${rr},${rr} 0 0 1 ${rr * 0.9},-${rr * 0.25}`, { stroke: '#fff', sw: 1.6, op: 0.5 })].join('');
const lantern = (x, y, o = {}) => [
  p(`M${x - 6},${y - 62} q6,-12 12,0`, { stroke: SOFT }),
  r(x - 22, y - 60, 44, 8, { fill: '#2a2321', stroke: SOFT, sw: 1.6, rx: 2 }),
  p(`M${x - 26},${y - 52} h52 l-6,62 h-40 z`, { fill: o.glow ? '#3a2a1a' : '#151112', stroke: SOFT, sw: 2 }),
  p(`M${x - 13},${y - 52} l-3,62 M${x + 13},${y - 52} l3,62`, { stroke: SOFT, sw: 1.2, op: 0.7 }),
  r(x - 24, y + 10, 48, 10, { fill: '#2a2321', stroke: SOFT, sw: 1.6, rx: 2 }),
].join('');
const bell = (x, y, s = 1) => [
  p(`M${x - 30 * s},${y + 28 * s} q4,-8 6,-30 q2,-26 24,-28 q22,2 24,28 q2,22 6,30 z`, { fill: '#5b4637', stroke: GOLD }),
  p(`M${x - 34 * s},${y + 28 * s} h${68 * s}`, { stroke: GOLD, sw: 3 }),
  c(x, y + 34 * s, 5 * s, { fill: GOLD, stroke: 'none' }),
  p(`M${x},${y - 30 * s} v-10`, { stroke: GOLD, sw: 3 }),
].join('');
const foot = (x, y, flip = 1, o = {}) => [
  e(x, y, 9, 17, { fill: o.fill || 'none', stroke: o.stroke || SOFT, sw: 1.8 }),
  ...[0, 1, 2, 3, 4].map(i => c(x - 8 * flip + i * 4 * flip, y - 22 + Math.abs(i - 1.5) * 1.5, 2.4 - i * 0.25, { fill: o.stroke || SOFT, stroke: 'none' })),
].join('');
const figure = (x, y, o = {}) => [c(x, y - 46, 11, { stroke: o.stroke || SOFT, fill: o.fill || 'none', dash: o.dash }), p(`M${x - 18},${y + 20} q2,-48 18,-52 q16,4 18,52`, { stroke: o.stroke || SOFT, fill: o.fill || 'none', dash: o.dash })].join('');
const scratches = (x, y) => [0, 1, 2, 3].map(i => p(`M${x + i * 8},${y} l-6,30`, { stroke: RUST, sw: 1.6, op: 0.85 })).join('');
const rain = () => Array.from({ length: 22 }, (_, i) => p(`M${(i * 37) % 320},${(i * 53) % 160} l-6,14`, { stroke: '#6f7f8a', sw: 1.2, op: 0.45 })).join('');

// ---- Từng thẻ ----
const ART = {
  'V1-01': () => [doc(40, 22, 120, 140, { title: 'BIÊN BẢN', n: 9 }), figure(230, 132, { stroke: ASH }), e(222, 116, 7, 11, { stroke: ASH, sw: 1.4 }), e(238, 116, 7, 11, { stroke: ASH, sw: 1.4 }), p('M224,96 h12', { stroke: RUST, sw: 3 }), tx(230, 165, 'họng sạch muội · bỏng xút', { size: 11, fill: SOFT, italic: true })],
  'V1-02': () => [p('M110,30 l50,-8 l50,8 l40,40 l-24,18 l-16,-14 v86 h-100 v-86 l-16,14 l-24,-18 z', { fill: '#4a2f2a', stroke: GOLD }), p('M160,22 v134', { stroke: GOLD, sw: 1.4 }), p('M130,120 q12,-10 20,4 q10,14 22,-2', { stroke: '#111', sw: 6, op: 0.7 }), p('M180,70 q10,-6 18,6', { stroke: '#111', sw: 5, op: 0.6 }), smoke(240, 90)],
  'V1-03': () => [ring(160, 92, 40), p('M110,150 h100', { stroke: ASH, sw: 1.2, dash: '3 5' }), tx(160, 168, 'bạc trơn · không dấu ấn', { size: 11, fill: SOFT, italic: true })],
  'V1-04': () => [p('M70,120 q0,-40 40,-44 q40,0 46,30 q4,20 -10,26 h-62 q-14,0 -14,-12 z', { fill: '#1c1718', stroke: SOFT }), p('M170,120 q0,-40 40,-44 q40,0 46,30 q4,20 -10,26 h-62 q-14,0 -14,-12 z', { fill: '#1c1718', stroke: SOFT }), p('M50,150 h220', { stroke: ASH, sw: 1.4 }), tx(160, 170, 'sạch, chưa bén lửa', { size: 11, fill: SOFT, italic: true })],
  'V1-05': () => [e(160, 130, 110, 26, { fill: '#241b19', stroke: SOFT }), e(160, 126, 86, 16, { fill: '#3b2a24', stroke: ASH, sw: 1.4 }), embers(90, 126, 140), smoke(130, 104), smoke(180, 100), p('M60,150 q40,-10 70,0', { stroke: ASH, sw: 1.4, dash: '4 4' })],
  'V1-06': () => [r(90, 24, 140, 140, { fill: '#3d2a20', stroke: SOFT }), p('M160,24 v140', { stroke: SOFT }), ...[50, 80, 110, 140].map(y => p(`M96,${y} h128`, { stroke: '#2a1d17', sw: 2 })), r(120, 86, 34, 10, { fill: GOLD, stroke: 'none', rx: 2 }), p('M170,90 l26,-8', { stroke: GOLD, sw: 6 }), p('M200,78 l8,-6 M204,90 l10,2', { stroke: RUST, sw: 2 }), tx(160, 16, '22:00', { size: 12, fill: GOLD })],
  'V1-07': () => [jar(160, 120, 'MẪU A', '#8b8580'), smoke(210, 60, { stroke: RUST })],
  'V1-08': () => [jar(160, 120, 'MẪU B', '#cfc6b6'), ...Array.from({ length: 6 }, (_, i) => e(128 + i * 12, 132 + (i % 2) * 4, 4, 1.6, { fill: GOLD, stroke: 'none' }))],

  'V2-01': () => [p('M40,30 h240', { stroke: SOFT, sw: 3 }), c(160, 52, 16, { stroke: GOLD, sw: 3 }), c(160, 52, 4, { fill: GOLD, stroke: 'none' }), p('M144,52 v34 M176,52 v20', { stroke: SOFT }), p('M144,90 l-6,8 M150,98 l-6,-8', { stroke: RUST, sw: 2 }), p('M144,100 v40', { stroke: SOFT, dash: '2 0' }), r(166, 72, 20, 26, { fill: '#5a4a3c', stroke: SOFT, sw: 1.6 }), bell(86, 112, 0.9), tx(250, 120, '12', { size: 36, fill: GOLD, weight: 700 }), tx(250, 146, '13 ✕', { size: 16, fill: RUST })],
  'V2-02': () => [figure(110, 132, { stroke: SOFT }), p('M96,60 q-6,-14 6,-18', { stroke: SOFT, sw: 1.4 }), r(150, 34, 140, 70, { fill: PAPER, stroke: SOFT, rx: 14 }), p('M170,104 l-14,18 l26,-18', { fill: PAPER, stroke: SOFT }), tx(220, 64, '“…khựng phăng', { size: 13, italic: true }), tx(220, 84, 'sau tiếng 12”', { size: 13, italic: true }), rain()],
  'V2-03': () => [p('M40,70 q60,-10 120,10', { stroke: SOFT, sw: 5 }), p('M40,70 q60,-10 120,10', { stroke: '#7b6a55', sw: 2, dash: '3 4' }), p('M160,80 l6,-8 l4,10 l6,-9 l3,8', { stroke: SOFT, sw: 2 }), p('M168,84 q6,22 -2,36 q-10,12 -2,26', { fill: 'none', stroke: GOLD, sw: 2 }), e(168, 126, 12, 16, { fill: '#c7862f', stroke: GOLD, op: 0.9 }), e(164, 120, 3, 5, { fill: '#f4d28f', stroke: 'none' }), tx(250, 120, 'nhựa thông', { size: 14, fill: GOLD, italic: true })],
  'V2-04': () => [r(50, 34, 220, 120, { fill: '#e9dcc4', stroke: SOFT, rx: 4 }), p('M160,34 v120', { stroke: '#a89683', sw: 1.4 }), tx(105, 58, 'Ninh An', { size: 11, fill: DARK, weight: 700 }), tx(105, 76, '20:50 → 21:20', { size: 11, fill: DARK }), tx(215, 58, 'Hạ Vũ', { size: 11, fill: DARK, weight: 700 }), tx(215, 76, '21:32 → ?', { size: 11, fill: RUST, weight: 700 }), lines(70, 96, 70, 3, 10, { stroke: '#8f7f70' }), lines(180, 96, 70, 3, 10, { stroke: '#8f7f70' }), tx(140, 144, 'chìa dự phòng: mất', { size: 11, fill: RUST, weight: 700 }), c(250, 140, 9, { stroke: GOLD, sw: 3 }), p('M259,140 h28 m-8,0 v8 m-8,-8 v6', { stroke: GOLD, sw: 3 })],
  'V2-05': () => [r(30, 50, 110, 100, { fill: '#2c2220', stroke: SOFT }), r(180, 50, 110, 100, { fill: '#2c2220', stroke: SOFT }), r(146, 36, 28, 128, { fill: '#5a4a40', stroke: SOFT }), ...[0, 1, 2].map(i => p(`M${118 - i * 14},${100} q-8,-18 0,-36 m0,36 q-8,18 0,36`, { stroke: ASH, sw: 1.4, op: 0.8 })), p('M128,100 l14,0', { stroke: RUST, sw: 2 }), tx(85, 170, 'gian sau miếu', { size: 11, fill: SOFT }), tx(235, 170, 'gian mẫu tro', { size: 11, fill: SOFT }), tx(235, 104, '… ?', { size: 18, fill: ASH })],
  'V2-06': () => [r(20, 60, 280, 100, { fill: '#2f2522', stroke: SOFT }), ...Array.from({ length: 8 }, (_, i) => p(`M20,${72 + i * 11} h280`, { stroke: '#3d302c', sw: 1 })), p('M130,160 v-70 q30,-24 60,0 v70', { fill: '#171213', stroke: GOLD }), p('M160,94 v66', { stroke: GOLD, sw: 1.4 }), r(168, 120, 14, 6, { fill: RUST, stroke: 'none' }), rain(), tx(160, 40, 'phía tây', { size: 12, fill: SOFT, italic: true })],

  'SỚ-3B': () => [p('M60,30 h200 q10,0 10,10 v100 q0,10 -10,10 h-200 q-10,0 -10,-10 v-100 q0,-10 10,-10 z', { fill: '#e3d2b4', stroke: GOLD }), c(60, 30, 10, { fill: '#c9b38d', stroke: GOLD }), c(60, 150, 10, { fill: '#c9b38d', stroke: GOLD }), tx(160, 54, 'SỚ NIÊM HÒM PHỤ', { size: 12, fill: DARK, weight: 700 }), lines(90, 72, 140, 4, 11, { stroke: '#8f7f70' }), ...[0, 1, 2, 3, 4, 5].map(i => r(96 + i * 22, 122, 18, 20, { fill: '#2a2321', stroke: SOFT, sw: 1.2, rx: 3 })), ...[0, 1, 2, 3, 4, 5].map(i => tx(105 + i * 22, 137, '?', { size: 12, fill: GOLD }))],
  'V2-07': () => [doc(70, 22, 180, 138, { title: 'TỜ NHẬN DIỆN', n: 5 }), p('M150,140 h80', { stroke: RUST, sw: 1.6, dash: '4 4' }), tx(110, 144, 'ký tên:', { size: 11, fill: DARK, italic: true }), tx(190, 134, '?', { size: 16, fill: RUST, weight: 700 })],
  'V2-08': () => [p('M30,130 h260', { stroke: SOFT, sw: 4 }), ...[60, 110, 260].map(x => r(x - 15, 84, 30, 44, { fill: '#2a2321', stroke: SOFT, rx: 5 })), e(185, 128, 22, 6, { stroke: GOLD, sw: 2 }), tx(185, 100, '7 ?', { size: 18, fill: RUST, weight: 700 }), tx(160, 160, 'mất bình xút số 7', { size: 11, fill: SOFT, italic: true })],
  '3B-1': () => [doc(40, 24, 140, 136, { title: 'SỔ HỘ SINH', n: 8 }), e(232, 78, 18, 12, { fill: '#e9dcc4', stroke: SOFT }), c(222, 70, 8, { fill: '#e9dcc4', stroke: SOFT }), e(258, 118, 18, 12, { fill: '#e9dcc4', stroke: SOFT, op: 0.75 }), c(248, 110, 8, { fill: '#e9dcc4', stroke: SOFT, op: 0.75 }), tx(232, 102, 'Thịnh', { size: 11, fill: SOFT }), tx(258, 142, 'Thanh', { size: 11, fill: SOFT }), tx(250, 162, '+ 1 khắc', { size: 10, fill: GOLD, italic: true })],
  '3B-2': () => [p('M40,70 q0,-30 34,-30 h60 q34,0 34,30 v10 q0,10 -10,10 h-108 q-10,0 -10,-10 z', { fill: '#2a2321', stroke: SOFT }), ...[0, 1, 2, 3, 4, 5].map(i => r(52 + i * 19, 52, 15, 22, { fill: i === 5 ? GOLD : '#e9dcc4', stroke: SOFT, sw: 1, rx: 4 })), p('M52,64 h112', { stroke: SILVER, sw: 1.2, op: 0.6 }), tx(108, 110, 'Thịnh: răng vàng', { size: 11, fill: GOLD }), p('M210,40 q-10,40 6,70 q6,14 0,40', { stroke: SOFT, sw: 10, op: 0.5 }), p('M206,92 l18,8', { stroke: RUST, sw: 2.4 }), p('M200,100 q14,-6 26,6', { stroke: RUST, sw: 1.6, dash: '3 3' }), tx(250, 172, 'Thanh: cổ tay gãy', { size: 11, fill: RUST })],
  '3B-3': () => [doc(60, 22, 200, 140, { title: 'SỔ HỘ KHẨU', n: 2 }), tx(160, 92, 'Hạc Văn Thanh', { size: 16, fill: DARK }), p('M100,88 h120', { stroke: RUST, sw: 3 }), tx(160, 114, '“đã rời khỏi trấn”', { size: 11, fill: '#6a5a4c', italic: true }), r(178, 124, 70, 28, { fill: '#f4ecd9', stroke: '#a89683', sw: 1, rx: 2 }), tx(213, 142, 'cơm · thuốc', { size: 9, fill: RUST, italic: true })],
  '3B-4': () => [p('M70,40 l140,-6 l20,110 l-150,10 z', { fill: '#e3d2b4', stroke: SOFT }), p('M76,74 l146,-8 M80,104 l146,-8', { stroke: '#a89683', sw: 1 }), tx(150, 64, 'đừng tin bộ áo', { size: 12, fill: DARK, italic: true, rotate: -3 }), tx(152, 92, 'hay chiếc nhẫn…', { size: 12, fill: DARK, italic: true, rotate: -3 }), tx(154, 122, 'cạy hàm · lau cổ tay', { size: 11, fill: RUST, italic: true, rotate: -3 }), p('M262,150 v-34', { stroke: '#e9dcc4', sw: 8 }), p('M262,112 q-6,-10 0,-18 q6,8 0,18', { fill: GOLD, stroke: GOLD, sw: 1 })],

  'V3-01': () => [p('M50,90 q0,-50 60,-50 q60,0 60,50', { stroke: SOFT, sw: 2 }), ...[0, 1, 2, 3, 4, 5].map(i => r(64 + i * 16, 70, 12, 20, { fill: '#e9dcc4', stroke: SOFT, sw: 1, rx: 4 })), p('M64,82 q30,-8 50,0', { stroke: SILVER, sw: 2.4 }), tx(84, 110, 'dây bạc · hàm trái', { size: 11, fill: SILVER }), p('M210,40 q-10,40 6,70 q6,14 0,40', { stroke: SOFT, sw: 10, op: 0.5 }), p('M200,96 q12,-10 28,2', { stroke: RUST, sw: 3 }), tx(250, 172, 'sẹo lồi · khớp lệch', { size: 11, fill: RUST })],
  'V3-02': () => [p('M90,46 l130,-10 l6,40 l-8,10 l10,14 l-8,40 l-128,8 z', { fill: '#d9c6a3', stroke: SOFT }), p('M218,36 l8,40 l-8,10 l10,14 l-8,40', { stroke: '#2a1a12', sw: 6, op: 0.6 }), tx(150, 104, 'Đèn giữ tên.', { size: 20, fill: '#2b1d16', italic: true, rotate: -2 }), smoke(250, 70)],
  'V3-03': () => [lantern(160, 120), ...[0, 1, 2, 3, 4, 5].map(i => p(`M${150 + (i % 3) * 8},${80 + Math.floor(i / 3) * 18} l4,4 m0,-4 l-4,4`, { stroke: '#cfe3f0', sw: 1.4 })), p('M100,70 q-20,10 -30,30 M220,70 q20,10 30,30', { stroke: '#a9c9dc', sw: 1.6, dash: '3 4' }), doc(222, 112, 70, 50, { n: 3 })],

  'ĐÈN-01': () => [r(50, 30, 220, 126, { fill: '#e9dcc4', stroke: SOFT, rx: 3 }), tx(160, 52, 'SỔ CÂN TRO — HẠ MIÊN', { size: 11, fill: DARK, weight: 700 }), p('M90,78 h60 M170,78 h60', { stroke: '#8f7f70', sw: 1.4 }), p('M160,70 v40 M120,90 h80', { stroke: DARK, sw: 1.6 }), p('M120,90 l-14,22 h28 z M200,90 l-14,30 h28 z', { stroke: DARK, sw: 1.4 }), tx(160, 142, 'ký duyệt: Hạc Văn Thịnh', { size: 11, fill: RUST, italic: true }), p('M50,156 q110,14 220,0', { stroke: '#c9a66a', sw: 4, op: 0.7 })],

  'V4-01': () => [p('M0,60 q160,-30 320,0 v70 q-160,30 -320,0 z', { fill: '#1f1817', stroke: ASH, sw: 1.6 }), p('M110,122 q20,-26 54,-24 q34,2 46,22', { fill: '#3a2c27', stroke: SOFT }), c(222, 108, 10, { stroke: SOFT, fill: '#3a2c27' }), r(214, 108, 5, 4, { fill: GOLD, stroke: 'none' }), smoke(60, 110), tx(160, 160, '≈ 21:48 · khí CO', { size: 12, fill: RUST })],
  'V4-02': () => [r(20, 30, 280, 130, { fill: '#2a2120', stroke: 'none' }), foot(70, 120, 1), foot(110, 92, -1), foot(150, 120, 1), foot(190, 92, -1), p('M50,150 q100,-20 230,-10', { stroke: ASH, sw: 2, dash: '10 6' }), c(70, 132, 4, { fill: RUST, stroke: 'none' }), tx(250, 60, 'chai bỏng gót trái', { size: 11, fill: RUST, italic: true })],
  'V4-03': () => [p('M120,60 l50,-10 l40,30 l-20,50 l-60,6 l-24,-40 z', { fill: '#121014', stroke: SOFT }), p('M150,60 l20,40 M170,50 l-6,30 l30,10', { stroke: '#4d4a55', sw: 1.4 }), p('M150,72 l14,-4', { stroke: '#fff', sw: 1.4, op: 0.5 }), ring(260, 130, 18, { stroke: SILVER, sw: 4 }), tx(258, 166, 'khác nhẫn lễ', { size: 10, fill: SOFT, italic: true })],
  'V4-04': () => [p('M70,40 h170 l10,110 h-190 z', { fill: '#e0cfb0', stroke: SOFT }), p('M70,40 q-10,30 4,60 q-10,30 -14,50', { stroke: '#2a1a12', sw: 8, op: 0.8 }), p('M240,40 q14,40 0,70 q10,20 10,40', { stroke: '#2a1a12', sw: 8, op: 0.8 }), tx(160, 72, 'NaOH', { size: 14, fill: DARK, weight: 700 }), lines(110, 90, 100, 4, 11, { stroke: '#8f7f70' }), smoke(270, 80)],
  'V4-05': () => [r(30, 30, 260, 120, { fill: '#241c1a', stroke: ASH, sw: 1.6 }), r(110, 30, 100, 14, { fill: '#0f0c0c', stroke: SOFT }), ...[0, 1, 2].map(i => p(`M${130 + i * 30},44 q-8,18 0,34`, { stroke: ASH, sw: 1.6, op: 0.8 })), scratches(70, 100), scratches(220, 96), tx(160, 140, 'khói tràn xuống · vết cào', { size: 11, fill: SOFT, italic: true })],
  'V4-06': () => [p('M0,120 q80,-60 160,-50 q80,10 160,-30 v140 h-320 z', { fill: '#2c2320', stroke: ASH, sw: 1.6 }), p('M120,150 v-50 q40,-26 80,0 v50', { fill: '#0f0c0c', stroke: SOFT }), r(196, 116, 30, 8, { fill: RUST, stroke: 'none' }), p('M226,120 l12,-10', { stroke: RUST, sw: 4 }), p('M136,118 h-14', { stroke: SOFT, sw: 2, dash: '2 3' }), tx(100, 106, 'tay kéo trong: mất', { size: 10, fill: SOFT, italic: true, anchor: 'end' }), tx(262, 140, 'chốt ngoài: gài', { size: 10, fill: RUST, italic: true })],
  'V4-07': () => [jar(160, 120, 'MẪU C', '#2a2626'), ...Array.from({ length: 5 }, (_, i) => c(130 + i * 15, 136, 3, { fill: '#000', stroke: 'none', op: 0.8 }))],
  'V4-08': () => [jar(160, 120, 'MẪU D', '#6d5a45'), p('M128,134 q14,-6 28,0 t28,0 t28,0', { stroke: '#4a3a2a', sw: 2 })],
  'V4-09': () => [p('M70,30 h180 l24,120 h-228 z', { fill: '#3a2f3a', stroke: SOFT }), p('M50,140 q40,-14 80,2 q40,12 70,-6 q30,-10 70,6', { stroke: '#6d5a45', sw: 10, op: 0.9 }), tx(160, 90, 'gấu áo Hạ Vũ', { size: 13, fill: SOFT, italic: true }), tx(160, 172, '≈ Mẫu D · không rõ giờ', { size: 10, fill: GOLD, italic: true })],

  'V4-10': () => [p('M40,60 q50,-30 100,0 l14,84 q-64,20 -128,0 z', { fill: '#4a3a2c', stroke: GOLD }), p('M50,60 q40,-50 80,0', { stroke: GOLD, sw: 3 }), r(180, 28, 110, 46, { fill: '#e9dcc4', stroke: SOFT }), tx(235, 48, 'giấy đi đường', { size: 11, fill: DARK }), tx(235, 64, 'Hạc Văn Thanh', { size: 11, fill: RUST, weight: 700 }), r(190, 84, 54, 28, { fill: PAPER, stroke: RUST }), tx(217, 102, 'số 7', { size: 12, fill: DARK }), r(200, 122, 90, 38, { fill: '#d9c6a3', stroke: SOFT }), tx(245, 146, 'L.T.', { size: 14, fill: DARK, weight: 700 })],
  'KÍN-BS': () => [bell(80, 90, 0.9), tx(80, 160, '12', { size: 22, fill: GOLD, weight: 700 }), figure(170, 130, { stroke: SOFT }), figure(210, 130, { stroke: SOFT }), figure(260, 130, { stroke: RUST, dash: '4 4' }), tx(260, 168, '?', { size: 16, fill: RUST })],
  'KÍN-NA': () => [doc(30, 30, 140, 120, { title: 'SỔ CHÁY DỞ', n: 7 }), p('M230,40 v34 l-30,60 q-4,12 8,12 h64 q12,0 8,-12 l-30,-60 v-34', { fill: '#2a2321', stroke: SOFT }), p('M206,124 h48 l6,12 q2,6 -6,6 h-48 q-8,0 -6,-6 z', { fill: '#b7c9d6', stroke: 'none', op: 0.8 }), p('M222,40 h16', { stroke: SOFT, sw: 3 }), tx(230, 168, '= Mẫu B', { size: 12, fill: GOLD, weight: 700 })],
  'V5-01': () => [lantern(160, 128, { glow: true }), `<ellipse cx="160" cy="105" rx="70" ry="50" fill="${GOLD}" opacity="0.12"/>`, tx(160, 112, 'Tên.', { size: 22, fill: GOLD, italic: true, weight: 700 }), p('M40,160 h240', { stroke: ASH, sw: 1.2, dash: '2 6' })],
};

// Tên file không dấu: "KÍN-BS" → "kin-bs", "ĐÈN-01" → "den-01"
export const artSlug = id => id.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

export function cardArt() {
  const out = {};
  for (const [id, draw] of Object.entries(ART)) {
    out[artSlug(id)] = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Minh hoạ ${id}">
<defs><radialGradient id="bg" cx="50%" cy="35%" r="80%"><stop offset="0" stop-color="#3a2b27"/><stop offset="1" stop-color="#1a1413"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
${draw().join('\n')}
</svg>
`;
  }
  return out;
}
export const ART_IDS = Object.keys(ART);
