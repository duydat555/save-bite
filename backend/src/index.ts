import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { sign, verify } from 'hono/jwt';

type Env = { DB: D1Database; ASSETS: Fetcher; AUTH_SECRET?: string };
type Vars = { owner: string; userId: string | null };

const ACTIVE = ['awaiting_pickup', 'ready', 'closing_soon'];
const STATUSES = [...ACTIVE, 'completed', 'cancelled', 'expired'];
const PBKDF2_ITERATIONS = 100_000; // trần của Workers
const TOKEN_TTL_S = 60 * 60 * 24 * 30;

const app = new Hono<{ Bindings: Env; Variables: Vars }>();
app.use('/api/*', cors());

// ---------- helpers ----------
const toHex = (buf: ArrayBuffer) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const fromHex = (hex: string) =>
  new Uint8Array((hex.match(/../g) ?? []).map((h) => parseInt(h, 16)));

async function pbkdf2(password: string, salt: Uint8Array) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ITERATIONS },
    key,
    256,
  );
  return toHex(bits);
}

async function hashPassword(password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return `${toHex(salt.buffer)}$${await pbkdf2(password, salt)}`;
}

async function checkPassword(password: string, stored: string) {
  const [saltHex, hash] = stored.split('$');
  if (!saltHex || !hash) return false;
  const actual = await pbkdf2(password, fromHex(saltHex));
  return actual.length === hash.length && actual === hash;
}

/** Lower-case, bỏ dấu — giống `normalize` ở app để tìm "banh mi" ra "Bánh mì". */
const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .trim();

const imageUrl = (origin: string, key: string | null) => (key ? `${origin}/img/${key}` : undefined);

type OfferRow = {
  id: string; merchant_id: string; title: string; category: string; price_vnd: number; remaining: number;
  pickup_start: string; pickup_end: string; image: string; list_title: string | null; unit: string | null;
  m_name: string; m_distance: number | null; m_point: string | null; m_photo: string | null;
  m_lat: number | null; m_lng: number | null;
};

const OFFER_SELECT = `SELECT o.id, o.merchant_id, o.title, o.category, o.price_vnd, o.remaining, o.pickup_start,
  o.pickup_end, o.image, o.list_title, o.unit, m.name AS m_name, m.distance_m AS m_distance,
  m.pickup_point AS m_point, m.photo AS m_photo, m.lat AS m_lat, m.lng AS m_lng
  FROM offers o JOIN merchants m ON m.id = o.merchant_id`;

function offerJson(r: OfferRow, origin: string) {
  return {
    id: r.id,
    merchantId: r.merchant_id,
    title: r.title,
    category: r.category,
    priceVnd: r.price_vnd,
    remaining: r.remaining,
    pickupStart: r.pickup_start,
    pickupEnd: r.pickup_end,
    image: imageUrl(origin, r.image),
    listTitle: r.list_title ?? undefined,
    unit: r.unit ?? undefined,
    merchant: {
      id: r.merchant_id,
      name: r.m_name,
      distanceM: r.m_distance ?? undefined,
      pickupPoint: r.m_point ?? undefined,
      photo: imageUrl(origin, r.m_photo),
      coord: r.m_lat != null && r.m_lng != null ? { latitude: r.m_lat, longitude: r.m_lng } : undefined,
    },
  };
}

type ResRow = {
  id: string; offer_id: string; quantity: number; slot_start: string; slot_end: string; status: string;
  ticket_no: string; code: string; created_at: string;
};
const resJson = (r: ResRow) => ({
  id: r.id,
  offerId: r.offer_id,
  quantity: r.quantity,
  slotStart: r.slot_start,
  slotEnd: r.slot_end,
  status: r.status,
  ticketNo: r.ticket_no,
  code: r.code,
  createdAt: r.created_at,
});

const userJson = (u: { id: string; email: string; display_name: string; area: string }) => ({
  id: u.id,
  email: u.email,
  displayName: u.display_name,
  area: u.area,
});

async function issueToken(secret: string, userId: string) {
  return sign({ sub: userId, exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_S }, secret, 'HS256');
}

// ---------- public ----------
app.get('/api/health', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT COUNT(*) AS n FROM offers').all<{ n: number }>();
  return c.json({ ok: true, offers: results[0]?.n ?? 0 });
});

