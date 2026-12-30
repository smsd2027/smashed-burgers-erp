const REGSVG =
  '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M25 5h14v9H25z"/><path d="M28.5 9.5h7"/><rect x="20" y="14" width="24" height="10" rx="2.5"/><path d="M12 45l5-20h30l5 20"/><rect x="9" y="45" width="46" height="13" rx="3.5"/><path d="M27 52h10"/><circle cx="25" cy="31" r="1.5" fill="currentColor" stroke="none"/><circle cx="32" cy="31" r="1.5" fill="currentColor" stroke="none"/><circle cx="39" cy="31" r="1.5" fill="currentColor" stroke="none"/><circle cx="23" cy="38" r="1.5" fill="currentColor" stroke="none"/><circle cx="32" cy="38" r="1.5" fill="currentColor" stroke="none"/><circle cx="41" cy="38" r="1.5" fill="currentColor" stroke="none"/></svg>';
const avatarOf = () =>
  RO
    ? `<img class="pfp smashed-pfp sm" src="${LOGO}" alt="">`
    : role == "admin"
      ? '<span class="pfp admin-pfp sm">♛</span>'
      : role == "cashier"
        ? `<span class="pfp cashier-pfp sm">${REGSVG}</span>`
        : '<span class="pfp limited-pfp sm">★</span>';
let LT = -1;
function mtSync() {
  const t = document.getElementById("mtt");
  if (!t || !role) return;
  t.textContent = T[tab];
  document.getElementById("mtu").innerHTML = avatarOf();
  document.getElementById("mtl").src = LOGO;
}
function enterAnim() {
  if (LT === tab) return;
  LT = tab;
  const m = document.getElementById("main");
  if (m) {
    m.classList.remove("enter");
    void m.offsetWidth;
    m.classList.add("enter");
  }
}
const mtu = () => {
  const b = document.querySelector(".bk");
  if (b) b.classList.toggle("open");
};
document.addEventListener("click", (e) => {
  const b = document.querySelector(".bk.open");
  if (b && !b.contains(e.target) && !e.target.closest("#mtu")) b.classList.remove("open");
});
{
  const r0 = r;
  r = function () {
    r0.apply(this, arguments);
    mtSync();
    enterAnim();
  };
}
const spMsg = (h) => {
  const s = document.getElementById("sp");
  if (s) {
    s.style.display = "flex";
    document.getElementById("spt").innerHTML = h;
  }
};
const spBtn =
  'style="margin:6px;padding:10px 16px;border:0;border-radius:6px;background:#f5a800;color:#232323;font-weight:700;font-size:15px;cursor:pointer"';
const fatal = (m) =>
  spMsg(
    '<b>Something went wrong</b><br><small style="color:#ccc">' +
      String(m).replace(/&/g, "&amp;").replace(/</g, "&lt;") +
      "</small><br><br><button " +
      spBtn +
      ' onclick="location.reload()">Reload</button><button ' +
      spBtn +
      ' onclick="resetApp()">Reset app and reload</button>',
  );
async function resetApp() {
  try {
    for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
    for (const k of await caches.keys()) await caches.delete(k);
  } catch (e) {}
  sessionStorage.clear();
  location.reload();
}
window.onerror = (m, u, l) => {
  fatal(m + (l ? " (line " + l + ")" : ""));
};
window.addEventListener("unhandledrejection", (e) => {
  const m = String((e.reason && e.reason.message) || e.reason);
  if (!/Failed to fetch|NetworkError|Load failed|AbortError|expired/i.test(m)) fatal(m);
});
try {
  document.getElementById("smashPfp").src = LOGO;
  document.getElementById("li").src = LOGO;
} catch (e) {}
document.head.insertAdjacentHTML("beforeend", '<link rel=icon href="' + LOGO + '">');
function sha(m) {
  const r = (x, n) => (x >>> n) | (x << (32 - n));
  m = unescape(encodeURIComponent(m));
  const l = m.length * 8,
    h = [],
    k = [];
  for (let p = 2, c = 0; c < 64; p++) {
    let q = 1;
    for (let i = 2; i * i <= p; i++)
      if (p % i == 0) {
        q = 0;
        break;
      }
    if (q) {
      if (c < 8) h[c] = ((Math.pow(p, 0.5) % 1) * 4294967296) | 0;
      k[c++] = ((Math.pow(p, 1 / 3) % 1) * 4294967296) | 0;
    }
  }
  const a = new Array((((l + 64) >> 9) << 4) + 16).fill(0);
  for (let i = 0; i < m.length; i++) a[i >> 2] |= m.charCodeAt(i) << (24 - (i % 4) * 8);
  a[l >> 5] |= 128 << (24 - (l % 32));
  a[a.length - 1] = l;
  for (let j = 0; j < a.length; j += 16) {
    const W = a.slice(j, j + 16);
    let [A, B, C, D, E, F, G, H] = h;
    for (let i = 0; i < 64; i++) {
      if (i >= 16) {
        const x = W[i - 15],
          y = W[i - 2];
        W[i] =
          (W[i - 16] +
            (r(x, 7) ^ r(x, 18) ^ (x >>> 3)) +
            W[i - 7] +
            (r(y, 17) ^ r(y, 19) ^ (y >>> 10))) |
          0;
      }
      const t = (H + (r(E, 6) ^ r(E, 11) ^ r(E, 25)) + ((E & F) ^ (~E & G)) + k[i] + W[i]) | 0,
        u = ((r(A, 2) ^ r(A, 13) ^ r(A, 22)) + ((A & B) ^ (A & C) ^ (B & C))) | 0;
      H = G;
      G = F;
      F = E;
      E = (D + t) | 0;
      D = C;
      C = B;
      B = A;
      A = (t + u) | 0;
    }
    h[0] = (h[0] + A) | 0;
    h[1] = (h[1] + B) | 0;
    h[2] = (h[2] + C) | 0;
    h[3] = (h[3] + D) | 0;
    h[4] = (h[4] + E) | 0;
    h[5] = (h[5] + F) | 0;
    h[6] = (h[6] + G) | 0;
    h[7] = (h[7] + H) | 0;
  }
  return h.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("");
}
// prettier-ignore
/*AU*/ const AU={admin:['e7e180f59a43395b07b83287fdec239b6604b0aa0358e8462f02a1750adf2cef','admin'],smashed:['819f2e5165edc68af5a31d48d635cc524789209420f38b17deee12c02f112b65','visitor']}; /*AU_END*/
let role = sessionStorage.getItem("role"),
  RO = role == "visitor",
  fails = 0,
  lockT = 0,
  SRV = false,
  TOK = sessionStorage.getItem("tok"),
  V = 0,
  S = null,
  pushing = false,
  again = false,
  pollT = null,
  WEAK = false,
  SSET = false;
async function gz(t) {
  if (typeof CompressionStream == "undefined") return null;
  try {
    const cs = new CompressionStream("gzip"),
      w = cs.writable.getWriter();
    w.write(new TextEncoder().encode(t));
    w.close();
    return new Uint8Array(await new Response(cs.readable).arrayBuffer());
  } catch (e) {
    return null;
  }
}
const api = async (p, o = {}) => {
  const h = { "Content-Type": "application/json" };
  if (TOK) h.Authorization = "Bearer " + TOK;
  if (o.gz) h["Content-Encoding"] = "gzip";
  const x = await fetch(p, { method: o.method, body: o.body, headers: h });
  let j = null;
  try {
    j = await x.json();
  } catch (e) {}
  return { st: x.status, j };
};
async function loadSrv() {
  const x = await api("/api/data");
  if (x.st != 200) throw new Error(x.st == 401 ? "expired" : "server");
  role = x.j.role;
  RO = role == "visitor";
  sessionStorage.setItem("role", role);
  V = x.j.v;
  WEAK = !!x.j.weak;
  SSET = !!x.j.staff;
  if (role == "admin") {
    const sd = await api("/api/seed");
    if (sd.st == 200) {
      ITEMS = sd.j.ITEMS || "";
      MENU = sd.j.MENU || "";
      SALES = sd.j.SALES || "";
      VEND = sd.j.VEND || "";
      STAFF = sd.j.STAFF || "";
    }
  }
  if (x.j.data) {
    S = x.j.data;
    mig();
  } else if (role == "admin") {
    S = seed();
    mig();
    await pushSrv();
  } else throw new Error("empty");
}
async function pushSrv() {
  if (pushing) {
    again = true;
    return;
  }
  pushing = true;
  try {
    do {
      again = false;
      const t = JSON.stringify({
          base: V,
          data:
            role == "limited"
              ? { dp: S.dp, ex: S.ex, cx: S.cx, ci: S.ci }
              : role == "cashier"
                ? {
                    wa: S.wa,
                    dp: S.dp,
                    rc: S.rc,
                    items: S.items,
                    cx: S.cx,
                    ci: S.ci,
                    tr: S.tr,
                    cs: S.cs,
                    co: S.co,
                  }
                : S,
        }),
        z = await gz(t),
        x = await api("/api/data", { method: "POST", body: z || t, gz: !!z });
      if (x.st == 200) V = x.j.v;
      else if (x.st == 409) {
        S = x.j.data;
        V = x.j.v;
        mig();
        again = false;
        toast("Newer data was loaded from the server. Please repeat your last change.");
        r();
        break;
      } else if (x.st == 403) {
        alert(
          "This account is not allowed to make that change. The latest saved data will be loaded.",
        );
        await loadSrv();
        r();
        break;
      } else if (x.st == 401) {
        alert("Your session ended. Please sign in again.");
        out();
        break;
      } else throw new Error("save");
    } while (again);
  } catch (err) {
    alert("Cannot reach the ERP computer. The last change was not saved.");
  }
  pushing = false;
}
async function poll() {
  if (!SRV || !TOK || pushing || document.hidden) return;
  if (syncPeriod() && S && idle()) r();
  try {
    const x = await api("/api/data?v=" + V);
    if (x.st == 401) {
      out();
      return;
    }
    if (x.st == 200 && x.j && x.j.weak != null && x.j.weak != WEAK) {
      WEAK = x.j.weak;
      r();
    }
    if (x.st == 200 && x.j && x.j.staff != null && x.j.staff != SSET) {
      SSET = x.j.staff;
      r();
    }
    if (x.st != 200 || x.j.same || x.j.v == V) return;
    const a = document.activeElement;
    if (!RO && a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) && !a.closest("#lo")) return;
    S = x.j.data;
    V = x.j.v;
    mig();
    r();
  } catch (e) {}
}
const startPoll = () => {
  if (!pollT) pollT = setInterval(poll, 4000);
};
let PA = "",
  PV = "",
  PM = 0;
const showL = (id) =>
  ["la", "lk", "lw"].forEach(
    (x) => (document.getElementById(x).style.display = x == id ? "grid" : "none"),
  );
const pdots = () =>
  document.querySelectorAll("#pd i").forEach((e, i) => (e.className = i < PV.length ? "on" : ""));
function pickA(u, l) {
  PA = u;
  PV = "";
  PM = 1;
  document.getElementById("pn").textContent = l;
  const src = document.querySelector('[data-acct="' + u + '"] .pfp'),
    pv = document.getElementById("pav");
  pv.innerHTML = "";
  if (src) {
    const c = src.cloneNode(true);
    c.removeAttribute("id");
    pv.appendChild(c);
  }
  document.getElementById("pe").textContent = "";
  pdots();
  showL("lk");
}
function pk(k) {
  if (!PM) return;
  if (k == "b") PV = PV.slice(0, -1);
  else if (k == "c") PV = "";
  else if (k == "e") {
    pinGo();
    return;
  } else if (PV.length < 4) {
    PV += k;
    pdots();
    if (PV.length == 4 && !PB) setTimeout(pinGo, 160);
    return;
  }
  pdots();
}
let PB = 0;
async function pinGo() {
  if (PB) return;
  const pe = document.getElementById("pe");
  if (PV.length != 4) {
    pe.textContent = "Enter the 4-digit PIN.";
    return;
  }
  PB = 1;
  try {
    document.getElementById("lu").value = PA;
    document.getElementById("lp").value = PV;
    await login();
    if (!role) {
      PV = "";
      pdots();
      const d = document.getElementById("pd");
      d.classList.remove("shake");
      void d.offsetWidth;
      d.classList.add("shake");
    }
  } finally {
    PB = 0;
  }
}
document.getElementById("kp").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, "c", 0, "b"]
  .map((k) => `<button onclick="pk('${k}')">${k == "c" ? "Clear" : k == "b" ? "⌫" : k}</button>`)
  .join("");
document.addEventListener("keydown", (e) => {
  if (!PM || document.getElementById("lo").style.display == "none") return;
  if (/^\d$/.test(e.key)) pk(e.key);
  else if (e.key == "Backspace") pk("b");
  else if (e.key == "Delete") pk("c");
  else if (e.key == "Enter") pk("e");
  else if (e.key == "Escape") {
    PM = 0;
    showL("la");
  }
});
async function login() {
  const e = document.getElementById(PM ? "pe" : "le");
  if (Date.now() < lockT) {
    e.textContent = "Too many attempts. Wait 30 seconds.";
    return;
  }
  const u = document.getElementById("lu").value.trim().toLowerCase(),
    pw = document.getElementById("lp").value;
  if (SRV) {
    e.textContent = "Signing in...";
    try {
      const x = await api("/api/login", { method: "POST", body: JSON.stringify({ u, p: pw }) });
      if (x.st != 200) {
        e.textContent = (x.j && x.j.error) || "Wrong ID or password.";
        return;
      }
      TOK = x.j.token;
      sessionStorage.setItem("tok", TOK);
      await loadSrv();
      e.textContent = "";
      startPoll();
      boot();
    } catch (err) {
      e.textContent =
        err.message == "empty"
          ? "No data yet. Ask the admin to sign in once first."
          : "Cannot reach the ERP computer. Is it running?";
      TOK = null;
      sessionStorage.removeItem("tok");
    }
    return;
  }
  const a = AU[u];
  if (a && a[0] == sha("sb-erp|" + u + "|" + pw)) {
    role = a[1];
    RO = role == "visitor";
    sessionStorage.setItem("role", role);
    fails = 0;
    boot();
  } else {
    e.textContent = "Wrong ID or password.";
    if (++fails >= 5) {
      fails = 0;
      lockT = Date.now() + 30000;
      e.textContent = "Too many attempts. Wait 30 seconds.";
    }
  }
}
const out = () => {
  try {
    if (SRV && TOK)
      fetch("/api/logout", {
        method: "POST",
        headers: { Authorization: "Bearer " + TOK },
        keepalive: true,
      });
  } catch (e) {}
  sessionStorage.removeItem("role");
  sessionStorage.removeItem("tok");
  location.reload();
};
const IMGC = new Map();
const idb = (op, k, v) =>
  new Promise((ok, no) => {
    const o = indexedDB.open("smashed-erp-img", 1);
    o.onupgradeneeded = () => o.result.createObjectStore("img");
    o.onerror = () => no(o.error);
    o.onsuccess = () => {
      const db = o.result,
        t = db.transaction("img", op == "get" ? "readonly" : "readwrite"),
        s = t.objectStore("img"),
        q = op == "put" ? s.put(v, k) : op == "get" ? s.get(k) : s.delete(k);
      let res;
      q.onsuccess = () => {
        res = q.result;
      };
      t.oncomplete = () => {
        db.close();
        ok(res);
      };
      t.onerror = t.onabort = () => {
        db.close();
        no(t.error || new Error("storage error"));
      };
    };
  });
async function imgPut(id, blob) {
  if (SRV) {
    const x = await fetch("/api/img?id=" + id, {
      method: "POST",
      headers: { Authorization: "Bearer " + TOK, "Content-Type": "image/jpeg" },
      body: blob,
    });
    if (!x.ok) throw new Error("the screenshot could not be saved on the ERP computer");
  } else await idb("put", id, blob);
  IMGC.set(id, URL.createObjectURL(blob));
}
async function imgBlob(id) {
  if (SRV) {
    const x = await fetch("/api/img/" + id, { headers: { Authorization: "Bearer " + TOK } });
    return x.ok ? await x.blob() : null;
  }
  return (await idb("get", id)) || null;
}
async function imgUrl(id) {
  if (IMGC.has(id)) return IMGC.get(id);
  const b = await imgBlob(id);
  if (!b) return null;
  const u = URL.createObjectURL(b);
  IMGC.set(id, u);
  return u;
}
async function imgDel(id) {
  IMGC.delete(id);
  try {
    if (SRV)
      await fetch("/api/img-del?id=" + id, {
        method: "POST",
        headers: { Authorization: "Bearer " + TOK },
      });
    else await idb("del", id);
  } catch (e) {}
}
async function shrink(f) {
  const bm = await createImageBitmap(f),
    s = Math.min(1, 1100 / Math.max(bm.width, bm.height)),
    c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(bm.width * s));
  c.height = Math.max(1, Math.round(bm.height * s));
  const x = c.getContext("2d");
  x.fillStyle = "#fff";
  x.fillRect(0, 0, c.width, c.height);
  x.drawImage(bm, 0, 0, c.width, c.height);
  return new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.8));
}
const zoom = (im) => {
  if (!im.src) return;
  document.getElementById("zi").src = im.src;
  document.getElementById("zm").style.display = "flex";
};
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape") document.getElementById("zm").style.display = "none";
});
const pwOpen = (w) => {
  if (role !== "admin") {
    toast("Only the Admin can manage passwords.");
    return;
  }
  document.getElementById("pm").style.display = "flex";
  document.getElementById("pw_msg").textContent = "";
  if (w) document.getElementById("pw_who").value = w;
};
const pwClose = () => {
  document.getElementById("pm").style.display = "none";
  ["pw_cur", "pw_new", "pw_new2"].forEach((i) => (document.getElementById(i).value = ""));
};
async function pwSave() {
  if (role !== "admin") {
    toast("Only the Admin can manage passwords.");
    pwClose();
    return;
  }
  const m = document.getElementById("pw_msg"),
    a = document.getElementById("pw_new").value,
    who = document.getElementById("pw_who").value;
  if (a != document.getElementById("pw_new2").value) {
    m.textContent = "The two new passwords do not match.";
    return;
  }
  try {
    const x = await api("/api/password", {
      method: "POST",
      body: JSON.stringify({ who, new: a, cur: document.getElementById("pw_cur").value }),
    });
    if (x.st == 200) {
      pwClose();
      if (who == "admin") {
        alert("Admin password changed. Please sign in again.");
        out();
      } else {
        toast("Password changed");
        poll();
      }
    } else m.textContent = (x.j && x.j.error) || "Could not change the password.";
  } catch (e) {
    m.textContent = "Cannot reach the ERP computer.";
  }
}
function lock() {
  document.querySelectorAll("#main input,#main select,#main button").forEach((e) => {
    if (!e.classList.contains("vc") && !e.closest(".adm")) e.disabled = true;
  });
}
var LDAY = "";
function syncPeriod(force) {
  const t = today();
  if (!LDAY) {
    LDAY = t;
    if (!force) return false;
  } else if (!force && t === LDAY) return false;
  LDAY = t;
  const m = t.slice(0, 7);
  try {
    M = m;
    UM = m;
    DD = t;
    WF = m + "-01";
    WT = t;
  } catch (e) {}
  return true;
}
const idle = () => {
  const a = document.activeElement;
  return !(a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName));
};
function boot() {
  syncPeriod(true);
  const sp0 = document.getElementById("sp");
  if (sp0) sp0.style.display = "none";
  const lo = document.getElementById("lo");
  if (role) {
    lo.style.display = "none";
    document.body.classList.toggle("ro", RO);
    document.body.classList.toggle("lim", role == "limited" || role == "cashier");
    document.body.classList.toggle("cash", role == "cashier");
    r();
  } else {
    document.getElementById("li").src = LOGO;
    lo.style.display = "flex";
    showL("la");
    PM = 0;
  }
}
async function start() {
  const t0 = Date.now();
  spMsg("Connecting to the ERP server…");
  for (let i = 0; i < 14 && !SRV; i++) {
    try {
      const ac = new AbortController(),
        tm = setTimeout(() => ac.abort(), 7000);
      const p = await fetch("/api/ping", { signal: ac.signal });
      clearTimeout(tm);
      SRV = p.ok && (await p.json()).erp === true;
    } catch (e) {}
    if (!SRV) {
      spMsg(
        'Connecting to the ERP server…<br><small style="color:#ccc">It may be waking up. This can take up to a minute. (' +
          Math.round((Date.now() - t0) / 1000) +
          "s)</small>",
      );
      await new Promise((ok) => setTimeout(ok, 2000));
    }
  }
  const down = () =>
    spMsg(
      'The ERP server is not responding.<br><small style="color:#ccc">Check your internet connection, then try again.</small><br><br><button ' +
        spBtn +
        ' onclick="location.reload()">Try again</button>',
    );
  if (!SRV) return down();
  if (TOK) {
    try {
      await loadSrv();
      startPoll();
    } catch (e) {
      if (e.message != "expired") return down();
      TOK = null;
      role = null;
      RO = false;
      sessionStorage.removeItem("tok");
      sessionStorage.removeItem("role");
    }
  } else {
    role = null;
    RO = false;
  }
  try {
    boot();
  } catch (e) {
    fatal(e.message + " (screen could not be drawn)");
  }
}
// prettier-ignore
let ITEMS="DETOS CHIPS:G:pkt:20,SOYBEAN OIL:G:ltre:196,EGG:G:pcs:12,SOYA AHMED:G:pcs:140,CHILLI SAUCE:G:kg:747,BBQ SAUCE:G:kg:680,HONEY:G:pcs:721,CORN FLOUR:G:kg:105,CHILLI POWDER:G:kg:650,BLACK PEPPER:G:kg:873,WHITE PEPPER:G:kg:909,TASTING SALT:G:pkt:180,CHICKEN POWDER:G:pkt:598,RED BREAD CRUMB:G:kg:95,MOZZARELLA CHEESE:G:pkt:716,DARK SOYA:G:pcs:280,FRENCH FRIES:G:kg:422,YELLOW MUSTARD:G:kg:1389,CHICKEN WINGS:M:kg:250,ONION:V:kg:68,INDIAN ONION:V:kg:60,GARLIC:V:kg:180,CUCUMBER:V:kg:65,CARROT:V:kg:89,TOMATO:V:kg:116,CAPSICUM:V:kg:209,LETTUCE:V:pcs:20,NAGA CHILLI:V:pcs:9,RED CAPCICUM:V:pcs:79,LEMON:V:pcs:14,CABBAGE:V:pcs:96,BURGER BUN:B:pcs:34,MINI BUN:B:pcs:9,BROWN BREAD:B:pcs:125,BEEF KEEMA:M:kg:902,CHICKEN KEEMA:M:kg:405,WHOLE CHICKEN:M:pcs:34,BONELESS THIGH:M:kg:403,PASTEURIZED MILK:R:pkt:107,BEEF SALAMI:M:pkt:1700,BEEF BACON:M:pkt:311,CHICKEN PEP:M:pkt:196,CHICKEN RASHER:M:pkt:204,MUSHROOM:G:can:743,A4 PAPER:O:pcs:2,SUGAR:G:kg:110,BROWN SUGAR:G:kg:587,CHINIGURA RICE:G:kg:230,BUTTER:G:pcs:363,PAPRIKA:G:kg:688,CHAT MASALA:G:pkt:140,BASIL:V:kg:1248,POWDER MILK:G:kg:700,NUR CHILLI:G:pcs:780,KNIFE:O:pcs:540,SAN PATHOR:O:pcs:400,SHOWER CAP:O:pcs:173,STAPLER PIN:O:pcs:20,PAPER NAPKIN:O:pcs:60,HAND TOWEL:O:pcs:72,FORK:O:pcs:2,SOUR CURD:G:pcs:119,BEEF PEP:M:pkt:290,FLOUR:G:kg:77,WHITE SESAME SEEDS:G:kg:280,PEACH FRUIT MIX:R:bottle:2733,STRAWBERRY FRUIT MIX:R:bottle:2867,FERRERO CHOCOLATE:R:pcs:236,TIPCO ORANGE:R:pcs:500,HERSHEY CHOCOLATE:R:bottle:537,OREO COOKIE:R:pcs:298,GRATED CHEESE:G:kg:3100,MOZZARELLA BALL:G:pkt:680,GHERKINS:G:pcs:252,CINNAMON STICK:G:pcs:680,BAY LEAF:G:kg:304,TOMATO PUREE:G:can:139,CUMIN POWDER:G:kg:1480,SALT:G:kg:40,GARBAGE POLY:O:kg:195,WHEEL POWDER:O:pcs:150,GLOVES:O:pcs:48,ROLL POLY:O:pcs:100,STEEL MAJUNI:O:pcs:101,GREEN PAD:O:pcs:93,PLASTIC BOX:O:pcs:250,GREEN CAPCICUM:V:pcs:240,SLICE CHEESE:G:pcs:1606,THAIME 500:G:pkt:620,SOYA SAUCE:G:kg:278,MUSTARD SAUCE:G:kg:1580,WATER (MUM):R:bottle:260,RIN LIQUID:O:pcs:200,MOB FITA:O:pcs:103,TOILET TISSUE:O:pcs:250,AIR FRESHENER:O:pcs:240,HAND WASH:O:pcs:550,PARMESAN CHEESE:G:kg:0,NUGGET:M:pcs:0,BEST MAYONNAISE:G:pcs:0,GARLIC SAUCE:G:kg:0";
// prettier-ignore
let MENU="Sides=French Fries (large):199:105|French Fries (Regular):179:95|parmesan fries (large):279:120|parmesan fries (Regular):239:115|Onion Rings (large):299:105|onion Rings (Regular):239:80|Coleslaw:169:100|Mac'n cheese:379:175|Cheese nuggets 6 pcs:429:195|cheese nuggets 4 pcs:369:152|Yellow Rice:159:76|Lemon rice:169:86;Loaded Fries=Honey mustard loaded fries:409:210|Garlic Loaded Fries:399:190|Cocktail loaded fries:409:200|Mac'n cheese Loaded Fries:499:245;Fried Chicken=Honey fire chicken 2pcs:359:165|Honey fire chicken 4 pcs:699:295|Honey fire chicken 8pcs:1349:580|Soya chicken 2pcs:359:170|Soya chicken 4 pcs:689:305|Soya chicken 8 pcs:1339:600|parmesan chicken 2pcs:379:175|parmesan chicken 4 pcs:729:315|parmesan chicken 8 pcs:1379:620|Naga chicken 2pcs:359:160|Naga chicken 4 pcs:699:290|Naga chicken 8 pcs:1339:570|Herbs N Spices chicken 2pcs:359:160|Herbs N Spices chicken 4 pcs:699:280|Herbs N Spices chicken 8 pcs:1339:550|Zesty lemon chicken 2pcs:349:160|Zesty lemon chicken 4 pcs:669:280|Zesty lemon chicken 8 pcs:1269:550|Original fried 2pcs:329:160|Original fried 4pcs:599:270|Original fried 8 pcs:1189:530;Chicken Wings=Original wings 6 pcs:299:120|original wings 8 pcs:369:150|parmesan wings 6 pcs:359:150|parmesan wings 8 pcs:439:180|Naga wings 6 pcs:359:130|Naga wings 8 pcs:429:160|Zesty lemon wings 6 pcs:349:130|Zesty lemon wings 8 pcs:419:160|Soya wings 6 pcs:359:140|Soya wings 8 pcs:419:150|Honey Fire wings 6 pcs:359:140|Honey Fire wings 8 pcs:429:170|Herbs N spices wings 6 pcs:359:130|Herbs N spices wings 8 pcs:429:155;Chicken Dippers=Naga Dippers:499:200|parmesan Dippers:529:215|Lemon Dippers:499:200|Original Dippers:499:190|All in one Dippers:999:435|Herbs N spices Dippers:499:200|Soya Dippers:499:210|Honey Fire Dippers:519:215;Specials=Smash N Melt:849:415|Ultimate Smashed:777:429|Smashed Beef Sandwich (Single):459:230|Smashed Beef Sandwich (Double):666:359|Smashed Bites:629:300|Smash N' Inject:849:420|Smash N Jam (Single):559:250|Smash N Jam (Double):749:400|Shrimp OG (Single):659:270|Shrimp OG (Double):799:420;Beef Burger=Hellfire Beef (single):469:250|Hellfire Beef (Double):679:370|Mustard Drizzled Beef (single):479:250|Mustard Drizzled Beef (Double):699:350|All American BBQ Beef (single):489:260|All American BBQ Beef(Double):699:380|Classic Beef cheese (single):399:230|classic Beef cheese (Double):579:340|Jalapeno Blazed Beef (single):439:260|Jalapeno Blazed Beef (Double):659:360|Signature smashed Beef (Single):459:260|signature smashed Beef (Double):669:370|Cocktail Beef (Single):429:229|Cocktail Beef (Double):649:340;Chicken Burger=Cocktail Grilled Chicken:379:200|Cocktail Chicken (single):389:172|Cocktail Chicken (Double):569:250|All American BBQ Grilled Chicken:399:223|All American Chicken (Single):409:212|All American Chicken (Double):579:274|Mustard Drizzled Chicken (single):389:212|Mustard Drizzled Chicken (Double):559:274|Hellfire chicken (single):389:212|Hellfire Chicken (Double):569:287|Jalapeno Chicken (Single):399:189|Jalapeno Chicken (Double):539:251|Classic Cheese chicken(single):369:189|Classic Cheese chicken(Double):499:234|signature smashed chicken(single):419:212|signature smashed chicken(Double):589:287;Crispy Chicken Burger=Soya chicken Burger:399:181|Honey Fire Burger:419:186|Herbs N Spices Burger:399:186|Crispy Chicken Burger:379:185;All Rice Item=smoky Rice Bowl:409:215|crisp Rice bowl:359:160|Fusion rice bowl:419:200;Dips=Jalapeno sauce:49:20|Garlic mayo:49:18|Honey mustard:49:19|Hot sauce:49:21|Chilli sauce:29:9|Cocktail sauce:49:18|Cheese sauce:99:40|Signature Sauce:59:20;Monster Burgers=The Monster:1099:600|Mustard Drizzled Monster:1099:600|Jalapeno Blazed Monster:1099:600|BBQ Baconator Monster:1099:600|Angry Monster:1099:600;Drinks Item=Peach iced Tea:359:177|Butterscotch:449:201|Salted caramel oreo:489:260|Ferrero-Rocher:469:220|Frosty Strawberry:349:0|Orange Mojito:389:185|Strawberry Mojito:379:0|Mint Mojito:299:0|Red Rush:339:138|Peach Lemonade:359:152|Kiwi Madness:379:158|Blue Fizz:299:132;Soft Drinks=coke:90:34|sprite:90:34|Fanta:90:34|Cocktail:90:34|water:20:11;Dessert=brownie with ice cream:299:165|brownie:199:140";
// prettier-ignore
let SALES="Gulshan - Dine In:1782670:2192845,Dhanmondi - Dine In:1741539:2185054,Gulshan Foodpanda:3333977:2719058,Dhanmondi Foodpanda:2736160:2238811,Bashundhara:732817:750159,Mirpur:1185278:1179095,Uttara:1143221:1109593,Bailey Road:1269507:1206702";
// prettier-ignore
let VEND="ASHIK ENTERPRISE:1606079,CP:0,GERMAN BUTCHER:0,BONTON FOODS LTD:0,HOLO PRESS:0,SHAMS PLASTIC:0,SABIHA STORE:304516,NOMAN CHICKEN:305265,SHAHEEN FOODS LTD:0,MEEM INTERNATIONAL:0,BASHUNDHARA TISSUE:83522,QUEENS:0,VEGETABLE:39110,HS CORPORATION:0,CATCHER:0,MONIN:0";
// prettier-ignore
let STAFF="Gulshan|Front Staff|Badhon 17000,Hamim 16000,Parvez 22000,Niloy 18000,Dip 19000,Jony 17000,Robiul 14000,Romin 13000,Topu 9000/Gulshan|Chicken side|Zahid 30000,Moin 25000,Towhid 15000,Abu-Bakkar 16000,Iqbal 14000,Rajib 13000,Hridoy 12000,Faizul 9000,Dipu 9000/Gulshan|Burger side|Kobir 30000,Micky 14000,Naim 13000,Shamim 13000,Ayon 11000,Salman 9000,Sahi 12000,Najim 11000/Gulshan|Pickup side|Emon 9000,Sifat 9000,Zakariya 9000,Selim 9000/Gulshan|Steward|Muhin 9000,Sohel 9000,Jishan 9000,Shakib 9000,Mamun 9000,Baburchi 16000/Bashundhara|General|Joy 19000,Sagor 15000,Sorowar 10000,Ashis 11000,Md.Rabbi 9000/Mirpur|General|Shofiq 17000,Ontor 12000,Kawsar 9000,Romjan 13000,Arafat 9000,Limon 9000/Uttara|General|Shawon 13000,Sulaiman 12000,Mahfuz 10000,Naim 10000,Nihad 9000,Punjo 9000/Bailey Road|General|Ferdous 12000,Siam 11000,Shakil 18000,Hasib 9000,Raj 9000,Omit 9000,Mohammad 9000,Abu Bakkar 9000";
function seed() {
  const C = { G: "GROCERY", M: "MEAT", V: "VEGGIES", B: "BAKERY", R: "BAR", O: "OTHERS" },
    s = {
      sales: { "2026-09": {} },
      items: [],
      rc: [],
      dp: [],
      vd: [],
      py: [],
      st: [],
      pr: {},
      units: [],
      br: ["Gulshan", "Dhanmondi", "Bashundhara", "Mirpur", "Uttara", "Bailey Road"],
      nid: 1,
      tr: [],
      cs: [],
      co: {},
    };
  ITEMS.split(",").forEach((x) => {
    const [a, c, u, p] = x.split(":");
    s.items.push({ n: a, c: C[c], u, p: +p });
  });
  SALES.split(",").forEach((x) => {
    const [a, b, c] = x.split(":");
    s.units.push(a);
    s.sales["2026-09"][a] = [+b, +c];
  });
  VEND.split(",").forEach((x) => {
    const [a, b] = x.split(":");
    s.vd.push({ n: a, o: +b });
  });
  STAFF.split("/").forEach((g) => {
    const [b, sec, l] = g.split("|");
    l.split(",").forEach((p) => {
      const k = p.lastIndexOf(" ");
      s.st.push({ id: s.nid++, br: b, sec, n: p.slice(0, k), b: +p.slice(k + 1) });
    });
  });
  return s;
}
const $ = (s) => document.querySelector(s),
  n = (v) => +v || 0,
  fm = (v) => Math.round(v).toLocaleString("en-US") + " Tk",
  E = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    ),
  sum = (a, f) => a.reduce((t, x) => t + f(x), 0),
  cl = (v) => (v < 0 ? "neg" : "pos"),
  ld = (d) =>
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0"),
  today = () => ld(new Date()),
  g = (id) => document.getElementById(id).value;
