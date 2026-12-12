# SaveBite backend (Cloudflare Workers + D1)

API miễn phí, chạy 24/7 trên Cloudflare (không bị "ngủ"/tạm dừng như nhiều gói free khác).

| Thành phần | Dịch vụ | Gói free |
|---|---|---|
| API (Hono) | Cloudflare Workers | 100.000 request/ngày |
| Database | Cloudflare D1 (SQLite) | 5 GB, 5 triệu lượt đọc/ngày |
| Ảnh mock | Workers Static Assets (`/img/*`) | không giới hạn băng thông |
| Đặt lại số lượng hằng ngày | Cron Trigger | miễn phí |

## Thiết lập một lần (≈3 phút, không cần thẻ)

Mọi thứ còn lại (tạo DB, migration, seed, deploy, secret đăng nhập, subdomain, health check, build IPA trỏ đúng API) do GitHub Actions tự làm.

1. Đăng ký/đăng nhập https://dash.cloudflare.com (miễn phí).
2. **My Profile → API Tokens → Create Token → template "Edit Cloudflare Workers"**, thêm quyền `Account · D1 · Edit`. Copy token.
3. Copy **Account ID** (trang Workers & Pages, cột phải).
4. GitHub repo → **Settings → Secrets and variables → Actions** → thêm 2 secret: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
5. Tab **Actions → Deploy backend (Cloudflare) → Run workflow**. Xong: URL API hiện ở phần Summary.

Từ đó: push lên `master` có đổi `backend/**` hoặc ảnh → tự deploy lại. Workflow **Build iOS IPA** tự gọi deploy backend trước, rồi nhúng URL API vào IPA.

Chạy từ máy local (thay cho bước 4–5): đặt 2 biến môi trường rồi `npm run backend:deploy` ở thư mục gốc — script sẽ ghi `EXPO_PUBLIC_API_URL` vào `.env.local` để `npx expo start -c` dùng API cloud ngay.

## API

Tất cả dưới `/api`. Khách dùng header `X-Device-Id`; đã đăng nhập dùng `Authorization: Bearer <token>`.

| Method | Path | Ghi chú |
|---|---|---|
| GET | `/health` | `{ ok, offers }` |
| GET | `/merchants` · `/offers` · `/offers/:id` · `/offers/search?q=` | tìm không dấu; `image` là URL tuyệt đối |
| POST | `/auth/register` · `/auth/login` | PBKDF2-SHA256, token HS256 30 ngày |
| GET | `/me` | |
| GET/POST | `/reservations` | POST trừ kho có điều kiện, hết hàng → `409 sold_out` |
| GET/PATCH | `/reservations/:id` | PATCH `{status}`; huỷ/hết hạn trả hàng về kho |

Tài khoản demo seed sẵn: `minhanh@example.com` / `savebite`.

## Dev local (không cần tài khoản)

```bash
npm run backend:install
cd backend && npm run dev        # D1 local + http://localhost:8787
```
Trỏ app vào đó bằng `EXPO_PUBLIC_API_URL=http://<IP-LAN-máy-tính>:8787` trong `.env.local`.

## Thêm/sửa dữ liệu mock

Sửa `seed/data.mjs` (+ ảnh trong `assets/images/offers/`), push — deploy sẽ upsert, không làm mất đơn đang có.
Bản mock offline của app nằm ở `src/data/mock/` (app tự dùng khi không có API hoặc API lỗi).