app.get('/api/merchants', async (c) => {
  const origin = new URL(c.req.url).origin;
  const { results } = await c.env.DB.prepare('SELECT * FROM merchants ORDER BY rowid').all<any>();
  return c.json(
    results.map((m) => ({
      id: m.id,
      name: m.name,
      distanceM: m.distance_m ?? undefined,
      pickupPoint: m.pickup_point ?? undefined,
      photo: imageUrl(origin, m.photo),
      coord: m.lat != null ? { latitude: m.lat, longitude: m.lng } : undefined,
    })),
  );
});

app.get('/api/offers', async (c) => {
  const origin = new URL(c.req.url).origin;
  const { results } = await c.env.DB.prepare(`${OFFER_SELECT} ORDER BY o.sort`).all<OfferRow>();
  return c.json(results.map((r) => offerJson(r, origin)));
});

app.get('/api/offers/search', async (c) => {
  const origin = new URL(c.req.url).origin;
  const q = normalize(c.req.query('q') ?? '');
  if (!q) return c.json([]);
  const { results } = await c.env.DB.prepare(`${OFFER_SELECT} ORDER BY o.sort`).all<OfferRow>();
  return c.json(
    results
      .filter((r) => normalize(r.title).includes(q) || normalize(r.m_name).includes(q))
      .map((r) => offerJson(r, origin)),
  );
});

app.get('/api/offers/:id', async (c) => {
  const origin = new URL(c.req.url).origin;
  const row = await c.env.DB.prepare(`${OFFER_SELECT} WHERE o.id = ?`).bind(c.req.param('id')).first<OfferRow>();
  return row ? c.json(offerJson(row, origin)) : c.json({ error: 'not_found' }, 404);
});

// ---------- auth ----------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post('/api/auth/register', async (c) => {
  const secret = c.env.AUTH_SECRET;
  if (!secret) return c.json({ error: 'server_not_configured' }, 500);
  const body = await c.req.json<{ displayName?: string; email?: string; password?: string }>().catch(() => ({}) as any);
  const email = String(body.email ?? '').trim().toLowerCase();
  const displayName = String(body.displayName ?? '').trim();
  const password = String(body.password ?? '');
  if (!EMAIL_RE.test(email) || !displayName || password.length < 6) {
    return c.json({ error: 'invalid_input' }, 400);
  }
  const id = `user-${crypto.randomUUID()}`;
  const area = 'Đà Nẵng · Khu học xá';
  try {
    await c.env.DB.prepare(
      'INSERT INTO users (id,email,display_name,area,password_hash,created_at) VALUES (?,?,?,?,?,?)',
    )
      .bind(id, email, displayName, area, await hashPassword(password), new Date().toISOString())
      .run();
  } catch {
    return c.json({ error: 'email_taken' }, 409);
  }
  return c.json({ token: await issueToken(secret, id), user: userJson({ id, email, display_name: displayName, area }) }, 201);
});

app.post('/api/auth/login', async (c) => {
  const secret = c.env.AUTH_SECRET;
  if (!secret) return c.json({ error: 'server_not_configured' }, 500);
  const body = await c.req.json<{ email?: string; password?: string }>().catch(() => ({}) as any);
  const email = String(body.email ?? '').trim().toLowerCase();
  const user = await c.env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first<any>();
  // Cùng một phản hồi cho "không có user" và "sai mật khẩu" để không lộ email nào đã đăng ký.
  if (!user || !(await checkPassword(String(body.password ?? ''), user.password_hash))) {
    return c.json({ error: 'invalid_credentials' }, 401);
  }
  return c.json({ token: await issueToken(secret, user.id), user: userJson(user) });
});

// ---------- reservations (cần Bearer token hoặc X-Device-Id cho khách) ----------
app.use('/api/reservations/*', ownerMiddleware);
app.use('/api/reservations', ownerMiddleware);
app.use('/api/me', ownerMiddleware);

async function ownerMiddleware(c: any, next: () => Promise<void>) {
  const auth = c.req.header('Authorization');
  if (auth?.startsWith('Bearer ')) {
    const secret = c.env.AUTH_SECRET;
    if (!secret) return c.json({ error: 'server_not_configured' }, 500);
    try {
      const payload = await verify(auth.slice(7), secret, 'HS256');
      c.set('owner', `user:${payload.sub}`);
      c.set('userId', String(payload.sub));
      return next();
    } catch {
      return c.json({ error: 'invalid_token' }, 401);
    }
  }
  const device = c.req.header('X-Device-Id') ?? '';
  if (/^[A-Za-z0-9_-]{8,64}$/.test(device)) {
    c.set('owner', `device:${device}`);
    c.set('userId', null);
    return next();
  }
  return c.json({ error: 'unauthorized' }, 401);
}