const save = () => {
  if (RO) {
    location.reload();
    return;
  }
  if (SRV) {
    pushSrv();
    return;
  }
  try {
    localStorage.setItem("erp", JSON.stringify(S));
  } catch (e) {
    alert("Browser storage is full or blocked. Download a backup now.");
  }
};
const toast = (m) => {
  const t = $("#ts");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(toast.h);
  toast.h = setTimeout(() => t.classList.remove("on"), 2200);
};
function mig() {
  if (!S.menu)
    S.menu = MENU.split(";").flatMap((g) => {
      const [c, l] = g.split("=");
      return l.split("|").map((x) => {
        const [a, p, k] = x.split(":");
        return { c, n: a, p: +p, k: +k };
      });
    });
  S.mid = S.mid || 0;
  S.wa = S.wa || [];
  S.oh = S.oh || [];
  S.adj = S.adj || {};
  [S.rv || [], S.wa, S.oh].forEach((a) =>
    a.forEach((x) => {
      x.id = String(x.id).replace(/[^A-Za-z0-9_-]/g, "_");
    }),
  );
  S.menu.forEach((m) => {
    if (m.id == null) m.id = ++S.mid;
  });
  fillPt();
  S.ds = S.ds || {};
  S.fpPay = S.fpPay || {};
  S.cashPnl = S.cashPnl || {};
  S.rv = S.rv || [];
  S.cx = S.cx || [];
  S.ci = S.ci || [];
  S.tr = S.tr || [];
  S.cs = S.cs || [];
  S.co = S.co || {};
  S.ex = S.ex || {};
  S.ec = S.ec || [
    "Rent",
    "Electricity bill",
    "Gas bill",
    "Water bill",
    "Internet",
    "Staff food",
    "Other",
  ];
  if (S.fp == null) S.fp = 35;
  S.al = S.al || {};
  const ren = {
    Bashundhara: "Bashundhara Foodpanda",
    Mirpur: "Mirpur Foodpanda",
    Uttara: "Uttara Foodpanda",
    "Bailey Road": "Bailey Road Foodpanda",
  };
  S.units = S.units.map((u) => ren[u] || u);
  Object.values(S.sales).forEach((mo) =>
    Object.keys(ren).forEach((k) => {
      if (mo[k]) {
        mo[ren[k]] = mo[k];
        delete mo[k];
      }
    }),
  );
  [
    "Gulshan - Dine In",
    "Dhanmondi - Dine In",
    "Gulshan Foodpanda",
    "Dhanmondi Foodpanda",
    "Bashundhara Foodpanda",
    "Mirpur Foodpanda",
    "Uttara Foodpanda",
    "Bailey Road Foodpanda",
  ].forEach((u) => {
    if (!S.units.includes(u)) S.units.push(u);
  });
  if (S.is) {
    Object.entries(S.is).forEach(([m, us]) =>
      Object.entries(us).forEach(([u, its]) => {
        const uu = ren[u] || u,
          day = (S.ds[m + "-01"] = S.ds[m + "-01"] || {}),
          t = (day[uu] = day[uu] || {});
        Object.entries(its).forEach(([nm, v]) => {
          const it = S.menu.find((x) => x.n == nm);
          if (it) t[it.id] = v;
        });
      }),
    );
    delete S.is;
  }
}
const live = () => S.menu.filter((m) => !m.del);
let MI = new Map();
const mi = (id) => MI.get(+id) || { n: "(removed item)", c: "(removed)", p: 0, k: 0 };
const ml = (m) => {
  const d = new Date(m + "-01T00:00:00");
  return isNaN(d) ? m : d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
};
const FPU = (u) => /foodpanda/i.test(u),
  ub = (u) =>
    S.br
      .slice()
      .sort((a, b) => b.length - a.length)
      .find((b) => u.startsWith(b)) || "";
const tv = (x) => (x.t != null ? x.t : x.q * x.p),
  dq = (x) => n(x.q);
const stockAt = (it, d) =>
    sum(
      S.rc.filter((x) => x.i == it.n && x.d <= d),
      (x) => x.q,
    ) -
    sum(
      S.dp.filter((x) => x.i == it.n && x.d <= d),
      dq,
    ) -
    sum(
      S.wa.filter((x) => x.ing && x.i == it.n && x.d <= d),
      (x) => n(x.q),
    ),
  stock = (it) => stockAt(it, "9999-12-31");
const vs = (v) => {
  const r = sum(
      S.rc.filter((x) => x.v == v.n),
      tv,
    ),
    p = sum(
      S.py.filter((x) => x.v == v.n),
      (x) => x.a,
    );
  return { r, p, d: v.o + r - p };
};
let tab = 0,
  M = today().slice(0, 7),
  SB = "Gulshan",
  DD = today(),
  DB = "Gulshan",
  q = "";
const rec = (id) => Object.assign({ d: 30, o: 0, f: 0, a: 0 }, (S.pr[M] || {})[id]),
  act = (s) => (!s.j || M >= s.j) && (!s.x || M < s.x);
const bas = (s) => {
    let v = s.b;
    const h = s.h || {};
    Object.keys(h)
      .sort()
      .forEach((k) => {
        if (k <= M) v = h[k];
      });
    return v;
  },
  net = (s) => {
    const r = rec(s.id);
    return Math.round((bas(s) * r.d) / 30) - r.f - r.a;
  };
const salB = (b) =>
    sum(
      S.st.filter((s) => s.br == b && act(s)),
      net,
    ),
  gx = (b, c) => n(((S.ex[M] || {})[b] || {})[c]),
  exb = (b) => sum(S.ec, (c) => gx(b, c));
const mon = () =>
  `<label>Month<span class=mstep><button type=button class="b2 vc" aria-label="Previous month" onclick="mstep(-1)">‹</button><input class=vc type=month value="${M}" onchange="M=this.value||M;r()"><button type=button class="b2 vc" aria-label="Next month" onclick="mstep(1)">›</button></span></label>`;
const mstep = (d) => {
  const [y, m] = M.split("-").map(Number),
    t = new Date(y, m - 1 + d, 1);
  M = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0");
  r();
};
const opts = (a, sel) =>
  a.map((x) => `<option${x == sel ? " selected" : ""}>${E(x)}</option>`).join("");
function agg(fr, to, u) {
  const A = {};
  Object.keys(S.ds).forEach((d) => {
    if (d < fr || d > to) return;
    const day = S.ds[d];
    (u ? [u] : Object.keys(day)).forEach((un) => {
      const it = day[un];
      if (!it) return;
      for (const id in it) {
        const v = it[id],
          a = (A[id] = A[id] || { q: 0, s: 0, c: 0 });
        a.q += v[0];
        a.s += v[0] * v[1];
        a.c += v[0] * v[2];
      }
    });
  });
  return A;
}
const DINEONLY = ["Gulshan", "Dhanmondi"];
/* Dine In only: service charge is added to sales (the owners keep it); VAT is NOT counted (it is paid to the government); complimentary/gift and discount are deducted. Entered once per month per Dine In branch. */
const ADJF = ["cash", "mc", "vs", "ax", "bk", "vat", "sc", "dc", "cg", "ar"],
  PAYF = ["cash", "mc", "vs", "ax", "bk"],
  feeOf = (a) => Math.round(0.02 * (n(a.mc) + n(a.vs) + n(a.ax) + n(a.bk)));
const adjOf = (m, u) =>
  Object.assign(Object.fromEntries(ADJF.map((f) => [f, 0])), ((S.adj || {})[m] || {})[u]);
const adjNet = (m, u) => {
  if (FPU(u)) return 0;
  const a = adjOf(m, u);
  return n(a.sc) + n(a.vat) - n(a.cg) - n(a.dc);
};
const setAdj = (f, v) => {
  const m = M,
    u = SC;
  if (!u || FPU(u)) return;
  S.adj = S.adj || {};
  ((S.adj[m] = S.adj[m] || {})[u] = S.adj[m][u] || {})[f] = Math.max(0, n(v));
  save();
  r();
};
const cashPurposeTotals = () => {
  const included = {},
    excluded = {};
  const add = (branch, purpose, amount) => {
    const target = S.cashPnl[purpose] === false ? excluded : included;
    target[branch] = (target[branch] || 0) + n(amount);
  };
  S.cx
    .filter((x) => String(x.d || "").startsWith(M) && S.br.includes(x.k))
    .forEach((x) => add(x.k, x.p || "Unspecified", x.a));
  S.tr
    .filter((x) => String(x.d || "").startsWith(M))
    .forEach((x) => add(x.k || "Gulshan", x.p || "Transportation", x.a));
  return { included, excluded, totalExcluded: sum(Object.values(excluded), (v) => v) };
};
const wstM = () => S.wa.filter((x) => x.ing && String(x.d || "").startsWith(M)),
  ohM = () => S.oh.filter((x) => String(x.d || "").startsWith(M));
const wasteB = (b) =>
    sum(
      wstM().filter((x) => x.b == b),
      (x) => n(x.a),
    ),
  ohB = (b) =>
    sum(
      ohM().filter((x) => x.b == b),
      (x) => n(x.a),
    );
function calc() {
  const us = S.units.map((u) => {
    const A = Object.values(agg(M + "-01", M + "-31", u)),
      m = (S.sales[M] || {})[u] || [0, 0],
      isale = sum(A, (x) => x.s),
      base = m[0] > 0 ? m[0] : isale,
      adj = adjNet(M, u);
    return { u, b: ub(u), m, isale, base, adj, food: sum(A, (x) => x.c), sale: base + adj };
  });
  const cash = cashPurposeTotals(),
    cashByBranch = cash.included;
  us.forEach((x) => {
    const dn = DINEONLY.includes(x.b),
      fp = FPU(x.u),
      a = adjOf(M, x.u),
      own = dn ? !fp : true;
    x.dn = dn;
    x.fp = fp;
    x.cloud = !dn;
    x.sal = own ? salB(x.b) : 0;
    x.oh = own ? exb(x.b) : 0;
    x.cash = (dn ? !fp : fp) ? cashByBranch[x.b] || 0 : 0;
    x.fee = fp ? 0 : feeOf(a);
    x.sc = fp ? 0 : n(a.sc);
    x.vat = fp ? 0 : n(a.vat);
    x.fsale = fp ? x.sale : x.sale - x.sc - x.vat;
    x.recv = fp ? null : sum(PAYF, (f) => n(a[f]));
    x.wst = own ? wasteB(x.b) : 0;
    x.oth = own ? ohB(x.b) : 0;
    x.pay = fp ? ((S.fpPay[M] || {})[x.u] ?? null) : x.recv > 0 ? x.recv : x.sale;
    x.pending = fp && (x.pay === null || x.pay === undefined || x.pay === "");
    const gr = fp ? ((S.fpGross || {})[M] || {})[x.u] : null;
    x.gross = gr === null || gr === undefined || gr === "" ? null : n(gr);
    x.oi = fp && x.gross !== null ? x.gross - x.sale : null;
    x.pfee = fp && x.gross !== null && !x.pending ? x.gross - n(x.pay) : null;
    x.com = fp && !x.pending ? x.sale - n(x.pay) : 0;
    x.comPct = fp && !x.pending && x.sale ? (x.com / x.sale) * 100 : 0;
    x.fpPct = fp && !x.pending ? (x.gross > 0 ? (x.pfee / x.gross) * 100 : x.comPct) : 0;
    x.exp = x.food + x.sal + x.oh + x.cash + x.fee + x.wst + x.oth;
    x.pf = x.pending ? null : n(x.pay) - x.exp;
    x.pct = x.pending || !n(x.pay) ? null : (x.pf / n(x.pay)) * 100;
  });
  us.cashMeta = cash;
  return us;
}
function savePay(u, v) {
  if (role !== "admin") return;
  v = String(v == null ? "" : v).trim();
  if (v !== "" && (!isFinite(+v) || +v < 0)) {
    toast("Enter a valid paycheck amount");
    return r();
  }
  S.fpPay = S.fpPay || {};
  S.fpPay[M] = S.fpPay[M] || {};
  S.fpPay[M][u] = v === "" ? null : +v;
  save();
  toast(v === "" ? "Paycheck cleared" : "Paycheck saved");
  r();
}
const payCell = (x) =>
  role === "admin"
    ? `<input class=pay-in type=number min=0 step=any data-u="${E(x.u)}" value="${x.pending ? "" : n(x.pay)}" placeholder="Enter paycheck" onchange="savePay(this.dataset.u,this.value)">`
    : x.pending
      ? "-"
      : fm(x.pay);
function saveGross(u, v) {
  if (role !== "admin") return;
  v = String(v == null ? "" : v).trim();
  if (v !== "" && (!isFinite(+v) || +v < 0)) {
    toast("Enter a valid gross sale amount");
    return r();
  }
  S.fpGross = S.fpGross || {};
  S.fpGross[M] = S.fpGross[M] || {};
  S.fpGross[M][u] = v === "" ? null : +v;
  save();
  toast(v === "" ? "Gross sale cleared" : "Gross sale saved");
  r();
}
const grossCell = (x) =>
  role === "admin"
    ? `<input class=pay-in type=number min=0 step=any data-u="${E(x.u)}" value="${x.gross === null ? "" : n(x.gross)}" placeholder="Enter gross sale" onchange="saveGross(this.dataset.u,this.value)">`
    : x.gross === null
      ? "-"
      : fm(x.gross);
function fpPayCard() {
  const L = calc().filter((x) => x.fp),
    T = L.filter((x) => !x.pending),
    G = T.filter((x) => x.gross !== null),
    ts = sum(T, (x) => x.sale),
    tc = sum(T, (x) => x.com),
    tg = sum(G, (x) => x.gross),
    to = sum(G, (x) => x.oi),
    tp = sum(G, (x) => x.pfee);
  const rows = L.map((x) => {
    const bad =
      !x.pending && (n(x.pay) < 0 || n(x.pay) > x.sale || (x.gross !== null && x.gross < x.sale));
    return `<tr><td><b>${E(x.u)}</b></td><td class=r>${fm(x.sale)}</td><td class=r>${grossCell(x)}</td><td class=r>${x.oi === null ? "-" : fm(x.oi)}</td><td class=r>${payCell(x)}</td><td class=r>${x.pending ? "-" : fm(x.com)}</td><td class=r>${x.pending || x.pfee === null ? "-" : fm(x.pfee)}</td><td class=r>${x.pending ? "-" : x.fpPct.toFixed(1) + "%"}</td><td>${x.pending ? "<span class=pill>Pending</span>" : bad ? '<span class="pill bad">Check amount</span>' : '<span class="pill okp">Entered</span>'}</td></tr>`;
  }).join("");
  return `<div class=card><h3>Foodpanda gross sale and paychecks · ${ml(M)}</h3><table><tr><th>Branch</th><th class=r>Food sale</th><th class=r>Gross sale (Tk)</th><th class=r>Other income</th><th class=r>Paycheck received (Tk)</th><th class=r>Commission</th><th class=r>Platform fee</th><th class=r>Fee %</th><th>Status</th></tr>${rows || "<tr><td colspan=9 class=empty>No Foodpanda branches yet.</td></tr>"}<tfoot><tr><td>Total · entered</td><td class=r>${fm(ts)}</td><td class=r>${fm(tg)}</td><td class=r>${fm(to)}</td><td class=r>${fm(sum(T, (x) => n(x.pay)))}</td><td class=r>${fm(tc)}</td><td class=r>${fm(tp)}</td><td class=r>${tg ? ((tp / tg) * 100).toFixed(1) + "%" : ts ? ((tc / ts) * 100).toFixed(1) + "%" : "-"}</td><td></td></tr></tfoot></table></div>`;
}
function payPending(c) {
  return c.filter((x) => FPU(x.u) && x.pending).length;
}
/* ---------- Dashboard ---------- */
let CPR = [];
const cpt = (i, v) => {
  const pu = CPR[i];
  if (pu == null) return;
  S.cashPnl[pu] = !!v;
  save();
  r();
};
let DV = "ov";
function dash() {
  const c = calc(),
    due = sum(S.vd, (v) => vs(v).d),
    pay = sum(S.st.filter(act), net),
    inv = sum(S.items, (i) => Math.max(0, stock(i)) * i.p),
    wst = sum(wstM(), (x) => n(x.a)),
    oth = sum(ohM(), (x) => n(x.a)),
    V = (L) => L.filter((x) => !x.pending),
    T = (L) => {
      const v = V(L);
      return {
        s: sum(v, (x) => x.fsale),
        g: sum(v, (x) => n(x.pay)),
        k: sum(v, (x) => (x.fp ? x.com : 0)),
        e: sum(v, (x) => x.exp),
        p: sum(v, (x) => x.pf),
      };
    },
    pc = (p, r) => (r ? `<sup class=pct>${((p / r) * 100).toFixed(1)}%</sup>` : ""),
    nm = (x) => E(x.cloud ? x.b || x.u : x.u.replace(" - Dine In", " Dine In")),
    rowU = (x) => {
      const p = x.pending;
      return `<tr><td><span class=pnl-name>${nm(x)}</span>${x.fp && !p ? `<span class=commission-tag>${x.fpPct.toFixed(1)}%</span>` : ""}</td><td class=r>${fm(x.fsale)}</td><td class=r>${x.fp ? payCell(x) : fm(x.pay)}</td><td class=r>${x.fp && !p ? fm(x.com) : "-"}</td><td class=r>${p ? "-" : fm(x.exp)}</td><td class="r ${p ? "" : cl(x.pf)}">${p ? "-" : `<b>${fm(x.pf)}</b>${pc(x.pf, n(x.pay))}`}</td></tr>`;
    },
    rowA = (l, L, k0) => {
      const k = T(L);
      return `<tr class="${k0 || ""}"><td><span class=pnl-name>${l}</span></td><td class=r>${fm(k.s)}</td><td class=r>${fm(k.g)}</td><td class=r>${fm(k.k)}</td><td class=r>${fm(k.e)}</td><td class="r ${cl(k.p)}"><b>${fm(k.p)}</b>${pc(k.p, k.g)}</td></tr>`;
    },
    head =
      "<thead><tr><th>Branch</th><th class=r>Total sale</th><th class=r>Paycheck received</th><th class=r>Foodpanda commission</th><th class=r>Total expense</th><th class=r>Total P&amp;L</th></tr></thead>",
    bdRows = (rows, fee) =>
      `<details class=pnl-bd><summary>Expense breakdown</summary><div class=table-scroll><table class=pnl><thead><tr><th>Branch</th><th class=r>Food cost</th><th class=r>Salary</th><th class=r>Bills &amp; rent</th><th class=r>Cash expenses</th>${fee ? "<th class=r>2% fee</th>" : ""}<th class=r>Ingredient wastage</th><th class=r>On the house</th><th class=r>Total expense</th></tr></thead><tbody>${rows
        .map(([l, L]) => {
          const v = V(L),
            s = (f) => fm(sum(v, (x) => x[f]));
          return `<tr><td>${l}</td><td class=r>${s("food")}</td><td class=r>${s("sal")}</td><td class=r>${s("oh")}</td><td class=r>${s("cash")}</td>${fee ? `<td class=r>${s("fee")}</td>` : ""}<td class=r>${s("wst")}</td><td class=r>${s("oth")}</td><td class=r><b>${s("exp")}</b></td></tr>`;
        })
        .join("")}</tbody></table></div></details>`,
    tiles = (L) => {
      const k = T(L);
      return `<div class="stats pnl-kpis"><div class=stat><span>Total sale</span><b>${fm(k.s)}</b></div><div class=stat><span>Paycheck received</span><b>${fm(k.g)}</b></div><div class=stat><span>Foodpanda commission</span><b>${fm(k.k)}</b></div><div class=stat><span>Total expense</span><b>${fm(k.e)}</b></div><div class=stat><span>Total P&amp;L</span><b class=${cl(k.p)}>${fm(k.p)}${pc(k.p, k.g)}</b></div></div>`;
    },
    card = (t, body, L, bd) =>
      `${tiles(L)}<div class=card><div class=pnl-title><h3>${t}</h3><button class="b2 np" onclick="pr()">Print</button></div><div class=table-scroll><table class=pnl>${head}<tbody>${body}</tbody></table></div>${bd}</div>`,
    dineL = c.filter((x) => x.dn && !x.fp),
    dfpL = c.filter((x) => x.dn && x.fp),
    cloudL = c.filter((x) => x.cloud),
    allDine = c.filter((x) => x.dn),
    ov = card(
      "Overview · " + ml(M),
      rowA("Dine In", dineL) +
        rowA("Dine In Foodpanda", dfpL) +
        rowA("Cloud kitchens", cloudL) +
        rowA("Total", c, "pnl-total"),
      c,
      bdRows(
        [
          ["Dine In", dineL],
          ["Dine In Foodpanda", dfpL],
          ["Cloud kitchens", cloudL],
        ],
        1,
      ),
    ),
    dine = card(
      "Dine In · " + ml(M),
      DINEONLY.map((b) =>
        allDine
          .filter((x) => x.b == b)
          .sort((p, q) => p.fp - q.fp)
          .map(rowU)
          .join(""),
      ).join("") + rowA("Total", allDine, "pnl-total"),
      allDine,
      bdRows(
        allDine.map((x) => [nm(x), [x]]),
        1,
      ),
    ),
    cloud = card(
      "Cloud kitchens · " + ml(M),
      cloudL.map(rowU).join("") + rowA("Total", cloudL, "pnl-total"),
      cloudL,
      bdRows(
        cloudL.map((x) => [nm(x), [x]]),
        0,
      ),
    ),
    purposeRows = [
      ...new Set([
        ...S.cx.filter((x) => String(x.d || "").startsWith(M)).map((x) => x.p || "Unspecified"),
        ...S.tr.filter((x) => String(x.d || "").startsWith(M)).map((x) => x.p || "Transportation"),
      ]),
    ].sort();
  CPR = purposeRows;
  const extra = `<div class="stats pnl-kpis"><div class=stat><span>Payroll</span><b>${fm(pay)}</b></div><div class=stat><span>Vendor outstanding</span><b>${fm(due)}</b></div><div class=stat><span>Inventory value</span><b>${fm(inv)}</b></div><div class=stat><span>Ingredient wastage</span><b class=neg>${fm(wst)}</b></div><div class="stat stat-oh"><span>On the house</span><b>${fm(oth)}</b></div></div>${c.some((x) => x.fp && !x.pending && (n(x.pay) < 0 || n(x.pay) > x.sale)) ? "<p class=warn>Check required: a Foodpanda paycheck is below zero or higher than its recorded sales.</p>" : ""}${role === "admin" ? `<details class=card><summary>Cash expense inclusion</summary><table><tr><th>Cash expense purpose</th><th>Include in P&amp;L</th></tr>${purposeRows.map((p, i) => `<tr><td>${E(p)}</td><td><input type=checkbox ${S.cashPnl[p] === false ? "" : "checked"} onchange="cpt(${i},this.checked)"></td></tr>`).join("") || "<tr><td colspan=2 class=empty>No cash expense purposes recorded this month.</td></tr>"}</table></details><details class="card adm"><summary>Historical months</summary><table><tr><th>Channel</th><th class=r>Sales</th></tr>${c.map((x, i) => `<tr><td>${E(x.u)}</td><td class=r><input type=number value="${x.m[0] || ""}" onchange="ss(${i},0,this.value)"></td></tr>`).join("")}</table><div class=f style="margin-top:12px"><label>Add a channel<input id=nu placeholder="Starts with the branch name"></label><button class=b onclick="addU()">Add channel</button></div></details>` : ""}`;
  return `<div class=f>${mon()}</div><div class="seg np sales-switch">${[
    ["ov", "Overview"],
    ["dine", "Dine In"],
    ["cloud", "Cloud kitchens"],
  ]
    .map(
      ([k, l]) =>
        `<button class="${DV === k ? "b" : "b2"} vc" onclick="DV='${k}';r()">${l}</button>`,
    )
    .join("")}</div>
 ${ALLP ? ov + dine + cloud + extra : DV == "ov" ? ov + extra : DV == "dine" ? dine : cloud}`;
}
const ss = (i, j, v) => {
  const k = S.units[i];
  ((S.sales[M] = S.sales[M] || {})[k] = S.sales[M][k] || [0, 0])[j] = n(v);
  save();
  r();
};
const addU = () => {
  const v = g("nu").trim();
  if (v && !S.units.includes(v)) {
    S.units.push(v);
    save();
    toast("Channel added");
    r();
  }
};
/* ---------- Sales (monthly) ---------- */
let SC = "",
  SG = "",
  SQ = "",
  SS = "o",
  UP = null,
  QM = 3,
  US = "",
  RR = [],
  UM = today().slice(0, 7),
  UU = "",
  SV = "overview";
