const INDEX_HTML = "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>TEMPORARY — Temp Mail</title>\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n<link href=\"https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap\" rel=\"stylesheet\">\n<style>\n:root{--bg:#f4f5f9;--card:#ffffff;--line:#e5e7f0;--txt:#111827;--mut:#6b7280;--acc:#6c5ce7;--acc2:#a29bfe;--dark:#111827}\n*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:\"Plus Jakarta Sans\",system-ui,sans-serif;background:var(--bg);color:var(--txt);min-height:100vh}\n.wrap{max-width:680px;margin:0 auto;padding:20px 16px 48px}\n.brand{font-family:\"Space Grotesk\",sans-serif;font-weight:700;font-size:30px;letter-spacing:8px;text-align:center;padding:10px 0 16px}\n.brand span{color:var(--acc)}\n.tabs{display:flex;background:#fff;border:1px solid var(--line);border-radius:14px;padding:4px;gap:4px;box-shadow:0 1px 3px rgba(17,24,39,.06)}\n.tab{flex:1;border:0;background:transparent;color:var(--mut);padding:13px 15px;border-radius:10px;font-weight:800;font-size:16px;cursor:pointer;font-family:inherit}\n.tab.active{background:var(--acc);color:#fff}\n.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:20px;margin-top:14px;box-shadow:0 1px 3px rgba(17,24,39,.06)}\n.addr{font-family:\"Space Grotesk\",sans-serif;font-weight:700;font-size:clamp(18px,4vw,24px);word-break:break-all;text-align:center;padding:6px 0 14px}\n.addr span{color:var(--acc)}\n.btnrow{display:flex;gap:10px}\n.btn{flex:1;border:0;border-radius:12px;padding:13px 15px;font-weight:800;cursor:pointer;font-size:15px;font-family:inherit}\n.btn:active{transform:scale(.98)}\n.btn-dark{background:var(--dark);color:#fff}\n.btn-acc{background:var(--acc);color:#fff}\n.btn-ghost{background:#eef0f7;color:var(--txt);flex:0 0 auto}\nselect{background:#f4f5f9;color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:10px 8px;font-weight:700;font-size:13px;font-family:inherit;cursor:pointer;width:100%}\n.row{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}\n.row input[type=text]{flex:1;min-width:170px;background:#f4f5f9;border:1px solid var(--line);border-radius:11px;color:var(--txt);padding:12px 14px;font-size:14px;font-family:inherit;outline:0}\n.row input[type=text]:focus{border-color:var(--acc)}\n.lbl{font-size:12px;font-weight:800;color:var(--mut);text-transform:uppercase;letter-spacing:.06em;margin:14px 0 6px}\n.chips{display:flex;gap:8px;flex-wrap:wrap}\n.chip{border:1px solid var(--line);background:#f4f5f9;border-radius:999px;padding:7px 12px;font-size:13px;font-weight:700;cursor:pointer}\n.chip.active{background:var(--acc);color:#fff;border-color:var(--acc)}\n.inbox-head{display:flex;justify-content:space-between;align-items:center;gap:10px}\n.inbox-head h2{font-family:\"Space Grotesk\",sans-serif;font-size:18px}\n.count{background:var(--acc);color:#fff;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:800;margin-left:6px}\n.iconbtn{border:1px solid var(--line);background:#fff;border-radius:10px;padding:9px 12px;font-size:15px;cursor:pointer}\n.msg{border:1px solid var(--line);border-radius:14px;padding:14px;margin-top:10px;cursor:pointer;background:#fff;display:flex;gap:12px}\n.msg:hover{border-color:var(--acc2)}\n.msg.unread{border-left:4px solid var(--acc)}\n.avatar{width:40px;height:40px;min-width:40px;border-radius:12px;display:grid;place-items:center;font-weight:800;font-size:16px;color:#fff;background:var(--acc)}\n.msg:nth-child(3n) .avatar{background:#00b894}\n.msg-body{flex:1;min-width:0}\n.msg .from{font-weight:800;font-size:14px}\n.msg .subj{font-size:14px;margin-top:3px;font-weight:600}\n.msg .prev{color:var(--mut);font-size:13px;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.code{font-family:\"Space Grotesk\",sans-serif;font-size:22px;font-weight:700;letter-spacing:4px;color:var(--acc);background:#f3f0ff;border:1px dashed #c4b5fd;border-radius:10px;padding:8px 12px;margin-top:8px;display:inline-block;cursor:pointer}\n.msg .time{color:#9ca3af;font-size:12px;margin-top:6px}\n.del{border:0;background:transparent;font-size:16px;cursor:pointer;color:#9ca3af}\n.empty{text-align:center;color:var(--mut);padding:30px 10px;font-size:14px;line-height:1.7}\n#detail{white-space:pre-wrap;word-break:break-word;background:#f4f5f9;border:1px solid var(--line);border-radius:12px;padding:16px;font-size:14px;line-height:1.7;margin-top:12px}\n#detail h3{font-family:\"Space Grotesk\",sans-serif;margin-bottom:6px;font-size:16px}\n#detail .meta{color:var(--mut);font-size:13px;margin-bottom:12px;line-height:1.6}\n.toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,80px);background:#111827;color:#fff;font-weight:800;font-size:14px;padding:12px 18px;border-radius:999px;opacity:0;transition:.3s;z-index:99;pointer-events:none;max-width:90vw;text-align:center}\n.toast.show{transform:translate(-50%,0);opacity:1}\n</style>\n</head>\n<body>\n<div class=\"wrap\">\n  <div class=\"brand\">TEMP<span>ORARY</span></div>\n  <div class=\"tabs\">\n    <button class=\"tab active\" id=\"tab-random\" onclick=\"setMode('random')\">Random</button>\n    <button class=\"tab\" id=\"tab-custom\" onclick=\"setMode('custom')\">Custom</button>\n  </div>\n\n  <div class=\"card\">\n    <div class=\"addr\" id=\"addrText\"></div>\n    <div class=\"btnrow\">\n      <button class=\"btn btn-dark\" id=\"copyBtn\" onclick=\"copyEmail()\">Copy</button>\n      <button class=\"btn btn-acc\" onclick=\"newRandom()\">+ New</button>\n    </div>\n    <div class=\"row\" id=\"customRow\" style=\"display:none\">\n      <input type=\"text\" id=\"customInput\" placeholder=\"Username, contoh: belanja123\" spellcheck=\"false\">\n      <button class=\"btn btn-acc\" style=\"flex:0 0 auto\" onclick=\"randomizeCustom()\">🎲</button>\n      <button class=\"btn btn-dark\" style=\"flex:0 0 auto\" onclick=\"applyCustom()\">Create</button>\n    </div>\n    <div class=\"lbl\">Domain</div>\n    <select id=\"domainSelect\" onchange=\"changeDomain(this.value)\">\n      <option value=\"createmu.us.ci\">createmu.us.ci</option>\n      <option value=\"createmus.us.ci\">createmus.us.ci</option>\n      <option value=\"gacor.ccwu.cc\">gacor.ccwu.cc</option>\n      <option value=\"cungcat.us.ci\">cungcat.us.ci</option>\n    </select>\n  </div>\n\n  <div class=\"card\">\n    <div class=\"inbox-head\">\n      <h2>Inbox <span class=\"count\" id=\"count\">0</span></h2>\n      <button class=\"iconbtn\" onclick=\"loadInbox(true)\" title=\"Refresh inbox\">↻</button>\n    </div>\n    <div id=\"lastChecked\" style=\"font-size:12px;color:var(--mut);margin-top:6px\">Belum dicek.</div>\n    <div id=\"inbox\"><div class=\"empty\">Checking...</div></div>\n    <div id=\"detailWrap\" style=\"display:none\">\n      <div id=\"detail\"></div>\n      <div class=\"row\">\n        <button class=\"btn btn-ghost\" onclick=\"closeDetail()\">Tutup</button>\n        <button class=\"btn btn-ghost\" onclick=\"deleteCurrent()\">Hapus email ini</button>\n      </div>\n    </div>\n  </div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>\n\n<script>\nlet DOMAIN = localStorage.getItem(\"tempmail_domain\") || \"createmu.us.ci\";\nconst CHARS = \"abcdefghijklmnopqrstuvwxyz0123456789\";\nlet currentEmail = localStorage.getItem(\"tempmail_email\") || \"\";\nlet messages = [];\nlet seenIds = new Set();\nlet openId = null;\n\nfunction toast(msg){ const t=document.getElementById(\"toast\"); t.textContent=msg; t.classList.add(\"show\"); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove(\"show\"),2000); }\nfunction randomName(len=10){ let s=\"\"; for(let i=0;i<len;i++) s+=CHARS[Math.floor(Math.random()*CHARS.length)]; return s; }\nfunction setEmail(local){\n  local=(local||\"\").toLowerCase().trim() || randomName();\n  currentEmail=local+\"@\"+DOMAIN;\n  const parts=currentEmail.split(\"@\");\n  document.getElementById(\"addrText\").innerHTML = parts[0] + \"<span>@\"+parts[1]+\"</span>\";\n  localStorage.setItem(\"tempmail_email\",currentEmail);\n  localStorage.setItem(\"tempmail_domain\",DOMAIN);\n  messages=[]; seenIds=new Set(); openId=null; closeDetail(); renderInbox(); loadInbox(false);\n}\nfunction changeDomain(dom){ DOMAIN=dom; document.getElementById(\"domainSelect\").value=dom; setEmail(document.getElementById(\"addrText\").textContent.split(\"@\")[0]||randomName()); }\nfunction setMode(m){\n  document.getElementById(\"tab-random\").classList.toggle(\"active\",m===\"random\");\n  document.getElementById(\"tab-custom\").classList.toggle(\"active\",m===\"custom\");\n  document.getElementById(\"customRow\").style.display=m===\"custom\"?\"flex\":\"none\";\n  if(m===\"random\"){ if(!currentEmail) newRandom(); } else { document.getElementById(\"customInput\").value=randomName(10); document.getElementById(\"customInput\").focus(); }\n}\nfunction newRandom(){ setEmail(randomName(10)); }\nfunction randomizeCustom(){ document.getElementById(\"customInput\").value=randomName(10); }\nfunction applyCustom(){\n  const v=document.getElementById(\"customInput\").value.trim().toLowerCase();\n  if(!/^[a-z0-9][a-z0-9._-]{1,30}$/.test(v)){ toast(\"Nama tidak valid\"); return; }\n  setEmail(v);\n}\nasync function copyEmail(){\n  try{ await navigator.clipboard.writeText(currentEmail); }catch(e){}\n  const b=document.getElementById(\"copyBtn\"); b.textContent=\"✓ Disalin!\"; setTimeout(()=>b.textContent=\"Copy\",1800);\n  toast(\"Disalin: \"+currentEmail);\n}\nfunction esc(s){ return (s||\"\").replace(/&/g,\"&amp;\").replace(/</g,\"&lt;\").replace(/>/g,\"&gt;\"); }\nfunction cleanText(s){ const t=String(s||\"\").replace(/<style[\\s\\S]*?<\\/style>/gi,\" \").replace(/<[^>]+>/g,\" \").replace(/&nbsp;/gi,\" \").replace(/&amp;/g,\"&\").replace(/&lt;/g,\"<\").replace(/&gt;/g,\">\"); return t.replace(/\\s+/g,\" \").trim(); }\nfunction findCode(m){ if(m.code) return m.code; const hay=((m.subject||\"\")+\" \"+cleanText(m.text||\"\")+\" \"+cleanText(m.preview||\"\")).slice(0,4000); const num=[/kode[^0-9]{0,30}?(\\d{4,8})/i,/code[^0-9]{0,30}?(\\d{4,8})/i,/OTP[^0-9]{0,30}?(\\d{4,8})/i,/verifikasi[^0-9]{0,30}?(\\d{4,8})/i,/verification[^0-9]{0,30}?(\\d{4,8})/i/]; for(const p of num){ const x=hay.match(p); if(x) return x[1]; } const spaced=hay.match(/\\b(?:[A-Za-z0-9]\\s){3,9}[A-Za-z0-9]\\b/g)||[]; for(const s of spaced){ const c=s.replace(/\\s/g,\"\"); if(/^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z0-9]{4,10}$/.test(c)) return c.toUpperCase(); } const m6=hay.match(/\\b(\\d{6})\\b/); if(m6) return m6[1]; const nums=hay.match(/\\b\\d{4,8}\\b/g)||[]; for(const n of nums){ if(/^\\d{4}$/.test(n)&&+n>=1900&&+n<=2099) continue; return n; } const stop=new Set([\"ANDA\",\"YOUR\",\"CODE\",\"KODE\",\"DENGAN\",\"UNTUK\",\"PLEASE\",\"ENTER\",\"VERIFY\",\"LOGIN\",\"AKUN\",\"EMAIL\",\"ADALAH\",\"YANG\",\"DAN\",\"THE\",\"THIS\",\"THAT\",\"WITH\",\"FROM\",\"CLICK\",\"HERE\",\"SIGN\",\"HELLO\",\"TERIMA\",\"KASIH\",\"SELAMAT\",\"BERIKUT\",\"BERLAKU\",\"MENIT\",\"JANGAN\",\"BAGIKAN\",\"VERIFIKASI\",\"VERIFICATION\"]); const mixed=c=>/^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z0-9]{4,10}$/.test(c); const caps=c=>/^[A-Z]{4,8}$/.test(c); const kw=/(kode|code|otp|verifikasi|verification|pin)/gi; let km; while((km=kw.exec(hay))!==null){ const win=hay.slice(km.index,km.index+80); const toks=win.match(/\\b\\d{3}[ \\-]\\d{3}\\b|\\b[A-Za-z0-9]{3,4}-[A-Za-z0-9]{3,4}\\b|\\b[A-Za-z0-9]{4,10}\\b/g)||[]; for(const t of toks){ const c=t.replace(/[\\s-]/g,\"\"); if(stop.has(c.toUpperCase())) continue; if(/^\\d{4,8}$/.test(c)) return c; if(mixed(c)) return c.toUpperCase(); if(caps(c)) return c; } } const all=hay.match(/\\b[A-Za-z0-9]{6,8}\\b/g)||[]; for(const t of all){ if(mixed(t)&&!stop.has(t.toUpperCase())) return t.toUpperCase(); } return null; }\nfunction fmtTime(t){ try{ return new Date(t).toLocaleString(\"id-ID\"); }catch(e){ return t||\"\"; } }\nasync function loadInbox(manual){\n  if(!currentEmail) return;\n  try{\n    const res=await fetch(\"/api/inbox?to=\"+encodeURIComponent(currentEmail)+\"&_t=\"+Date.now(), {cache:\"no-store\"});\n    if(!res.ok) throw new Error(\"HTTP \"+res.status);\n    const data=await res.json(); const before=messages.length;\n    messages=data.messages||[]; renderInbox();\n    const now=new Date().toLocaleTimeString(\"id-ID\");\n    document.getElementById(\"lastChecked\").textContent=\"Terakhir dicek: \"+now+\" \\u2014 \"+messages.length+\" email\";\n    if(messages.length>before) toast(\"📬 \"+(messages.length-before)+\" email baru masuk!\");\n    else if(manual) toast(messages.length? \"Belum ada email baru \\u2014 dicek \"+now : \"Inbox masih kosong \\u2014 dicek \"+now);\n  }catch(e){ if(manual) toast(\"Gagal refresh, coba lagi\"); }\n}\nfunction renderInbox(){\n  const box=document.getElementById(\"inbox\");\n  document.getElementById(\"count\").textContent=messages.length;\n  if(!messages.length){ box.innerHTML='<div class=\"empty\">Inbox masih kosong.<br>Menunggu email masuk...</div>'; return; }\n  box.innerHTML=messages.map((m,i)=>{\n    const unread=!seenIds.has(m.id);\n    const letter=(m.from||\"?\").replace(/[^a-zA-Z0-9]/g,\"\").charAt(0).toUpperCase()||\"?\";\n    const code=findCode(m);\n    const prev=cleanText(m.preview||m.text||\"\").slice(0,120);\n    return `<div class=\"msg ${unread?'unread':''}\" onclick=\"openMsg(${i})\"><div class=\"avatar\">${letter}</div><div class=\"msg-body\"><div class=\"from\">${esc(m.from||\"\")}</div><div class=\"subj\">${esc(m.subject||\"(tanpa subjek)\")}</div>${code?`<div class=\"code\" onclick=\"event.stopPropagation();navigator.clipboard.writeText('${code}');toast('Kode disalin: ${code}')\">🔑 ${code}</div>`:\"\"}<div class=\"prev\">${esc(prev)}</div><div class=\"time\">${fmtTime(m.date)}</div></div><button class=\"del\" onclick=\"event.stopPropagation();deleteMsg('${m.id}')\">✕</button></div>`;\n  }).join(\"\");\n}\nasync function deleteMsg(id){\n  try{ await fetch(\"/api/message?id=\"+encodeURIComponent(id)+\"&to=\"+encodeURIComponent(currentEmail), {method:\"DELETE\"}); }catch(e){}\n  messages=messages.filter(m=>m.id!==id); renderInbox(); if(openId===id) closeDetail();\n}\nfunction deleteCurrent(){ if(openId) deleteMsg(openId); }\nfunction openMsg(i){\n  const m=messages[i]; if(!m) return;\n  openId=m.id; seenIds.add(m.id); renderInbox();\n  document.getElementById(\"detailWrap\").style.display=\"block\";\n  const code=findCode(m); const clean=cleanText(m.text||m.html||\"\");\n  document.getElementById(\"detail\").innerHTML=\"<h3>\"+esc(m.subject||\"(tanpa subjek)\")+\"</h3><div class='meta'>Dari: \"+esc(m.from||\"\")+\"<br>Ke: \"+esc(m.to||currentEmail)+\"<br>\"+fmtTime(m.date)+\"</div>\"+(code?`<div class=\"code\" onclick=\"navigator.clipboard.writeText('${code}');toast('Kode disalin: ${code}')\">🔑 ${code}</div><br><br>`:\"\")+\"<div>\"+esc(clean)+\"</div>\";\n  document.getElementById(\"detailWrap\").scrollIntoView({behavior:\"smooth\",block:\"nearest\"});\n}\nfunction closeDetail(){ openId=null; document.getElementById(\"detailWrap\").style.display=\"none\"; }\n\ndocument.getElementById(\"domainSelect\").value=DOMAIN;\nif(currentEmail){\n  const p=currentEmail.split(\"@\");\n  if(p[1] && p[1]!==DOMAIN){ DOMAIN=p[1]; const sel=document.getElementById(\"domainSelect\"); if(![...sel.options].some(o=>o.value===DOMAIN)){ const o=document.createElement(\"option\"); o.value=DOMAIN; o.textContent=DOMAIN; sel.appendChild(o);} sel.value=DOMAIN; }\n  const parts=currentEmail.split(\"@\");\n  document.getElementById(\"addrText\").innerHTML = parts[0] + \"<span>@\"+parts[1]+\"</span>\";\n  loadInbox(false);\n} else newRandom();\nsetInterval(()=>loadInbox(false),5000);\n</script>\n</body>\n</html>\n";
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
  // Simpan link: <a href="URL">teks</a> jadi "teks (URL)" supaya link aktivasi tetap kebaca
  t = t.replace(/<a\s[^>]*href=(["'])([^"']+)\1[^>]*>([\s\S]*?)<\/a>/gi, (_, _q, url, label) => {
    const l = String(label || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return l ? `${l} (${url})` : url;
  });
  t = t.replace(/<(br|p|div|tr|li|h[1-6]|table|ul|ol|section|article|header|footer|td|th)[^>]*>/gi, "\n");
  t = t.replace(/<\/(p|div|tr|li|h[1-6]|table|ul|ol|section|article|header|footer|td|th)>/gi, "\n");
  // Tag inline (span, b, i, ...) dihapus TANPA spasi — banyak email kode verifikasi
  // menampilkan kode per-huruf dalam <span> terpisah ("L D 3 A G 9 0 A"); kalau
  // tiap tag diganti spasi, kodenya pecah dan tidak ketangkep. Tag blok di atas
  // sudah dipisah baris baru, jadi kata tidak nempel sembarangan.
  t = t.replace(/<[^>]+>/g, "");
  t = t.replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#0?39;/g, "'").replace(/&#(\d+);/g, (_, n) => { try { return String.fromCharCode(+n); } catch { return ""; } });
  return t.replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}
// Cari kode OTP / verifikasi: angka 4-8 digit ATAU kode huruf+angka (mis. AB12CD, X7K9Q2, AB12-CD34, XKQZMP)
function extractCode(text, subject) {
  const hay = ((subject || "") + "\n" + (text || "")).slice(0, 4000);
  // 1) Angka setelah kata kunci — paling umum, paling bisa dipercaya
  const numPats = [
    /kode[^0-9]{0,30}?(\d{4,8})/i,
    /code[^0-9]{0,30}?(\d{4,8})/i,
    /OTP[^0-9]{0,30}?(\d{4,8})/i,
    /verifikasi[^0-9]{0,30}?(\d{4,8})/i,
    /verification[^0-9]{0,30}?(\d{4,8})/i,
  ];
  for (const p of numPats) {
    const m = hay.match(p);
    if (m) return m[1];
  }
  // 2) Kode yang hurufnya dipisah spasi — banyak email menampilkan kode per-huruf
  // dalam kotak terpisah ("L D 3 A G 9 0 A", Browsa). Gabungkan lagi.
  const spaced = hay.match(/\b(?:[A-Za-z0-9]\s){3,9}[A-Za-z0-9]\b/g) || [];
  for (const s of spaced) {
    const c = s.replace(/\s/g, "");
    if (/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9]{4,10}$/.test(c)) return c.toUpperCase();
  }
  // 3) Angka berdiri sendiri — 6 digit dulu, lalu 4-8 digit (tahun 1900-2099 dilewati,
  // itu biasanya tahun copyright, bukan kode)
  const m6 = hay.match(/\b(\d{6})\b/);
  if (m6) return m6[1];
  const nums = hay.match(/\b\d{4,8}\b/g) || [];
  for (const n of nums) {
    if (/^\d{4}$/.test(n) && +n >= 1900 && +n <= 2099) continue;
    return n;
  }
  const stop = new Set(["ANDA", "YOUR", "CODE", "KODE", "DENGAN", "UNTUK", "PLEASE", "ENTER", "VERIFY", "LOGIN", "AKUN", "EMAIL", "ADALAH", "YANG", "DAN", "THE", "THIS", "THAT", "WITH", "FROM", "CLICK", "HERE", "SIGN", "HELLO", "TERIMA", "KASIH", "SELAMAT", "BERIKUT", "BERLAKU", "MENIT", "JANGAN", "BAGIKAN", "VERIFIKASI", "VERIFICATION"]);
  const mixed = (c) => /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9]{4,10}$/.test(c); // campur huruf+angka
  const caps = (c) => /^[A-Z]{4,8}$/.test(c); // huruf kapital semua (kode huruf murni)
  // 2) Di sekitar kata kunci (kode/code/OTP/...) — token campur atau huruf kapital
  const kw = /(kode|code|otp|verifikasi|verification|pin)/gi;
  let km;
  while ((km = kw.exec(hay)) !== null) {
    const win = hay.slice(km.index, km.index + 80);
    const toks = win.match(/\b\d{3}[ \-]\d{3}\b|\b[A-Za-z0-9]{3,4}-[A-Za-z0-9]{3,4}\b|\b[A-Za-z0-9]{4,10}\b/g) || [];
    for (const t of toks) {
      const c = t.replace(/[\s-]/g, "");
      if (stop.has(c.toUpperCase())) continue;
      if (/^\d{4,8}$/.test(c)) return c; // angka ber-strip/spasi, mis. 123-456 atau 687 440
      if (mixed(c)) return c.toUpperCase();
      if (caps(c)) return c;
    }
  }
  // 3) Terakhir: token campur huruf+angka 6-8 karakter di mana saja
  const all = hay.match(/\b[A-Za-z0-9]{6,8}\b/g) || [];
  for (const t of all) {
    if (mixed(t) && !stop.has(t.toUpperCase())) return t.toUpperCase();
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
        // Hitung ulang kode kalau belum ada ATAU kode lama cuma tahun (mis. "2026" dari
        // footer copyright — dulu ketangkep sebagai kode). Email lama ikut kebetulkan.
        if (!m.code || (/^\d{4}$/.test(String(m.code)) && +m.code >= 1900 && +m.code <= 2099)) m.code = extractCode(m.text || "", m.subject || "");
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
