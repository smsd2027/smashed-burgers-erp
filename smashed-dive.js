/* SmashedDive: voice / typed navigation and entry. No AI service, no API key.
   Nothing is saved until Confirm is tapped. */
(() => {
  const CASH_BR = ["Gulshan", "Dhanmondi"];
  const VH = ["Car", "CNG", "Bike", "Rickshaw"];
  const NAMES = { b: "Bills and rent", t: "Transportation", c: "Expense from cash" };
  const ALIAS = {
    Gulshan: "gulshan|gulsan",
    Dhanmondi: "dhanmondi|dhanmandi|dhanmundi|dmd",
    Bashundhara: "bashundhara|bashundhora|basundhara",
    Mirpur: "mirpur|meerpur",
    Uttara: "uttara|uttora",
    "Bailey Road": "bailey road|baily road|bailey",
  };
  const CAT = {
    Rent: "rent|house rent",
    "Electricity bill": "electricity|electric|current bill",
    "Gas bill": "gas",
    "Water bill": "water",
    Internet: "internet|wifi|wi-fi",
    "Staff food": "staff food",
    Other: "other",
  };
  const css = document.createElement("style");
  css.textContent = `
#sdb{position:fixed;right:16px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:90;width:62px;height:62px;border-radius:50%;background:#2a2a2a;border:3px solid #f5a800;padding:5px;cursor:pointer;display:none;box-shadow:0 4px 14px #0006}
#sdb img{width:100%;height:100%;object-fit:contain;display:block}
#sdp{position:fixed;right:16px;bottom:calc(154px + env(safe-area-inset-bottom,0px));z-index:91;width:min(360px,calc(100vw - 32px));max-height:min(70vh,560px);overflow:auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 34px #0007;display:none}
#sdp header{display:flex;align-items:center;gap:10px;background:#2a2a2a;color:#fff;padding:10px 12px}
#sdp header img{height:30px}#sdp header b{flex:1}
#sdp header button{background:transparent;color:#fff;border:1px solid #777}
#sdp .sdc{padding:12px;display:grid;gap:10px}
#sdp .sdr{display:flex;gap:8px}#sdp .sdr input{flex:1;min-width:0}
#sdp label{display:grid;gap:3px;font-size:13px;margin:0}
#sdp input,#sdp select{width:100%;box-sizing:border-box;min-height:38px}
#sdp p{margin:0;font-size:13px;color:var(--mut)}
#sdp .sde{color:var(--red)}
#sdp .sde1{border:1px solid var(--line);border-radius:10px;padding:10px;display:grid;gap:8px}
#sdm.rec{background:var(--red);color:#fff}
@media print{#sdb,#sdp{display:none!important}}`;
  document.head.appendChild(css);

  const el = (html) => {
    const d = document.createElement("div");
    d.innerHTML = html;
    return d.firstElementChild;
  };
  const btn = el(`<button id="sdb" type="button" aria-label="Open SmashedDive"><img alt=""></button>`);
  const panel = el(`<section id="sdp" aria-label="SmashedDive">
<header><img alt=""><b>SmashedDive</b><button type="button" class="b2" id="sdx">Close</button></header>
<div class="sdc"><div class="sdr"><input id="sdt" placeholder="wastage Gulshan 3 burger bun" autocomplete="off"><button type="button" class="b2" id="sdm">Speak</button><button type="button" class="b" id="sdgo">Go</button></div>
<p id="sds">Tell me a tab, a date or month, and what to add. Nothing saves until you tap Confirm.</p><div class="sdc" id="sdf" style="padding:0"></div></div></section>`);
  document.body.append(btn, panel);
  btn.querySelector("img").src = panel.querySelector("img").src = LOGO;

  const $s = (id) => panel.querySelector("#" + id);
  const say = (msg, bad) => {
    $s("sds").textContent = msg;
    $s("sds").className = bad ? "sde" : "";
  };
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const word = (alts) => new RegExp("\\b(?:" + alts + ")\\b", "i");
  const KIND = {
    bill: "Bill or rent", trip: "Transportation", cash: "Cash expense", sale: "Cash sale", inflow: "Cash inflow",
    waste: "Ingredient wastage", house: "On the house", disp: "Dispatch", stock: "Stock received",
  };
  const CAN = {
    admin: Object.keys(KIND),
    cashier: ["trip", "cash", "sale", "inflow", "waste", "disp", "stock"],
    limited: ["bill", "cash", "inflow", "disp"],
  };
  const can = () => (RO ? [] : CAN[role] || []);
  const TABS = [
    [0, "dashboard"], [1, "sales?"], [2, "reviews?"], [3, "menu"], [4, "expenses?|bills?|transport\\w*|cash ?book"],
    [5, "inventory|stock"], [6, "dispatch"], [7, "vendors?"], [8, "staff|day ?offs?|salary"], [9, "admin"], [10, "wastage|wasted|on the house"],
  ];
  const allowed = (i) => (role == "limited" ? [1, 4, 6] : role == "cashier" ? [4, 5, 6, 10] : T.map((x, k) => k)).includes(i);
  const MON = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  const MRE = "(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
  const pad = (v) => String(v).padStart(2, "0");

  // Finds a day or month in the text. Returns what is left of the text.
  function when(s, ctx) {
    const now = new Date();
    const cut = (re) => {
      const m = s.match(re);
      if (m) s = s.replace(m[0], " ");
      return m;
    };
    const set = (y, mo, d) => {
      if (!y) {
        y = now.getFullYear();
        if (new Date(y, mo, d || 1) > now) y--;
      }
      ctx.month = y + "-" + pad(+mo + 1);
      ctx.date = d ? ctx.month + "-" + pad(d) : "";
    };
    const idx = (w) => MON.indexOf(w.slice(0, 3).toLowerCase());
    let m;
    if ((m = cut(/\b(\d{4})-(\d\d)-(\d\d)\b/))) set(+m[1], m[2] - 1, +m[3]);
    else if ((m = cut(new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?" + MRE + "\\b\\s*(20\\d\\d)?", "i")))) set(+m[3], idx(m[2]), +m[1]);
    else if ((m = cut(new RegExp("\\b" + MRE + "\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?!\\s*(?:pcs|kg|pkt))\\s*(20\\d\\d)?", "i")))) set(+m[3], idx(m[1]), +m[2]);
    else if ((m = cut(/\b(yesterday|today)\b/i))) {
      const d = new Date();
      if (m[1].toLowerCase() == "yesterday") d.setDate(d.getDate() - 1);
      set(d.getFullYear(), d.getMonth(), d.getDate());
    } else if ((m = cut(/\b(this|last) month\b/i))) {
      const d = new Date(now.getFullYear(), now.getMonth() - (m[1].toLowerCase() == "last" ? 1 : 0), 1);
      set(d.getFullYear(), d.getMonth(), 0);
    } else if ((m = cut(new RegExp("\\b" + MRE + "\\b\\s*(20\\d\\d)?", "i")))) set(+m[2], idx(m[1]), 0);
    else if ((m = cut(/\b(?:on )?(?:the )?(\d{1,2})(?:st|nd|rd|th)\b/i))) {
      const [y, mo] = (ctx.month || today().slice(0, 7)).split("-");
      set(+y, mo - 1, +m[1]);
    }
    return s;
  }

  const stem = (x) => x.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).map((w) => w.replace(/(es|s)$/, ""));
  // One clear match or nothing, so a wrong item is never picked silently.
  function best(text, names) {
    const said = stem(text);
    if (!said.length) return "";
    const full = names.filter((nm) => stem(nm).every((w) => said.includes(w))).sort((a, b) => stem(b).length - stem(a).length);
    if (full.length) return full[0];
    const part = names.filter((nm) => said.every((w) => stem(nm).includes(w)));
    return part.length == 1 ? part[0] : "";
  }

  function kindOf(s) {
    if (/\b(on the house)\b/i.test(s)) return "house";
    if (/\b(wastage|wasted?)\b/i.test(s)) return "waste";
    if (/\bdispatch/i.test(s)) return "disp";
    if (/\b(stock|received|inventory)\b/i.test(s)) return "stock";
    if (/\bcash sale/i.test(s)) return "sale";
    if (/\b(cash )?inflow|cash in\b/i.test(s)) return "inflow";
    if (/\b(transport\w*|rickshaw|cng|pickup|pathao|uber|fare)\b/i.test(s)) return "trip";
    if (/\b(expenses?|bills?|cash)\b/i.test(s)) return "exp";
    return "";
  }

  // Reads one sentence. ctx keeps tab, branch, date and kind for the next sentence.
  function read(part, ctx, out) {
    let s = " " + part.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)).replace(/(\d),(?=\d{3})/g, "$1") + " ";
    s = when(s, ctx);
    const br = S.br.find((b) => word(ALIAS[b] || esc(b)).test(s));
    if (br) {
      ctx.br = br;
      s = s.replace(word(ALIAS[br] || esc(br)), " ");
    }
    const nav = /\b(go|open|show|switch|take me)\b/i.test(s);
    const k = kindOf(s);
    if (k) ctx.kind = k;
    const tab_ = TABS.find(([, re]) => word(re).test(s));
    if (tab_ && (nav || !/\d/.test(s))) ctx.tab = tab_[0];
    if (!/\d/.test(s) && !/\b(add|record|enter|log|put)\b/i.test(s)) return;

    const strip = (x) =>
      x.replace(/\b(go|goto|open|show|switch|to|take me|tab|add|record|enter|log|put|and|then|please|expenses?|wastage|wasted|waste|dispatch(?:ed)?|stock|received|inventory|on the house|cash sale|inflow|cash|in|on|at|of|for|the|branch|date|month)\b/gi, " ").replace(/\s+/g, " ").trim();
    const kind = ctx.kind || "exp";
    const isItem = ["waste", "house", "disp", "stock"].includes(kind);
    const pieces = isItem && kind != "stock" ? s.split(/,| and /i) : [s];

    for (let p of pieces) {
      if (!/\d/.test(p)) continue;
      const e = { kind, br: ctx.br, date: ctx.date, month: ctx.month, item: "", qty: "", amt: "", cat: "", note: "", vendor: "", veh: "", mode: "add", said: p.trim() };
      if (isItem) {
        if (kind == "stock") {
          const v = p.match(/(\d+(?:\.\d+)?)\s*(?:taka|tk|bdt)\b/i);
          if (v) {
            e.amt = +v[1];
            p = p.replace(v[0], " ");
          }
          const vm = p.match(/\bfrom (.+)$/i);
          if (vm) {
            e.vendor = best(vm[1], S.vd.map((x) => x.n));
            p = p.replace(vm[0], " ");
          }
        }
        const q = p.match(/(\d+(?:\.\d+)?)\s*(kg|grams?|gm|g\b|pcs|pieces?|pkt|packets?|litres?|liters?|bottles?|cans?)?/i);
        if (q) {
          e.qty = +q[1];
          if (/^(g|gm|grams?)$/i.test(q[2] || "")) e.qty /= 1000;
          p = p.replace(q[0], " ");
        }
        if (kind == "stock" && !e.amt) {
          const v = p.match(/\d+(?:\.\d+)?/);
          if (v) e.amt = +v[0];
        }
        const names = kind == "house" ? live().map((x) => x.n) : S.items.map((x) => x.n);
        e.item = best(strip(p.replace(/\d+(?:\.\d+)?/g, " ").replace(/\b(taka|tk)\b/gi, " ")), names);
      } else {
        const nums = [...p.matchAll(/(\d+(?:\.\d+)?)\s*(k\b)?/gi)];
        const a = nums[nums.length - 1];
        e.amt = a[1] * (a[2] ? 1000 : 1);
        p = p.slice(0, a.index) + " " + p.slice(a.index + a[0].length);
        e.note = strip(p.replace(/\b(taka|tk|bdt|transport\w*)\b/gi, " "));
        e.veh = VH.find((v) => word(v).test(p)) || VH[0];
        e.cat = S.ec.find((x) => word(CAT[x] || esc(x)).test(p)) || "";
        if (e.kind == "exp") e.kind = e.cat && !/\bcash\b/i.test(s) ? "bill" : "cash";
      }
      if (!can().includes(e.kind)) {
        out.refused = true;
        continue;
      }
      if (!e.date && !e.month) e.date = today();
      if (e.kind == "bill" && !e.date) e.date = e.month + "-01";
      out.push(e);
    }
    const tabFor = { bill: 4, trip: 4, cash: 4, sale: 4, inflow: 4, waste: 10, house: 10, disp: 6, stock: 5 };
    if (out.length) ctx.tab = tabFor[out[out.length - 1].kind];
  }

  // Moves the ERP to the tab, date and branch that were asked for. Saves nothing.
  function show(ctx) {
    const d = ctx.date,
      m = ctx.month;
    if (m) {
      M = m;
      const [y, mo] = m.split("-").map(Number);
      WF = IF = d || m + "-01";
      WT = IT = d || m + "-" + pad(new Date(y, mo, 0).getDate());
      DD = CASHDATE = d || m + "-01";
    }
    if (ctx.br) {
      DB = DOB = ctx.br;
      if (CASH_BR.includes(ctx.br)) CK = ctx.br;
    }
    const k = ctx.kind;
    if (ctx.tab === 4) XT = k == "bill" ? "b" : k == "trip" ? "t" : ["cash", "sale", "inflow"].includes(k) ? "c" : "o";
    if (ctx.tab === 10) WV = k == "house" ? "oth" : k == "waste" ? "ing" : WV;
    if (ctx.tab === 6) DSV = ctx.br && (d || k == "disp") ? "d" : "o";
    if (ctx.tab === 1) SV = "overview";
    if (ctx.tab !== undefined && allowed(ctx.tab)) tab = ctx.tab;
    r();
  }

  let list = [],
    owner = null;

  function form() {
    const opt = (v, t, sel) => `<option value="${E(v)}"${v == sel ? " selected" : ""}>${E(t)}</option>`;
    $s("sdf").innerHTML =
      list
        .map((e, i) => {
          const sel = (k, label, arr, blank) =>
            `<label>${label}<select data-k="${k}">${blank ? opt("", blank, e[k]) : ""}${arr.map((v) => opt(v, v, e[k])).join("")}</select></label>`;
          const inp = (k, label, type) => `<label>${label}<input data-k="${k}" type="${type}" value="${E(String(e[k]))}"></label>`;
          const cashOnly = ["cash", "sale", "inflow"].includes(e.kind);
          if (cashOnly && !CASH_BR.includes(e.br)) e.br = "";
          let h = `<b>${KIND[e.kind]}</b><p>You said: ${E(e.said)}</p>` + (e.kind == "stock" ? "" : sel("br", "Branch", cashOnly ? CASH_BR : S.br, "Choose branch")) + inp("date", "Date", "date");
          if (e.kind == "bill")
            h += sel("cat", "Expense line", S.ec, "Choose line") + inp("amt", "Amount (Tk)", "number") +
              `<label>If the month already has an amount<select data-k="mode">${opt("add", "Add to it", e.mode)}${opt("set", "Replace it", e.mode)}</select></label>`;
          else if (e.kind == "trip") h += inp("note", "Purpose", "text") + inp("amt", "Amount (Tk)", "number") + sel("veh", "Vehicle", VH);
          else if (e.kind == "cash") h += inp("note", "Purpose", "text") + inp("amt", "Amount (Tk)", "number");
          else if (cashOnly) h += inp("amt", "Amount (Tk)", "number");
          else {
            h += sel("item", "Item", e.kind == "house" ? live().map((x) => x.n) : S.items.map((x) => x.n), "Choose item");
            const it = S.items.find((x) => x.n == e.item);
            h += inp("qty", "Quantity" + (it && e.kind != "house" ? " (" + E(it.u) + ")" : ""), "number");
            if (e.kind == "stock") h += inp("amt", "Total value (Tk)", "number") + sel("vendor", "Vendor", S.vd.map((x) => x.n), "Choose vendor");
          }
          return `<div class="sde1" data-i="${i}">${h}<button type="button" class="b2" data-del="${i}">Remove</button></div>`;
        })
        .join("") + (list.length ? `<button type="button" class="b" id="sdok">Confirm and save ${list.length}</button>` : "");
  }

  function go() {
    const text = $s("sdt").value.trim();
    if (!text || !can().length) return say("Type or say what you want.", true);
    const ctx = { br: "", date: "", month: "", kind: "" },
      out = [];
    text.split(/\bthen\b|;|\.\s/i).forEach((p) => read(p, ctx, out));
    if (!ctx.month && !ctx.br && ctx.tab === undefined && !out.length)
      return say("I did not get that. Try: go to dispatch Gulshan yesterday.", true);
    const blocked = ctx.tab !== undefined && !allowed(ctx.tab);
    list = out;
    show(ctx);
    form();
    say(
      blocked || out.refused
        ? "This account is not allowed to do part of that."
        : out.length
          ? "Check every entry, then confirm."
          : "Done. It is open behind this box.",
      blocked || out.refused,
    );
  }

  function problem(e) {
    if (!can().includes(e.kind)) return "this account cannot add it";
    if (!e.br && e.kind != "stock") return "choose the branch";
    if (!e.date) return "choose the date";
    if (["bill", "trip", "cash", "sale", "inflow", "stock"].includes(e.kind) && n(e.amt) <= 0) return "enter the amount";
    if (e.kind == "bill" && !e.cat) return "choose the expense line";
    if (["trip", "cash"].includes(e.kind) && !e.note.trim()) return "write the purpose";
    if (["waste", "house", "disp", "stock"].includes(e.kind)) {
      if (!e.item) return "choose the item";
      if (n(e.qty) <= 0) return "enter the quantity";
    }
    if (e.kind == "stock" && !e.vendor) return "choose the vendor";
    if (e.kind == "waste" && !n((S.items.find((x) => x.n == e.item) || {}).p)) return "set this item's price in Inventory first";
    if (e.kind == "house" && !n((live().find((x) => x.n == e.item) || {}).k)) return "set this item's cost in Menu first";
    return "";
  }

  function add(e) {
    const a = n(e.amt),
      q = n(e.qty),
      d = e.date,
      k = e.br,
      note = e.note.trim();
    if (e.kind == "bill") {
      const m = d.slice(0, 7),
        x = (((S.ex[m] = S.ex[m] || {})[k] = S.ex[m][k] || {}));
      x[e.cat] = (e.mode == "add" ? n(x[e.cat]) : 0) + a;
    } else if (e.kind == "trip") S.tr.push({ d, k, to: k, from: "", p: note, a, v: e.veh });
    else if (e.kind == "cash") S.cx.push({ d, k, p: note, a });
    else if (e.kind == "sale") S.cs.push({ d, k, a });
    else if (e.kind == "inflow") S.ci.push({ d, k, a, n: "" });
    else if (e.kind == "disp") S.dp.push({ d, b: k, i: e.item, q });
    else if (e.kind == "stock") {
      S.rc.push({ d, i: e.item, q, t: a, p: a / q, v: e.vendor });
      repriceItem(e.item);
    } else if (e.kind == "waste") {
      const it = S.items.find((x) => x.n == e.item);
      S.wa.push({ id: uid(), d, i: it.n, u: it.u || "", q, a: Math.round(q * n(it.p)), b: k, n: "", im: "", ing: 1 });
    } else {
      const m = live().find((x) => x.n == e.item);
      S.oh.push({ id: uid(), d, i: m.n, mid: m.id, q, c: n(m.k), a: Math.round(q * n(m.k)), b: k, w: "", n: "" });
    }
  }

  function confirmSave() {
    // Check everything first, so a batch is never half saved.
    for (let i = 0; i < list.length; i++) {
      const p = problem(list[i]);
      if (p) return say(`Entry ${i + 1}: ${p}.`, true);
    }
    // A sales entry keeps one row per day and branch in the ERP, so warn before adding a second one.
    if (list.some((e) => e.kind == "sale" && S.cs.some((x) => x.d == e.date && x.k == e.br)) &&
      !confirm("A cash sale is already saved for that day. Add another one?")) return;
    const short = list.find((e) => e.kind == "disp" && n(e.qty) > stock(S.items.find((x) => x.n == e.item)));
    if (short && !confirm("Not enough " + short.item + " in stock. Dispatch anyway?")) return;
    list.forEach(add);
    const last = list[list.length - 1],
      count = list.length;
    save();
    show({ br: last.br, date: last.date, month: last.date.slice(0, 7), kind: last.kind,
      tab: { waste: 10, house: 10, disp: 6, stock: 5 }[last.kind] ?? 4 });
    list = [];
    $s("sdf").innerHTML = "";
    $s("sdt").value = "";
    say(`Added ${count} ${count == 1 ? "entry" : "entries"}.`);
  }
  btn.onclick = () => {
    const open = panel.style.display != "block";
    panel.style.display = open ? "block" : "none";
    if (open) $s("sdt").focus();
  };
  $s("sdx").onclick = () => (panel.style.display = "none");
  $s("sdgo").onclick = go;
  $s("sdt").onkeydown = (e) => e.key == "Enter" && go();
  $s("sdf").oninput = (ev) => {
    const k = ev.target.dataset.k,
      box = ev.target.closest(".sde1");
    if (!k || !box) return;
    list[box.dataset.i][k] = ev.target.value;
    if (k == "item") form();
  };
  $s("sdf").onclick = (ev) => {
    if (ev.target.id == "sdok") return confirmSave();
    if (ev.target.dataset.del !== undefined) {
      list.splice(+ev.target.dataset.del, 1);
      form();
    }
  };

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  if (!SR) $s("sdm").style.display = "none";
  $s("sdm").onclick = () => {
    if (rec) return rec.stop();
    rec = new SR();
    rec.lang = "en-IN";
    rec.onresult = (e) => {
      $s("sdt").value = e.results[0][0].transcript;
      go();
    };
    rec.onerror = (e) =>
      say(e.error == "not-allowed" ? "Allow the microphone for this site, then try again." : "I could not hear that. Try again or type it.", true);
    rec.onend = () => {
      rec = null;
      $s("sdm").classList.remove("rec");
      $s("sdm").textContent = "Speak";
    };
    rec.start();
    $s("sdm").classList.add("rec");
    $s("sdm").textContent = "Stop";
    say("Listening…");
  };

  // Show only for a signed-in account that can add expenses; clear on account change.
  setInterval(() => {
    const on = !RO && can().length > 0 && document.getElementById("lo").style.display == "none";
    btn.style.display = on ? "block" : "none";
    const who = on ? role : null;
    if (who !== owner) {
      owner = who;
      list = [];
      $s("sdf").innerHTML = "";
      $s("sdt").value = "";
      panel.style.display = "none";
    }
  }, 500);
})();