const SORTS = [
  ["o", "Menu order"],
  ["q-", "Most sold"],
  ["q+", "Least sold"],
  ["s-", "Highest sales value"],
  ["s+", "Lowest sales value"],
  ["p-", "Highest price"],
  ["p+", "Lowest price"],
  ["f-", "Highest profit"],
  ["f+", "Lowest profit"],
  ["n+", "Name A to Z"],
  ["c+", "Category"],
];
const dl = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
const chType = (u) => (FPU(u) ? "foodpanda" : "dinein");
const dailyN = (ch, m) =>
  Object.keys(S.ds).filter(
    (d) => d.startsWith(m) && d != m + "-01" && S.ds[d][ch] && Object.keys(S.ds[d][ch]).length,
  ).length;
const prune = (dk) => {
  const day = S.ds[dk] || {};
  Object.keys(day).forEach((c) => {
    if (!Object.keys(day[c]).length) delete day[c];
  });
  if (!Object.keys(day).length) delete S.ds[dk];
};
const NZ = (s) =>
  s
    .toLowerCase()
    .replace(/([a-z])(\d)/g, "$1 $2")
    .replace(/(\d)([a-z])/g, "$1 $2")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
let RX = null,
  RXn = "";
const rxs = () => {
  const k = live()
    .map((m) => m.n)
    .join("|");
  if (!RX || RXn != k) {
    RXn = k;
    RX = live()
      .map((m) => ({
        n: m.n,
        re: new RegExp(
          "(?:^|[^a-z0-9])" + NZ(m.n).split(" ").join("[^a-z0-9]*") + "(?![a-z0-9])",
          "i",
        ),
        l: NZ(m.n).length,
      }))
      .sort((a, b) => b.l - a.l);
  }
  return RX;
};
const QK = /\b(qty|quantity|qnty|sold|units?|pcs|count)\b/i,
  SK = /\b(sub\s*total|grand\s*total|total|summary|page)\b/i,
  NUM = /\d[\d,]*(?:\.\d+)?/g;
const nums = (t) => (t.match(NUM) || []).map((v) => +v.replace(/,/g, "")),
  isNum = (s) =>
    /^\(?-?\d[\d,]*(\.\d+)?\)?$/.test(
      String(s)
        .trim()
        .replace(/^(tk|bdt)\s*/i, ""),
    ),
  toNum = (s) => +String(s).replace(/[^\d.]/g, "");
function matchItem(text, cells) {
  const key = NZ(text.replace(/[\d.,]+/g, " ")),
    L = live();
  /* 1) alias: only when the whole line is exactly the saved line (never a part of it) */
  const a = Object.entries(S.al).find(
    ([k, v]) => k.length > 3 && key === k && L.some((x) => x.n == v),
  );
  if (a) {
    const d = text.search(/\d/);
    return { n: a[1], end: d < 0 ? text.length : d, exact: 1 };
  }
  let low = text.toLowerCase();
  if (cells) {
    const byN = new Map(L.map((m) => [NZ(m.n), m.n])),
      cats = new Set(L.map((m) => NZ(m.c))),
      sp = [];
    let off = 0;
    for (const c of cells) {
      const t = String(c.s).trim();
      if (!t) continue;
      const at = text.indexOf(t, off),
        st = at < 0 ? off : at;
      off = st + t.length;
      if (isNum(t)) continue;
      const z = NZ(t),
        nm = byN.get(z);
      /* 2) a cell that is exactly a menu item name wins */
      if (nm) {
        const it = L.find((x) => x.n == nm),
          later = cells
            .slice(cells.indexOf(c) + 1)
            .map((d) => String(d.s).trim())
            .filter((d) => d && !isNum(d))
            .map(NZ)
            .filter((d) => d.length > 3 && !cats.has(d) && d != NZ(it.c));
        if (later.length) return null;
        return { n: nm, end: off, exact: 1 };
      }
      if (cats.has(z)) sp.push([st, off]);
    }
    /* 3) otherwise hide category cells so a category name can never be taken as the item */
    sp.forEach(([x, y]) => {
      low = low.slice(0, x) + " ".repeat(y - x) + low.slice(y);
    });
  }
  for (const x of rxs()) {
    const m = low.match(x.re);
    if (m) return { n: x.n, end: m.index + m[0].length };
  }
  return null;
}
/* Finds the quantity on a line by checking quantity x price = amount, so the column order does not matter. */
function pickQty(ns, price) {
  const ok = (a, b) => Math.abs(a - b) <= Math.max(0.51, b * 0.003);
  let best = null;
  for (let i = 0; i < ns.length; i++)
    for (let k = 0; k < ns.length; k++) {
      if (i == k || ns[i] <= 0) continue;
      for (let j = 0; j < ns.length; j++) {
        if (j == i || j == k || ns[j] <= 0) continue;
        if (ok(ns[i] * ns[j], ns[k])) {
          const d = Math.abs(ns[j] - price);
          if (!best || d < best.d) best = { q: ns[i], d };
        }
      }
    }
  if (best) return best.q;
  if (price > 0)
    for (let i = 0; i < ns.length; i++)
      for (let k = 0; k < ns.length; k++)
        if (i != k && ns[i] > 0 && ok(ns[i] * price, ns[k])) return ns[i];
  return 0;
}
function parseRows(rows) {
  const R = {},
    U = [];
  let h = null;
  const auto = QM == 3;
  const add = (n0, q, src, how, warn) => {
    const a = (R[n0] = R[n0] || { n: n0, q: 0, src: [], how, warn: 0, c: 0 });
    a.q += q;
    a.c++;
    if (a.src.length < 2) a.src.push(src);
    a.warn = a.warn || warn;
    if (a.how != how) a.how = "mixed";
  };
  for (const row of rows) {
    const all = row.cells,
      txt = all
        .filter((c) => String(c.s).trim())
        .map((c) => c.s.trim())
        .join("  ");
    if (!txt) continue;
    const m = matchItem(txt, all);
    const hk = (c) => !/\d/.test(c.s) && c.s.length < 24,
      hq = ((i) =>
        i >= 0
          ? i
          : all.findIndex(
              (c) => hk(c) && QK.test(c.s) && !/price|rate|amount|total|cost|value/i.test(c.s),
            ))(
        all.findIndex(
          (c) =>
            hk(c) &&
            /\b(qty|quantity|qnty|no\.? of)\b/i.test(c.s) &&
            !/price|rate|amount|cost|value/i.test(c.s),
        ),
      );
    if (!m && hq >= 0 && all.filter((c) => c.s.trim()).length >= 2) {
      h = { i: hq, c: all[hq], pdf: !!row.pdf };
      continue;
    }
    const nameT = all
      .filter((c) => !isNum(c.s))
      .map((c) => c.s)
      .join(" ");
    if (!m && SK.test(nameT)) continue;
    const ns = m ? nums(txt.slice(m.end)) : nums(txt),
      mm = m ? live().find((x) => x.n == m.n) : null;
    let q = 0,
      how = "",
      warn = 0;
    if (auto && h && ns.length) {
      let best = null,
        bd = 1e9;
      all.forEach((c, i) => {
        if (!isNum(c.s)) return;
        const d = row.pdf
          ? Math.min(
              Math.abs(c.x - h.c.x),
              Math.abs(c.r - h.c.r),
              Math.abs((c.x + c.r) / 2 - (h.c.x + h.c.r) / 2),
            )
          : Math.abs(i - h.i);
        if (d < bd) {
          bd = d;
          best = c;
        }
      });
      if (best && bd < (row.pdf ? 40 : 0.5)) {
        q = toNum(best.s);
        how = "column";
      }
    }
    if (!q && m && ns.length) {
      if (auto) {
        q = pickQty(ns, mm ? mm.p : 0);
        how = "verified";
      }
      if (!q) {
        q = auto ? ns[0] : QM == 2 ? ns[ns.length - 1] : ns[Math.min(QM, ns.length - 1)];
        how = auto ? "guess" : "manual";
        if (auto && ns.length > 1) warn = 1;
      }
    }
    let gapw = 0;
    if (m && !m.exact) {
      const gap = txt
        .slice(m.end)
        .split(/\d/)[0]
        .replace(/[^a-z]/gi, "");
      if (gap && NZ(gap) != NZ(mm ? mm.c : "")) gapw = 1;
    }
    if (m && q > 0 && !gapw) add(m.n, q, txt, how, warn);
    else if (/[a-z]{3}/i.test(txt) && /\d/.test(txt))
      U.push({
        l: txt,
        key: NZ(txt.replace(/[\d.,]+/g, " ")),
        q: q || ns[0] || 0,
        it: gapw ? "" : m ? m.n : "",
        sug: m ? m.n : "",
      });
  }
  return { rows: Object.values(R), un: U.slice(0, 60), hdr: h ? h.c.s.trim() : "" };
}
const splitCsv = (l, d) => {
  const c = [];
  let t = "",
    qt = 0;
  for (let i = 0; i < l.length; i++) {
    const ch = l[i];
    if (ch == '"') {
      if (qt && l[i + 1] == '"') {
        t += '"';
        i++;
      } else qt = !qt;
    } else if (ch == d && !qt) {
      c.push(t);
      t = "";
    } else t += ch;
  }
  c.push(t);
  return c;
};
const csvRow = (l) => {
  const d = l.includes("\t")
    ? "\t"
    : (l.match(/;/g) || []).length > (l.match(/,/g) || []).length
      ? ";"
      : ",";
  return { cells: splitCsv(l, d).map((s, i) => ({ s: s.trim(), x: i, r: i })) };
};
const loadPdf = () =>
  window.pdfjsLib
    ? Promise.resolve()
    : new Promise((ok, no) => {
        const s = document.createElement("script");
        s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
        s.onload = () => {
          pdfjsLib.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          ok();
        };
        s.onerror = () => no(new Error("the PDF reader could not load"));
        document.head.appendChild(s);
      });
async function pdfRows(f) {
  const d = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise,
    out = [];
  for (let p = 1; p <= d.numPages; p++) {
    const c = await (await d.getPage(p)).getTextContent(),
      its = c.items
        .filter((t) => t.str.trim())
        .map((t) => ({
          s: t.str.trim(),
          x: t.transform[4],
          r: t.transform[4] + t.width,
          y: t.transform[5],
        })),
      rows = [];
    its
      .sort((a, b) => b.y - a.y || a.x - b.x)
      .forEach((t) => {
        const g = rows.find((g) => Math.abs(g.y - t.y) <= 3);
        if (g) g.t.push(t);
        else rows.push({ y: t.y, t: [t] });
      });
    rows
      .sort((a, b) => b.y - a.y)
      .forEach((g) => {
        const cells = [];
        g.t
          .sort((a, b) => a.x - b.x)
          .forEach((t) => {
            const l = cells[cells.length - 1];
            if (l && t.x - l.r < 4 && !isNum(l.s) && !isNum(t.s)) {
              l.s += " " + t.s;
              l.r = t.r;
            } else cells.push({ ...t });
          });
        out.push({ pdf: 1, cells });
      });
  }
  return out;
}
const loadXlsx = () =>
  window.XLSX
    ? Promise.resolve()
    : new Promise((ok, no) => {
        const s = document.createElement("script");
        s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
        s.onload = ok;
        s.onerror = () => no(new Error("the Excel reader could not load"));
        document.head.appendChild(s);
      });
async function xlsxRows(f) {
  await loadXlsx();
  const wb = XLSX.read(await f.arrayBuffer(), { type: "array" }),
    out = [];
  wb.SheetNames.forEach((sn) => {
    XLSX.utils
      .sheet_to_json(wb.Sheets[sn], { header: 1, raw: false, defval: "" })
      .forEach((r) => out.push({ cells: r.map((v, i) => ({ s: String(v).trim(), x: i, r: i })) }));
  });
  return out;
}
async function rd(fl) {
  const F = [...fl];
  if (!F.length) return;
  US = "Reading file...";
  r();
  let rows = [];
  try {
    for (const f of F) {
      if (/\.pdf$/i.test(f.name)) {
        await loadPdf();
        rows = rows.concat(await pdfRows(f));
      } else if (/\.xlsx?$/i.test(f.name)) {
        rows = rows.concat(await xlsxRows(f));
      } else
        rows = rows.concat(
          (await f.text())
            .replace(/^\uFEFF/, "")
            .split(/\r?\n/)
            .map((l) =>
              /\.txt$/i.test(f.name) ? { cells: [{ s: l.trim(), x: 0, r: 0 }] } : csvRow(l),
            ),
        );
    }
  } catch (e) {
    US =
      "Could not read the file (" +
      e.message +
      "). A PDF needs internet once so the PDF reader can load. Otherwise save the report as CSV and upload that.";
    r();
    return;
  }
  const P = parseRows(rows);
  UP = { name: F.map((f) => f.name).join(", "), rows: P.rows, un: P.un, hdr: P.hdr };
  US = rows.length
    ? rows.length + " lines read."
    : "No readable text found. A scanned image PDF will not work, so use the CSV version.";
  r();
}
function impU(add) {
  if (role !== "admin") return toast("Only Admin can save monthly sales reports.");
  const dk = UM + "-01",
    dates = Object.keys(S.ds || {}).filter((d) => d.startsWith(UM)),
    old = agg(UM + "-01", UM + "-31", UU);
  if (!UP || !UP.rows.length) return toast("No recognised sales rows to save.");
  if (add) {
    if (
      !confirm(
        "Add these quantities to the existing monthly report for " +
          UU +
          " · " +
          ml(UM) +
          "? Existing quantities and values will be retained and the new quantities added.",
      )
    )
      return;
  } else if (
    !confirm(
      "Replace the entire monthly report for " +
        UU +
        " · " +
        ml(UM) +
        "? All existing sales entries for this branch in this month, including older daily entries, will be removed and replaced by this report.",
    )
  )
    return;
  const next = {};
  if (add)
    Object.keys(old).forEach((id) => {
      const a = old[id];
      if (a && n(a.q) > 0) next[id] = [n(a.q), n(a.s) / n(a.q), n(a.c) / n(a.q)];
    });
  const put = (nm, qn) => {
    const m = live().find((x) => x.n == nm),
      q = Math.max(0, n(qn));
    if (!m || !q) return;
    const cur = next[m.id];
    if (cur) {
      const total = cur[0] + q;
      cur[1] = (cur[0] * cur[1] + q * m.p) / total;
      cur[2] = (cur[0] * cur[2] + q * m.k) / total;
      cur[0] = total;
    } else next[m.id] = [q, m.p, m.k];
  };
  UP.rows.forEach((x) => put(x.n, x.q));
  UP.un.forEach((u) => {
    if (live().some((x) => x.n == u.it) && n(u.q) > 0) {
      put(u.it, u.q);
      if (u.key && u.key.length > 3) S.al[u.key] = u.it;
    }
  });
  dates.forEach((d) => {
    if (S.ds[d]) {
      delete S.ds[d][UU];
      prune(d);
    }
  });
  if (Object.keys(next).length) {
    S.ds[dk] = S.ds[dk] || {};
    S.ds[dk][UU] = next;
  }
  UP = null;
  US = "";
  M = UM;
  SC = UU;
  SV = chType(UU);
  save();
  toast(add ? "Monthly sales added" : "Monthly sales replaced");
  r();
}
const addQ = () => {
  if (role !== "admin") return toast("Only Admin can edit monthly sales.");
  const m = live().find((x) => x.n == g("ma").trim()),
    qn = Math.max(0, n(g("mq")));
  if (!m) return alert("Choose an item from the menu list.");
  const dk = UM + "-01",
    A = agg(UM + "-01", UM + "-31", UU),
    cur = {};
  Object.keys(A).forEach((id) => {
    const a = A[id];
    if (a && n(a.q) > 0) cur[id] = [n(a.q), n(a.s) / n(a.q), n(a.c) / n(a.q)];
  });
  if (qn)
    cur[m.id] = [
      qn,
      A[m.id] && A[m.id].q ? A[m.id].s / A[m.id].q : m.p,
      A[m.id] && A[m.id].q ? A[m.id].c / A[m.id].q : m.k,
    ];
  else delete cur[m.id];
  Object.keys(S.ds)
    .filter((d) => d.startsWith(UM))
    .forEach((d) => {
      if (S.ds[d][UU]) {
        delete S.ds[d][UU];
        prune(d);
      }
    });
  if (Object.keys(cur).length) {
    S.ds[dk] = S.ds[dk] || {};
    S.ds[dk][UU] = cur;
  }
  M = UM;
  SC = UU;
  SV = chType(UU);
  save();
  toast("Monthly item updated");
  r();
};
function sq3(i, v) {
  if (role !== "admin") return toast("Only Admin can edit saved sales.");
  const id = RR[i],
    q = Math.max(0, n(v)),
    dk = M + "-01",
    A = agg(dk, M + "-31", SC),
    m = mi(id),
    cur = {};
  Object.keys(A).forEach((k) => {
    const a = A[k];
    if (a && n(a.q) > 0) cur[k] = [n(a.q), n(a.s) / n(a.q), n(a.c) / n(a.q)];
  });
  if (q)
    cur[id] = [
      q,
      A[id] && A[id].q ? A[id].s / A[id].q : m.p,
      A[id] && A[id].q ? A[id].c / A[id].q : m.k,
    ];
  else delete cur[id];
  Object.keys(S.ds)
    .filter((d) => d.startsWith(M))
    .forEach((d) => {
      if (S.ds[d][SC]) {
        delete S.ds[d][SC];
        prune(d);
      }
    });
  if (Object.keys(cur).length) {
    S.ds[dk] = S.ds[dk] || {};
    S.ds[dk][SC] = cur;
  }
  save();
  toast("Monthly quantity saved");
  r();
}
function sp3(i, v) {
  if (role !== "admin") return toast("Only Admin can edit saved sales.");
  const id = RR[i],
    p = Math.max(0, n(v)),
    dk = M + "-01",
    A = agg(dk, M + "-31", SC),
    cur = {};
  Object.keys(A).forEach((k) => {
    const a = A[k];
    if (a && n(a.q) > 0) cur[k] = [n(a.q), n(a.s) / n(a.q), n(a.c) / n(a.q)];
  });
  if (!cur[id]) return toast("Enter a quantity first");
  cur[id][1] = p;
  Object.keys(S.ds)
    .filter((d) => d.startsWith(M))
    .forEach((d) => {
      if (S.ds[d][SC]) {
        delete S.ds[d][SC];
        prune(d);
      }
    });
  S.ds[dk] = S.ds[dk] || {};
  S.ds[dk][SC] = cur;
  save();
  toast("Monthly unit price saved");
  r();
}
const review = () => {
  const rec = agg(UM + "-01", UM + "-31", UU),
    ex = Object.keys(rec).length,
    exq = sum(Object.values(rec), (v) => n(v.q)),
    tot = sum(UP.rows, (x) => n(x.q)),
    flag = UP.rows.filter((x) => x.warn || x.how == "guess").length;
  return `<h3 style="margin-top:14px">Found in ${E(UP.name)}</h3><p class=note>${UP.rows.length} menu items read, total quantity ${tot}. ${UP.hdr ? 'Quantities were taken from the "' + E(UP.hdr) + '" column.' : "Quantities were found by checking quantity x price = amount on each line."}${flag ? " <b>" + flag + " line(s) need a quick check (marked ?).</b>" : ""}</p>
<table><tr><th>Menu item</th><th class=r>Quantity</th><th>Read from</th><th>Check</th><th class=r>Sales at menu price</th><th></th></tr>${
    UP.rows
      .map((x, i) => {
        const m = live().find((y) => y.n == x.n);
        return `<tr><td>${E(x.n)}</td><td class=r><input type=number min=0 step=any value="${x.q}" onchange="UP.rows[${i}].q=n(this.value);r()"></td><td style="white-space:normal;max-width:380px;font-size:12px">${E(x.src.join(" / "))}${x.c > 1 ? " <span class=pill>appears " + x.c + " times, added together</span>" : ""}</td><td>${x.warn || x.how == "guess" ? '<span class="pill bad">? check</span>' : '<span class="pill okp">OK</span>'}</td><td class=r>${fm(n(x.q) * m.p)}</td><td><button class=x onclick="UP.rows.splice(${i},1);r()">✕</button></td></tr>`;
      })
      .join("") || "<tr><td colspan=6 class=empty>No menu items recognised in this file.</td></tr>"
  }<tfoot><tr><td>Total</td><td class=r>${tot}</td><td colspan=2></td><td class=r>${fm(sum(UP.rows, (x) => n(x.q) * live().find((y) => y.n == x.n).p))}</td><td></td></tr></tfoot></table>
${UP.un.length ? `<h3 style="margin-top:14px">Lines not matched (${UP.un.length})</h3><table>${UP.un.map((u, i) => `<tr><td>${E(u.l)}</td><td class=r><input type=number value="${u.q}" onchange="UP.un[${i}].q=n(this.value)"></td><td><input class=w list=mn value="${E(u.it)}" placeholder="${E(u.sug ? "Looks like: " + u.sug : "Menu item")}" onchange="UP.un[${i}].it=this.value.trim()"></td></tr>`).join("")}</table>` : ""}
<p class=note style="margin-top:12px">${ex ? "<b>" + E(UU) + "</b> already has a monthly record for " + ml(UM) + ": " + ex + " items, " + exq + " units." : "No monthly record is saved yet for <b>" + E(UU) + "</b> in " + ml(UM) + "."}</p>
<div class=f><button class=b onclick="impU(1)">Add as additional sales</button><button class=b2 onclick="impU(0)">Save as new sales record</button><button class=b2 onclick="UP=null;r()">Cancel</button></div>
`;
};
const svNav = () =>
  `<div class="seg np sales-switch">${[
    ["overview", "Overview"],
    ["dinein", "Dine In"],
    ["foodpanda", "Foodpanda"],
  ]
    .map(
      ([k, l]) =>
        `<button class="${SV === k ? "b" : "b2"} vc" onclick="SV='${k}';SC='';UP=null;UU='';r()">${l}</button>`,
    )
    .join("")}</div>`;
function salesOv() {
  const ob = {},
    A = (u) => ob[u] || (ob[u] = agg(M + "-01", M + "-31", u)),
    tot = (u) => {
      const a = Object.values(A(u));
      return { q: sum(a, (x) => x.q), s: sum(a, (x) => x.s), c: sum(a, (x) => x.c) };
    };
  const BR = S.br.map((b) => {
      const us = S.units.filter((u) => ub(u) == b),
        di = us.filter((u) => !FPU(u)).map(tot),
        fp = us.filter(FPU).map(tot);
      const dus = us.filter((u) => !FPU(u)),
        ad = dus.map((u) => adjOf(M, u));
      return {
        b,
        fee: sum(ad, feeOf),
        da: sum(dus, (u) => adjNet(M, u)),
        a: Object.fromEntries(ADJF.map((f) => [f, sum(ad, (x) => n(x[f]))])),
        dis: sum(di, (x) => x.s),
        dq: sum(di, (x) => x.q),
        ds: sum(di, (x) => x.s) + sum(dus, (u) => adjNet(M, u)),
        fq: sum(fp, (x) => x.q),
        fs: sum(fp, (x) => x.s),
        c: sum(di.concat(fp), (x) => x.c),
      };
    }),
    GS = sum(BR, (x) => x.ds + x.fs),
    GQ = sum(BR, (x) => x.dq + x.fq),
    GC = sum(BR, (x) => x.c),
    GI = GS - sum(BR, (x) => x.da);
  const IT = live()
      .map((m) => {
        const per = S.br.map((b) =>
          sum(
            S.units.filter((u) => ub(u) == b),
            (u) => (A(u)[m.id] || {}).q || 0,
          ),
        );
        return {
          m,
          per,
          q: sum(S.units, (u) => (A(u)[m.id] || {}).q || 0),
          s: sum(S.units, (u) => (A(u)[m.id] || {}).s || 0),
        };
      })
      .filter((x) => x.q > 0)
      .sort((a, b) => b.s - a.s || a.m.n.localeCompare(b.m.n)),
    pc = (v, t) => (t ? ((v / t) * 100).toFixed(1) + "%" : "-");
  return `${svNav()}<div class=card><div class=f>${mon()}</div><div class=stats style="margin-bottom:0"><div class=stat><span>Total sales · ${ml(M)}</span><b>${fm(GS)}</b></div><div class=stat><span>Items sold</span><b>${GQ}</b></div><div class=stat><span>Item cost</span><b>${fm(GC)}</b></div><div class=stat><span>Gross margin</span><b class=${cl(GS - GC)}>${fm(GS - GC)}${GS ? " · " + (((GS - GC) / GS) * 100).toFixed(0) + "%" : ""}</b></div><div class=stat><span>Best seller</span><b style="white-space:normal;font-size:16px">${IT.length ? E(IT[0].m.n) : "-"}</b></div></div></div>
<div class=card><h3>Branch comparison · ${ml(M)}</h3><table><tr><th>Branch</th><th class=r>Dine In qty</th><th class=r>Dine In sales</th><th class=r>Foodpanda qty</th><th class=r>Foodpanda sales</th><th class=r>Total qty</th><th class=r>Total sales</th><th class=r>Item cost</th><th class=r>Margin</th><th class=r>Share</th></tr>${BR.map((x) => `<tr><td><b>${E(x.b)}</b></td><td class=r>${x.dq}</td><td class=r>${fm(x.ds)}</td><td class=r>${x.fq}</td><td class=r>${fm(x.fs)}</td><td class=r>${x.dq + x.fq}</td><td class=r><b>${fm(x.ds + x.fs)}</b></td><td class=r>${fm(x.c)}</td><td class=r>${pc(x.ds + x.fs - x.c, x.ds + x.fs)}</td><td class=r>${pc(x.ds + x.fs, GS)}</td></tr>`).join("")}<tfoot><tr><td>All branches</td><td class=r>${sum(BR, (x) => x.dq)}</td><td class=r>${fm(sum(BR, (x) => x.ds))}</td><td class=r>${sum(BR, (x) => x.fq)}</td><td class=r>${fm(sum(BR, (x) => x.fs))}</td><td class=r>${GQ}</td><td class=r>${fm(GS)}</td><td class=r>${fm(GC)}</td><td class=r>${pc(GS - GC, GS)}</td><td class=r>${GS ? "100.0%" : "-"}</td></tr></tfoot></table></div>
${fpPayCard()}
<div class=card><h3>Dine In sales · ${ml(M)}</h3><table><tr><th>Branch</th><th class=r>Item sales</th><th class=r>Discount</th><th class=r>Complimentary and gift</th><th class=r>Food sale</th><th class=r>Service charge</th><th class=r>VAT</th><th class=r>Total sale</th></tr>${BR.map((x) => `<tr><td><b>${E(x.b)}</b></td><td class=r>${fm(x.dis)}</td><td class=r>${fm(x.a.dc)}</td><td class=r>${fm(x.a.cg)}</td><td class=r>${fm(x.dis - x.a.dc - x.a.cg)}</td><td class=r>${fm(x.a.sc)}</td><td class=r>${fm(x.a.vat)}</td><td class=r><b>${fm(x.ds)}</b></td></tr>`).join("")}<tfoot><tr><td>All branches</td><td class=r>${fm(sum(BR, (x) => x.dis))}</td><td class=r>${fm(sum(BR, (x) => x.a.dc))}</td><td class=r>${fm(sum(BR, (x) => x.a.cg))}</td><td class=r>${fm(sum(BR, (x) => x.dis - x.a.dc - x.a.cg))}</td><td class=r>${fm(sum(BR, (x) => x.a.sc))}</td><td class=r>${fm(sum(BR, (x) => x.a.vat))}</td><td class=r>${fm(sum(BR, (x) => x.ds))}</td></tr></tfoot></table></div>
<div class=card><h3>Dine In payments · ${ml(M)}</h3><table><tr><th>Branch</th><th class=r>Cash</th><th class=r>Master</th><th class=r>Visa</th><th class=r>Amex</th><th class=r>bKash</th><th class=r>Total received</th><th class=r>Auto round</th><th class=r>2% fee</th></tr>${BR.map((x) => `<tr><td><b>${E(x.b)}</b></td>${PAYF.map((f) => `<td class=r>${fm(x.a[f])}</td>`).join("")}<td class=r><b>${fm(sum(PAYF, (f) => x.a[f]))}</b></td><td class=r>${fm(x.a.ar)}</td><td class=r>${fm(x.fee)}</td></tr>`).join("")}<tfoot><tr><td>All branches</td>${PAYF.map((f) => `<td class=r>${fm(sum(BR, (x) => x.a[f]))}</td>`).join("")}<td class=r>${fm(sum(BR, (x) => sum(PAYF, (f) => x.a[f])))}</td><td class=r>${fm(sum(BR, (x) => x.a.ar))}</td><td class=r>${fm(sum(BR, (x) => x.fee))}</td></tr></tfoot></table></div>
<div class=card><h3>Items sold · all branches · ${ml(M)}</h3><table><tr><th>#</th><th>Item</th><th>Category</th>${S.br.map((b) => `<th class=r>${E(b)}</th>`).join("")}<th class=r>Total qty</th><th class=r>Total sales</th><th class=r>Share</th></tr>${IT.map((x, i) => `<tr><td>${i + 1}</td><td>${E(x.m.n)}</td><td>${E(x.m.c)}</td>${x.per.map((q) => `<td class=r>${q || "-"}</td>`).join("")}<td class=r>${x.q}</td><td class=r><b>${fm(x.s)}</b></td><td class=r>${pc(x.s, GI)}</td></tr>`).join("") || `<tr><td colspan=${S.br.length + 6} class=empty>No item sales saved for this month yet.</td></tr>`}<tfoot><tr><td></td><td>Total</td><td></td>${S.br.map((b, j) => `<td class=r>${sum(IT, (x) => x.per[j])}</td>`).join("")}<td class=r>${sum(IT, (x) => x.q)}</td><td class=r>${fm(sum(IT, (x) => x.s))}</td><td></td></tr></tfoot></table></div>`;
}
const feeLive = () => {
  const v = (f) => n((document.querySelector('.chg input[data-f="' + f + '"]') || {}).value),
    b = v("mc") + v("vs") + v("ax") + v("bk"),
    e1 = document.getElementById("feeBase"),
    e2 = document.getElementById("feeAmt");
  if (e1) e1.textContent = fm(b);
  if (e2) e2.textContent = fm(Math.round(0.02 * b));
};
const adjCard = (items) => {
  const a = adjOf(M, SC),
    adm = role === "admin",
    inp = (f) =>
      adm
        ? `<input type=number min=0 step=any value="${a[f] || ""}" placeholder="0" data-f="${f}" oninput="feeLive()" onchange="setAdj('${f}',this.value)">`
        : fm(n(a[f])),
    food = items - n(a.dc) - n(a.cg),
    tot = food + n(a.sc) + n(a.vat),
    rec = sum(PAYF, (f) => n(a[f])),
    R = (l, v, c) => `<tr${c ? " class=" + c : ""}><td>${l}</td><td class=r>${v}</td></tr>`;
  return `<div class=card><h3>Sales, charges and payments · ${E(SC)} · ${ml(M)}</h3><table class=chg><tr><th>Line</th><th class=r>Amount</th></tr>${R("Item sales", fm(items))}${R("Discount", inp("dc"))}${R("Gift and complimentary", inp("cg"))}${R("<b>Food sale</b>", "<b>" + fm(food) + "</b>", "sec")}${R("Service charge", inp("sc"))}${R("VAT", inp("vat"))}${R("<b>Total sale</b>", "<b>" + fm(tot) + "</b>", "sec")}${R("Cash sale", inp("cash"))}${R("Master card", inp("mc"))}${R("Visa card", inp("vs"))}${R("Amex card", inp("ax"))}${R("bKash", inp("bk"))}${R("<b>Total received</b>", "<b>" + fm(rec) + "</b>", "sec")}${rec ? R("Difference", fm(rec - tot)) : ""}${R("Auto round", inp("ar"))}${R("Card + bKash sale (fee base, cash excluded)", "<span id=feeBase>" + fm(n(a.mc) + n(a.vs) + n(a.ax) + n(a.bk)) + "</span>")}${R("<b>2% processing fee</b>", "<b id=feeAmt>" + fm(feeOf(a)) + "</b>", "sec")}</table></div>`;
};