app.get('/api/me', async (c) => {
  const userId = c.get('userId');
  if (!userId) return c.json({ user: null });
  const u = await c.env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(userId).first<any>();
  return c.json({ user: u ? userJson(u) : null });
});

app.get('/api/reservations', async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM reservations WHERE owner = ? ORDER BY created_at DESC',
  )
    .bind(c.get('owner'))
    .all<ResRow>();
  return c.json(results.map(resJson));
});

app.get('/api/reservations/:id', async (c) => {
  const row = await c.env.DB.prepare('SELECT * FROM reservations WHERE id = ? AND owner = ?')
    .bind(c.req.param('id'), c.get('owner'))
    .first<ResRow>();
  return row ? c.json(resJson(row)) : c.json({ error: 'not_found' }, 404);
});

app.post('/api/reservations', async (c) => {
  const owner = c.get('owner');
  const body = await c.req.json<{ offerId?: string; quantity?: number }>().catch(() => ({}) as any);
  const quantity = Number(body.quantity ?? 1);
  if (!body.offerId || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return c.json({ error: 'invalid_input' }, 400);
  }
  const offer = await c.env.DB.prepare('SELECT * FROM offers WHERE id = ?').bind(body.offerId).first<any>();
  if (!offer) return c.json({ error: 'offer_not_found' }, 404);

  // Trừ kho có điều kiện: hai người cùng giữ phần cuối thì chỉ một người thành công.
  const dec = await c.env.DB.prepare('UPDATE offers SET remaining = remaining - ? WHERE id = ? AND remaining >= ?')
    .bind(quantity, offer.id, quantity)
    .run();
  if (!dec.meta.changes) return c.json({ error: 'sold_out' }, 409);

  const count = await c.env.DB.prepare('SELECT COUNT(*) AS n FROM reservations WHERE owner = ?')
    .bind(owner)
    .first<{ n: number }>();
  const n = (count?.n ?? 0) + 1;
  const row: ResRow = {
    id: `res-${crypto.randomUUID()}`,
    offer_id: offer.id,
    quantity,
    slot_start: offer.pickup_start,
    slot_end: offer.pickup_end,
    status: 'awaiting_pickup',
    ticket_no: `SB-${String(n).padStart(3, '0')}`,
    code: `SB-A${124 + n}`, // đơn đầu tiên = SB-001 / SB-A125 như Figma
    created_at: new Date().toISOString(),
  };
  try {
    await c.env.DB.prepare(
      'INSERT INTO reservations (id,owner,offer_id,quantity,slot_start,slot_end,status,ticket_no,code,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)',
    )
      .bind(row.id, owner, row.offer_id, row.quantity, row.slot_start, row.slot_end, row.status, row.ticket_no, row.code, row.created_at)
      .run();
  } catch {
    await c.env.DB.prepare('UPDATE offers SET remaining = remaining + ? WHERE id = ?').bind(quantity, offer.id).run();
    return c.json({ error: 'server_error' }, 500);
  }
  return c.json(resJson(row), 201);
});

app.patch('/api/reservations/:id', async (c) => {
  const body = await c.req.json<{ status?: string }>().catch(() => ({}) as any);
  if (!body.status || !STATUSES.includes(body.status)) return c.json({ error: 'invalid_status' }, 400);
  const row = await c.env.DB.prepare('SELECT * FROM reservations WHERE id = ? AND owner = ?')
    .bind(c.req.param('id'), c.get('owner'))
    .first<ResRow>();
  if (!row) return c.json({ error: 'not_found' }, 404);
  // Huỷ / hết hạn một đơn còn hiệu lực thì trả hàng về kho.
  if (ACTIVE.includes(row.status) && (body.status === 'cancelled' || body.status === 'expired')) {
    await c.env.DB.prepare('UPDATE offers SET remaining = MIN(initial_stock, remaining + ?) WHERE id = ?')
      .bind(row.quantity, row.offer_id)
      .run();
  }
  await c.env.DB.prepare('UPDATE reservations SET status = ? WHERE id = ?').bind(body.status, row.id).run();
  return c.json(resJson({ ...row, status: body.status }));
});

// Mọi đường dẫn khác (ảnh /img/*) do Workers Static Assets phục vụ trước khi tới đây.
app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw));

export default {
  fetch: app.fetch,
  // Cron hằng ngày: nạp lại số lượng để demo luôn còn hàng.
  async scheduled(_e: ScheduledController, env: Env) {
    await env.DB.prepare('UPDATE offers SET remaining = initial_stock').run();
  },
} satisfies ExportedHandler<Env>;
