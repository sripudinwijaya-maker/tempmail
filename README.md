# TempMail — createmu.us.ci

Website email sementara di domain lu sendiri.
Bisa **random** (`🎲 Random`) atau **custom** (`✏️ Custom`, contoh: `belanja123@createmu.us.ci`).
Inbox auto-refresh tiap 5 detik, email kesimpen 24 jam lalu kehapus otomatis.

Isi folder ini:

| File | Fungsi |
|---|---|
| `public/index.html` | Frontend website tempmail (satu file, tanpa build) |
| `worker.js` | Backend Cloudflare Worker: terima email + API inbox |
| `wrangler.toml` | Config deploy Worker + KV + Static Assets |
| `README.md` | File ini — cara konek ke Cloudflare |

> Ganti domain: ubah `createmu.us.ci` di `public/index.html` (baris `const DOMAIN = ...`)
> dan di `wrangler.toml` (`DOMAIN = ...`).

---

## Cara konek ke Cloudflare — langkah demi langkah

### 0. Yang lu butuhin

- Akun Cloudflare (gratis cukup)
- Domain udah di Cloudflare dan status **Active** — contoh lu: `createmu.us.ci`
- Node.js terinstall di laptop/PC (buat `wrangler`), atau pakai Dashboard aja tanpa install apa-apa (cara B di bawah)

### 1. Aktifin Email Routing di domain lu