function sales() {
  if (SV == "overview") return salesOv();
  const fp = SV === "foodpanda",
    channels = (() => {
      const l = S.units.filter((u) => (fp ? /foodpanda/i.test(u) : /dine\s*in/i.test(u)));
      return l.length
        ? l
        : S.units.filter((u) => (fp ? /foodpanda/i.test(u) : !/foodpanda/i.test(u)));
    })();
  if (!channels.includes(UU)) UU = channels[0] || S.units[0];
  if (!channels.includes(SC)) SC = channels[0] || "";
  const A = agg(M + "-01", M + "-31", SC),
    cats = [...new Set(live().map((m) => m.c))],
    adm = role === "admin",
    nd = dailyN(UU, UM);
  let R = live()
    .map((m, order) => {
      const a = A[m.id] || { q: 0, s: 0, c: 0 };
      return {
        id: m.id,
        n: m.n,
        c: m.c,
        q: a.q,
        s: a.s,
        k: a.c,
        p: a.q ? a.s / a.q : m.p || 0,
        order,
      };
    })
    .filter((x) => (!SG || x.c == SG) && x.n.toLowerCase().includes(SQ.toLowerCase()));
  const key = SS[0],
    dir = SS[1] == "-" ? -1 : 1,
    fn =
      {
        q: (x) => x.q,
        s: (x) => x.s,
        p: (x) => x.p,
        f: (x) => x.s - x.k,
        n: (x) => x.n.toLowerCase(),
        c: (x) => x.c.toLowerCase() + x.n.toLowerCase(),
        o: (x) => x.order,
      }[key] || ((x) => x.order);
  R.sort((a, b) => {
    if (key === "o") return a.order - b.order;
    const u = fn(a),
      v = fn(b);
    return (u > v ? 1 : u < v ? -1 : 0) * dir;
  });
  RR = R.map((x) => x.id);
  const grouped = cats
    .map((c) => ({ c, rows: R.filter((x) => x.c === c) }))
    .filter((g) => g.rows.length);
  const rowsHtml = grouped
    .map(
      (g) =>
        g.rows
          .map(
            (x, i) =>
              `<tr><td>${i + 1}</td><td>${E(x.n)}</td><td>${E(x.c)}</td><td class=r>${adm ? `<input class=sales-edit type=number min=0 step=any value="${x.q}" onchange="sq3(${RR.indexOf(x.id)},this.value)">` : x.q}</td><td class=r>${adm ? `<input class=sales-edit type=number min=0 step=any value="${+x.p.toFixed(2)}" onchange="sp3(${RR.indexOf(x.id)},this.value)">` : fm(x.p)}</td><td class=r>${fm(x.s)}</td><td class=r>${fm(x.k)}</td><td class="r ${cl(x.s - x.k)}">${fm(x.s - x.k)}</td></tr>`,
          )
          .join("") +
        `<tr class=sec><td colspan=5>${E(g.c)} · category total</td><td class=r><b>${fm(sum(g.rows, (x) => x.s))}</b></td><td class=r>${fm(sum(g.rows, (x) => x.k))}</td><td class=r>${fm(sum(g.rows, (x) => x.s - x.k))}</td></tr>`,
    )
    .join("");
  return `${svNav()}<div class=card><div class=f>${mon()}<label>Branch<select class=vc onchange="UP=null;SC=this.value;r()">${opts(channels, SC)}</select></label><label>Category<select class=vc onchange="SG=this.value;r()"><option value="">All categories</option>${opts(cats, SG)}</select></label><label>Sort by<select class=vc onchange="SS=this.value;r()">${SORTS.map(([k, l]) => `<option value="${k}"${k == SS ? " selected" : ""}>${l}</option>`).join("")}</select></label><label>Search item<input id=sqs class=vc value="${E(SQ)}" oninput="SQ=this.value;r()"></label></div></div>
${fp ? fpPayCard() : adjCard(sum(Object.values(A), (x) => x.s))}
<div class="card adm np sales-write"><h3>Monthly ${fp ? "Foodpanda" : "Dine In"} sales report</h3><div class=f><label>Sales month<input type=month value="${UM}" onchange="UM=this.value||UM;r()"></label><label>${fp ? "Foodpanda" : "Dine In"} branch<select onchange="UU=this.value;r()">${opts(channels, UU)}</select></label><label>Quantity column<select onchange="QM=+this.value;UP=null"><option value=3${QM == 3 ? " selected" : ""}>Auto</option><option value=0${QM == 0 ? " selected" : ""}>1st number after item name</option><option value=1${QM == 1 ? " selected" : ""}>2nd number after item name</option><option value=2${QM == 2 ? " selected" : ""}>last number on the line</option></select></label><label>Sales file<input type=file multiple accept=".pdf,.csv,.txt,.xlsx,.xls" onchange="rd(this.files)"></label></div>
<div class=f><label>Or set one item for the month<input id=ma list=mn placeholder="Menu item"></label><label>Quantity<input id=mq type=number min=0 step=any></label><button class=b onclick="addQ()">Update monthly quantity</button></div><p class=note>${E(US)}${nd ? " <b>" + nd + " legacy daily date(s) will be consolidated into the monthly report when you save.</b>" : ""}</p><datalist id=mn>${live()
    .map((m) => `<option>${E(m.n)}`)
    .join("")}</datalist>${UP ? review() : ""}</div>
<div class=card><h3>${E(SC)} · ${ml(M)}</h3><table><tr><th>#</th><th>Item</th><th>Category</th><th class=r>Qty sold</th><th class=r>Unit price</th><th class=r>Total amount</th><th class=r>Item cost</th><th class=r>Profit</th></tr>${rowsHtml || "<tr><td colspan=8 class=empty>No menu items match this selection.</td></tr>"}<tfoot><tr><td></td><td>Total</td><td></td><td class=r>${sum(R, (x) => x.q)}</td><td></td><td class=r>${fm(sum(R, (x) => x.s))}</td><td class=r>${fm(sum(R, (x) => x.k))}</td><td class=r>${fm(sum(R, (x) => x.s - x.k))}</td></tr></tfoot></table></div>`;
}

/* ---------- Menu ---------- */
let MC = "",
  MS = "o";
const MSORT = [
  ["o", "Menu order"],
  ["n", "Name A to Z"],
  ["p-", "Price high to low"],
  ["p+", "Price low to high"],
  ["k-", "Cost high to low"],
  ["k+", "Cost low to high"],
  ["f-", "Profit high to low"],
  ["f+", "Profit low to high"],
  ["m-", "Highest cost share"],
  ["m+", "Lowest cost share"],
];
function splitPortion(nm) {
  nm = String(nm || "").trim();
  const m = nm.match(
    /^(.*?)\s*\(?\b(\d+\s*(?:pcs?|pieces?)|single|double|triple|large|regular|small|medium|half|full)\b\)?\s*$/i,
  );
  if (!m || !m[1].trim()) return { b: nm, pt: "" };
  let p = m[2].trim().toLowerCase();
  const k = p.match(/^(\d+)\s*(?:pcs?|pieces?)$/);
  p = k ? k[1] + " pcs" : p.charAt(0).toUpperCase() + p.slice(1);
  return { b: m[1].trim(), pt: p };
}
function fillPt() {
  S.menu.forEach((m) => {
    if (m.pt === undefined || m.b === undefined) {
      const d = splitPortion(m.n);
      m.b = d.b;
      m.pt = d.pt;
    }
  });
}
const mname = (b, p) => (String(b || "").trim() + (p ? " " + String(p).trim() : "")).trim();
function menu() {
  fillPt();
  const all = live(),
    cats = [...new Set(all.map((m) => m.c))];
  let L = all.filter((m) => (!MC || m.c == MC) && m.n.toLowerCase().includes(q.toLowerCase()));
  if (MS != "o") {
    const fn = {
        n: (m) => m.n.toLowerCase(),
        p: (m) => m.p,
        k: (m) => m.k,
        f: (m) => m.p - m.k,
        m: (m) => (m.p ? m.k / m.p : 0),
      }[MS[0]],
      d = MS[1] == "-" ? -1 : 1;
    L = L.slice().sort((a, b) => {
      const u = fn(a),
        v = fn(b);
      return (u > v ? 1 : u < v ? -1 : 0) * d;
    });
  }
  const wk = all.filter((m) => m.p && m.k);
  return `<div class=stats><div class=stat><span>Menu items</span><b>${all.length}</b></div><div class=stat><span>Average cost share</span><b>${((sum(wk, (m) => m.k / m.p) / Math.max(1, wk.length)) * 100).toFixed(1)}%</b></div></div>
<div class="card adm np"><h3>Add a menu item</h3><div class=f><label>Category<input id=mc list=cl></label><datalist id=cl>${cats.map((c) => `<option>${E(c)}`).join("")}</datalist><label>Item name<input id=mm></label><label>Portion<input id=mpt placeholder="Normal"></label><label>Selling price<input id=mp type=number></label><label>Cost<input id=mk type=number></label><button class=b onclick="addM()">Add item</button></div></div>
<div class=card><div class=f><label>Category<select class=vc onchange="MC=this.value;r()"><option value="">All</option>${opts(cats, MC)}</select></label><label>Sort by<select class=vc onchange="MS=this.value;r()">${MSORT.map(([k, l]) => `<option value="${k}"${k == MS ? " selected" : ""}>${l}</option>`).join("")}</select></label><label>Search<input class=vc placeholder="Item name" value="${E(q)}" oninput="q=this.value;r()" id=sq></label></div>
<table><tr><th>Category</th><th>Item</th><th>Portion</th><th class=r>Selling price</th><th class=r>Cost</th><th class=r>Profit</th><th class=r>Cost share</th><th class=np></th></tr>${
    L.map((m) => {
      const i = S.menu.indexOf(m);
      return `<tr><td><input class=w list=cl value="${E(m.c)}" onchange="um(${i},'c',this.value)"></td><td><input class=w value="${E(m.b)}" onchange="um(${i},'b',this.value)"></td><td><input class=w value="${E(m.pt)}" placeholder="Normal" onchange="um(${i},'pt',this.value)"></td><td class=r><input type=number value="${m.p}" onchange="um(${i},'p',this.value)"></td><td class=r><input type=number value="${m.k || ""}" placeholder="set cost" ${m.k ? "" : 'style="border-color:var(--red)"'} onchange="um(${i},'k',this.value)"></td><td class="r ${cl(m.p - m.k)}">${m.k ? fm(m.p - m.k) : "-"}</td><td class=r>${m.k && m.p ? ((m.k / m.p) * 100).toFixed(0) + "%" : "-"}</td><td class=np><button class=x title="Remove from menu" onclick="if(confirm('Remove this item from the menu? Past sales stay.')){S.menu[${i}].del=true;save();r()}">✕</button></td></tr>`;
    }).join("") || "<tr><td colspan=8 class=empty>No items match.</td></tr>"
  }</table></div>`;
}
const um = (i, f, v) => {
  if (f == "c") {
    S.menu[i].c = String(v).trim() || S.menu[i].c;
    save();
    toast("Saved");
    return r();
  }
  if (f == "b" || f == "pt") {
    v = String(v).trim();
    const mm = S.menu[i],
      o = mm.n,
      nb = f == "b" ? v : mm.b,
      np = f == "pt" ? (/^normal$/i.test(v) ? "" : v) : mm.pt,
      nn = mname(nb, np);
    if (!nb || live().some((m) => m !== mm && m.n.toLowerCase() == nn.toLowerCase())) {
      toast("Name is empty or already used");
      return r();
    }
    Object.keys(S.al).forEach((k) => {
      if (S.al[k] == o) S.al[k] = nn;
    });
    mm.b = nb;
    mm.pt = np;
    mm.n = nn;
  } else S.menu[i][f] = n(v);
  save();
  toast("Saved");
  r();
};
const addM = () => {
  const c = g("mc").trim(),
    b = g("mm").trim();
  let pt = g("mpt").trim();
  if (/^normal$/i.test(pt)) pt = "";
  const a = mname(b, pt);
  if (!c || !b || live().some((m) => m.n.toLowerCase() == a.toLowerCase()))
    return alert("Enter a category and a new item name.");
  S.menu.push({ id: ++S.mid, c, n: a, b, pt, p: n(g("mp")), k: n(g("mk")) });
  save();
  toast("Item added");
  r();
};
/* ---------- Expenses ---------- */
function bills() {
  const T2 = (b) => (role == "limited" ? 0 : salB(b)) + exb(b);
  return `<div class=card><div class=f>${mon()}<button class="b2 adm np ao" onclick="cpx()">Copy last month's amounts</button></div><table><tr><th>Expense</th>${S.br.map((b) => `<th class=r>${E(b)}</th>`).join("")}<th class=r>Total</th></tr>${S.ec.map((c, ci) => `<tr><td>${E(c)}</td>${S.br.map((b, bi) => `<td class=r><input type=number value="${gx(b, c) || ""}" onchange="se(${bi},${ci},this.value)"></td>`).join("")}<td class=r>${fm(sum(S.br, (b) => gx(b, c)))}</td></tr>`).join("")}
${role == "limited" ? "" : `<tr class=sec><td>Staff salary</td>${S.br.map((b) => `<td class=r>${fm(salB(b))}</td>`).join("")}<td class=r>${fm(sum(S.br, salB))}</td></tr>`}<tfoot><tr><td>Total overhead</td>${S.br.map((b) => `<td class=r>${fm(T2(b))}</td>`).join("")}<td class=r>${fm(sum(S.br, T2))}</td></tr></tfoot></table></div>
<div class="card adm np ao"><div class=f><label>Add an expense line<input id=nx placeholder="e.g. Cleaning"></label><button class=b onclick="addX()">Add line</button></div></div>`;
}
const se = (bi, ci, v) => {
  ((S.ex[M] = S.ex[M] || {})[S.br[bi]] = S.ex[M][S.br[bi]] || {})[S.ec[ci]] = n(v);
  save();
  r();
};
const addX = () => {
  const v = g("nx").trim();
  if (v && !S.ec.includes(v)) {
    S.ec.push(v);
    save();
    r();
  }
};
function cpx() {
  const y = +M.slice(0, 4),
    m = +M.slice(5),
    pm = m > 1 ? y + "-" + String(m - 1).padStart(2, "0") : y - 1 + "-12";
  if (!S.ex[pm]) return alert("No expenses saved for " + pm + ".");
  if (S.ex[M] && !confirm("Replace the amounts already entered for " + M + "?")) return;
  S.ex[M] = JSON.parse(JSON.stringify(S.ex[pm]));
  save();
  toast("Copied");
  r();
}
let XT = "o",
  CK = "",
  CASHDATE = today();
function expenseOverview() {
  const ex = S.ex[M] || {},
    billTotal = role == "cashier" ? 0 : sum(S.br, (b) => sum(S.ec, (c) => n((ex[b] || {})[c]))),
    trRows = S.tr.filter((x) => x.d.startsWith(M)),
    transportTotal = sum(trRows, (x) => n(x.a)),
    manualCash = S.cx.filter((x) => x.d.startsWith(M)),
    manualCashTotal = sum(manualCash, (x) => n(x.a)),
    cashExpenseTotal = transportTotal + manualCashTotal,
    cashInflowTotal = sum(
      S.ci.filter((x) => x.d.startsWith(M)),
      (x) => n(x.a),
    ),
    cashSaleTotal = sum(
      S.cs.filter((x) => x.d.startsWith(M)),
      (x) => n(x.a),
    );
  const cards =
    role == "cashier"
      ? [
          ["Transportation", transportTotal],
          ["Cash expenses incl. transportation", cashExpenseTotal],
          ["Cash inflow", cashInflowTotal],
          ["Cash sales", cashSaleTotal],
        ]
      : [
          ["Total expenses", billTotal + cashExpenseTotal],
          ["Bills & rent", billTotal],
          ["Transportation", transportTotal],
          ["Cash expenses incl. transportation", cashExpenseTotal],
          ["Cash inflow", cashInflowTotal],
          ["Cash sales", cashSaleTotal],
        ];
  return `<div class=card><div class=f>${mon()}</div><div class=stats>${cards.map(([label, value]) => `<div class=stat><span>${label} · ${ml(M)}</span><b>${fm(value)}</b></div>`).join("")}</div></div>`;
}
function expn() {
  const tabs =
    role == "cashier"
      ? [
          ["o", "Overview"],
          ["t", "Transportation"],
          ["c", "Expense from cash"],
        ]
      : [
          ["o", "Overview"],
          ["b", "Bills and rent"],
          ["t", "Transportation"],
          ["c", "Expense from cash"],
        ];
  if (!tabs.some(([k]) => k == XT)) XT = "o";
  return (
    `<div class="seg np" style="margin-bottom:14px">${tabs.map(([k, label]) => `<button class="${XT == k ? "b" : "b2"} vc" onclick="XT='${k}';r()">${label}</button>`).join("")}</div>` +
    (XT == "o" ? expenseOverview() : XT == "b" ? bills() : XT == "t" ? transport() : cash())
  );
}
const srt = (a, b) => (a.x.d < b.x.d ? -1 : a.x.d > b.x.d ? 1 : a.i - b.i);
function transport() {
  const rows = S.tr
      .map((x, i) => ({ x, i }))
      .filter((o) => o.x.d.startsWith(M))
      .sort(srt),
    total = sum(rows, (o) => n(o.x.a)),
    dd = today().startsWith(M) ? today() : M + "-01",
    VH = ["Car", "CNG", "Bike", "Rickshaw"];
  return `<div class=card><div class=f>${mon()}</div><div class=stats><div class=stat><span>Transportation total · ${ml(M)}</span><b>${fm(total)}</b></div><div class=stat><span>Entries</span><b>${rows.length}</b></div>${S.br
    .map(
      (b) =>
        `<div class=stat><span>${E(b)}</span><b>${fm(
          sum(
            rows.filter((o) => (o.x.k || "Gulshan") == b),
            (o) => n(o.x.a),
          ),
        )}</b></div>`,
    )
    .join("")}</div></div>
<div class="card adm np"><h3>Add transportation expense</h3><div class=f><label>Date<input id=trd type=date class=expense-date value="${dd}"></label><label>Branch<select id=trb><option value="">Choose branch</option>${opts(S.br)}</select></label><label>Purpose<input id=trp placeholder="e.g. Supplier delivery" style="width:220px"></label><label>Amount (Tk)<input id=tra type=number min=0 step=any></label><label>Vehicle<select id=trv>${VH.map((v) => `<option>${v}</option>`).join("")}</select></label><label>From<input id=trfrom placeholder="Starting point"></label><button class=b onclick="addTr()">Add transportation</button></div></div>
<div class=card><h3>Transportation entries · ${ml(M)}</h3><table><tr><th>#</th><th>Date</th><th>Branch</th><th>Purpose</th><th>Vehicle</th><th>From</th><th class=r>Amount</th><th class=np></th></tr>${rows.map((o, k) => `<tr><td>${k + 1}</td><td><input type=date class=expense-date value="${E(o.x.d)}" onchange="editTr(${o.i},'d',this.value)"></td><td><select onchange="editTr(${o.i},'to',this.value)">${opts(S.br, o.x.k || "Gulshan")}</select></td><td><input class=w value="${E(o.x.p)}" onchange="editTr(${o.i},'p',this.value)"></td><td><select onchange="editTr(${o.i},'v',this.value)">${VH.map((v) => `<option${v == o.x.v ? " selected" : ""}>${v}</option>`).join("")}</select></td><td><input class=w value="${E(o.x.from || "")}" placeholder="Starting point" onchange="editTr(${o.i},'from',this.value)"></td><td class=r><input type=number min=0 value="${o.x.a}" onchange="editTr(${o.i},'a',this.value)"></td><td class=np><button class=x onclick="delTr(${o.i})">✕</button></td></tr>`).join("") || "<tr><td colspan=8 class=empty>No transportation entries for this month.</td></tr>"}<tfoot><tr><td colspan=6>Total transportation</td><td class=r>${fm(total)}</td><td></td></tr></tfoot></table></div>`;
}
const CASHB = ["Gulshan", "Dhanmondi"];
let CP = 1,
  ALLP = 0;
const pgSlice = (a) => {
  if (ALLP) return a;
  CP = Math.min(CP, Math.max(1, Math.ceil(a.length / 10)));
  return a.slice((CP - 1) * 10, CP * 10);
};
const pager = (t) =>
  !ALLP && t > 10
    ? `<div class="f np" style="margin-top:10px;align-items:center"><button class="b2 vc" ${CP < 2 ? "disabled" : ""} onclick="CP--;r()">Previous</button><span class=note style="margin:0">${(CP - 1) * 10 + 1}–${Math.min(CP * 10, t)} of ${t}</span><button class="b2 vc" ${CP * 10 >= t ? "disabled" : ""} onclick="CP++;r()">Next</button></div>`
    : "";
const edf = (arr, i, f, v) => {
  if (f == "d" && !v) return r();
  S[arr][i][f] = f == "a" || f == "q" ? n(v) : String(v).trim();
  save();
  r();
};
function cashRun(k, end) {
  const dates = [],
    sale = {},
    oth = {},
    exp = {},
    add = (o, x) => {
      o[x.d] = (o[x.d] || 0) + n(x.a);
      dates.push(x.d);
    };
  S.cs.filter((x) => x.k == k).forEach((x) => add(sale, x));
  S.ci.filter((x) => x.k == k).forEach((x) => add(oth, x));
  S.cx.filter((x) => x.k == k).forEach((x) => add(exp, x));
  S.tr.filter((x) => (x.k || "Gulshan") == k).forEach((x) => add(exp, x));
  Object.keys(S.co)
    .filter((z) => z.startsWith(k + "|"))
    .forEach((z) => dates.push(z.slice(k.length + 1)));
  dates.sort();
  if (!dates.length) return [];
  const out = [];
  let prev = 0;
  for (let d = new Date(dates[0] + "T00:00:00"); ld(d) <= end; d.setDate(d.getDate() + 1)) {
    const ds = ld(d),
      key = k + "|" + ds,
      op = Object.prototype.hasOwnProperty.call(S.co, key) ? n(S.co[key]) : prev,
      s = sale[ds] || 0,
      o = oth[ds] || 0,
      e = exp[ds] || 0,
      close = op + s + o - e;
    prev = close;
    out.push({ d: ds, op, sale: s, other: o, expense: e, close });
  }
  return out;
}
function cash() {
  if (!CASHB.includes(CK)) CK = CASHB[0];
  const mk = (A) =>
      A.map((x, i) => ({ x, i }))
        .filter((o) => o.x.d.startsWith(M) && o.x.k == CK)
        .sort(srt),
    manual = mk(S.cx),
    transport = S.tr
      .map((x, i) => ({ x, i }))
      .filter((o) => o.x.d.startsWith(M) && (o.x.k || "Gulshan") == CK)
      .sort(srt)
      .map((o) => ({
        x: { ...o.x, p: o.x.p + " (" + o.x.v + ")", a: o.x.a, transport: true },
        i: o.i,
      })),
    ce = [...manual, ...transport].sort(srt),
    cn = mk(S.ci),
    cs = mk(S.cs),
    te = sum(ce, (o) => n(o.x.a)),
    ti = sum(cn, (o) => n(o.x.a)),
    ts = sum(cs, (o) => n(o.x.a)),
    dd = CASHDATE.startsWith(M) ? CASHDATE : today().startsWith(M) ? today() : M + "-01";
  const daily = cashRun(CK, ld(new Date(+M.slice(0, 4), +M.slice(5), 0)));
  return `<div class=card><div class=f>${mon()}<label>Cash book<select class=vc onchange="CK=this.value;CP=1;r()">${opts(CASHB, CK)}</select></label></div><div class=stats style="margin-bottom:0"><div class=stat><span>Cash sale · ${E(CK)}</span><b>${fm(ts)}</b></div><div class=stat><span>Cash inflow</span><b>${fm(ti)}</b></div><div class=stat><span>Cash expense incl. transportation</span><b>${fm(te)}</b></div><div class=stat><span>Net cash movement</span><b class=${cl(ts + ti - te)}>${fm(ts + ti - te)}</b></div></div></div>
<div class="card adm np"><h3>Daily cash entries · ${E(CK)}</h3><div class=f><label>Date<input id=cxd type=date class=expense-date value="${dd}" onchange="CASHDATE=this.value;r()"></label><label>Opening cash (Tk)<input id=coo type=number min=0 step=any value="${Object.prototype.hasOwnProperty.call(S.co, CK + "|" + dd) ? n(S.co[CK + "|" + dd]) : daily.find((x) => x.d === dd)?.op || 0}"></label><button class=b2 onclick="setOpen()">Save opening cash</button></div><div class=stats style="margin:4px 0 14px"><div class=stat><span>Opening cash · ${dd}</span><b>${fm((daily.find((x) => x.d === dd) || {}).op ?? (n(S.co[CK + "|" + dd]) || 0))}</b></div><div class=stat><span>Closing cash · ${dd}</span><b class="${cl((daily.find((x) => x.d === dd) || {}).close || 0)}">${fm((daily.find((x) => x.d === dd) || {}).close || 0)}</b></div></div><div class=f><label>Cash sale (Tk)<input id=csa type=number min=0 step=any></label><button class=b onclick="addCashSale()">Add cash sale</button><label>Cash inflow (Tk)<input id=cna type=number min=0 step=any></label><label>Note<input id=cnn placeholder="Optional note"></label><button class=b2 onclick="addCn()">Add cash inflow</button></div><div class=f><label>Cash expense purpose<input id=cxp placeholder="What was it for?" style="width:220px"></label><label>Amount (Tk)<input id=cxa type=number min=0 step=any></label><button class=b2 onclick="addCx()">Add cash expense</button></div></div>
<div class=card><h3>Cash expenses · ${E(CK)} · ${ml(M)}</h3><table><tr><th>#</th><th>Date</th><th>Purpose</th><th class=r>Amount</th><th class=np></th></tr>${
    pgSlice(ce)
      .map(
        (o, k) =>
          `<tr><td>${(CP - 1) * 10 + k + 1}</td><td>${o.x.transport ? E(o.x.d) : `<input type=date class=expense-date value="${E(o.x.d)}" onchange="edf('cx',${o.i},'d',this.value)">`}</td><td>${o.x.transport ? E(o.x.p) : `<input class=w value="${E(o.x.p)}" onchange="cxe(${o.i},'p',this.value)">`}</td><td class=r>${o.x.transport ? fm(o.x.a) : `<input type=number min=0 value="${o.x.a}" onchange="cxe(${o.i},'a',this.value)">`}</td><td class=np>${o.x.transport ? "<span class=pill>Transportation</span>" : `<button class=x onclick="if(confirm('Delete this entry?')){S.cx.splice(${o.i},1);save();r()}">✕</button>`}</td></tr>`,
      )
      .join("") || "<tr><td colspan=5 class=empty>No cash expenses for this month yet.</td></tr>"
  }<tfoot><tr><td colspan=3>Total cash expense</td><td class=r>${fm(te)}</td><td></td></tr></tfoot></table>${pager(ce.length)}</div>
<div class=card><h3>Cash sale entries · ${E(CK)}</h3><table><tr><th>Date</th><th class=r>Cash sale</th><th class=np></th></tr>${cs.map((o) => `<tr><td><input type=date class=expense-date value="${E(o.x.d)}" onchange="edf('cs',${o.i},'d',this.value)"></td><td class=r><input type=number min=0 value="${o.x.a}" onchange="editCashSale(${o.i},this.value)"></td><td class=np><button class=x onclick="if(confirm('Delete this cash sale?')){S.cs.splice(${o.i},1);save();r()}">✕</button></td></tr>`).join("") || "<tr><td colspan=3 class=empty>No cash sales entered for this month.</td></tr>"}<tfoot><tr><td>Total cash sale</td><td class=r>${fm(ts)}</td><td></td></tr></tfoot></table></div>
<div class=card><h3>Cash inflow entries · ${E(CK)}</h3><table><tr><th>Date</th><th>Note</th><th class=r>Amount</th><th class=np></th></tr>${cn.map((o) => `<tr><td><input type=date class=expense-date value="${E(o.x.d)}" onchange="edf('ci',${o.i},'d',this.value)"></td><td><input class=w value="${E(o.x.n || "")}" onchange="cne(${o.i},'n',this.value)"></td><td class=r><input type=number min=0 value="${o.x.a}" onchange="cne(${o.i},'a',this.value)"></td><td class=np><button class=x onclick="if(confirm('Delete this cash-in entry?')){S.ci.splice(${o.i},1);save();r()}">✕</button></td></tr>`).join("") || "<tr><td colspan=4 class=empty>No other cash-in entries for this month.</td></tr>"}<tfoot><tr><td colspan=2>Total cash inflow</td><td class=r>${fm(ti)}</td><td></td></tr></tfoot></table></div>`;
}
const setOpen = () => {
  const d = g("cxd"),
    v = n(g("coo"));
  if (!d) return alert("Choose a date.");
  CASHDATE = d;
  S.co[CK + "|" + d] = v;
  save();
  toast("Opening cash saved");
  r();
};
const addCashSale = () => {
  const a = n(g("csa")),
    d = g("cxd");
  CASHDATE = d || CASHDATE;
  if (!d || a <= 0) return alert("Enter a date and cash sale amount.");
  S.cs.push({ d, k: CK, a });
  save();
  toast("Cash sale saved");
  r();
};
const addTr = () => {
  const a = n(g("tra")),
    d = g("trd"),
    p = g("trp").trim(),
    v = g("trv"),
    from = g("trfrom").trim(),
    k = g("trb");
  if (!d || !k || !p || a <= 0)
    return alert("Enter the date, branch, purpose and a positive amount.");
  S.tr.push({ d, k, to: k, from, p, a, v });
  save();
  toast("Transportation saved under " + k);
  r();
};
const editTr = (i, f, v) => {
  if (f == "d" && !v) return r();
  S.tr[i][f] = f == "a" ? n(v) : String(v).trim();
  if (f == "to") S.tr[i].k = S.tr[i].to;
  save();
  r();
};
const editCashSale = (i, v) => {
  S.cs[i].a = n(v);
  save();
  r();
};
const delTr = (i) => {
  if (confirm("Delete this transportation expense? It will also be removed from the cash book.")) {
    S.tr.splice(i, 1);
    save();
    r();
  }
};
const addCx = () => {
  const a = n(g("cxa")),
    p = g("cxp").trim(),
    d = g("cxd");
  CASHDATE = d || CASHDATE;
  if (!d || !p || a <= 0) return alert("Enter date, purpose and a positive amount.");
  S.cx.push({ d, k: CK, p, a });
  save();
  toast("Saved");
  r();
};
const addCn = () => {
  const a = n(g("cna")),
    d = g("cxd");
  CASHDATE = d || CASHDATE;
  if (!d || a <= 0) return alert("Enter date and a positive cash-in amount.");
  S.ci.push({ d, k: CK, a, n: g("cnn").trim() });
  save();
  toast("Saved");
  r();
};
const cxe = (i, f, v) => {
    S.cx[i][f] = f == "a" ? n(v) : v.trim();
    save();
    r();
  },
  cne = (i, f, v) => {
    S.ci[i][f] = f == "a" ? n(v) : v.trim();
    save();
    r();
  };
