// Bản đồ Miếu Tro — vẽ lại dạng vector từ "Sơ đồ/Vòng 2.png" và "Sơ đồ/vòng 4.png" (1134×756).
// Toạ độ giữ đúng khung ảnh gốc để dễ đối chiếu. Sửa ở đây rồi chạy: node tools/gen-art.mjs
const W = 1134, H = 756;
const INK = '#222', RED = '#8e2a26', BROWN = '#8a5a2b', GREY = '#777', HILL = '#b7a89a';
const SERIF = "'Noto Serif', 'Times New Roman', Times, serif";

const esc = s => String(s).normalize('NFC').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const t = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-family="${SERIF}" font-size="${o.size || 11}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'middle'}"${o.italic ? ' font-style="italic"' : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}${o.rotate ? ` transform="rotate(${o.rotate} ${x} ${y})"` : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${esc(s)}</text>`;
const rect = (x, y, w, h, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${o.fill || 'none'}" stroke="${o.stroke || INK}" stroke-width="${o.sw || 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const line = (pts, o = {}) =>
  `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${o.stroke || INK}" stroke-width="${o.sw || 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="${o.cap || 'butt'}" stroke-linejoin="round"/>`;

function defs() {
  return `<defs>
  <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="14" stroke="#666" stroke-width="1.2"/></pattern>
  <pattern id="hatchRed" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="9" stroke="${RED}" stroke-width="1.4"/></pattern>
  <pattern id="hatchLight" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#aaa" stroke-width="1"/></pattern>
  <marker id="arrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${RED}"/></marker>
</defs>`;
}

// Biểu tượng miệng xả (vòm) trong ô vuông
function outletIcon(x, y, w, h, o = {}) {
  const cx = x + w / 2, by = y + h - 6;
  return `${rect(x, y, w, h, { sw: o.sw || 1.4, stroke: o.stroke || INK, fill: o.fill || 'url(#hatchLight)' })}
  <path d="M${x + 10},${by} L${x + 10},${y + h * 0.48} Q${cx},${y + 2} ${x + w - 10},${y + h * 0.48} L${x + w - 10},${by}" fill="none" stroke="${INK}" stroke-width="2"/>
  <path d="M${x + 18},${by} L${x + 18},${y + h * 0.55} Q${cx},${y + 14} ${x + w - 18},${y + h * 0.55} L${x + w - 18},${by}" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
}

function base() {
  const s = [];
  s.push(`<rect width="${W}" height="${H}" fill="#fff"/>`);
  // Khung đôi + dấu góc
  s.push(rect(55, 48, 1020, 692, { sw: 1.2 }), rect(61, 55, 1003, 680, { sw: 0.8 }));
  for (const [x, y] of [[55, 48], [1075, 48], [55, 740], [1075, 740]]) s.push(line([[x - 14, y], [x + 14, y]], { sw: 1 }), line([[x, y - 14], [x, y + 14]], { sw: 1 }));
  // Tiêu đề + mũi tên Bắc
  s.push(rect(612, 68, 355, 75, { sw: 1.2 }), t(790, 101, 'SƠ ĐỒ MIẾU TRO — MỘC TRO', { size: 13, ls: 0.5 }), t(790, 123, 'Bản lưu khu lễ', { size: 11, italic: true }));
  s.push(`<path d="M1013,78 L1001,100 L1025,100 z" fill="${INK}"/>`, line([[1013, 100], [1013, 148]], { sw: 1.4 }), t(1036, 86, 'B', { size: 12 }));
  // Chân dốc sườn núi
  s.push(t(75, 85, 'Chân dốc sườn núi', { size: 9, italic: true, anchor: 'start' }));
  const hills = [[68, 104, 310, 72], [68, 128, 310, 98], [70, 154, 305, 124], [72, 180, 300, 150]];
  for (const [x1, y1, x2, y2] of hills) s.push(`<path d="M${x1},${y1} C${x1 + 60},${y1 - 26} ${x1 + 120},${y1 + 18} ${(x1 + x2) / 2 + 20},${(y1 + y2) / 2 - 6} S${x2 - 40},${y2 - 8} ${x2},${y2}" fill="none" stroke="${HILL}" stroke-width="2"/>`);
  s.push(outletIcon(132, 117, 83, 48), t(173, 183, 'Miệng xả bỏ hoang', { size: 9 }), t(173, 194, '(không nối với miếu)', { size: 9 }));
  // Tường bao khuôn viên (tường dày) + cổng tây + cổng chính
  s.push(`<path d="M211,205 L741,205 L741,657 L520,657 M462,657 L211,657 L211,340 L190,315 L211,290 L211,205" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="miter"/>`);
  s.push(`<path d="M462,657 L491,637 L520,657" fill="none" stroke="${INK}" stroke-width="1.6"/>`, t(491, 677, 'Cổng chính', { size: 10 }));
  s.push(t(270, 312, 'Cổng lối phía tây', { size: 11, italic: true }));
  // Gian sau + khu lửa nông
  s.push(t(497, 214, 'Gian sau', { size: 9 }), line([[370, 302], [370, 218], [612, 218], [612, 302]], { sw: 1.8 }));
  s.push(rect(438, 234, 106, 45, { fill: 'url(#hatch)', sw: 1.4 }), `<rect x="452" y="248" width="78" height="17" fill="#fff"/>`, t(491, 261, 'Khu lửa nông', { size: 11 }));
  // Gian chính
  s.push(line([[392, 302], [355, 302], [355, 438], [462, 438]], { sw: 2 }), line([[520, 438], [627, 438], [627, 302], [438, 302]], { sw: 2 }));
  s.push(`<path d="M462,438 L462,420 L491,438 L520,420 L520,438" fill="none" stroke="${INK}" stroke-width="1.6"/>`, t(491, 455, 'Cửa chính', { size: 9 }));
  s.push(rect(431, 313, 120, 43, { fill: '#ede6e1', sw: 1.4 }), t(491, 338, 'Bàn thờ chính', { size: 11 }));
  s.push(t(491, 374, 'Gian chính', { size: 14 }), t(491, 389, 'Miếu Tro', { size: 9, fill: GREY }));
  // Gian phụ / kho miếu
  s.push(rect(627, 257, 98, 128, { sw: 1.8 }), t(676, 306, 'Gian phụ /', { size: 11 }), t(676, 321, 'Kho miếu', { size: 11 }), t(676, 341, '(hồ sơ cũ)', { size: 9 }));
  s.push(`<path d="M645,345 L628,355 L645,365 z" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`);
  // Tháp chuông
  s.push(rect(233, 385, 92, 91, { sw: 1.8 }), `<circle cx="279" cy="430" r="24" fill="#fff" stroke="${INK}" stroke-width="2"/>`);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; s.push(line([[279 - 22 * Math.cos(a), 430 - 22 * Math.sin(a)], [279 + 22 * Math.cos(a), 430 + 22 * Math.sin(a)]], { sw: 1.2 })); }
  s.push(t(250, 427, 'Mặt sau tháp', { size: 9, fill: BROWN }), t(332, 423, 'Tầng dưới —', { size: 9, fill: BROWN, anchor: 'start' }), t(332, 436, 'người coi lễ già', { size: 9, fill: BROWN, anchor: 'start' }));
  // Sân + gian đèn
  s.push(t(433, 566, 'Sân Miếu Tro', { size: 13, fill: GREY }));
  s.push(`<path d="M559,529 L710,529 L710,627 L559,627 L559,590 L577,578 L559,567 z" fill="none" stroke="${INK}" stroke-width="1.8"/>`, t(634, 578, 'Gian đèn', { size: 11 }), t(634, 593, 'nghi lễ', { size: 11 }));
  // Sóng âm (tách biệt) + khu lò
  for (const x of [758, 778, 798]) s.push(`<path d="M${x},258 q10,18 0,36 t0,36 t0,36 t0,36" fill="none" stroke="${HILL}" stroke-width="1.6" stroke-dasharray="5 5"/>`);
  s.push(t(818, 307, 'Tách biệt âm thanh (tường dày + mưa + tiếng tụng)', { size: 8, rotate: -90 }));
  s.push(rect(823, 219, 221, 220, { sw: 3.4 }), rect(838, 234, 190, 83, { sw: 1.4 }), t(933, 282, 'Khu lò xử lý cũ', { size: 11 }));
  s.push(rect(838, 332, 190, 91, { sw: 1.4 }), t(933, 374, 'Gian mẫu tro &', { size: 11 }), t(933, 389, 'kho hóa chất', { size: 11 }), t(933, 408, 'Ninh An lấy mẫu 20:50–21:20', { size: 8.5 }));
  // Chú giải vòng 2
  s.push(rect(793, 468, 250, 122, { sw: 1.4 }), t(803, 489, 'Bảng chú giải Vòng 2', { size: 12, anchor: 'start' }));
  s.push(line([[806, 503], [840, 503]], { sw: 3.2 }), t(846, 506, 'tường dày', { size: 8, anchor: 'start' }));
  s.push(`<path d="M822,522 L808,531 L822,540 z" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`, t(846, 534, 'cổng / cửa mở', { size: 8, anchor: 'start', fill: '#4a6b2e' }));
  s.push(rect(808, 549, 30, 16, { fill: 'url(#hatchLight)', sw: 1.1 }), t(846, 561, 'khu lửa nông', { size: 8, anchor: 'start' }));
  s.push(outletIcon(808, 571, 30, 15, { sw: 1.1, fill: '#fff' }), t(846, 582, 'miệng xả bỏ hoang', { size: 8, anchor: 'start' }));
  s.push(t(475, 707, 'Sơ đồ ước lượng — không theo tỉ lệ kiến trúc chính xác. Hướng Bắc ở phía trên.', { size: 10, italic: true }));
  return s.join('\n');
}

