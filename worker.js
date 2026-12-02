/**
 * TempMail Worker — Cloudflare Workers + Email Routing + KV
 *
 * Cara kerja:
 *  1. Email masuk ke *@createmu.us.ci -> Cloudflare Email Routing
 *     -> Catch-all rule "Send to Worker" -> email() di bawah ini jalan
 *  2. Email disimpan di KV (TEMPMAIL_KV) selama 24 jam (TTL 86400)
 *  3. Frontend (public/index.html) ambil inbox lewat GET /api/inbox?to=...
 *
 * TIDAK ada kirim email dari sini, cuma terima + baca inbox.
 * Jangan pakai buat akun penting / bank.
 */

// Batas biar KV nggak jebol kalau ada yang spam
const MAX_PER_ADDRESS = 50;      // maks 50 email per alamat
const TTL_SECONDS = 24 * 60 * 60; // 24 jam
const MAX_BODY_CHARS = 20000;

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store, no-cache, must-revalidate", ...corsHeaders() },
  });
}
function normalizeEmail(v) {
  return String(v || "").trim().toLowerCase();
}
// Bersihin HTML jadi teks biasa, supaya kode OTP langsung kebaca
function stripHtml(s) {
  let t = String(s || "");
  t = t.replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<script[\s\S]*?<\/script>/gi, " ");
  t = t.replace(/<(br|p|div|tr|li|h[1-6])[^>]*>/gi, "\n");
  t = t.replace(/<[^>]+>/g, " ");
  t = t.replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#0?39;/g, "'").replace(/&#(\d+);/g, (_, n) => { try { return String.fromCharCode(+n); } catch { return ""; } });
  return t.replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}
// Cari kode OTP / verifikasi 4-8 digit di teks
function extractCode(text, subject) {
  const hay = ((subject || "") + "\n" + (text || "")).slice(0, 4000);
  const pats = [
    /kode[^0-9]{0,30}?(\d{4,8})/i,
    /code[^0-9]{0,30}?(\d{4,8})/i,
    /OTP[^0-9]{0,30}?(\d{4,8})/i,
    /verifikasi[^0-9]{0,30}?(\d{4,8})/i,
    /verification[^0-9]{0,30}?(\d{4,8})/i,
    /\b(\d{6})\b/,
    /\b(\d{4,8})\b/,
  ];
  for (const p of pats) {
    const m = hay.match(p);
    if (m) return m[1];
  }
  return null;
}
function decodeBody(raw) {
  // Parsing MIME sederhana, tanpa library.
  // Kalau email-nya multipart / base64 kompleks, tetap kesimpen preview-nya.
  // Buat parsing sempurna, bisa pasang PostalMime, tapi ini udah cukup buat kode OTP / link.
  try {
    const parts = raw.split(/\r?\n\r?\n/);
    const headers = parts[0] || "";
    let body = parts.slice(1).join("\n\n") || "";
    // Ambil boundary multipart
    const boundaryMatch = headers.match(/boundary="?([^";\r\n]+)"?/i);
    if (boundaryMatch) {
      const b = boundaryMatch[1].trim();
      const chunks = body.split("--" + b);
      // Cari bagian text/plain dulu, kalau nggak ada ambil yang pertama
      let picked = chunks.find(c => /content-type:\s*text\/plain/i.test(c)) || chunks[1] || "";
      picked = picked.split(/\r?\n\r?\n/).slice(1).join("\n\n") || picked;
      body = picked;
      // Decode base64 kalau perlu
      if (/content-transfer-encoding:\s*base64/i.test(chunks.join("\n").slice(0, 2000)) || /^[A-Za-z0-9+/=\r\n]{100,}$/.test(body.trim().slice(0, 500))) {
        try { body = atob(body.replace(/\s/g, "")); } catch {}
      }
    } else {
      if (/content-transfer-encoding:\s*base64/i.test(headers)) {
        try { body = atob(body.replace(/\s/g, "")); } catch {}
      }
    }
    // Bersihin quoted-printable sederhana
    body = body.replace(/=\r?\n/g, "").replace(/=([0-9A-Fa-f]{2})/g, (_, h) => {
      try { return decodeURIComponent("%" + h); } catch { return ""; }
    });
    // Kalau isinya HTML (kayak email Meta / Gmail), ubah jadi teks biasa
    if (/<(html|body|div|table|span|style)[\s>]/.test(body)) body = stripHtml(body);
    return body.trim().slice(0, MAX_BODY_CHARS);
  } catch {
    return stripHtml(raw).slice(0, 2000);
  }
}

