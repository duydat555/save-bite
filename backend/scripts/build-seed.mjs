// Sinh seed/seed.sql (idempotent: chạy lại không làm mất đơn hay số lượng đang chạy).
import { pbkdf2Sync, randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { demoUser, merchants, offers } from '../seed/data.mjs';

const q = (v) =>
  v == null ? 'NULL' : typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`;
const row = (vals) => vals.map(q).join(',');

export function buildSeedSql() {
  const lines = [];
  for (const m of merchants) {
    lines.push(
      `INSERT OR REPLACE INTO merchants (id,name,distance_m,pickup_point,photo,lat,lng) VALUES (${row([m.id, m.name, m.distanceM, m.pickupPoint, m.photo, m.lat, m.lng])});`,
    );
  }
  offers.forEach((o, i) => {
    // Upsert nội dung nhưng KHÔNG đụng `remaining` đang chạy.
    lines.push(
      `INSERT INTO offers (id,merchant_id,title,category,price_vnd,remaining,initial_stock,pickup_start,pickup_end,image,list_title,unit,sort) VALUES (${row([o.id, o.merchantId, o.title, o.category, o.priceVnd, o.stock, o.stock, o.start, o.end, o.image, o.listTitle, o.unit, i])}) ON CONFLICT(id) DO UPDATE SET merchant_id=excluded.merchant_id,title=excluded.title,category=excluded.category,price_vnd=excluded.price_vnd,initial_stock=excluded.initial_stock,pickup_start=excluded.pickup_start,pickup_end=excluded.pickup_end,image=excluded.image,list_title=excluded.list_title,unit=excluded.unit,sort=excluded.sort;`,
    );
  });
  const salt = randomBytes(16).toString('hex');
  const hash = pbkdf2Sync(demoUser.password, Buffer.from(salt, 'hex'), 100000, 32, 'sha256').toString('hex');
  lines.push(
    `INSERT OR REPLACE INTO users (id,email,display_name,area,password_hash,created_at) VALUES (${row([demoUser.id, demoUser.email, demoUser.displayName, demoUser.area, `${salt}$${hash}`, '2026-01-01T00:00:00.000Z'])});`,
  );
  return lines.join('\n') + '\n';
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL('../seed/seed.sql', import.meta.url), buildSeedSql());
  console.log('seed.sql written');
}