/* ---------- Inventory ---------- */
let IF = today().slice(0, 8) + "01",
  IT = today(),
  IQ = "",
  IS = "a",
  RD = today();
const rgI = (k) => {
  const t = new Date();
  if (k == 0) {
    IF = ld(new Date(t.getFullYear(), t.getMonth(), 1));
    IT = today();
  } else if (k == 1) {
    IF = ld(new Date(t.getFullYear(), t.getMonth() - 1, 1));
    IT = ld(new Date(t.getFullYear(), t.getMonth(), 0));
  } else {
    IF = ld(new Date(t - 29 * 864e5));
    IT = today();
  }
  r();
};
const up = () => {
  const a = n(g("rq")),
    t = n(g("rt"));
  document.getElementById("up").textContent =
    a > 0 && t > 0 ? "Unit price: " + (t / a).toFixed(2) + " Tk" : "";
};
let IV = "s",
  IMQ = "",
  IMC = "";
const repriceItem = (nm) => {
  const it = S.items.find((x) => x.n == nm);
  if (!it) return;
  let b = null;
  S.rc.forEach((x) => {
    if (x.i == nm && (!b || x.d >= b.d)) b = x;
  });
  if (b && b.q) it.p = tv(b) / b.q;
};
function rcE(i, f, v) {
  const x = S.rc[i],
    old = x.i;
  if (f == "i") {
    const it = S.items.find((k) => k.n == String(v).trim());
    if (!it) {
      toast("Choose an existing item");
      return r();
    }
    x.i = it.n;
  } else if (f == "d") {
    if (!v) return r();
    x.d = v;
  } else if (f == "v") x.v = v;
  else {
    const t = f == "t" ? n(v) : tv(x);
    if (f == "q") {
      if (n(v) <= 0) {
        toast("Quantity must be above zero");
        return r();
      }
      x.q = n(v);
    }
    x.t = t;
  }
  x.p = x.q ? tv(x) / x.q : 0;
  repriceItem(x.i);
  if (old != x.i) repriceItem(old);
  save();
  r();
}
const delRc = (i) => {
  if (!confirm("Delete this stock-in entry?")) return;
  const nm = S.rc[i].i;
  S.rc.splice(i, 1);
  repriceItem(nm);
  save();
  r();
};
function imE(i, f, v) {
  const it = S.items[i];
  v = String(v).trim();
  if (f == "n") {
    v = v.toUpperCase();
    if (!v || S.items.some((x, j) => j != i && x.n.toLowerCase() == v.toLowerCase())) {
      toast("Name is empty or already used");
      return r();
    }
    S.rc.forEach((x) => {
      if (x.i == it.n) x.i = v;
    });
    S.dp.forEach((x) => {
      if (x.i == it.n) x.i = v;
    });
    S.wa.forEach((x) => {
      if (x.ing && x.i == it.n) x.i = v;
    });
    it.n = v;
  } else if (f == "p") it.p = n(v);
  else if (f == "c") it.c = v.toUpperCase() || it.c;
  else it[f] = v;
  save();
  toast("Saved");
  r();
}
function addItem() {
  const a = g("pn2").trim().toUpperCase();
  if (!a || S.items.some((i) => i.n == a)) return alert("Enter a new product name.");
  S.items.push({
    n: a,
    c: g("pc2").trim().toUpperCase() || "OTHERS",
    u: g("pu2").trim(),
    p: n(g("pp2")),
  });
  save();
  toast("Product added");
  r();
}
const rmItem = (i) => {
  const nm = S.items[i].n;
  if (
    S.rc.some((x) => x.i == nm) ||
    S.dp.some((x) => x.i == nm) ||
    S.wa.some((x) => x.ing && x.i == nm)
  )
    return alert("This product has stock or dispatch history, so it cannot be removed.");
  if (confirm("Remove the unused product " + nm + "?")) {
    S.items.splice(i, 1);
    save();
    r();
  }
};
const inv = () =>
  `<div class="seg np" style="margin-bottom:14px">${[
    ["s", "Stock"],
    ["m", "Product Master"],
  ]
    .map(
      ([k, l]) =>
        `<button class="${IV == k ? "b" : "b2"} vc" onclick="IV='${k}';r()">${l}</button>`,
    )
    .join("")}</div>` + (IV == "m" ? invMaster() : invStock());
function invMaster() {
  const HP = role != "cashier" && role != "limited",
    cats = [...new Set(S.items.map((i) => i.c))].sort(),
    rc = {},
    last = {},
    dsp = {};
  S.rc.forEach((x) => {
    const a = (rc[x.i] = rc[x.i] || { q: 0, v: 0 });
    a.q += n(x.q);
    a.v += tv(x);
    if (!last[x.i] || x.d >= last[x.i].d) last[x.i] = x;
  });
  S.dp.forEach((x) => {
    dsp[x.i] = (dsp[x.i] || 0) + dq(x);
  });
  const L = S.items
      .map((it, i) => ({ it, i }))
      .filter((o) => (!IMC || o.it.c == IMC) && o.it.n.toLowerCase().includes(IMQ.toLowerCase())),
    R = L.map((o) => {
      const a = rc[o.it.n] || { q: 0, v: 0 },
        st = a.q - (dsp[o.it.n] || 0);
      return { ...o, a, st, sv: Math.max(0, st) * n(o.it.p), ls: last[o.it.n] };
    });
  return `<div class=stats><div class=stat><span>Products</span><b>${S.items.length}</b></div><div class=stat><span>Categories</span><b>${cats.length}</b></div><div class=stat><span>Stock value</span><b>${fm(sum(R, (x) => x.sv))}</b></div>${HP ? `<div class=stat><span>Without a unit price</span><b class=${S.items.some((i) => !i.p) ? "neg" : "pos"}>${S.items.filter((i) => !i.p).length}</b></div>` : ""}</div>
<div class="card adm np"><h3>Add a product</h3><div class=f><label>Name<input id=pn2></label><label>Category<input id=pc2 list=icl placeholder="e.g. GROCERY"></label><label>Unit<input id=pu2 size=6 placeholder="kg, pcs"></label><label>Unit price<input id=pp2 type=number min=0 step=any></label><button class=b onclick="addItem()">Add product</button></div></div><datalist id=icl>${cats.map((c) => `<option>${E(c)}`).join("")}</datalist>
<div class=card><div class=f><label>Category<select class=vc onchange="IMC=this.value;r()"><option value="">All</option>${opts(cats, IMC)}</select></label><label>Search<input id=imq class=vc value="${E(IMQ)}" oninput="IMQ=this.value;r()"></label></div>
<table><tr><th>#</th><th>Product</th><th>Category</th><th>Unit</th><th class=r>Unit price</th><th class=r>Received</th><th class=r>Received value</th><th class=r>Dispatched</th><th class=r>In stock</th><th class=r>Stock value</th><th>Last received</th><th>Last vendor</th><th class=np></th></tr>${R.map((x, k) => `<tr><td>${k + 1}</td><td><input class=w value="${E(x.it.n)}" onchange="imE(${x.i},'n',this.value)"></td><td><input class=w list=icl value="${E(x.it.c)}" onchange="imE(${x.i},'c',this.value)"></td><td><input size=6 value="${E(x.it.u)}" onchange="imE(${x.i},'u',this.value)"></td><td class=r>${HP ? `<input type=number min=0 step=any value="${x.it.p || ""}" placeholder="set price" ${x.it.p ? "" : 'style="border-color:var(--red)"'} onchange="imE(${x.i},'p',this.value)">` : "-"}</td><td class=r>${+x.a.q.toFixed(2)}</td><td class=r>${fm(x.a.v)}</td><td class=r>${+(dsp[x.it.n] || 0).toFixed(2)}</td><td class="r ${x.st < 0 ? "neg" : ""}"><b>${+x.st.toFixed(2)}</b></td><td class=r>${fm(x.sv)}</td><td>${x.ls ? E(x.ls.d) : "-"}</td><td>${x.ls ? E(x.ls.v) : "-"}</td><td class=np><button class=x title="Remove" onclick="rmItem(${x.i})">✕</button></td></tr>`).join("") || "<tr><td colspan=13 class=empty>No products match.</td></tr>"}<tfoot><tr><td></td><td colspan=8>Total</td><td class=r>${fm(sum(R, (x) => x.sv))}</td><td colspan=3></td></tr></tfoot></table></div>`;
}
function invStock() {
  const rc = S.rc
      .map((x, i) => ({ x, i }))
      .filter((o) => o.x.d >= IF && o.x.d <= IT && o.x.i.toLowerCase().includes(IQ.toLowerCase()))
      .sort((a, b) => (a.x.d < b.x.d ? -1 : a.x.d > b.x.d ? 1 : a.i - b.i)),
    ord = [];
  rc.forEach((o) => {
    if (!ord.includes(o.x.i)) ord.push(o.x.i);
  });
  let R = ord.map((nm) => {
    const it = S.items.find((i) => i.n == nm) || { n: nm, c: "", u: "", p: 0 },
      a = rc.filter((o) => o.x.i == nm).map((o) => o.x),
      qr = sum(a, (x) => x.q),
      st = stockAt(it, IT);
    return {
      it,
      qr,
      vr: sum(a, tv),
      qd: sum(
        S.dp.filter((x) => x.i == nm && x.d >= IF && x.d <= IT),
        dq,
      ),
      st,
      sv: Math.max(0, st) * it.p,
    };
  });
  const fn = { n: (x) => x.it.n.toLowerCase(), s: (x) => x.st, v: (x) => x.vr }[IS[0]];
  if (fn) {
    const d = IS[1] == "-" ? -1 : 1;
    R.sort((a, b) => {
      const u = fn(a),
        v = fn(b);
      return (u > v ? 1 : u < v ? -1 : 0) * d;
    });
  }
  return `<div class="card adm np"><h3>Add stock received</h3><div class=f><label>Date received<input id=rd type=date class=expense-date value="${RD}"></label><label>Item<input id=ri list=il placeholder="Start typing"></label><datalist id=il>${S.items.map((i) => `<option>${E(i.n)}`).join("")}</datalist><label>Quantity<input id=rq type=number step=any oninput="up()"></label><label>Total value (Tk)<input id=rt type=number step=any oninput="up()"></label><label>Vendor<select id=rv><option value="">Choose vendor</option>${opts(S.vd.map((v) => v.n))}</select></label><button class=b onclick="addR()">Add to stock</button><span id=up class=note></span></div>
<details><summary>Item not in the list? Create it</summary><div class=f><label>Item name<input id=ni></label><label>Category<select id=nc>${opts(["GROCERY", "MEAT", "VEGGIES", "BAKERY", "BAR", "OTHERS"])}</select></label><label>Unit<input id=nn size=6 placeholder="kg, pcs"></label><button class=b2 onclick="addI()">Create item</button></div></details></div>
<div class=card><div class=f><label>From<input type=date class="vc expense-date" value="${IF}" onchange="IF=this.value||IF;r()"></label><label>To<input type=date class="vc expense-date" value="${IT}" onchange="IT=this.value||IT;r()"></label><div class="seg np"><button class="b2 vc" onclick="rgI(0)">This month</button><button class="b2 vc" onclick="rgI(1)">Last month</button><button class="b2 vc" onclick="rgI(2)">Last 30 days</button></div><label>Sort by<select class=vc onchange="IS=this.value;r()"><option value=a${IS == "a" ? " selected" : ""}>Order added</option><option value="n+"${IS == "n+" ? " selected" : ""}>Name A to Z</option><option value="s+"${IS == "s+" ? " selected" : ""}>Stock low to high</option><option value="s-"${IS == "s-" ? " selected" : ""}>Stock high to low</option><option value="v-"${IS == "v-" ? " selected" : ""}>Value received high to low</option></select></label><label>Search<input id=isq class=vc value="${E(IQ)}" oninput="IQ=this.value;r()"></label></div>
<div class=stats style="margin-bottom:0"><div class=stat><span>Items received</span><b>${R.length}</b></div><div class=stat><span>Value received</span><b>${fm(sum(R, (x) => x.vr))}</b></div><div class=stat><span>Stock value on ${IT}</span><b>${fm(sum(R, (x) => x.sv))}</b></div></div></div>
<div class=card><h3>Items received · stock after dispatch</h3><table><tr><th>#</th><th>Item</th><th>Unit</th><th class=r>Received</th><th class=r>Total value</th><th class=r>Avg unit price</th><th class=r>Dispatched</th><th class=r>Stock on ${IT}</th><th class=r>Stock value</th></tr>${R.map((x, i) => `<tr><td>${i + 1}</td><td>${E(x.it.n)}</td><td>${E(x.it.u)}</td><td class=r>${+x.qr.toFixed(2)}</td><td class=r>${fm(x.vr)}</td><td class=r>${x.qr ? (x.vr / x.qr).toFixed(2) : "-"}</td><td class=r>${+x.qd.toFixed(2)}</td><td class="r ${x.st < 0 ? "neg" : ""}"><b>${+x.st.toFixed(2)}</b></td><td class=r>${fm(x.sv)}</td></tr>`).join("") || '<tr><td colspan=9 class=empty>Nothing received in this date range. Use "Add stock received" above.</td></tr>'}${R.length ? `<tfoot><tr><td></td><td colspan=3>Total</td><td class=r>${fm(sum(R, (x) => x.vr))}</td><td colspan=3></td><td class=r>${fm(sum(R, (x) => x.sv))}</td></tr></tfoot>` : ""}</table></div>
<div class=card><h3>Stock-in entries · ${IF} to ${IT}</h3><table><tr><th>#</th><th>Date</th><th>Item</th><th class=r>Quantity</th><th class=r>Total value</th><th class=r>Unit price</th><th>Vendor</th><th class=np></th></tr>${
    rc
      .map(
        (o, k) =>
          `<tr><td>${k + 1}</td><td><input type=date class=expense-date value="${E(o.x.d)}" onchange="rcE(${o.i},'d',this.value)"></td><td><input class=w list=il value="${E(o.x.i)}" onchange="rcE(${o.i},'i',this.value)"></td><td class=r><input type=number step=any value="${o.x.q}" onchange="rcE(${o.i},'q',this.value)"></td><td class=r><input type=number step=any value="${+tv(o.x).toFixed(2)}" onchange="rcE(${o.i},'t',this.value)"></td><td class=r>${(tv(o.x) / o.x.q).toFixed(2)}</td><td><select onchange="rcE(${o.i},'v',this.value)">${opts(
            S.vd.map((v) => v.n),
            o.x.v,
          )}</select></td><td class=np><button class=x onclick="delRc(${o.i})">✕</button></td></tr>`,
      )
      .join("") || "<tr><td colspan=8 class=empty>No entries in this range.</td></tr>"
  }</table></div>`;
}
function addR() {
  const it = S.items.find((i) => i.n == g("ri").trim()),
    qn = n(g("rq")),
    t = n(g("rt")),
    d = g("rd");
  if (!it || !qn || !t || !d || !g("rv"))
    return alert(
      "Choose the date, an item from the list, the quantity, the total value and the vendor.",
    );
  S.rc.push({ d, i: it.n, q: qn, t, p: t / qn, v: g("rv") });
  repriceItem(it.n);
  RD = d;
  save();
  toast("Stock added");
  r();
}
function addI() {
  const a = g("ni").trim().toUpperCase();
  if (!a || S.items.some((i) => i.n == a)) return alert("Enter a new item name.");
  S.items.push({ n: a, c: g("nc"), u: g("nn"), p: 0 });
  save();
  toast("Item created. You can now add stock for it.");
  r();
}
/* ---------- Dispatch ---------- */
const dh = () => {
  const it = S.items.find((i) => i.n == g("di").trim());
  document.getElementById("dhn").textContent = it
    ? "In stock: " + +stock(it).toFixed(2) + " " + it.u
    : "";
};
let DSV = "o",
  DOB = "";
function dispOv() {
  const adm = role === "admin",
    idx = new Map(S.items.map((x, k) => [x.n, k])),
    pr = (nm) => {
      const k = idx.get(nm);
      return k == null ? 0 : n(S.items[k].p);
    },
    L = S.dp.filter((x) => x.d.startsWith(M) && dq(x) > 0),
    LB = DOB ? L.filter((x) => x.b == DOB) : L,
    A = {};
  LB.forEach((x) => {
    A[x.i] = (A[x.i] || 0) + dq(x);
  });
  const R = Object.entries(A).map(([nm, q]) => {
      const k = idx.get(nm),
        it = k == null ? { c: "(removed item)", u: "" } : S.items[k],
        p = pr(nm);
      return { nm, k, c: it.c || "OTHERS", u: it.u || "", q, p, amt: q * p };
    }),
    cats = [...new Set(R.map((x) => x.c))].sort(),
    tot = sum(R, (x) => x.amt),
    miss = R.filter((x) => !x.p).length,
    BR = S.br
      .map((b) => {
        const l = L.filter((x) => x.b == b);
        return { b, l: l.length, amt: sum(l, (x) => dq(x) * pr(x.i)) };
      })
      .filter((x) => x.l);
  let c0 = 0;
  const rows = cats
    .map((c) => {
      const g2 = R.filter((x) => x.c == c).sort(
        (a, b) => b.amt - a.amt || a.nm.localeCompare(b.nm),
      );
      return (
        g2
          .map(
            (x) =>
              `<tr><td>${++c0}</td><td>${E(x.nm)}</td><td>${E(x.u)}</td><td class=r>${+x.q.toFixed(2)}</td><td class=r>${adm && x.k != null ? `<input type=number min=0 step=any value="${x.p || ""}" placeholder="set price" ${x.p ? "" : 'style="border-color:var(--red)"'} onchange="ip(${x.k},this.value)">` : x.p ? fm(x.p) : "-"}</td><td class=r>${x.p ? fm(x.amt) : "-"}</td></tr>`,
          )
          .join("") +
        `<tr class=sec><td colspan=5>${E(c)} · category total</td><td class=r><b>${fm(sum(g2, (x) => x.amt))}</b></td></tr>`
      );
    })
    .join("");
  return `<div class=card><div class=f>${mon()}<label>Branch<select class=vc onchange="DOB=this.value;r()"><option value="">All branches</option>${opts(S.br, DOB)}</select></label></div><div class=stats style="margin-bottom:0"><div class=stat><span>Dispatched amount · ${DOB || "all branches"}</span><b>${R.length && miss < R.length ? fm(tot) : "-"}</b></div><div class=stat><span>Items dispatched</span><b>${R.length}</b></div><div class=stat><span>Dispatch lines</span><b>${LB.length}</b></div><div class=stat><span>Items without a price</span><b class=${miss ? "neg" : "pos"}>${miss}</b></div></div></div>
<div class=card><h3>Items dispatched · ${ml(M)}</h3><table><tr><th>#</th><th>Item</th><th>Unit</th><th class=r>Quantity</th><th class=r>Unit price</th><th class=r>Amount</th></tr>${rows || "<tr><td colspan=6 class=empty>No dispatches with a quantity for this month and branch.</td></tr>"}<tfoot><tr><td colspan=5>Total amount</td><td class=r>${R.length && miss < R.length ? fm(tot) : "-"}</td></tr></tfoot></table></div>
${DOB ? "" : `<div class=card><h3>By branch · ${ml(M)}</h3><table><tr><th>Branch</th><th class=r>Dispatch lines</th><th class=r>Amount</th></tr>${BR.map((x) => `<tr><td>${E(x.b)}</td><td class=r>${x.l}</td><td class=r>${x.amt ? fm(x.amt) : "-"}</td></tr>`).join("") || "<tr><td colspan=3 class=empty>Nothing dispatched this month.</td></tr>"}<tfoot><tr><td>Total</td><td class=r>${sum(BR, (x) => x.l)}</td><td class=r>${fm(sum(BR, (x) => x.amt))}</td></tr></tfoot></table></div>`}`;
}
const disp = () =>
  `<div class="seg np" style="margin-bottom:14px">${[
    ["o", "Overview"],
    ["d", "Daily Dispatches"],
  ]
    .map(
      ([k, l]) =>
        `<button class="${DSV == k ? "b" : "b2"} vc" onclick="DSV='${k}';r()">${l}</button>`,
    )
    .join("")}</div>` + (DSV == "d" ? dispDaily() : dispOv());