export default {
  // === 1. INI YANG DIPANGGIL CLOUDFLARE WAKTU EMAIL MASUK ===
  async email(message, env, ctx) {
    try {
      const to = normalizeEmail(message.to);
      const from = normalizeEmail(message.from) || message.from || "";
      const subject = message.headers.get("subject") || "(tanpa subjek)";
      const date = message.headers.get("date") || new Date().toISOString();

      const raw = await new Response(message.raw).text();
      const text = decodeBody(raw);
      const code = extractCode(text, subject);

      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      const item = {
        id,
        from,
        to,
        subject,
        date,
        code,
        preview: (code ? `Kode: ${code} — ` : "") + text.replace(/\s+/g, " ").slice(0, 120),
        text,
      };

      // Simpan 1 email
      await env.TEMPMAIL_KV.put(`msg:${id}`, JSON.stringify(item), { expirationTtl: TTL_SECONDS });
      // Simpan daftar id per alamat
      const listKey = `list:${to}`;
      const existing = JSON.parse((await env.TEMPMAIL_KV.get(listKey)) || "[]");
      existing.unshift(id);
      const trimmed = existing.slice(0, MAX_PER_ADDRESS);
      await env.TEMPMAIL_KV.put(listKey, JSON.stringify(trimmed), { expirationTtl: TTL_SECONDS });
    } catch (err) {
      console.error("email handler error", err);
      // Jangan reject — biar Cloudflare nggak bounce balik ke pengirim
    }
  },

  // === 2. API BUAT FRONTEND ===
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() });
    }

    // Health check
    if (url.pathname === "/api/health") {
      return json({ ok: true, time: new Date().toISOString() });
    }

    // GET /api/inbox?to=xxx@createmu.us.ci
    if (url.pathname === "/api/inbox" && request.method === "GET") {
      const to = normalizeEmail(url.searchParams.get("to"));
      if (!to || !to.includes("@")) return json({ error: "parameter ?to=email wajib" }, 400);
      const ids = JSON.parse((await env.TEMPMAIL_KV.get(`list:${to}`)) || "[]");
      const messages = [];
      for (const id of ids) {
        const raw = await env.TEMPMAIL_KV.get(`msg:${id}`);
        if (!raw) continue;
        const m = JSON.parse(raw);
        // Bersihin email lama yang kesimpen masih HTML
        if (m.text && /<(html|body|div|table|span)[\s>]/.test(m.text)) m.text = stripHtml(m.text);
        if (!m.code) m.code = extractCode(m.text || "", m.subject || "");
        if (m.code && !String(m.preview || "").includes(m.code)) m.preview = `Kode: ${m.code} — ` + String(m.text || "").replace(/\s+/g, " ").slice(0, 120);
        messages.push(m);
      }
      // Urutin terbaru dulu
      messages.sort((a, b) => new Date(b.date) - new Date(a.date));
      return json({ to, count: messages.length, messages });
    }

    // GET /api/message?id=xxx
    if (url.pathname === "/api/message" && request.method === "GET") {
      const id = url.searchParams.get("id") || "";
      const raw = await env.TEMPMAIL_KV.get(`msg:${id}`);
      if (!raw) return json({ error: "email tidak ditemukan / sudah expired" }, 404);
      return json(JSON.parse(raw));
    }

    // DELETE /api/message?id=xxx&to=xxx@...
    if (url.pathname === "/api/message" && request.method === "DELETE") {
      const id = url.searchParams.get("id") || "";
      const to = normalizeEmail(url.searchParams.get("to"));
      await env.TEMPMAIL_KV.delete(`msg:${id}`);
      if (to) {
        const ids = JSON.parse((await env.TEMPMAIL_KV.get(`list:${to}`)) || "[]");
        await env.TEMPMAIL_KV.put(`list:${to}`, JSON.stringify(ids.filter(x => x !== id)), { expirationTtl: TTL_SECONDS });
      }
      return json({ ok: true });
    }

    // Sajikan frontend (INDEX_HTML didefinisikan di worker-combined.js)
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(INDEX_HTML, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store, no-cache, must-revalidate", ...corsHeaders() } });
    }

    // Selain /api/* dan /, balikin info
    return json({
      ok: true,
      service: "tempmail-worker",
      usage: "GET /api/inbox?to=email@createmu.us.ci",
    });
  },
};