1. Buka [dash.cloudflare.com](https://dash.cloudflare.com) → pilih domain **`createmu.us.ci`**
2. Menu kiri: **Email → Email Routing**
3. Kalau baru pertama kali, klik **Get started / Enable Email Routing**.
   Cloudflare bakal nambahin record MX otomatis (`route1.mx.cloudflare.net`, dst).
   **Jangan dihapus record MX itu** — itu yang bikin email masuk ke Cloudflare, bukan ke Gmail langsung.
4. Cek statusnya **Enabled**. Kalau masih **Syncing**, tunggu 2–5 menit lalu Refresh.

> Ini beda sama yang kemarin: kemarin Catch-all lu forward ke Gmail, jadi email cuma nyampe di Gmail.
> Sekarang Catch-all-nya bakal kita arahkan ke **Worker**, supaya emailnya bisa dibaca di website tempmail.

### 2. Buat KV Namespace (tempat nyimpen email)

**Cara A — pakai terminal (paling cepat):**

```bash
cd tempmail
npx wrangler login
npx wrangler kv namespace create TEMPMAIL_KV
```

Copy ID yang muncul, contoh `a1b2c3d4...`, lalu paste ke `wrangler.toml` gantiin `ISI_ID_KV_DISINI`.

**Cara B — pakai Dashboard (tanpa terminal):**

1. Cloudflare → menu kiri **Workers & Pages → KV**
2. **Create namespace**, nama: `TEMPMAIL_KV`
3. Copy **ID**-nya, paste ke `wrangler.toml` seperti di atas.

### 3. Deploy Worker + Frontend

**Cara A — terminal:**

```bash
cd tempmail
npx wrangler deploy
```

Selesai. Lu bakal dapet URL kayak:
`https://tempmail-createmu.<nama-akun-lu>.workers.dev`
Itu udah termasuk frontend + API, karena `public/` ikut ke-deploy sebagai Static Assets.

**Cara B — Dashboard (tanpa terminal):**

1. **Workers & Pages → Create → Worker**, nama: `tempmail-createmu`
2. Hapus isi editor, paste semua isi `worker.js`, klik **Deploy**
3. Di halaman Worker → **Settings → Variables → KV Namespace Bindings** → **Add binding**:
   - Variable name: `TEMPMAIL_KV`
   - KV namespace: pilih `TEMPMAIL_KV` yang tadi dibuat
   - **Save / Deploy** lagi
4. Frontend: **Workers & Pages → Create → Pages → Upload assets** (atau Direct Uploads),
   upload folder `public/` (isinya `index.html`). Atau kalau mau gampang: buka URL Worker di atas,
   tapi isi kolom **API** di website dengan URL Worker lu.

### 4. Arahkan email masuk ke Worker (langkah paling penting)

1. Cloudflare → domain `createmu.us.ci` → **Email → Email Routing → Routing rules**
2. Kalau masih ada **Catch-all** lama yang **Action: Send to `...@gmail.com`** → klik `...` → **Delete / Disable** dulu.
   Cuma boleh ada **1 Catch-all**, jadi yang lama harus dimatiin biar nggak bentrok.
3. Klik **Create routing rule** (atau **Create rule**):
   - **Custom address / Catch-all:** pilih **Catch-all** (artinya `*@createmu.us.ci` — semua alamat random/custom ketangkep)
   - **Action:** pilih **Send to a Worker**
   - **Worker:** pilih `tempmail-createmu`
   - **Save**
4. Tunggu 1–2 menit.

> Alternatif: kalau lu cuma mau alamat tertentu, bikin **Custom address** (misal `test123`)
> dengan Action yang sama. Tapi buat tempmail random/custom, **Catch-all wajib**.

### 5. Tes

1. Buka website tempmail lu (URL Workers.dev tadi, atau domain Pages lu)
2. Klik **🎲 Random** / isi custom, klik **📋 Salin**
3. Dari Gmail / email lain, kirim email ke alamat itu, subjek bebas, isi misal `tes 123`
4. Tunggu 5–10 detik, klik **↻ Refresh** di Inbox — email harusnya muncul.
5. Klik emailnya buat baca isi + kode OTP.

Tes API langsung (opsional):
`https://tempmail-createmu.<akun>.workers.dev/api/inbox?to=xxx@createmu.us.ci`
Harusnya balikin JSON `{"to": "...", "count": 1, "messages": [...]}`.

---

## Kalau email nggak masuk — cek ini dulu

| Gejala | Penyebab paling sering | Cara benerin |
|---|---|---|
| Kirim dari Gmail gagal, `550 5.1.1 Address does not exist` | Catch-all belum aktif / belum ke-save, atau masih ada Catch-all lama | Cek langkah 4 lagi, pastikan Catch-all status **Active** dan Action-nya **Send to Worker** |
| Email Routing status masih `Syncing` | DNS MX belum ke-propagasi | Tunggu 5 menit, Refresh. Cek **DNS → Records**: harus ada MX `route*.mx.cloudflare.net` |
| Inbox website kosong tapi Email Routing Analytics ada `Delivered` | Worker belum ke-binding KV, atau API URL salah | Cek Worker → Settings → KV binding `TEMPMAIL_KV` ada. Cek kolom API di website |
| Website error `Failed to fetch` / CORS | Frontend di domain lain tanpa API URL | Isi kolom API di website dengan URL Worker lengkap, klik Simpan |
| Email masuk tapi isi kosong | Email HTML/multipart kompleks | Kode OTP biasanya tetap kebaca di preview. Ini keterbatasan parsing sederhana tanpa library |
| `1101 Worker threw exception` di log | KV belum di-binding | Deploy ulang setelah binding KV (langkah 3) |

Cek log Worker: **Workers & Pages → tempmail-createmu → Logs / Metrics** — di situ kelihatan tiap email masuk atau error.

## Batasan

- Gratis Cloudflare Workers: 100.000 request/hari — cukup banget buat tempmail pribadi.
- KV: email disimpan 24 jam, maks 50 email per alamat.
- **Jangan pakai buat akun penting, bank, atau reset password akun utama.** TempMail memang buat daftar sekali pakai.
- Email yang masuk ke Worker **tidak diteruskan ke Gmail lagi**. Kalau lu mau tetap nerima di Gmail juga, jangan pakai Catch-all ke Worker — pakai Custom address terpisah aja.

## Ganti domain

1. Ganti `createmu.us.ci` di `public/index.html` dan `wrangler.toml`
2. Ulangi langkah 1 & 4 di domain baru itu
3. Deploy ulang: `npx wrangler deploy`