function dspPlan(L) {
  const rows = L.map((o) => {
      const it = S.items.find((i) => i.n == o.x.i) || { u: "" };
      return {
        i: String(o.x.i),
        u: String(it.u || ""),
        q: o.x.q ? String(+(+o.x.q).toFixed(2)) : "",
      };
    }),
    N = rows.length;
  const cols = N <= 28 ? 1 : N <= 72 ? 2 : 3,
    per = Math.max(1, Math.ceil(N / cols));
  let rh = Math.min(10, 190 / per),
    flow = rh < 4.2;
  if (flow) rh = 4.2;
  const fs = Math.max(7.5, Math.min([14, 12, 10][cols - 1], rh * 1.75)),
    W = cols == 1 ? [7, 48, 13, 17, 15] : cols == 2 ? [10, 49, 14, 15, 12] : [12, 43, 18, 17, 10],
    cw = (186 - 5 * (cols - 1)) / cols;
  /* long names shrink to fit their cell instead of being cut off */
  rows.forEach((x) => {
    const room = (((cw * W[1]) / 100 - 2.5) * 72) / 25.4;
    const g2 = document.createElement("canvas").getContext("2d");
    g2.font = fs + "pt Arial,Helvetica,sans-serif";
    const w = g2.measureText(x.i).width * 0.75;
    x.f = w > room ? Math.max(6, (fs * room) / w) : fs;
  });
  return {
    rows,
    N,
    cols,
    per,
    rh,
    flow,
    fs,
    W,
    cw,
    head: ["#", "Item", "Unit", "Qty", cols == 3 ? "OK" : "Status"],
  };
}
function dispPrint(L) {
  const P = dspPlan(L),
    { rows, cols, per, rh, flow, fs, W } = P,
    box = "<span class=bx></span>";
  const tbl = (a, st) =>
    `<table><colgroup>${W.map((w) => `<col style="width:${w}%">`).join("")}</colgroup><tr>${P.head.map((h, k) => `<th${k == 3 ? " class=r" : k == 4 ? " class=c" : ""}>${h}</th>`).join("")}</tr>${a.map((x, k) => `<tr><td>${st + k + 1}</td><td style="font-size:${x.f.toFixed(1)}pt">${E(x.i)}</td><td>${E(x.u)}</td><td class=r>${x.q}</td><td class=c>${box}</td></tr>`).join("")}</table>`;
  const parts = [];
  for (let c = 0; c < cols; c++) {
    const a = rows.slice(c * per, (c + 1) * per);
    if (a.length || c == 0) parts.push(tbl(a, c * per));
  }
  const sg = (t) => `<div><b>${t}</b><small>Name and signature</small></div>`;
  return `<div class="dsp${flow ? " dsp-flow" : ""}" style="--dfs:${fs.toFixed(1)}pt;--drh:${rh.toFixed(2)}mm"><div class=dsp-h><img src="${LOGO}" alt=""><div><b>Daily dispatch slip</b><span>Smashed Burgers · Stock dispatch</span></div></div><div class=dsp-meta><div>Branch<b>${E(DB)}</b></div><div>Date<b>${dl(DD)}</b></div><div>Items<b>${P.N}</b></div></div><div class="dsp-body${cols > 1 ? " cols" : ""}">${parts.join("")}</div><div class=dsp-sg>${sg("Dispatched by")}${sg("Received by")}</div></div>`;
}
function dispDaily() {
  const L = S.dp.map((x, i) => ({ x, i })).filter((o) => o.x.d == DD && o.x.b == DB);
  return `<div class="card np"><div class=f><label>Date<input type=date class="vc expense-date" value="${DD}" onchange="DD=this.value||DD;r()"></label><label>Branch<select class=vc onchange="DB=this.value;r()">${opts(S.br, DB)}</select></label></div>
<div class="f adm np"><label>Item<input id=di list=il placeholder="Start typing" oninput="dh()"></label><datalist id=il>${S.items.map((i) => `<option>${E(i.n)}`).join("")}</datalist><label>Quantity<input id=dq type=number step=any></label><button class=b onclick="addD()">Add line</button><span id=dhn class=note></span></div></div>
<div class="card slip"><h3>${E(DB)} branch · ${dl(DD)}</h3><table><tr><th>#</th><th>Item</th><th>Unit</th><th class=r>Quantity</th><th class=np></th><th class=ps>Status</th></tr>${
    L.map((o, k) => {
      const it = S.items.find((i) => i.n == o.x.i) || { u: "" };
      return `<tr><td>${k + 1}</td><td><input class=w list=il value="${E(o.x.i)}" onchange="dpI(${o.i},this.value)"></td><td>${E(it.u)}</td><td class=r><input type=number step=any value="${o.x.q || ""}" onchange="S.dp[${o.i}].q=n(this.value);save();r()"></td><td class=np><button class=x onclick="S.dp.splice(${o.i},1);save();r()">✕</button></td><td class=ps></td></tr>`;
    }).join("") ||
    "<tr><td colspan=6 class=empty>Nothing added for this branch and date yet.</td></tr>"
  }</table>
<div class=sg><div>Dispatched by<small>Name and signature</small></div><div>Received by<small>Name and signature</small></div></div></div>${dispPrint(L)}`;
}
function addD() {
  const it = S.items.find((i) => i.n == g("di").trim()),
    qn = n(g("dq"));
  if (!it) return alert("Choose an item from the list.");
  if (
    qn > 0 &&
    qn > stock(it) &&
    !confirm(
      "Only " + +stock(it).toFixed(2) + " " + it.u + " in stock. Dispatch " + qn + " anyway?",
    )
  )
    return;
  S.dp.push({ d: DD, b: DB, i: it.n, q: qn });
  save();
  toast("Line added");
  r();
}
/* ---------- Vendors ---------- */
function vend() {
  const R = S.vd.map((v) => ({ v, ...vs(v) }));
  return `<div class=stats><div class=stat><span>Total due</span><b class=${sum(R, (x) => x.d) > 0 ? "neg" : "pos"}>${fm(sum(R, (x) => x.d))}</b></div><div class=stat><span>Total received</span><b>${fm(sum(R, (x) => x.r))}</b></div><div class=stat><span>Total paid</span><b>${fm(sum(R, (x) => x.p))}</b></div></div>
<div class="card adm np"><h3>Record a payment</h3><div class=f><label>Date<input id=pd2 type=date class=expense-date value="${today()}"></label><label>Vendor<select id=pv>${opts(S.vd.map((v) => v.n))}</select></label><label>Amount paid<input id=pa type=number></label><button class=b onclick="addP()">Save payment</button></div><div class=f style="margin-top:10px"><label>Add vendor · name<input id=nv></label><label>Opening due<input id=no type=number></label><button class=b2 onclick="addV()">Add vendor</button></div></div>
<div class=card><h3>Vendor balances</h3><table><tr><th>Vendor</th><th class=r>Opening due</th><th class=r>Received</th><th class=r>Paid</th><th class=r>Due</th></tr>${R.map((x) => `<tr><td>${E(x.v.n)}</td><td class=r><input type=number value="${x.v.o}" onchange="S.vd[${S.vd.indexOf(x.v)}].o=n(this.value);save();r()"></td><td class=r>${fm(x.r)}</td><td class=r>${fm(x.p)}</td><td class="r ${x.d > 0 ? "neg" : ""}"><b>${fm(x.d)}</b></td></tr>`).join("")}<tfoot><tr><td>Total</td><td class=r>${fm(sum(R, (x) => x.v.o))}</td><td class=r>${fm(sum(R, (x) => x.r))}</td><td class=r>${fm(sum(R, (x) => x.p))}</td><td class=r>${fm(sum(R, (x) => x.d))}</td></tr></tfoot></table></div>
<div class=card><h3>Payments made</h3><table><tr><th>Date</th><th>Vendor</th><th class=r>Amount</th><th class=np></th></tr>${
    S.py
      .map((x, i) => ({ x, i }))
      .sort((a, b) => (a.x.d < b.x.d ? 1 : -1))
      .map(
        (o) =>
          `<tr><td><input type=date class=expense-date value="${E(o.x.d)}" onchange="pyE(${o.i},'d',this.value)"></td><td><select onchange="pyE(${o.i},'v',this.value)">${opts(
            S.vd.map((v) => v.n),
            o.x.v,
          )}</select></td><td class=r><input type=number min=0 value="${o.x.a}" onchange="pyE(${o.i},'a',this.value)"></td><td class=np><button class=x onclick="if(confirm('Delete this payment?')){S.py.splice(${o.i},1);save();r()}">✕</button></td></tr>`,
      )
      .join("") || "<tr><td colspan=4 class=empty>No payments recorded yet.</td></tr>"
  }</table></div>`;
}
const dpI = (i, v) => {
  const it = S.items.find((x) => x.n == v.trim());
  if (!it) {
    toast("Choose an existing item");
    return r();
  }
  S.dp[i].i = it.n;
  save();
  r();
};
const pyE = (i, f, v) => {
  if (f == "d" && !v) return r();
  S.py[i][f] = f == "a" ? n(v) : String(v).trim();
  save();
  r();
};
const addP = () => {
  const a = n(g("pa"));
  if (a) {
    S.py.push({ d: g("pd2"), v: g("pv"), a });
    save();
    toast("Payment saved");
    r();
  } else alert("Enter the amount paid.");
};
const addV = () => {
  const v = g("nv").trim().toUpperCase();
  if (v && !S.vd.some((x) => x.n == v)) {
    S.vd.push({ n: v, o: n(g("no")) });
    save();
    toast("Vendor added");
    r();
  }
};
/* ---------- Salary ---------- */
let SMT = "sal",
  DY = today().slice(0, 4);
const MO = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"],
  MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const actIn = (s, m) => (!s.j || m >= s.j) && (!s.x || m < s.x),
  dof = (id, m) => n(((S.pr[DY + "-" + m] || {})[id] || {}).o);
const dofSet = (id, m, v) => {
  const k = DY + "-" + m,
    p = (S.pr[k] = S.pr[k] || {});
  p[id] = Object.assign({ d: 30, o: 0, f: 0, a: 0 }, p[id]);
  p[id].o = Math.max(0, n(v));
  save();
  r();
};
function dayoffs() {
  const L = S.st.filter((s) => s.br == SB && MO.some((m) => actIn(s, DY + "-" + m))),
    R = L.map((s) => {
      const v = MO.map((m) => dof(s.id, m));
      return {
        s,
        v,
        reg: sum(v, (x) => Math.min(x, 4)),
        ext: sum(v, (x) => Math.max(0, x - 4)),
        tot: sum(v, (x) => x),
      };
    });
  return `<div class=card><div class=f><label>Year<input class=vc type=number min=2020 max=2100 value="${DY}" onchange="DY=this.value||DY;r()"></label><label>Branch<select class=vc onchange="SB=this.value;r()">${opts(S.br, SB)}</select></label><span class=pill>${L.length} staff</span></div>
<table><tr><th>#</th><th>Name</th>${MN.map((m) => `<th class=r>${m}</th>`).join("")}<th class=r>Regular used</th><th class=r>Extra used</th><th class=r>Extra left</th><th class=r>Yearly total</th></tr>${R.map((x, i) => `<tr><td>${i + 1}</td><td>${E(x.s.n)}</td>${x.v.map((v, j) => `<td class=r><input type=number min=0 style="width:54px" value="${v || ""}" onchange="dofSet(${x.s.id},'${MO[j]}',this.value)"></td>`).join("")}<td class=r>${x.reg}</td><td class=r>${x.ext}</td><td class="r ${x.ext > 12 ? "neg" : ""}">${12 - x.ext}</td><td class=r><b>${x.tot}</b></td></tr>`).join("") || "<tr><td colspan=17 class=empty>No staff in this branch for this year.</td></tr>"}<tfoot><tr><td></td><td>Total</td>${MO.map((m, j) => `<td class=r>${sum(R, (x) => x.v[j])}</td>`).join("")}<td class=r>${sum(R, (x) => x.reg)}</td><td class=r>${sum(R, (x) => x.ext)}</td><td class=r>${sum(R, (x) => 12 - x.ext)}</td><td class=r>${sum(R, (x) => x.tot)}</td></tr></tfoot></table></div>`;
}
const sal = () =>
  `<div class="seg np" style="margin-bottom:14px">${[
    ["sal", "Salary Management"],
    ["off", "Yearly Day Offs"],
  ]
    .map(
      ([k, l]) =>
        `<button class="${SMT == k ? "b" : "b2"} vc" onclick="SMT='${k}';r()">${l}</button>`,
    )
    .join("")}</div>` + (SMT == "off" ? dayoffs() : salM());
function salM() {
  const L = S.st.filter((s) => s.br == SB && act(s)),
    secs = [...new Set(L.map((s) => s.sec))];
  return `<div class=card><div class=f>${mon()}<label>Branch<select class=vc onchange="SB=this.value;r()">${opts(S.br, SB)}</select></label><span class=pill>${L.length} / 40 staff</span></div>
<table><tr><th>#</th><th>Name</th><th class=r>Working days</th><th class=r>Day off</th><th class=r>Fine</th><th class=r>Basic salary</th><th class=r>Advance</th><th class=r>Total salary</th><th class=np></th><th class=ps>Signature</th></tr>${
    secs
      .map(
        (sc) =>
          `<tr class=sec><td colspan=9>${E(sc)}</td><td class=ps></td></tr>` +
          L.filter((s) => s.sec == sc)
            .map((s, i) => {
              const r2 = rec(s.id);
              return `<tr><td>${i + 1}</td><td><input class=w value="${E(s.n)}" onchange="sN(${s.id},this.value)"></td><td class=r><input type=number max=31 value="${r2.d}" onchange="sp(${s.id},'d',this.value)"></td><td class=r><input type=number value="${r2.o}" onchange="sp(${s.id},'o',this.value)"></td><td class=r><input type=number value="${r2.f}" onchange="sp(${s.id},'f',this.value)"></td><td class=r><input type=number value="${bas(s)}" onchange="sb(${s.id},this.value)"></td><td class=r><input type=number value="${r2.a}" onchange="sp(${s.id},'a',this.value)"></td><td class=r><b>${fm(net(s))}</b></td><td class=np><button class=x title="Remove from this month onward" onclick="rmS(${s.id})">✕</button></td><td class=ps></td></tr>`;
            })
            .join(""),
      )
      .join("") ||
    "<tr><td colspan=10 class=empty>No staff in this branch yet. Add staff below.</td></tr>"
  }<tfoot><tr><td colspan=7>${E(SB)} total</td><td class=r>${fm(sum(L, net))}</td><td class=np></td><td class=ps></td></tr></tfoot></table></div>
<div class="card adm np"><h3>Add staff to ${E(SB)}</h3><div class=f><label>Name<input id=sn></label><label>Section<input id=ss2 list=sl value="General"></label><datalist id=sl>${secs.map((x) => `<option>${E(x)}`).join("")}</datalist><label>Basic salary<input id=sbv type=number></label><button class=b onclick="addS()">Add staff</button></div></div>
<div class=card><h3>All branches · ${ml(M)}</h3><table><tr><th>Branch</th><th class=r>Staff</th><th class=r>Total salary</th></tr>${S.br.map((b) => `<tr><td>${E(b)}</td><td class=r>${S.st.filter((s) => s.br == b && act(s)).length}</td><td class=r>${fm(salB(b))}</td></tr>`).join("")}<tfoot><tr><td>Total</td><td class=r>${S.st.filter(act).length}</td><td class=r>${fm(sum(S.st.filter(act), net))}</td></tr></tfoot></table></div>`;
}
const sN = (id, v) => {
  const s = S.st.find((x) => x.id == id);
  if (s && v.trim()) {
    s.n = v.trim();
    save();
  }
  r();
};
const sp = (id, f, v) => {
  ((S.pr[M] = S.pr[M] || {})[id] = S.pr[M][id] || { d: 30, o: 0, f: 0, a: 0 })[f] =
    f == "d" ? Math.min(31, n(v)) : n(v);
  save();
  r();
};
const sb = (id, v) => {
  const s = S.st.find((x) => x.id == id);
  s.h = s.h || {};
  s.h[M] = n(v);
  save();
  r();
};
const rmS = (id) => {
  const s = S.st.find((x) => x.id == id);
  if (
    confirm(
      "Remove " +
        s.n +
        " from the salary sheet from " +
        M +
        " onward? Earlier months keep their record.",
    )
  ) {
    s.x = M;
    save();
    r();
  }
};
function addS() {
  if (S.st.filter((s) => s.br == SB && act(s)).length >= 40)
    return alert("This branch already has 40 staff.");
  const a = g("sn").trim();
  if (!a) return alert("Enter the staff name.");
  S.st.push({ id: S.nid++, br: SB, sec: g("ss2").trim() || "General", n: a, b: n(g("sbv")), j: M });
  save();
  toast("Staff added");
  r();
}
/* ---------- Reviews ---------- */
const ISSUES = [
  "Taste",
  "Cold or not fresh",
  "Late delivery",
  "Wrong or missing item",
  "Portion size",
  "Packaging",
  "Price",
  "Other",
];
const RSORT = [
  ["d-", "Newest first"],
  ["d+", "Oldest first"],
  ["c-", "Most complained item"],
  ["n+", "Item A to Z"],
  ["s+", "Lowest stars first"],
  ["s-", "Highest stars first"],
  ["t+", "Issue type"],
  ["o+", "Open first"],
];
let RV = { d: today(), i: "", c: "", s: 1, t: "Taste", n: "" },
  RW = { q: "", c: "", i: "", s: "", t: "", o: "d-", f: "", e: "" },
  RM = "";
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
  stars = (k) => "★".repeat(k) + "☆".repeat(Math.max(0, 3 - k));
