// Triển khai toàn bộ backend lên Cloudflare (Workers + D1 + static assets) — idempotent, không cần thao tác tay.
//   Cần: CLOUDFLARE_API_TOKEN (+ CLOUDFLARE_ACCOUNT_ID nếu token thuộc nhiều account).
//   Dùng chung cho GitHub Actions và máy local:  node scripts/deploy.mjs
//   Chuẩn bị dev local (không cần tài khoản):    node scripts/deploy.mjs --local-prepare
import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSeedSql } from './build-seed.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = join(ROOT, '..');
const DB_NAME = 'save-bite-db';
const CFG = '.wrangler-deploy.toml'; // bản sao wrangler.toml đã điền database_id (gitignored)
const localOnly = process.argv.includes('--local-prepare');

const log = (m) => console.log(`\n▸ ${m}`);

function wrangler(args, { input, allowFail = false, env = {} } = {}) {
  const r = spawnSync('npx', ['--no-install', 'wrangler', ...args], {
    cwd: ROOT,
    shell: true,
    input,
    encoding: 'utf8',
    env: { ...process.env, CI: 'true', WRANGLER_SEND_METRICS: 'false', ...env },
  });
  if (r.status !== 0 && !allowFail) {
    console.error(r.stdout, r.stderr);
    throw new Error(`wrangler ${args.join(' ')} failed (${r.status})`);
  }
  return { ...r, out: `${r.stdout ?? ''}${r.stderr ?? ''}` };
}

// 1) Ảnh + seed -------------------------------------------------------------------------------
function prepare() {
  log('Chuẩn bị ảnh mock và seed.sql');
  const pub = join(ROOT, 'public', 'img');
  rmSync(join(ROOT, 'public'), { recursive: true, force: true });
  mkdirSync(pub, { recursive: true });
  const src = join(REPO, 'assets', 'images');
  cpSync(join(src, 'offers'), join(pub, 'offers'), { recursive: true });
  for (const f of ['store-bakery.jpg', 'surprise-bag.png']) cpSync(join(src, f), join(pub, f));
  writeFileSync(join(ROOT, 'seed', 'seed.sql'), buildSeedSql());
  writeFileSync(join(ROOT, 'public', '404.html'), '<!doctype html><title>SaveBite API</title>SaveBite API');
}

prepare();

if (localOnly) {
  log('D1 local: migrate + seed');
  wrangler(['d1', 'migrations', 'apply', DB_NAME, '--local']);
  wrangler(['d1', 'execute', DB_NAME, '--local', '--file=seed/seed.sql']);
  console.log('\nXong. Chạy `npx wrangler dev` để mở API tại http://localhost:8787');
  process.exit(0);
}

if (!process.env.CLOUDFLARE_API_TOKEN) {
  console.error('Thiếu CLOUDFLARE_API_TOKEN — xem backend/README.md (chỉ cần tạo token một lần).');
  process.exit(2);
}

const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
const cf = async (path, init) => {
  const res = await fetch(`https://api.cloudflare.com/client/v4${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`, 'Content-Type': 'application/json' },
  });
  return { status: res.status, body: await res.json().catch(() => ({})) };
};

// 2) D1: tạo nếu chưa có ----------------------------------------------------------------------
log(`Đảm bảo D1 database "${DB_NAME}" tồn tại`);
const findDb = () => {
  const r = wrangler(['d1', 'list', '--json']);
  const start = r.stdout.indexOf('[');
  const list = JSON.parse(r.stdout.slice(start));
  return list.find((d) => d.name === DB_NAME);
};
let db = findDb();
if (!db) {
  wrangler(['d1', 'create', DB_NAME]);
  db = findDb();
}
if (!db) throw new Error('Không tạo/tìm được D1 database');
const uuid = db.uuid ?? db.database_id ?? db.id;
writeFileSync(
  join(ROOT, CFG),
  readFileSync(join(ROOT, 'wrangler.toml'), 'utf8').replace(
    /database_id = "[^"]*"/,
    `database_id = "${uuid}"`,
  ),
);