function badge(x, y, n) {
  return `<circle cx="${x}" cy="${y}" r="10" fill="${RED}"/>${t(x, y + 4, String(n), { size: 11, fill: '#fff', weight: 700 })}`;
}

function layer4() {
  const s = [];
  s.push(rect(612, 151, 355, 45, { sw: 1.2 }), t(790, 178, 'LỚP NGẦM — VÒNG 4: ĐƯỜNG TRO', { size: 11, ls: 0.5 }));
  // Miệng xả được tô đỏ
  s.push(rect(130, 115, 87, 52, { stroke: RED, sw: 2.6, fill: 'url(#hatchRed)' }), outletIcon(132, 117, 83, 48, { fill: 'none', sw: 0 }));
  // Hộp chú thích cửa xả + mũi tên
  s.push(rect(340, 68, 242, 90, { stroke: RED, sw: 1.6, fill: '#fff' }));
  s.push(t(352, 87, 'Cửa xả sườn núi', { size: 10.5, anchor: 'start', weight: 700 }), t(352, 108, 'Tay kéo trong: ĐÃ THÁO từ trước', { size: 9.5, anchor: 'start' }), t(352, 128, 'Chốt hãm ngoài: ĐÃ GÀI (21:40)', { size: 9.5, anchor: 'start' }));
  s.push(line([[340, 143], [222, 143]], { stroke: RED, sw: 1.6 }).replace('/>', ' marker-end="url(#arrowRed)"/>'));
  // Đường tro (hầm ngầm) — nét đứt đỏ
  s.push(`<path d="M474,329 L386,322 L330,268 L250,205 L206,178 L170,152 L140,150" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="14 9" marker-end="url(#arrowRed)"/>`);
  s.push(`<path d="M206,178 L178,152" fill="none" stroke="${RED}" stroke-width="2.4" marker-end="url(#arrowRed)"/>`);
  s.push(t(360, 238, 'Đường tro (đường hầm ngầm)', { size: 10, italic: true, rotate: -48, fill: '#4a2a25' }));
  // Cửa trong ở bàn thờ + khe thông gió
  s.push(rect(472, 316, 38, 30, { stroke: RED, sw: 2, fill: 'url(#hatchRed)' }), t(516, 332, 'Cửa trong', { size: 8.5, anchor: 'start' }));
  s.push(line([[491, 280], [491, 312]], { stroke: RED, sw: 1.8, dash: '3 3' }).replace('/>', ' marker-end="url(#arrowRed)"/>'));
  s.push(t(500, 286, 'Khe thông gió', { size: 8, anchor: 'start' }), t(500, 296, '(khói than & CO)', { size: 8, anchor: 'start' }));
  // Đánh số
  s.push(badge(461, 348, 1), badge(385, 309, 2), badge(325, 263, 3), badge(201, 182, 4), badge(138, 150, 5));
  // Đường tắt phía tây (mặt đất) — chấm
  s.push(`<path d="M152,188 C150,205 140,235 142,245 C150,262 175,282 190,312 C205,335 222,355 222,430" fill="none" stroke="${RED}" stroke-width="2.2" stroke-dasharray="1.5 6" stroke-linecap="round"/>`);
  s.push(t(118, 290, 'Đường tắt phía tây', { size: 12, italic: true }), t(110, 308, '(30–40 giây đi bộ)', { size: 10, italic: true }));
  s.push(`<circle cx="222" cy="432" r="8" fill="#fff" stroke="${RED}" stroke-width="2"/>`, line([[216, 426], [228, 438]], { stroke: RED, sw: 2 }), line([[228, 426], [216, 438]], { stroke: RED, sw: 2 }));
  s.push(rect(68, 393, 128, 105, { stroke: RED, sw: 1.6, fill: '#fff' }));
  s.push(t(78, 413, 'Mặt sau tháp', { size: 10, anchor: 'start' }), t(78, 436, 'Cụm ròng rọc', { size: 10, anchor: 'start' }), t(78, 452, 'khuất mưa', { size: 10, anchor: 'start' }), t(78, 474, 'Cắt dây 21:38', { size: 10, anchor: 'start' }));
  s.push(line([[196, 432], [212, 432]], { stroke: RED, sw: 1.6 }).replace('/>', ' marker-end="url(#arrowRed)"/>'));
  // Chú giải vòng 4
  s.push(rect(793, 604, 250, 114, { stroke: RED, sw: 1.6, fill: '#fff' }), t(803, 622, 'Bảng chú giải Vòng 4', { size: 10.5, anchor: 'start' }));
  const items = ['dấu chân / hài lễ phục cạnh xác Thanh', 'mảnh đá đen từ nhẫn ấn của Hạc', 'mẫu C — bụi đường tro, muội than', 'xác Hạc Thịnh, sổ cháy, vết kéo', 'mẫu D — bùn tro ẩm của xả'];
  items.forEach((it, i) => { const y = 636 + i * 13; s.push(`<circle cx="808" cy="${y - 3}" r="5" fill="none" stroke="${RED}" stroke-width="1"/>`, t(808, y, String(i + 1), { size: 7, fill: RED }), t(817, y, it, { size: 8, anchor: 'start' })); });
  s.push(line([[803, 702], [840, 702]], { stroke: RED, sw: 2.6, dash: '8 5' }), t(846, 705, 'hầm ngầm', { size: 8, anchor: 'start' }));
  s.push(line([[803, 713], [840, 713]], { stroke: RED, sw: 1.6, dash: '1.5 5', cap: 'round' }), t(846, 716, 'đường tắt mặt đất', { size: 8, anchor: 'start' }));
  return s.join('\n');
}

const svg = (body, title) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
${defs()}
${body}
</svg>
`;

export function mapRound2() { return svg(base(), 'Sơ đồ Miếu Tro — Mộc Tro (Vòng 2)'); }
export function mapRound4() { return svg(base() + '\n' + layer4(), 'Sơ đồ Miếu Tro — Lớp ngầm Vòng 4: Đường tro'); }