function revw() {
  const ql = RW.q.toLowerCase(),
    L = S.rv.filter(
      (x) =>
        (!RW.f || x.d >= RW.f) &&
        (!RW.e || x.d <= RW.e) &&
        (!ql || x.n.toLowerCase().includes(ql) || (x.tx || "").toLowerCase().includes(ql)) &&
        (!RW.c || x.ch == RW.c) &&
        (!RW.i || x.tg == RW.i) &&
        (!RW.s || x.s == +RW.s) &&
        (!RW.t || (RW.t == "open" ? !x.ok : !!x.ok)),
    ),
    G = {};
  L.forEach((x) => {
    const k = x.n || "(no item)",
      a = (G[k] = G[k] || { k, c: 0, s: 0, o: 0, t: {} });
    a.c++;
    a.s += x.s;
    if (!x.ok) a.o++;
    a.t[x.tg] = (a.t[x.tg] || 0) + 1;
  });
  const GL = Object.values(G).sort((a, b) => b.c - a.c || a.k.localeCompare(b.k)),
    key = RW.o[0],
    dir = RW.o[1] == "-" ? -1 : 1,
    fn = {
      d: (x) => x.d,
      c: (x) => -G[x.n || "(no item)"].c,
      n: (x) => (x.n || "~").toLowerCase(),
      s: (x) => x.s,
      t: (x) => x.tg,
      o: (x) => (x.ok ? 1 : 0),
    }[key];
  const R = L.slice().sort((a, b) => {
    const u = fn(a),
      v = fn(b);
    return (u > v ? 1 : u < v ? -1 : 0) * (key == "c" ? 1 : dir) || (a.d < b.d ? 1 : -1);
  });
  const open = L.filter((x) => !x.ok).length;
  GLN = GL.slice(0, 10).map((a) => a.k);
  return `<div class=stats><div class=stat><span>Bad reviews</span><b>${L.length}</b></div><div class=stat><span>Still open</span><b class=${open ? "neg" : "pos"}>${open}</b></div><div class=stat><span>Average stars</span><b>${L.length ? (sum(L, (x) => x.s) / L.length).toFixed(1) : "-"}</b></div><div class=stat><span>Most complained item</span><b style="white-space:normal;font-size:16px">${GL.length ? E(GL[0].k) + " (" + GL[0].c + ")" : "-"}</b></div></div>
<div class="card adm np"><h3>Add review screenshots</h3><div class=f><label>Date of review<input type=date class=expense-date value="${RV.d}" onchange="RV.d=this.value||RV.d"></label><label>Item<input list=rvn value="${E(RV.i)}" placeholder="Menu item" onchange="RV.i=this.value"></label><datalist id=rvn>${live()
    .map((m) => `<option>${E(m.n)}`)
    .join(
      "",
    )}</datalist><label>Channel<select onchange="RV.c=this.value"><option value="">Not sure</option>${opts(S.units, RV.c)}</select></label><label>Stars<select onchange="RV.s=+this.value">${[1, 2, 3].map((k) => `<option value=${k}${RV.s == k ? " selected" : ""}>${stars(k)} ${k} star${k > 1 ? "s" : ""}</option>`).join("")}</select></label><label>Problem<select onchange="RV.t=this.value">${opts(ISSUES, RV.t)}</select></label></div>
<div class=f><label>Note<input value="${E(RV.n)}" style="width:320px" onchange="RV.n=this.value"></label><label>Screenshots<input id=rvf type=file accept="image/*" multiple onchange="addRv(this.files)"></label></div><p class=note>${E(RM)}</p></div>
<div class=card><div class=f><label>From<input type=date class="vc expense-date" value="${RW.f}" onchange="RW.f=this.value;r()"></label><label>To<input type=date class="vc expense-date" value="${RW.e}" onchange="RW.e=this.value;r()"></label><label>Channel<select class=vc onchange="RW.c=this.value;r()"><option value="">All</option>${opts(S.units, RW.c)}</select></label><label>Problem<select class=vc onchange="RW.i=this.value;r()"><option value="">All</option>${opts(ISSUES, RW.i)}</select></label><label>Stars<select class=vc onchange="RW.s=this.value;r()"><option value="">All</option>${[1, 2, 3].map((k) => `<option value=${k}${RW.s == k ? " selected" : ""}>${k} star${k > 1 ? "s" : ""}</option>`).join("")}</select></label><label>Status<select class=vc onchange="RW.t=this.value;r()"><option value="">All</option><option value=open${RW.t == "open" ? " selected" : ""}>Open</option><option value=done${RW.t == "done" ? " selected" : ""}>Resolved</option></select></label><label>Sort by<select class=vc onchange="RW.o=this.value;r()">${RSORT.map(([k, l]) => `<option value="${k}"${k == RW.o ? " selected" : ""}>${l}</option>`).join("")}</select></label><label>Search item or note<input id=rvs class=vc value="${E(RW.q)}" oninput="RW.q=this.value;r()"></label><button class="b2 vc np" onclick="RW={q:'',c:'',i:'',s:'',t:'',o:'d-',f:'',e:''};r()">Clear filters</button></div></div>
${
  GL.length
    ? `<div class=card><h3>Items with the most bad reviews</h3><table><tr><th>Item</th><th class=r>Reviews</th><th class=r>Open</th><th class=r>Average stars</th><th>Main problem</th><th class=np></th></tr>${GL.slice(
        0,
        10,
      )
        .map(
          (a, i) =>
            `<tr><td>${E(a.k)}</td><td class=r><b>${a.c}</b></td><td class="r ${a.o ? "neg" : ""}">${a.o}</td><td class=r>${(a.s / a.c).toFixed(1)}</td><td>${E(Object.entries(a.t).sort((p, q) => q[1] - p[1])[0][0])}</td><td class=np><button class="b2 vc" onclick="RW.q=GLN[${i}];r()">Show</button></td></tr>`,
        )
        .join("")}</table></div>`
    : ""
}
<div class=card><h3>${R.length} review${R.length == 1 ? "" : "s"}</h3>${
    R.length
      ? `<div class=rg>${R.map(
          (
            x,
          ) => `<div class="rc${x.ok ? " done" : ""}"><div class=rimg onclick="zoom(this.querySelector('img'))"><img data-iid="${E(x.im)}" alt="Review screenshot"><span>Loading picture...</span></div><div class=rb><div class=rt><input list=rvn value="${E(x.n)}" placeholder="Item" onchange="rvE('${E(x.id)}','n',this.value)"><span class=stars>${stars(x.s)}</span></div>
<div class=f style="margin:0;gap:6px"><select onchange="rvE('${E(x.id)}','s',this.value)">${[1, 2, 3].map((k) => `<option value=${k}${x.s == k ? " selected" : ""}>${k} star${k > 1 ? "s" : ""}</option>`).join("")}</select><select onchange="rvE('${E(x.id)}','tg',this.value)">${opts(ISSUES, x.tg)}</select></div>
<input value="${E(x.tx || "")}" placeholder="Note" onchange="rvE('${E(x.id)}','tx',this.value)"><div class=rt><span class=tag>${x.ch ? E(x.ch) : "Channel not set"}</span><input type=date class=expense-date value="${E(x.d)}" style="width:140px" onchange="rvE('${E(x.id)}','d',this.value)"></div>
<div class=rt><label><input type=checkbox ${x.ok ? "checked" : ""} onchange="rvE('${E(x.id)}','ok',this.checked)"> Resolved</label><button class="x np" title="Delete review" onclick="delRv('${E(x.id)}')">✕</button></div></div></div>`,
        ).join("")}</div>`
      : ""
  }</div>`;
}
let GLN = [];
const rvE = (id, f, v) => {
  const x = S.rv.find((o) => o.id == id);
  if (!x) return;
  x[f] = f == "s" ? +v : f == "ok" ? !!v : typeof v == "string" ? v.trim() : v;
  save();
  r();
};
async function delRv(id) {
  if (!confirm("Delete this review and its screenshot?")) return;
  const x = S.rv.find((o) => o.id == id);
  S.rv = S.rv.filter((o) => o.id != id);
  if (x) await imgDel(x.im);
  save();
  toast("Deleted");
  r();
}
async function addRv(fl) {
  const F = [...fl].filter((f) => /^image\//.test(f.type));
  if (!F.length) {
    RM = "Please choose image files .";
    r();
    return;
  }
  const base = { d: RV.d || today(), n: RV.i.trim(), ch: RV.c, s: RV.s, tg: RV.t, tx: RV.n.trim() };
  let ok = 0;
  try {
    for (const f of F) {
      RM = "Saving picture " + (ok + 1) + " of " + F.length + "...";
      r();
      const b = await shrink(f),
        id = uid();
      await imgPut(id, b);
      S.rv.push(Object.assign({ id, ok: false, im: id }, base));
      ok++;
      save();
    }
    RM = "";
    toast(ok + " review" + (ok > 1 ? "s" : "") + " added");
  } catch (e) {
    RM = "Could not save the picture (" + e.message + "). " + ok + " saved.";
  }
  r();
}
document.addEventListener("paste", (e) => {
  if (T[tab] == "Reviews" && !RO && e.clipboardData && e.clipboardData.files.length)
    addRv(e.clipboardData.files);
});
/* ---------- Wastage ---------- */
let WF = today().slice(0, 8) + "01",
  WT = today(),
  WM = "";
let WV = "ov";
const wvNav = () =>
  `<div class="seg np sales-switch">${[
    ["ov", "Overview"],
    ["ing", "Ingredient wastage"],
    ["oth", "On the house"],
  ]
    .map(
      ([k, l]) =>
        `<button class="${WV === k ? "b" : "b2"} vc" onclick="WV='${k}';r()">${l}</button>`,
    )
    .join("")}</div>`;
const wRange = () =>
  `<div class=card><div class=f><label>From<input type=date class="vc expense-date" value="${WF}" onchange="WF=this.value||WF;r()"></label><label>To<input type=date class="vc expense-date" value="${WT}" onchange="WT=this.value||WT;r()"></label></div></div>`;
const wPhoto = (x) =>
  x.im ? `<img class=wth data-iid="${E(x.im)}" alt="Wastage photo" onclick="zoom(this)">` : "-";
function wast() {
  const inR = (x) => x.d >= WF && x.d <= WT,
    srt2 = (a, b) => (a.x.d < b.x.d ? 1 : a.x.d > b.x.d ? -1 : b.i - a.i),
    I = S.wa
      .map((x, i) => ({ x, i }))
      .filter((o) => o.x.ing && inR(o.x))
      .sort(srt2),
    O = S.oh
      .map((x, i) => ({ x, i }))
      .filter((o) => inR(o.x))
      .sort(srt2),
    old = S.wa
      .map((x, i) => ({ x, i }))
      .filter((o) => !o.x.ing && inR(o.x))
      .sort(srt2),
    ti = sum(I, (o) => n(o.x.a)),
    to = sum(O, (o) => n(o.x.a));
  let h = "";
  if (WV == "ing")
    h = `<div class="card adm np"><h3>Record ingredient wastage</h3><div class=f><label>Date<input id=wd type=date class=expense-date value="${today()}"></label><label>Ingredient<input id=wi list=wl placeholder="Inventory item" oninput="wAmt()"></label><datalist id=wl>${S.items.map((i) => `<option value="${E(i.n)}">`).join("")}</datalist><label>Quantity wasted<input id=wq type=number min=0 step=any oninput="wAmt()"></label><label>Branch<select id=wb>${opts(S.br)}</select></label></div><div class=f><label>Note<input id=wn style="width:300px" placeholder="Reason"></label><label>Photo evidence<input id=wf type=file accept="image/*"></label><button class=b onclick="addW()">Save wastage</button></div><p class=note id=wcost>${E(WM) || "Cost: -"}</p></div>${wRange()}<div class=card><div class=stats style="margin-bottom:0"><div class=stat><span>Records</span><b>${I.length}</b></div><div class=stat><span>Wasted value</span><b class=neg>${fm(ti)}</b></div></div></div><div class=card><table><tr><th>#</th><th>Date</th><th>Ingredient</th><th>Branch</th><th class=r>Quantity</th><th class=r>Cost</th><th>Note</th><th>Photo</th><th class=np></th></tr>${I.map((o, k) => `<tr><td>${k + 1}</td><td><input type=date class=expense-date value="${E(o.x.d)}" onchange="wE(${o.i},'d',this.value)"></td><td>${E(o.x.i)}</td><td><select onchange="wE(${o.i},'b',this.value)">${opts(S.br, o.x.b)}</select></td><td class=r><input type=number min=0 step=any value="${o.x.q}" onchange="wE(${o.i},'q',this.value)"> ${E(o.x.u || "")}</td><td class=r>${fm(o.x.a)}</td><td><input class=w value="${E(o.x.n || "")}" onchange="wE(${o.i},'n',this.value)"></td><td>${wPhoto(o.x)}</td><td class=np><button class=x title="Delete" onclick="delW(${o.i})">✕</button></td></tr>`).join("") || "<tr><td colspan=9 class=empty>No ingredient wastage in this date range.</td></tr>"}<tfoot><tr><td colspan=5>Total</td><td class=r>${fm(ti)}</td><td colspan=3></td></tr></tfoot></table></div>`;
  else if (WV == "oth")
    h = `<div class="card adm np"><h3>Record food taken on the house</h3><div class=f><label>Date<input id=od type=date class=expense-date value="${today()}"></label><label>Menu item<input id=oi list=ol placeholder="Item name" oninput="oAmt()"></label><datalist id=ol>${live()
      .map((m) => `<option value="${E(m.n)}">`)
      .join(
        "",
      )}</datalist><label>Quantity<input id=oq type=number min=0 step=any oninput="oAmt()"></label><label>Branch<select id=ob>${opts(S.br)}</select></label><label>Taken by<input id=ow placeholder="e.g. Owner"></label></div><div class=f><label>Note<input id=on style="width:300px" placeholder="Optional"></label><button class=b onclick="addO()">Save</button></div><p class=note id=ocost>Cost: -</p></div>${wRange()}<div class=card><div class=stats style="margin-bottom:0"><div class=stat><span>Records</span><b>${O.length}</b></div><div class="stat stat-oh"><span>Cost charged to P&amp;L</span><b>${fm(to)}</b></div></div></div><div class=card><table><tr><th>#</th><th>Date</th><th>Item</th><th>Branch</th><th class=r>Quantity</th><th class=r>Unit cost</th><th class=r>Total cost</th><th>Taken by</th><th>Note</th><th class=np></th></tr>${O.map((o, k) => `<tr><td>${k + 1}</td><td><input type=date class=expense-date value="${E(o.x.d)}" onchange="oE(${o.i},'d',this.value)"></td><td>${E(o.x.i)}</td><td><select onchange="oE(${o.i},'b',this.value)">${opts(S.br, o.x.b)}</select></td><td class=r><input type=number min=0 step=any value="${o.x.q}" onchange="oE(${o.i},'q',this.value)"></td><td class=r>${fm(o.x.c)}</td><td class=r>${fm(o.x.a)}</td><td><input class=w value="${E(o.x.w || "")}" onchange="oE(${o.i},'w',this.value)"></td><td><input class=w value="${E(o.x.n || "")}" onchange="oE(${o.i},'n',this.value)"></td><td class=np><button class=x title="Delete" onclick="delO(${o.i})">✕</button></td></tr>`).join("") || "<tr><td colspan=10 class=empty>Nothing recorded in this date range.</td></tr>"}<tfoot><tr><td colspan=6>Total</td><td class=r>${fm(to)}</td><td colspan=3></td></tr></tfoot></table></div>`;
  else {
    const by = S.br
        .map((b) => ({
          b,
          i: sum(
            I.filter((o) => o.x.b == b),
            (o) => n(o.x.a),
          ),
          o: sum(
            O.filter((o) => o.x.b == b),
            (o) => n(o.x.a),
          ),
        }))
        .filter((x) => x.i || x.o),
      top = Object.entries(I.reduce((m, o) => ((m[o.x.i] = (m[o.x.i] || 0) + n(o.x.a)), m), {}))
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    h = `${wRange()}<div class=card><div class=stats style="margin-bottom:0"><div class=stat><span>Ingredient wastage</span><b class=neg>${fm(ti)}</b></div><div class="stat stat-oh"><span>On the house</span><b>${fm(to)}</b></div><div class=stat><span>Total charged to P&amp;L</span><b class=neg>${fm(ti + to)}</b></div></div></div>
 <div class=card><h3>By branch</h3><table><tr><th>Branch</th><th class=r>Ingredient wastage</th><th class=r>On the house</th><th class=r>Total</th></tr>${by.map((x) => `<tr><td>${E(x.b)}</td><td class=r>${fm(x.i)}</td><td class=r>${fm(x.o)}</td><td class=r><b>${fm(x.i + x.o)}</b></td></tr>`).join("") || "<tr><td colspan=4 class=empty>Nothing recorded in this date range.</td></tr>"}<tfoot><tr><td>Total</td><td class=r>${fm(ti)}</td><td class=r>${fm(to)}</td><td class=r>${fm(ti + to)}</td></tr></tfoot></table></div>
 <div class=card><h3>Most wasted ingredients</h3><table><tr><th>Ingredient</th><th class=r>Cost</th></tr>${top.map(([k, v]) => `<tr><td>${E(k)}</td><td class=r>${fm(v)}</td></tr>`).join("") || "<tr><td colspan=2 class=empty>No ingredient wastage in this date range.</td></tr>"}</table></div>
 ${old.length ? `<div class=card><h3>Earlier wastage records · ${old.length}</h3><table><tr><th>Date</th><th>Item</th><th>Branch</th><th class=r>Quantity</th><th class=r>Amount</th><th>Note</th><th class=np></th></tr>${old.map((o) => `<tr><td>${E(o.x.d)}</td><td>${E(o.x.i)}</td><td>${E(o.x.b || "")}</td><td class=r>${o.x.q}</td><td class=r>${fm(o.x.a)}</td><td>${E(o.x.n || "")}</td><td class=np><button class=x title="Delete" onclick="delW(${o.i})">✕</button></td></tr>`).join("")}</table></div>` : ""}`;
  }
  return wvNav() + h;
}
const wAmt = () => {
  const it = S.items.find((x) => x.n == g("wi").trim()),
    q = n(g("wq")),
    el = document.getElementById("wcost");
  if (el)
    el.textContent = it
      ? `Unit price ${fm(it.p)} per ${it.u || "unit"} · cost ${fm(Math.round(q * n(it.p)))} · in stock ${+stock(it).toFixed(2)} ${it.u || ""}`
      : "Cost: pick an ingredient from the list";
};
const oAmt = () => {
  const m = live().find((x) => x.n == g("oi").trim()),
    q = n(g("oq")),
    el = document.getElementById("ocost");
  if (el)
    el.textContent = m
      ? `Cost per item ${fm(m.k)} · total cost ${fm(Math.round(q * n(m.k)))}`
      : "Cost: pick a menu item from the list";
};
let WBUSY = 0;
async function addW() {
  if (WBUSY) return;
  WBUSY = 1;
  try {
    await addW2();
  } finally {
    WBUSY = 0;
  }
}
async function addW2() {
  const d = g("wd"),
    it = S.items.find((x) => x.n == g("wi").trim()),
    qn = n(g("wq")),
    f = document.getElementById("wf").files[0];
  if (!d || qn <= 0) return alert("Enter the date and a quantity above zero.");
  if (!it) return alert("Pick the ingredient from the Inventory list.");
  if (!n(it.p)) return alert("This item has no unit price. Set it in Inventory first.");
  if (f && !/^image\//.test(f.type)) return alert("Please choose a picture.");
  let im = "";
  try {
    if (f) {
      WM = "Saving photo...";
      r();
      im = "wst" + uid();
      await imgPut(im, await shrink(f));
    }
  } catch (e) {
    WM = "Could not save the photo (" + e.message + "). The record was not saved.";
    r();
    return;
  }
  S.wa.push({
    id: uid(),
    d,
    i: it.n,
    u: it.u || "",
    q: qn,
    a: Math.round(qn * n(it.p)),
    b: g("wb"),
    n: g("wn").trim(),
    im,
    ing: 1,
  });
  WM = "";
  save();
  toast("Wastage saved");
  r();
}
function addO() {
  const d = g("od"),
    m = live().find((x) => x.n == g("oi").trim()),
    q = n(g("oq"));
  if (!d || q <= 0) return alert("Enter the date and a quantity above zero.");
  if (!m) return alert("Pick the item from the Menu list.");
  if (!n(m.k)) return alert("This menu item has no cost. Set it in Menu first.");
  S.oh.push({
    id: uid(),
    d,
    i: m.n,
    mid: m.id,
    q,
    c: n(m.k),
    a: Math.round(q * n(m.k)),
    b: g("ob"),
    w: g("ow").trim(),
    n: g("on").trim(),
  });
  save();
  toast("Saved");
  r();
}
const wE = (i, f, v) => {
  const x = S.wa[i];
  if (f == "d" && !String(v).trim()) return r();
  if (f == "q") {
    x.q = n(v);
    const it = S.items.find((t) => t.n == x.i);
    if (it && x.ing) x.a = Math.round(x.q * n(it.p));
  } else x[f] = String(v).trim();
  save();
  r();
};
const oE = (i, f, v) => {
  const x = S.oh[i];
  if (f == "d" && !String(v).trim()) return r();
  if (f == "q") {
    x.q = n(v);
    x.a = Math.round(x.q * n(x.c));
  } else x[f] = String(v).trim();
  save();
  r();
};
async function delW(i) {
  if (!confirm("Delete this wastage record and its photo?")) return;
  const x = S.wa[i];
  S.wa.splice(i, 1);
  if (x && x.im) await imgDel(x.im);
  save();
  r();
}
const delO = (i) => {
  if (!confirm("Delete this record?")) return;
  S.oh.splice(i, 1);
  save();
  r();
};
/* ---------- Admin panel (admin only) ---------- */
const ip = (i, v) => {
  S.items[i].p = n(v);
  save();
  toast("Saved");
  r();
};
const NG = [
  ["Overview", [0]],
  ["Sales", [1, 3, 2]],
  ["Operations", [5, 6, 10, 7]],
  ["Finance", [4]],
  ["People", [8]],
];
const canSee = (i) =>
  role == "limited"
    ? [1, 4, 6].includes(i)
    : role == "cashier"
      ? [4, 5, 6, 10].includes(i)
      : i != 9 || role == "admin";
const goN = (i) => {
    tab = i;
    q = "";
    if (i == 4) XT = "o";
    r();
  },
  goT = goN;
const nl = (i) =>
  `<a class="${i == tab ? "on" : ""}" role=button tabindex=0 ${i == tab ? "aria-current=page" : ""} onkeydown="if(event.key=='Enter'||event.key==' '){event.preventDefault();this.click()}" onclick="goN(${i})">${IC[i]}<span>${T[i]}</span></a>`;
const navHtml = () =>
  NG.map(([g, a]) => {
    const v = a.filter(canSee);
    return v.length ? `<div class=ng>${g}</div>` + v.map(nl).join("") : "";
  }).join("") +
  (canSee(9) ? `<div class=navadm><div class=ng>Administration</div>${nl(9)}</div>` : "");
const addBr = () => {
  const v = g("nbr").trim();
  if (!v) return;
  if (S.br.some((b) => b.toLowerCase() == v.toLowerCase()))
    return alert("That branch already exists.");
  S.br.push(v);
  [v + " - Dine In", v + " Foodpanda"].forEach((u) => {
    if (!S.units.includes(u)) S.units.push(u);
  });
  save();
  toast("Branch added");
  r();
};
const rmX = (i) => {
  if (
    confirm(
      'Remove the expense line "' +
        S.ec[i] +
        '" from the Expenses table? Amounts already saved stay in your data.',
    )
  ) {
    S.ec.splice(i, 1);
    save();
    r();
  }
};
const orphans = () => [...S.cx, ...S.ci].filter((x) => !S.br.includes(x.k));
const clrOrphans = () => {
  const a = orphans().length;
  if (
    a &&
    confirm(
      "Delete " +
        a +
        ' old cash entries that belong to the removed "Smashed Burger" cash book? This cannot be undone. Download a backup first if unsure.',
    )
  ) {
    S.cx = S.cx.filter((x) => S.br.includes(x.k));
    S.ci = S.ci.filter((x) => S.br.includes(x.k));
    save();
    toast("Old entries deleted");
    r();
  }
};
function admn() {
  const c = calc(),
    sl = sum(c, (x) => x.sale),
    ex = sum(c, (x) => x.exp),
    pf = sl - ex,
    due = sum(S.vd, (v) => vs(v).d),
    pay = sum(S.st.filter(act), net),
    inv2 = sum(S.items, (i) => Math.max(0, stock(i)) * i.p);
  const pendU0 = payPending(c),
    adjN = S.units.filter((u) => !FPU(u) && Object.values(adjOf(M, u)).some((v) => n(v))).length,
    sd = sum(
      Object.keys(S.ds).filter((d) => d.startsWith(M)),
      (d) => Object.keys(S.ds[d]).length,
    ),
    xl = S.ec.filter((cn) => S.br.some((b) => gx(b, cn))).length,
    as = S.st.filter(act),
    rd2 = as.filter((s) => (S.pr[M] || {})[s.id]).length,
    rcm = S.rc.filter((x) => x.d.startsWith(M)).length,
    pym = S.py.filter((x) => x.d.startsWith(M)).length,
    ago = S.lb ? Math.floor((new Date(today()) - new Date(S.lb)) / 864e5) : null;
  const pill = (ok, t) => `<span class="pill ${ok ? "okp" : "bad"}">${t}</span>`,
    go = (i) => `<button class="b2 np" onclick="goT(${i})">Open</button>`;
  const chk = [
    [
      "Item sales entered",
      sd > 0,
      sd + " branch sales record" + (sd == 1 ? "" : "s") + " saved",
      1,
    ],
    [
      "Bills and rent entered",
      xl > 0,
      xl + " expense line" + (xl == 1 ? "" : "s") + " filled in",
      4,
    ],
    [
      "Salary sheet updated",
      as.length > 0 && rd2 == as.length,
      rd2 + " of " + as.length + " staff have attendance saved",
      8,
    ],
    ["Stock received recorded", rcm > 0, rcm + " stock-in entr" + (rcm == 1 ? "y" : "ies"), 5],
    ["Vendor payments recorded", pym > 0, pym + " payment" + (pym == 1 ? "" : "s"), 7],
    [
      "Dine In charges and adjustments",
      adjN > 0,
      adjN +
        " Dine In branch" +
        (adjN == 1 ? "" : "es") +
        " with VAT, service charge, gift or discount entered",
      1,
    ],
    [
      "Foodpanda paychecks entered",
      pendU0 === 0,
      c.filter((x) => x.fp).length -
        pendU0 +
        " of " +
        c.filter((x) => x.fp).length +
        " Foodpanda paychecks entered",
      0,
    ],
  ];
  const mc = S.menu.map((m, i) => ({ m, i })).filter((o) => !o.m.del && !o.m.k),
    ni = S.items.map((it, i) => ({ it, i })).filter((o) => !o.it.p),
    ng = S.items.filter((i) => stock(i) < 0),
    vdue = S.vd
      .map((v) => ({ v, d: vs(v).d }))
      .filter((x) => x.d > 0)
      .sort((a, b) => b.d - a.d),
    ro2 = S.rv.filter((x) => !x.ok).length,
    oc = orphans();
  const ok2 = (t) => `<p class=note style="margin:0">${t}</p>`,
    pendU = c.filter((x) => x.pending),
    pendCard = pendU.length
      ? `<div class="card warn"><h3>Foodpanda paychecks pending · ${pendU.length}</h3><p class=note style="margin:0 0 8px">${E(pendU.map((x) => x.u).join(", "))} still ${pendU.length == 1 ? "needs" : "need"} a paycheck amount for ${ml(M)}. Pending channels are left out of the Dashboard totals.</p><button class="b2 np" onclick="SV='foodpanda';SC='';goT(1)">Enter paychecks</button></div>`
      : "";
  return `<div class=f>${mon()}</div>
<div class=stats><div class=stat><span>Sales</span><b>${fm(sl)}</b></div><div class=stat><span>Total expense</span><b>${fm(ex)}</b></div><div class=stat><span>Profit${sl ? " · " + ((pf / sl) * 100 < -999 ? "below -999" : ((pf / sl) * 100).toFixed(1)) + "%" : ""}</span><b class=${cl(pf)}>${fm(pf)}</b></div><div class=stat><span>Payroll</span><b>${fm(pay)}</b></div><div class=stat><span>Vendor due</span><b>${fm(due)}</b></div><div class=stat><span>Stock value</span><b>${fm(inv2)}</b></div></div>
${pendCard}<div class=card><h3>Monthly checklist · ${ml(M)}</h3><table><tr><th>Task</th><th>Status</th><th class=np></th></tr>${chk.map((x) => `<tr><td>${x[0]}</td><td>${pill(x[1], x[1] ? "Done" : "Pending")} ${E(x[2])}</td><td class=np>${go(x[3])}</td></tr>`).join("")}<tr><td>Backup downloaded</td><td>${pill(ago != null && ago <= 7, ago != null && ago <= 7 ? "Done" : "Pending")} ${ago == null ? "No backup yet" : ago == 0 ? "Backed up today" : "Last backup " + ago + " days ago"}</td><td class=np><button class="b2 np" onclick="bak()">Download now</button></td></tr></table></div>
<div class=card><h3>Issues to fix · ${mc.length + ni.length + ng.length + ro2 + vdue.length}</h3>${(() => {
    const issues = [];
    if (mc.length)
      issues.push({
        t: mc.length + " menu item(s) missing cost",
        tab: 3,
        d: mc
          .slice(0, 5)
          .map((o) => o.m.n)
          .join(", "),
      });
    if (ni.length)
      issues.push({
        t: ni.length + " inventory item(s) missing unit price",
        tab: 5,
        d: ni
          .slice(0, 5)
          .map((o) => o.it.n)
          .join(", "),
      });
    if (ng.length)
      issues.push({
        t: ng.length + " item(s) with negative stock",
        tab: 5,
        d: ng
          .slice(0, 5)
          .map((i) => i.n + " (" + +stock(i).toFixed(2) + " " + i.u + ")")
          .join(", "),
      });
    if (ro2)
      issues.push({
        t: ro2 + " open bad review(s)",
        tab: 2,
        d: "Review and mark resolved in Reviews",
      });
    if (vdue.length)
      issues.push({
        t: vdue.length + " vendor account(s) with outstanding dues",
        tab: 7,
        d: vdue
          .slice(0, 5)
          .map((x) => x.v.n + " " + fm(x.d))
          .join(" · "),
      });
    return issues.length
      ? `<ul style="margin:0;padding-left:20px">${issues.map((x) => `<li style="padding:7px 0"><b>${E(x.t)}</b><div class=note>${E(x.d)}</div><button class=b2 onclick="goT(${x.tab})">Open</button></li>`).join("")}</ul>`
      : ok2("No outstanding issues. This list updates automatically when you fix an item.");
  })()}</div>
<div class=card><h3>Business settings</h3><div class=f><label>Reference Foodpanda commission % (P&amp;L uses actual paycheck)<input type=number value="${S.fp}" onchange="S.fp=n(this.value);save();toast('Saved');r()"></label></div>
<h3 style="margin-top:16px;font-size:14px">Branches</h3><table><tr><th>Branch</th><th class=r>Staff</th><th>Channels</th></tr>${S.br.map((b) => `<tr><td>${E(b)}</td><td class=r>${S.st.filter((s) => s.br == b && act(s)).length}</td><td>${E(S.units.filter((u) => ub(u) == b).join(", "))}</td></tr>`).join("")}</table>
<div class=f style="margin-top:10px"><label>Add a branch<input id=nbr placeholder="Branch name"></label><button class=b onclick="addBr()">Add branch</button></div>
<h3 style="margin-top:16px;font-size:14px">Expense lines</h3><table><tr><th>Line</th><th class=np></th></tr>${S.ec.map((x, i) => `<tr><td>${E(x)}</td><td class=np><button class=x title="Remove this line" onclick="rmX(${i})">✕</button></td></tr>`).join("")}</table>
<div class=f style="margin-top:10px"><label>Add an expense line<input id=nx placeholder="e.g. Cleaning"></label><button class=b onclick="addX()">Add line</button></div></div>
<div class=card><h3>Accounts and access</h3>${
    SRV
      ? `<table><tr><th>Sign-in ID</th><th>Can do</th><th>Status</th><th class=np></th></tr>
<tr><td>Admin</td><td>Everything: all tabs, editing, backups, this panel</td><td>${pill(!WEAK, WEAK ? "First-time password" : "Active")}</td><td class=np><button class="b2 np" onclick="pwOpen('admin')">Change password</button></td></tr>
<tr><td>Smashed</td><td>View only, all tabs except this panel</td><td>${pill(1, "Active")}</td><td class=np><button class="b2 np" onclick="pwOpen('smashed')">Change password</button></td></tr>
<tr><td>Cashier</td><td>Full access: Transportation, Expense from cash, Inventory and Dispatch</td><td>${pill(SSET, "Active")}</td><td class=np><button class="b2 np" onclick="pwOpen('cashier')">Change password</button></td></tr></table>`
      : ok2(
          "Accounts are managed on the server. Open the ERP through your Render address to set them up.",
        )
  }</div>
<div class=card><h3>Quick access · Add new records</h3><div class=f><button class=b2 onclick="goT(3)">Add menu item</button><button class=b2 onclick="goT(5)">Add inventory item / stock</button><button class=b2 onclick="DSV='d';goT(6)">Add dispatch line</button><button class=b2 onclick="goT(7)">Add vendor / payment</button><button class=b2 onclick="goT(4)">Add expense</button><button class=b2 onclick="goT(8)">Add staff</button></div></div>
<div class=card><h3>Data, backup and reports</h3><table><tr><th>Record</th><th class=r>Count</th></tr><tr><td>Menu items</td><td class=r>${live().length}</td></tr><tr><td>Inventory items</td><td class=r>${S.items.length}</td></tr><tr><td>Stock-in entries</td><td class=r>${S.rc.length}</td></tr><tr><td>Dispatch lines</td><td class=r>${S.dp.length}</td></tr><tr><td>Days with item sales</td><td class=r>${Object.keys(S.ds).length}</td></tr><tr><td>Staff on salary sheet</td><td class=r>${S.st.length}</td></tr><tr><td>Vendors</td><td class=r>${S.vd.length}</td></tr><tr><td>Bad reviews</td><td class=r>${S.rv.length}</td></tr><tr><td>Cash entries</td><td class=r>${S.cx.length + S.ci.length}</td></tr></table>
<div class=f style="margin-top:12px"><button class=b onclick="bak()">Download backup</button><button class=b2 onclick="$('#fi').click()">Restore backup</button><button class=b2 onclick="pdfAll()">Download full report</button></div></div>
${oc.length ? `<div class=card><h3>Old "Smashed Burger" cash book</h3><p class=note style="margin-top:0">${oc.length} older cash entr${oc.length == 1 ? "y" : "ies"} belong to the cash book that was removed. They are kept safely but hidden everywhere.</p><div class=f><button class="b2" onclick="clrOrphans()">Delete these old entries</button></div></div>` : ""}`;
}

/* ---------- PDF download (built in, no internet needed) ---------- */
const PDFE = (() => {
  const WR = [
    278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556,
    556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667,
    611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667,
    667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500,
    222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584,
  ];
  const WB = [
    278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556,
    556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667,
    611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667,
    667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556,
    278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584,
  ];
  const XW = {
      183: 278,
      215: 584,
      150: 556,
      151: 1000,
      146: 222,
      145: 222,
      147: 333,
      148: 333,
      149: 350,
      133: 1000,
      160: 278,
    },
    XB = { 146: 278, 145: 278, 147: 500, 148: 500 };
  const MAP = {
    "\u2013": 150,
    "\u2014": 151,
    "\u2019": 146,
    "\u2018": 145,
    "\u201c": 147,
    "\u201d": 148,
    "\u2022": 149,
    "\u2026": 133,
    "\u00b7": 183,
    "\u00d7": 215,
    "\u00a0": 32,
    "\u2605": 42,
    "\u2606": 45,
    "\u2713": 43,
    "\u2715": 120,
  };
  const INK = [35, 35, 35],
    GRAY = [110, 110, 104],
    LINE = [210, 207, 200],
    SOFT = [250, 248, 243],
    GOLD = [245, 168, 0],
    DARK = [42, 42, 42],
    SECBG = [253, 238, 204],
    RED = [160, 0, 0],
    GREEN = [6, 96, 0],
    WHITE = [255, 255, 255];
  const enc = (s) => {
    let o = "";
    for (const ch of String(s)) {
      const c = MAP[ch] || ch.charCodeAt(0);
      if ((c >= 32 && c <= 126) || (c >= 161 && c <= 255) || c in XW) o += String.fromCharCode(c);
      else if (c == 9 || c == 10 || c == 13) o += " ";
      else o += "?";
    }
    return o;
  };
  const cw = (c, b) => (c >= 32 && c <= 126 ? (b ? WB : WR)[c - 32] : (b && XB[c]) || XW[c] || 556);
  const tw = (s, z, b) => {
    let w = 0;
    for (let i = 0; i < s.length; i++) w += cw(s.charCodeAt(i), b);
    return (w * z) / 1000;
  };
  const lw = (s, z, b) => Math.max(0, ...s.split(/\s+/).map((x) => tw(x, z, b)));
  function wrap(s, w, z, b) {
    s = enc(s);
    const out = [];
    for (const para of s.split("\n")) {
      let line = "";
      for (let word of para.split(/\s+/).filter(Boolean)) {
        while (tw(word, z, b) > w && word.length > 1) {
          let k = word.length;
          while (k > 1 && tw(word.slice(0, k), z, b) > w) k--;
          if (line) {
            out.push(line);
            line = "";
          }
          out.push(word.slice(0, k));
          word = word.slice(k);
        }
        const t = line ? line + " " + word : word;
        if (tw(t, z, b) <= w || !line) line = t;
        else {
          out.push(line);
          line = word;
        }
      }
      out.push(line);
    }
    return out.length ? out : [""];
  }
  const lat = (s) => {
    const u = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 255;
    return u;
  };
  const hex = (s) => {
    let o = "";
    for (let i = 0; i < s.length; i++) o += s.charCodeAt(i).toString(16).padStart(2, "0");
    return o;
  };
  const zip = async (d) => {
    if (typeof CompressionStream == "undefined") return null;
    try {
      const cs = new CompressionStream("deflate"),
        w = cs.writable.getWriter();
      w.write(d);
      w.close();
      return new Uint8Array(await new Response(cs.readable).arrayBuffer());
    } catch (e) {
      return null;
    }
  };
  function jpegInfo(u) {
    if (!u || u[0] != 255 || u[1] != 216) return null;
    let i = 2;
    while (i + 9 < u.length) {
      if (u[i] != 255) {
        i++;
        continue;
      }
      const m = u[i + 1];
      if (m >= 192 && m <= 207 && m != 196 && m != 200 && m != 204)
        return { h: (u[i + 5] << 8) | u[i + 6], w: (u[i + 7] << 8) | u[i + 8], c: u[i + 9] };
      if (m == 255) {
        i++;
        continue;
      }
      i += 2 + ((u[i + 2] << 8) | u[i + 3]);
    }
    return null;
  }
  const f2 = (v) => (+v).toFixed(2),
    col = (c) => c.map((v) => (v / 255).toFixed(3)).join(" ");
  class Doc {
    constructor() {
      this.pages = [];
      this.imgs = [];
      this.cur = null;
    }
    page(w, h) {
      this.cur = { w, h, o: [], im: new Set() };
      this.pages.push(this.cur);
      return this.cur;
    }
    addImg(d, inf) {
      inf = inf || jpegInfo(d);
      if (!inf || (inf.c != 1 && inf.c != 3)) return -1;
      this.imgs.push({ d, w: inf.w, h: inf.h, c: inf.c });
      return this.imgs.length - 1;
    }
    rect(x, y, w, h, fill, stroke, lw2) {
      const p = this.cur;
      let s = "";
      if (fill) s += col(fill) + " rg ";
      if (stroke) s += col(stroke) + " RG " + (lw2 || 0.5) + " w ";
      p.o.push(
        s +
          f2(x) +
          " " +
          f2(p.h - y - h) +
          " " +
          f2(w) +
          " " +
          f2(h) +
          " re " +
          (fill && stroke ? "B" : fill ? "f" : "S"),
      );
    }
    line(x1, y1, x2, y2, c, w) {
      const p = this.cur;
      p.o.push(
        col(c) +
          " RG " +
          (w || 0.5) +
          " w " +
          f2(x1) +
          " " +
          f2(p.h - y1) +
          " m " +
          f2(x2) +
          " " +
          f2(p.h - y2) +
          " l S",
      );
    }
    text(x, y, s, z, b, c) {
      s = enc(s);
      if (!s) return;
      const p = this.cur;
      p.o.push(
        "BT " +
          col(c || INK) +
          " rg /F" +
          (b ? 2 : 1) +
          " " +
          z +
          " Tf " +
          f2(x) +
          " " +
          f2(p.h - y) +
          " Td <" +
          hex(s) +
          "> Tj ET",
      );
    }
    img(id, x, y, w, h) {
      const p = this.cur;
      p.im.add(id);
      p.o.push(
        "q " +
          f2(w) +
          " 0 0 " +
          f2(h) +
          " " +
          f2(x) +
          " " +
          f2(p.h - y - h) +
          " cm /Im" +
          id +
          " Do Q",
      );
    }
    async build() {
      const parts = [],
        off = [];
      let len = 0;
      const put = (x) => {
          const b = typeof x == "string" ? lat(x) : x;
          parts.push(b);
          len += b.length;
        },
        P = this.pages.length,
        M = this.imgs.length,
        N = 4 + M + P * 2;
      const obj = (i, b) => {
          off[i] = len;
          put(i + " 0 obj\n" + b + "\nendobj\n");
        },
        stream = (i, dict, data) => {
          off[i] = len;
          put(i + " 0 obj\n<<" + dict + " /Length " + data.length + ">>\nstream\n");
          put(data);
          put("\nendstream\nendobj\n");
        };
      put("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n");
      obj(1, "<</Type/Catalog/Pages 2 0 R>>");
      obj(
        2,
        "<</Type/Pages/Kids[" +
          this.pages.map((_, k) => 5 + M + k * 2 + 1 + " 0 R").join(" ") +
          "]/Count " +
          P +
          ">>",
      );
      obj(3, "<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>");
      obj(4, "<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>");
      this.imgs.forEach((im, k) =>
        stream(
          5 + k,
          "/Type/XObject/Subtype/Image/Width " +
            im.w +
            " /Height " +
            im.h +
            " /ColorSpace/" +
            (im.c == 1 ? "DeviceGray" : "DeviceRGB") +
            " /BitsPerComponent 8 /Filter/DCTDecode",
          im.d,
        ),
      );
      for (let k = 0; k < P; k++) {
        const p = this.pages[k],
          ci = 5 + M + k * 2;
        let data = lat(p.o.join("\n")),
          f = "";
        const z = await zip(data);
        if (z) {
          data = z;
          f = "/Filter/FlateDecode";
        }
        stream(ci, f, data);
        const xo = [...p.im].map((i) => "/Im" + i + " " + (5 + i) + " 0 R").join(" ");
        obj(
          ci + 1,
          "<</Type/Page/Parent 2 0 R/MediaBox[0 0 " +
            p.w +
            " " +
            p.h +
            "]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>" +
            (xo ? "/XObject<<" + xo + ">>" : "") +
            ">>/Contents " +
            ci +
            " 0 R>>",
        );
      }
      const xr = len;
      let x = "xref\n0 " + (N + 1) + "\n0000000000 65535 f \n";
      for (let i = 1; i <= N; i++) x += String(off[i]).padStart(10, "0") + " 00000 n \n";
      put(x + "trailer\n<</Size " + (N + 1) + "/Root 1 0 R>>\nstartxref\n" + xr + "\n%%EOF");
      return new Blob(parts, { type: "application/pdf" });
    }
  }
  const ctext = (e) => {
    let s = "";
    e.childNodes.forEach((k) => {
      if (k.nodeType == 3) s += k.textContent;
      else if (k.nodeType == 1) {
        const t = k.tagName;
        if (k.classList.contains("np") || /^(BUTTON|SCRIPT|STYLE|DATALIST)$/.test(t)) return;
        if (t == "INPUT")
          s += k.type == "checkbox" ? (k.checked ? "Yes" : "") : k.type == "file" ? "" : k.value;
        else if (t == "SELECT") {
          const o = k.options[k.selectedIndex];
          s += o ? o.text : "";
        } else s += ctext(k);
      }
    });
    return s.replace(/\s+/g, " ").trim();
  };
  const txt = (e) => (e ? ctext(e) : "");
  class Lay {
    constructor(d, lg) {
      this.d = d;
      this.lg = lg;
      this.m = 34;
    }
    section(title, sub, land) {
      this.land = land;
      this.np();
      this.hdr(title, sub);
    }
    np() {
      const w = this.land ? 842 : 595,
        h = this.land ? 595 : 842;
      this.d.page(w, h);
      this.w = w;
      this.h = h;
      this.cw = w - 2 * this.m;
      this.y = this.m;
      this.bot = h - this.m - 12;
    }
    ens(h) {
      if (this.y + h > this.bot) {
        this.np();
        return true;
      }
      return false;
    }
    hdr(title, sub) {
      const d = this.d,
        m = this.m,
        lg = this.lg;
      let x = m;
      if (lg) {
        const hh = 36,
          ww = Math.min(130, (hh * lg.w) / lg.h);
        d.rect(m, this.y, ww, hh, DARK);
        d.img(lg.id, m, this.y, ww, hh);
        x = m + ww + 12;
      }
      d.text(x, this.y + 15, title.toUpperCase(), 16, true, INK);
      d.text(x, this.y + 29, sub, 8.5, false, GRAY);
      this.y += 44;
      d.rect(m, this.y, this.cw, 2.5, GOLD);
      this.y += 12;
    }
    para(t, z, b, c, gap) {
      const lh = z * 1.28;
      for (const l of wrap(t, this.cw, z, b)) {
        this.ens(lh);
        this.d.text(this.m, this.y + z * 0.9, l, z, b, c);
        this.y += lh;
      }
      this.y += gap == null ? 4 : gap;
    }
    head(t) {
      const z = 10.5;
      this.ens(56);
      this.y += 6;
      this.d.text(this.m, this.y + z * 0.9, t.toUpperCase(), z, true, INK);
      this.y += z * 1.35;
      this.d.rect(this.m, this.y, 28, 2, GOLD);
      this.y += 7;
    }
    stats(el) {
      const it = [...el.children].map((s) => {
          const b = s.querySelector("b");
          return {
            l: txt(s.querySelector("span")),
            v: txt(b),
            c:
              b && b.classList.contains("neg")
                ? RED
                : b && b.classList.contains("pos")
                  ? GREEN
                  : INK,
          };
        }),
        k = this.cw > 600 ? 4 : 3,
        g = 8,
        bw = (this.cw - g * (k - 1)) / k;
      for (let i = 0; i < it.length; i += k) {
        const row = it
            .slice(i, i + k)
            .map((o) => ({
              o,
              l: wrap(o.l.toUpperCase(), bw - 12, 6.5, false),
              v: wrap(o.v, bw - 12, 12, true),
            })),
          h = Math.max(...row.map((r) => 12 + r.l.length * 8 + r.v.length * 14 + 4));
        this.ens(h + 6);
        row.forEach((r, j) => {
          const x = this.m + j * (bw + g);
          this.d.rect(x, this.y, bw, h, null, LINE, 0.6);
          this.d.rect(x, this.y, bw, 2.5, GOLD);
          let yy = this.y + 14;
          r.l.forEach((l) => {
            this.d.text(x + 6, yy, l, 6.5, false, GRAY);
            yy += 8;
          });
          yy += 3;
          r.v.forEach((l) => {
            this.d.text(x + 6, yy + 8, l, 12, true, r.o.c);
            yy += 14;
          });
        });
        this.y += h + 8;
      }
    }
    bars(el) {
      const b = [...el.children].map((d) => {
          const i = d.querySelector("i");
          return { h: i ? parseFloat(i.style.height) || 0 : 0, l: txt(d.querySelector("span")) };
        }),
        H = 70;
      if (!b.length) return;
      this.ens(H + 20);
      const bw = this.cw / b.length,
        bb = Math.min(bw - 2, 22);
      b.forEach((o, i) => {
        const hh = Math.max(1, (o.h / 100) * H);
        this.d.rect(
          this.m + i * bw + (bw - bb) / 2,
          this.y + H - hh,
          Math.max(1, bb),
          hh,
          [150, 150, 145],
        );
        this.d.text(
          this.m + i * bw + bw / 2 - tw(enc(o.l), 6.5, false) / 2,
          this.y + H + 9,
          o.l,
          6.5,
          false,
          GRAY,
        );
      });
      this.y += H + 16;
    }
    sig(el) {
      const p = [...el.children].map((d) => ({
        a: ((d.firstChild && d.firstChild.textContent) || "").trim(),
        b: txt(d.querySelector("small")),
      }));
      const g = 36,
        bw = (this.cw - g * (p.length - 1)) / Math.max(1, p.length);
      this.ens(60);
      this.y += 38;
      const top = this.y;
      p.forEach((o, i) => {
        const x = this.m + i * (bw + g),
          d = this.d;
        d.line(x, top, x + bw, top, INK, 0.8);
        d.text(x, top + 13, o.a, 9.5, true, INK);
        d.text(x, top + 23, o.b, 7.5, false, GRAY);
      });
      this.y = top + 30;
    }
    table(tb) {
      const rows = [];
      [...tb.rows].forEach((tr) => {
        const cells = [...tr.cells]
          .filter((c) => !c.classList.contains("np"))
          .map((c) => ({
            t: ctext(c),
            sp: c.colSpan || 1,
            r: c.classList.contains("r"),
            h: c.tagName == "TH",
            cl: c.classList.contains("neg") ? RED : c.classList.contains("pos") ? GREEN : null,
            ps: c.classList.contains("ps"),
            b: !!(c.firstElementChild && c.firstElementChild.tagName == "B"),
          }));
        if (cells.length)
          rows.push({
            cells,
            k:
              tr.parentNode.tagName == "TFOOT"
                ? "f"
                : tr.classList.contains("sec")
                  ? "s"
                  : cells.every((c) => c.h)
                    ? "h"
                    : "b",
          });
      });
      if (!rows.length) return;
      const NC = Math.max(...rows.map((r) => r.cells.reduce((a, c) => a + c.sp, 0))),
        PX = 4,
        PY = 3.2,
        W = this.cw;
      let z = 9,
        nat,
        mn;
      for (;;) {
        nat = Array(NC).fill(14);
        mn = Array(NC).fill(14);
        rows.forEach((r) => {
          let ci = 0;
          r.cells.forEach((c) => {
            if (c.sp == 1) {
              const b = c.h || r.k == "f" || r.k == "s" || c.b,
                t = enc(c.t),
                nw = tw(t, z, b) + 2 * PX + 1;
              nat[ci] = Math.max(nat[ci], c.ps ? Math.max(nw, 90) : nw);
              mn[ci] = Math.max(mn[ci], c.ps ? 60 : lw(t, z, b) + 2 * PX + 1);
            }
            ci += c.sp;
          });
        });
        if (mn.reduce((a, x) => a + x, 0) <= W || z <= 6) break;
        z -= 0.5;
      }
      const tn = nat.reduce((a, x) => a + x, 0),
        sm = mn.reduce((a, x) => a + x, 0);
      let w;
      if (tn <= W) w = nat.map((x) => x + ((W - tn) * x) / tn);
      else if (sm >= W) w = mn.map((x) => (x * W) / sm);
      else w = mn.map((x, i) => x + ((W - sm) * (nat[i] - x)) / (tn - sm));
      const lh = z * 1.22,
        meas = (r) => {
          let ci = 0,
            h = 0;
          const cl = r.cells.map((c) => {
            const ww = w.slice(ci, ci + c.sp).reduce((a, x) => a + x, 0);
            ci += c.sp;
            const b = c.h || r.k == "f" || r.k == "s" || c.b,
              ls = wrap(c.t, ww - 2 * PX, z, b);
            h = Math.max(h, ls.length * lh + 2 * PY);
            return { c, ww, ls, b };
          });
          return { h: Math.max(h, z * 1.22 + 2 * PY), cl, r };
        };
      const draw = (m) => {
        const y = this.y,
          d = this.d,
          k = m.r.k;
        let x = this.m;
        if (k == "h") d.rect(x, y, W, m.h, DARK);
        else if (k == "f") d.rect(x, y, W, m.h, SOFT);
        else if (k == "s") d.rect(x, y, W, m.h, SECBG);
        m.cl.forEach(({ c, ww, ls, b }) => {
          const tc = k == "h" ? WHITE : c.cl || INK;
          ls.forEach((l, i) => {
            const lx = c.r ? x + ww - PX - tw(l, z, b) : x + PX;
            d.text(lx, y + PY + z * 0.88 + i * lh, l, z, b, tc);
          });
          x += ww;
        });
        if (k == "f") d.line(this.m, y, this.m + W, y, GOLD, 1.2);
        if (k != "h") d.line(this.m, y + m.h, this.m + W, y + m.h, LINE, 0.4);
        this.y += m.h;
      };
      let hd = null;
      rows.forEach((r, i) => {
        const mm = meas(r);
        if (r.k == "h") hd = mm;
        let need = mm.h;
        if (r.k == "h" && rows[i + 1]) need += meas(rows[i + 1]).h;
        if (this.ens(need) && r.k != "h" && hd) draw(hd);
        draw(mm);
      });
      this.y += 8;
    }
    async reviews(el) {
      const cs = [...el.children],
        k = this.cw > 600 ? 4 : 3,
        g = 10,
        bw = (this.cw - g * (k - 1)) / k,
        ih = Math.min(130, bw * 0.75);
      for (let i = 0; i < cs.length; i += k) {
        const row = [];
        for (const c of cs.slice(i, i + k)) {
          const im = c.querySelector("img[data-iid]"),
            ins = [...c.querySelectorAll(".rb input")].filter((x) => x.type != "checkbox"),
            sel = [...c.querySelectorAll(".rb select")],
            so = (s) => (s ? s.options[s.selectedIndex].text : "");
          const item = ins[0] ? ins[0].value : "",
            note = (ins.find((x) => x.placeholder == "Note") || {}).value || "",
            date = (ins.find((x) => x.type == "date") || {}).value || "",
            ch = txt(c.querySelector(".tag")),
            ok = c.classList.contains("done");
          const wl = [
            [item || "(no item)", true, 8.5],
            [so(sel[0]) + " \u00b7 " + so(sel[1]), false, 8],
          ];
          if (note) wl.push([note, false, 8]);
          wl.push(
            [(ch ? ch + " \u00b7 " : "") + date, false, 7.5],
            [ok ? "Resolved" : "Open", true, 8],
          );
          const L = wl.map(([t, b, z]) => ({
            l: wrap(t, bw - 10, z, b),
            b,
            z,
            c: t == "Open" ? RED : t == "Resolved" ? GREEN : INK,
          }));
          let data = null;
          if (im) {
            try {
              const bl = await imgBlob(im.dataset.iid);
              if (bl) data = new Uint8Array(await bl.arrayBuffer());
            } catch (e) {}
          }
          row.push({ L, th: L.reduce((a, x) => a + x.l.length * x.z * 1.25, 0) + 10, data });
        }
        const h = ih + Math.max(...row.map((r) => r.th)) + 4;
        this.ens(h + 8);
        row.forEach((r, j) => {
          const x = this.m + j * (bw + g),
            y = this.y;
          this.d.rect(x, y, bw, h, null, LINE, 0.6);
          this.d.rect(x, y, bw, ih, DARK);
          const inf = r.data && jpegInfo(r.data),
            id = inf ? this.d.addImg(r.data, inf) : -1;
          if (id >= 0) {
            const s = Math.min(bw / inf.w, ih / inf.h),
              iw = inf.w * s,
              ihh = inf.h * s;
            this.d.img(id, x + (bw - iw) / 2, y + (ih - ihh) / 2, iw, ihh);
          } else this.d.text(x + 8, y + ih / 2, "Picture not available", 7, false, [200, 200, 195]);
          let yy = y + ih + 6;
          r.L.forEach((o) => {
            o.l.forEach((l) => {
              this.d.text(x + 5, yy + o.z * 0.9, l, o.z, o.b, o.c);
              yy += o.z * 1.25;
            });
          });
        });
        this.y += h + 8;
      }
    }
    finish() {
      const d = this.d,
        N = d.pages.length;
      d.pages.forEach((p, i) => {
        d.cur = p;
        d.text(this.m, p.h - 20, "Smashed Burgers ERP \u00b7 printed " + today(), 7, false, GRAY);
        const t = "Page " + (i + 1) + " of " + N;
        d.text(p.w - this.m - tw(enc(t), 7, false), p.h - 20, t, 7, false, GRAY);
      });
    }
  }
  async function walk(L, el) {
    let buf = "";
    const flush = () => {
      const t = buf.replace(/\s+/g, " ").trim();
      buf = "";
      if (t) L.para(t, 9, false, INK);
    };
    for (const nd of el.childNodes) {
      if (nd.nodeType == 3) {
        buf += nd.textContent;
        continue;
      }
      if (nd.nodeType != 1) continue;
      const tg = nd.tagName,
        cl = nd.classList;
      if (
        cl.contains("np") ||
        cl.contains("f") ||
        cl.contains("dsp") ||
        /^(SCRIPT|STYLE|DATALIST|DETAILS|INPUT|SELECT|BUTTON|LABEL|IMG)$/.test(tg) ||
        (role == "limited" && cl.contains("ao")) ||
        (RO && cl.contains("adm"))
      )
        continue;
      if (tg == "TABLE") {
        flush();
        L.table(nd);
      } else if (cl.contains("stats")) {
        flush();
        L.stats(nd);
      } else if (cl.contains("dbars")) {
        flush();
        L.bars(nd);
      } else if (cl.contains("rg")) {
        flush();
        await L.reviews(nd);
      } else if (cl.contains("sg")) {
        flush();
        L.sig(nd);
      } else if (tg == "H3" || tg == "H2") {
        flush();
        L.head(nd.textContent);
      } else if (cl.contains("note")) {
        flush();
        L.para(txt(nd), 8, false, GRAY);
      } else if (/^(B|SPAN|SMALL|I|EM|STRONG|A)$/.test(tg)) buf += " " + nd.textContent + " ";
      else {
        flush();
        await walk(L, nd);
      }
    }
    flush();
  }
  async function logo(doc) {
    try {
      const im = new Image();
      im.src = LOGO;
      await im.decode();
      const c = document.createElement("canvas");
      c.width = im.naturalWidth;
      c.height = im.naturalHeight;
      const x = c.getContext("2d");
      x.fillStyle = "#2a2a2a";
      x.fillRect(0, 0, c.width, c.height);
      x.drawImage(im, 0, 0);
      const b = atob(c.toDataURL("image/jpeg", 0.9).split(",")[1]),
        a = new Uint8Array(b.length);
      for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
      const id = doc.addImg(a);
      return id < 0 ? null : { id, w: c.width, h: c.height };
    } catch (e) {
      return null;
    }
  }
  const LAND = [0, 1, 4, 5];
  const dispSlip = (d, lg) => {
    const P = dspPlan(S.dp.map((x, i) => ({ x, i })).filter((o) => o.x.d == DD && o.x.b == DB)),
      mm = 72 / 25.4,
      m = 12 * mm,
      CW = 186 * mm,
      BLACK = [0, 0, 0],
      RULE = [136, 136, 136];
    const rh = P.rh * mm,
      hh = 6.5 * mm,
      fit = (t, w, z, b) => Math.max(5, Math.min(z, (z * w) / Math.max(1, tw(enc(t), z, b))));
    let y,
      done = 0;
    const header = () => {
      d.page(595, 842);
      y = m;
      let x = m;
      if (lg) {
        const h = 13 * mm,
          w = Math.min(40 * mm, (h * lg.w) / lg.h);
        d.rect(m, y, w, h, DARK);
        d.img(lg.id, m, y, w, h);
        x = m + w + 4 * mm;
      }
      d.text(x, y + 17, "DAILY DISPATCH SLIP", 15, true, BLACK);
      d.text(x, y + 31, "Smashed Burgers \u00b7 Stock dispatch", 9, false, GRAY);
      y += 16 * mm;
      d.rect(m, y, CW, 1.2 * mm, GOLD);
      y += 5.2 * mm;
      const bw = (CW - 8 * mm) / 3;
      [
        ["BRANCH", DB],
        ["DATE", dl(DD)],
        ["ITEMS", String(P.N)],
      ].forEach(([l, v], i) => {
        const bx = m + i * (bw + 4 * mm);
        d.rect(bx, y, bw, 11.5 * mm, null, BLACK, 0.8);
        d.text(bx + 3 * mm, y + 11, l, 7.5, false, GRAY);
        d.text(bx + 3 * mm, y + 26, v, fit(v, bw - 6 * mm, 11, true), true, BLACK);
      });
      y += 15.5 * mm;
    };
    header();
    const perPage = P.flow ? Math.floor((297 - 24 - 37 - 28) / P.rh) - 2 : P.per,
      w = P.cw * mm;
    for (;;) {
      const top = y;
      for (let c = 0; c < P.cols; c++) {
        const part = P.rows.slice(done, done + Math.min(perPage, P.per));
        if (!part.length && c > 0) break;
        const x0 = m + c * (w + 5 * mm);
        let yy = top;
        d.rect(x0, yy, w, hh, DARK);
        let xx = x0;
        P.head.forEach((h, k) => {
          const cw = (w * P.W[k]) / 100,
            z = fit(h.toUpperCase(), cw - 4, Math.min(10, P.fs - 1), true),
            t = tw(enc(h.toUpperCase()), z, true);
          d.text(
            k == 3 ? xx + cw - 4 - t : k == 4 ? xx + (cw - t) / 2 : xx + 3,
            yy + hh / 2 + z * 0.35,
            h.toUpperCase(),
            z,
            true,
            WHITE,
          );
          xx += cw;
        });
        yy += hh;
        part.forEach((r, j) => {
          let xx = x0;
          [String(done + j + 1), r.i, r.u, r.q, ""].forEach((t, k) => {
            const cw = (w * P.W[k]) / 100,
              z = fit(t, cw - 6, P.fs, false),
              by = yy + rh / 2 + z * 0.35;
            if (t)
              d.text(k == 3 ? xx + cw - 4 - tw(enc(t), z, false) : xx + 3, by, t, z, false, BLACK);
            if (k == 4) {
              const s = Math.min(3.4 * mm, rh - 3);
              d.rect(xx + (cw - s) / 2, yy + (rh - s) / 2, s, s, null, BLACK, 0.8);
            }
            xx += cw;
          });
          yy += rh;
          d.line(x0, yy, x0 + w, yy, RULE, 0.6);
        });
        done += part.length;
      }
      if (done >= P.N) break;
      header();
    }
    const sy = 297 * mm - m - 14 * mm,
      sw = (CW - 28 * mm) / 2;
    ["Dispatched by", "Received by"].forEach((t, i) => {
      const x = m + 2 * mm + i * (sw + 24 * mm);
      d.line(x, sy, x + sw, sy, BLACK, 1.1);
      d.text(x, sy + 16, t, 10.5, true, BLACK);
      d.text(x, sy + 28, "Name and signature", 8.5, false, GRAY);
    });
  };
  async function run(jobs) {
    const doc = new Doc(),
      L = new Lay(doc, await logo(doc)),
      st = tab;
    try {
      for (const j of jobs) {
        tab = j.t;
        if (j.set) j.set();
        if (j.t === 6 && DSV === "d") {
          dispSlip(doc, L.lg);
          continue;
        }
        const d = document.createElement("div");
        ALLP = 1;
        try {
          d.innerHTML = tabFns()[j.t]();
        } finally {
          ALLP = 0;
        }
        L.section(
          T[j.t],
          SUB() + " \u00b7 printed " + today(),
          LAND.includes(j.t) || (j.t == 8 && SMT == "off"),
        );
        await walk(L, d);
      }
    } finally {
      tab = st;
    }
    L.finish();
    return doc.build();
  }
  return { run };
})();
const tabFns = () => [dash, sales, revw, menu, expn, inv, disp, vend, sal, admn, wast];
const dlBlob = (b, name) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(b);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
};
async function pdf() {
  try {
    toast("Preparing PDF...");
    const b = await PDFE.run([{ t: tab }]);
    dlBlob(
      b,
      "Smashed-Burgers-" +
        T[tab].replace(/\s+/g, "-") +
        (tab == 4
          ? { o: "-Overview", b: "-Bills", t: "-Transportation", c: "-Cash" }[XT] || ""
          : tab == 1
            ? "-" + SV
            : "") +
        "-" +
        today() +
        ".pdf",
    );
    toast("PDF downloaded");
  } catch (e) {
    alert("Could not create the PDF: " + e.message);
  }
}
async function pdfAll() {
  const sv = { XT, SC, SG, SQ, SB, DB, SV, SMT, DSV, DOB, IV },
    sj = [
      {
        t: 1,
        set: () => {
          SV = "overview";
        },
      },
    ];
  S.units.forEach((u) =>
    sj.push({
      t: 1,
      set: () => {
        SV = chType(u);
        SC = u;
        SG = "";
        SQ = "";
      },
    }),
  );
  const jobs = [
    { t: 0 },
    ...sj,
    { t: 2 },
    { t: 3 },
    {
      t: 4,
      set: () => {
        XT = "o";
      },
    },
    {
      t: 4,
      set: () => {
        XT = "b";
      },
    },
    {
      t: 4,
      set: () => {
        XT = "t";
      },
    },
    {
      t: 4,
      set: () => {
        XT = "c";
      },
    },
    {
      t: 5,
      set: () => {
        IV = "s";
      },
    },
    {
      t: 5,
      set: () => {
        IV = "m";
      },
    },
    {
      t: 6,
      set: () => {
        DSV = "o";
        DOB = "";
      },
    },
    { t: 10 },
  ];
  const db = S.br.filter((b) => S.dp.some((x) => x.d == DD && x.b == b));
  (db.length ? db : [DB]).forEach((b) =>
    jobs.push({
      t: 6,
      set: () => {
        DB = b;
        DSV = "d";
      },
    }),
  );
  jobs.push({ t: 7 });
  S.br.forEach((b) =>
    jobs.push({
      t: 8,
      set: () => {
        SB = b;
        SMT = "sal";
      },
    }),
  );
  try {
    toast("Preparing the full report...");
    const b = await PDFE.run(jobs);
    dlBlob(b, "Smashed-Burgers-Full-Report-" + M + ".pdf");
    toast("PDF downloaded");
  } catch (e) {
    alert("Could not create the PDF: " + e.message);
  } finally {
    ({ XT, SC, SG, SQ, SB, DB, SV, SMT, DSV, DOB, IV } = sv);
  }
}

/* ---------- Shell ---------- */
const ic = (p) =>
  `<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>${p}</svg>`;
const IC = [
  ic(
    "<rect x=3 y=3 width=7 height=7 rx=1 /><rect x=14 y=3 width=7 height=7 rx=1 /><rect x=14 y=14 width=7 height=7 rx=1 /><rect x=3 y=14 width=7 height=7 rx=1 />",
  ),
  ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />'),
  ic(
    '<path d="M10 15v4a3 3 0 003 3l4-9V2H5.7a2 2 0 00-2 1.7l-1.4 9a2 2 0 002 2.3zM17 2h2.7a2 2 0 012 2v7a2 2 0 01-2 2H17" />',
  ),
  ic('<path d="M4 6h16M4 12h16M4 18h10" />'),
  ic('<circle cx=12 cy=12 r=9 /><path d="M12 7v10M9 10c0-2 6-2 6 0s-6 2-6 4 6 2 6 0" />'),
  ic('<path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8" />'),
  ic(
    '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx=7 cy=18 r=1.5 /><circle cx=17 cy=18 r=1.5 />',
  ),
  ic('<path d="M3 21V9l9-6 9 6v12zM9 21v-6h6v6" />'),
  ic(
    '<circle cx=9 cy=8 r=3 /><path d="M3 20c0-4 3-6 6-6s6 2 6 6M17 11a3 3 0 100-6M21 20c0-3-1.5-5-4-5.5" />',
  ),
  ic('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" />'),
  ic('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />'),
];
const T = [
  "Dashboard",
  "Sales",
  "Reviews",
  "Menu",
  "Expenses",
  "Inventory",
  "Dispatch",
  "Vendors",
  "Staff Management",
  "Admin",
  "Wastage",
];
const SUB = () =>
  [
    M,
    M + " · " + (SV == "overview" ? "All branches" : SC || ""),
    "Bad item reviews",
    "Current prices",
    M +
      " · " +
      ({ o: "overview", b: "bills and rent", t: "transportation", c: CK + " cash book" }[XT] || ""),
    IV == "m" ? "Product master" : IF + " to " + IT,
    DSV == "o" ? M + " · " + (DOB || "all branches") + " · overview" : DB + " branch · " + dl(DD),
    "Balances on " + today(),
    SB + " branch · " + (SMT == "off" ? DY + " day offs" : M),
    M + " · admin panel",
    WF + " to " + WT,
  ][tab];
const pr = () => {
  document.getElementById("pg").textContent =
    "@page{size:A4 " +
    ([0, 1, 4, 5].includes(tab) || (tab == 8 && SMT == "off") ? "landscape" : "portrait") +
    ";margin:12mm}";
  document.body.classList.toggle("dprint", tab === 6 && DSV === "d");
  ALLP = 1;
  r();
  print();
  ALLP = 0;
  document.body.classList.remove("dprint");
  r();
};
function r() {
  if (role == "limited" && ![1, 4, 6].includes(tab)) tab = 6;
  if (role == "cashier" && ![4, 5, 6, 10].includes(tab)) tab = 4;
  if (role != "admin" && tab == 9) tab = 0;
  MI = new Map(S.menu.map((m) => [m.id, m]));
  document.title = T[tab] + " · Smashed Burgers ERP";
  const f = document.activeElement,
    fid = f && f.id,
    pos = f && f.selectionStart,
    fi =
      f && f.type != "file"
        ? [...document.querySelectorAll("#main input,#main select")].indexOf(f)
        : -1;
  const ago = S.lb ? Math.floor((new Date(today()) - new Date(S.lb)) / 864e5) : null,
    used = SRV ? 0 : Math.min(100, Math.round((localStorage.getItem("erp") || "").length / 50000));
  $("#nav").innerHTML =
    `<div class=lg role=button tabindex=0 title="Go to Dashboard" onclick="goN(role=='limited'?6:role=='cashier'?4:0)" onkeydown="if(event.key=='Enter')this.click()"><img src="${LOGO}" alt="Smashed Burgers"><small>Management system</small></div>` +
    navHtml() +
    `<div class="bk np"><span class=who>${avatarOf()}<span>${RO ? "Visitor" : role == "limited" ? "Legacy Staff" : role == "cashier" ? "Cashier" : "Admin"}</span></span><button onclick="out()">Log out</button>${RO || role == "limited" || role == "cashier" ? "" : `${SRV ? `<span>Saved on the ERP computer with an automatic daily backup.</span>${WEAK ? "<span class=warn>First-time passwords are still active. Change them before sharing the link.</span>" : ""}<button onclick="pwOpen()">Change passwords</button>` : `<span class="${ago == null || ago > 7 ? "warn" : ""}">${ago == null ? "No backup yet" : ago == 0 ? "Backed up today" : "Last backup " + ago + " days ago"}</span><div class=meter title="Browser storage used"><i style="width:${used}%"></i></div><span>Storage ${used}% used</span>`}<button onclick="bak()">Download backup</button><button onclick="$('#fi').click()">Restore backup</button><input id=fi type=file accept=.json hidden onchange="res(this.files[0]);this.value=''">`}</div>`;
  $("#main").innerHTML =
    `<div class=top><div><h2>${T[tab]}</h2></div>${tab == 9 ? "" : '<div class="seg np"><button class="b np vc" onclick="pr()">Print</button><button class="b np vc" onclick="pdf()">Download PDF</button></div>'}</div><div class=ph><img src="${LOGO}" alt=""><div><b>${T[tab]}</b><span>${E(SUB())} · printed ${today()}</span></div></div>` +
    tabFns()[tab]();
  if (RO || role == "cashier") lock();
  document.querySelectorAll("img[data-iid]").forEach(async (im) => {
    try {
      const u = await imgUrl(im.dataset.iid);
      if (u) {
        im.src = u;
        if (im.nextElementSibling) im.nextElementSibling.remove();
      } else if (im.nextElementSibling) im.nextElementSibling.textContent = "Picture not found";
    } catch (e) {
      if (im.nextElementSibling) im.nextElementSibling.textContent = "Picture not found";
    }
  });
  if (fid) {
    const e = document.getElementById(fid);
    if (e && e !== document.activeElement) {
      e.focus();
      if (pos != null && e.setSelectionRange)
        try {
          e.setSelectionRange(pos, pos);
        } catch (x) {}
    }
  } else if (fi >= 0) {
    const e = document.querySelectorAll("#main input,#main select")[fi];
    if (e && !e.disabled && e !== document.activeElement) e.focus();
  }
}
async function bak() {
  S.lb = today();
  save();
  const o = Object.assign({}, S);
  const imgs = [...S.rv, ...S.wa].filter((x) => x.im);
  if (imgs.length) {
    o._img = {};
    for (const x of imgs) {
      try {
        const b = await imgBlob(x.im);
        if (b)
          o._img[x.im] = await new Promise((ok) => {
            const f = new FileReader();
            f.onload = () => ok(f.result);
            f.readAsDataURL(b);
          });
      } catch (e) {}
    }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: "application/json" }));
  a.download = "erp-backup-" + today() + ".json";
  a.click();
  r();
}
function res(f) {
  if (!f) return;
  f.text().then(async (t) => {
    try {
      const d = JSON.parse(t);
      if (!d.items || !d.st) throw 0;
      if (
        !confirm(
          "Replace ALL current data with this backup? A backup of the current data will download first.",
        )
      )
        return;
      await bak();
      const im = d._img || {};
      delete d._img;
      S = d;
      mig();
      for (const [id, u] of Object.entries(im)) {
        const bin = atob(u.split(",")[1]),
          arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        await imgPut(id, new Blob([arr], { type: "image/jpeg" }));
      }
      save();
      toast("Backup restored");
      r();
    } catch (e) {
      alert("That file is not an ERP backup.");
    }
  });
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    if (syncPeriod() && TOK && S && idle()) r();
    poll();
  }
});
start();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}
