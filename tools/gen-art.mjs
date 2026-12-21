// Sinh hình cho app: bản đồ (assets/maps) và ảnh minh hoạ thẻ (assets/cards).
// Chạy: node tools/gen-art.mjs   (sau khi sửa tools/art/*.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mapRound2, mapRound4 } from './art/maps.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const write = (rel, content) => {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log('ghi', rel, `${(content.length / 1024).toFixed(1)} KB`);
};

write('assets/maps/so-do-vong-2.svg', mapRound2());
write('assets/maps/so-do-vong-4.svg', mapRound4());

const cardsModule = path.join(root, 'tools/art/cards.mjs');
if (fs.existsSync(cardsModule)) {
  const { cardArt } = await import('./art/cards.mjs');
  for (const [file, svg] of Object.entries(cardArt())) write(`assets/cards/${file}.svg`, svg);
}