// 3) Schema + seed ----------------------------------------------------------------------------
log('Áp migration và seed');
wrangler(['d1', 'migrations', 'apply', DB_NAME, '--remote', '-c', CFG]);
wrangler(['d1', 'execute', DB_NAME, '--remote', '-c', CFG, '--file=seed/seed.sql', '-y']);

// 4) Subdomain workers.dev (tài khoản mới chưa có thì tự tạo) -----------------------------------
if (accountId) {
  const sub = await cf(`/accounts/${accountId}/workers/subdomain`);
  if (!sub.body?.result?.subdomain) {
    log('Tạo subdomain workers.dev');
    const name = `savebite-${randomBytes(3).toString('hex')}`;
    const created = await cf(`/accounts/${accountId}/workers/subdomain`, {
      method: 'PUT',
      body: JSON.stringify({ subdomain: name }),
    });
    if (created.status >= 300) console.warn('Không tạo được subdomain tự động:', JSON.stringify(created.body));
  }
}

// 5) Deploy Worker ----------------------------------------------------------------------------
log('Deploy Worker');
const outFile = join(ROOT, '.wrangler-output.ndjson');
rmSync(outFile, { force: true });
const dep = wrangler(['deploy', '-c', CFG], { env: { WRANGLER_OUTPUT_FILE: outFile } });
let apiUrl;
if (existsSync(outFile)) {
  for (const line of readFileSync(outFile, 'utf8').split('\n').filter(Boolean)) {
    try {
      const ev = JSON.parse(line);
      if (ev.type === 'deploy' && ev.targets?.length) apiUrl = ev.targets[0];
    } catch {}
  }
}
apiUrl ??= dep.out.match(/https:\/\/[\w.-]+\.workers\.dev/)?.[0];
if (!apiUrl) throw new Error('Không đọc được URL Worker sau khi deploy');
apiUrl = apiUrl.replace(/\/$/, '');
if (!apiUrl.startsWith('http')) apiUrl = `https://${apiUrl}`;

// 6) AUTH_SECRET: tạo một lần, giữ nguyên các lần deploy sau (không làm mất phiên đăng nhập) ----
log('Đảm bảo AUTH_SECRET');
const secrets = wrangler(['secret', 'list', '-c', CFG, '--format', 'json'], { allowFail: true });
if (!/"AUTH_SECRET"/.test(secrets.stdout ?? '')) {
  wrangler(['secret', 'put', 'AUTH_SECRET', '-c', CFG], { input: randomBytes(32).toString('hex') });
}

// 7) Health check -----------------------------------------------------------------------------
log(`Kiểm tra ${apiUrl}/api/health`);
let healthy = false;
for (let i = 0; i < 20 && !healthy; i++) {
  try {
    const res = await fetch(`${apiUrl}/api/health`);
    healthy = res.ok && (await res.json()).offers > 0;
  } catch {}
  if (!healthy) await new Promise((r) => setTimeout(r, 3000));
}
if (!healthy) throw new Error(`Health check thất bại: ${apiUrl}/api/health`);

console.log(`\n✓ Backend chạy tại ${apiUrl}`);
writeFileSync(join(ROOT, '.api-url'), apiUrl);
if (!process.env.CI_PIPELINE && !process.env.GITHUB_ACTIONS) {
  // Máy local: ghi URL vào .env.local để `npx expo start` dùng backend cloud ngay.
  const envPath = join(REPO, '.env.local');
  const prev = existsSync(envPath) ? readFileSync(envPath, 'utf8').replace(/^EXPO_PUBLIC_API_URL=.*\n?/m, '') : '';
  writeFileSync(envPath, `${prev}${prev && !prev.endsWith('\n') ? '\n' : ''}EXPO_PUBLIC_API_URL=${apiUrl}\n`);
  console.log('Đã ghi EXPO_PUBLIC_API_URL vào .env.local — chạy `npx expo start -c`.');
}
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `api_url=${apiUrl}\n`);
