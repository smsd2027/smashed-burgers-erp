/* SmashedDive: voice / typed expense entry. No AI service, no API key.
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
  const types = () =>
    role == "admin" ? ["b", "t", "c"] : role == "cashier" ? ["t", "c"] : role == "limited" ? ["b", "c"] : [];
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const word = (alts) => new RegExp("\\b(?:" + alts + ")\\b", "i");

  function parse(text) {
    let s = " " + text.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)).replace(/(\d),(?=\d)/g, "$1") + " ";
    const take = (re) => {
      const hit = re.test(s);
      if (hit) s = s.replace(re, " ");
      return hit;
    };
    const c = { type: "", br: "", date: today(), cat: "", purpose: "", amt: "", veh: "", from: "", mode: "add" };
    if (take(/\byesterday\b/i)) {
      const d = new Date();
      d.setDate(d.getDate() - 1);
      c.date = ld(d);
    }
    take(/\btoday\b/i);
    c.br = S.br.find((b) => take(word(ALIAS[b] || esc(b)))) || "";
    const nums = [...s.matchAll(/\d+(?:\.\d+)?\s*(k\b)?/gi)];
    if (nums.length) {
      const m = nums[nums.length - 1];
      c.amt = parseFloat(m[0]) * (m[1] ? 1000 : 1);
      s = s.slice(0, m.index) + " " + s.slice(m.index + m[0].length);
    }
    const saidCash = take(/\bcash\b/i);
    const isTrip = /\b(transport|transportation|rickshaw|cng|van|pickup|pathao|uber|fare)\b/i.test(s);
    take(/\b(add|enter|put|log|record|expenses?|taka|tk|bdt|for|of|in|at|from cash)\b/gi);
    take(/\b(transport|transportation)\b/i);
    const cat = S.ec.find((x) => word(CAT[x] || esc(x)).test(s));
    if (isTrip) c.type = "t";
    else if (saidCash) c.type = "c";
    else if (cat) {
      c.type = "b";
      c.cat = cat;
    } else c.type = "c";
    c.purpose = s.replace(/\s+/g, " ").trim();
    c.veh = VH.find((v) => word(v).test(text)) || VH[0];
    if (!types().includes(c.type)) c.type = types().includes("c") ? "c" : types()[0];
    return c;
  }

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
<div class="sdc"><div class="sdr"><input id="sdt" placeholder="Dhanmondi gas 2500" autocomplete="off"><button type="button" class="b2" id="sdm">Speak</button><button type="button" class="b" id="sdgo">Fill</button></div>
<p id="sds">Say the branch, what it was for, and the amount. Nothing saves until you tap Confirm.</p><div class="sdc" id="sdf" style="padding:0"></div></div></section>`);
  document.body.append(btn, panel);
  btn.querySelector("img").src = panel.querySelector("img").src = LOGO;

  const $s = (id) => panel.querySelector("#" + id);
  const say = (msg, bad) => {
    $s("sds").textContent = msg;
    $s("sds").className = bad ? "sde" : "";
  };
  let cur = null,
    owner = null;

  function form() {
    const c = cur,
      bill = c.type == "b",
      brs = c.type == "c" ? CASH_BR : S.br;
    if (!brs.includes(c.br)) c.br = "";
    const opt = (v, t, sel) => `<option value="${E(v)}"${v == sel ? " selected" : ""}>${E(t)}</option>`;
    const sel = (k, label, list, blank) =>
      `<label>${label}<select data-k="${k}">${blank ? opt("", blank, c[k]) : ""}${list.map(([v, t]) => opt(v, t, c[k])).join("")}</select></label>`;
    const inp = (k, label, type) =>
      `<label>${label}<input data-k="${k}" type="${type}" value="${E(String(c[k]))}"></label>`;
    let h =
      sel("type", "Type", types().map((t) => [t, NAMES[t]])) +
      sel("br", "Branch", brs.map((b) => [b, b]), "Choose branch") +
      inp("date", bill ? "Date (the month is what counts)" : "Date", "date");
    h += bill ? sel("cat", "Expense line", S.ec.map((x) => [x, x]), "Choose line") : inp("purpose", "Purpose", "text");
    h += inp("amt", "Amount (Tk)", "number");
    if (c.type == "t") h += sel("veh", "Vehicle", VH.map((v) => [v, v])) + inp("from", "From (optional)", "text");
    if (bill) h += sel("mode", "If this month already has an amount", [["add", "Add to it"], ["set", "Replace it"]]) + `<p id="sdn"></p>`;
    $s("sdf").innerHTML = h + `<button type="button" class="b" id="sdok">Confirm and save</button>`;
    note();
  }
  const oldAmt = () => n((((S.ex[cur.date.slice(0, 7)] || {})[cur.br]) || {})[cur.cat]);
  function note() {
    const p = $s("sdn");
    if (!p || !cur.br || !cur.cat) return;
    const now = oldAmt(),
      next = (cur.mode == "add" ? now : 0) + n(cur.amt);
    p.textContent = `${ml(cur.date.slice(0, 7))}: ${fm(now)} now, ${fm(next)} after saving.`;
  }

  function fill() {
    if (!types().length) return;
    const text = $s("sdt").value.trim();
    if (!text) return say("Type or say an expense first.", true);
    cur = parse(text);
    say("Check every field before you confirm.");
    form();
  }

  function confirmSave() {
    const c = cur,
      a = n(c.amt),
      bill = c.type == "b";
    if (!types().includes(c.type)) return say("This account cannot add that.", true);
    if (!c.br) return say("Choose the branch.", true);
    if (!c.date) return say("Choose the date.", true);
    if (a <= 0) return say("Enter an amount above zero.", true);
    if (bill && !c.cat) return say("Choose the expense line.", true);
    if (!bill && !c.purpose.trim()) return say("Write what it was for.", true);
    const m = c.date.slice(0, 7);
    if (bill) {
      const total = (c.mode == "add" ? oldAmt() : 0) + a;
      (((S.ex[m] = S.ex[m] || {})[c.br] = S.ex[m][c.br] || {}))[c.cat] = total;
    } else if (c.type == "t") {
      S.tr.push({ d: c.date, k: c.br, to: c.br, from: c.from.trim(), p: c.purpose.trim(), a, v: c.veh || VH[0] });
    } else {
      S.cx.push({ d: c.date, k: c.br, p: c.purpose.trim(), a });
      CK = c.br;
      CASHDATE = c.date;
    }
    save();
    M = m;
    XT = c.type;
    tab = 4;
    r();
    cur = null;
    $s("sdf").innerHTML = "";
    $s("sdt").value = "";
    say(`Added ${fm(a)} to ${NAMES[c.type]}, ${c.br}. It is open behind this box.`);
  }

  btn.onclick = () => {
    const open = panel.style.display != "block";
    panel.style.display = open ? "block" : "none";
    if (open) $s("sdt").focus();
  };
  $s("sdx").onclick = () => (panel.style.display = "none");
  $s("sdgo").onclick = fill;
  $s("sdt").onkeydown = (e) => e.key == "Enter" && fill();
  $s("sdf").oninput = (e) => {
    const k = e.target.dataset.k;
    if (!k || !cur) return;
    cur[k] = e.target.value;
    if (k == "type") form();
    else note();
  };
  $s("sdf").onclick = (e) => e.target.id == "sdok" && confirmSave();

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  if (!SR) $s("sdm").style.display = "none";
  $s("sdm").onclick = () => {
    if (rec) return rec.stop();
    rec = new SR();
    rec.lang = "en-IN";
    rec.onresult = (e) => {
      $s("sdt").value = e.results[0][0].transcript;
      fill();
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
    const on = !RO && types().length > 0 && document.getElementById("lo").style.display == "none";
    btn.style.display = on ? "block" : "none";
    const who = on ? role : null;
    if (who !== owner) {
      owner = who;
      cur = null;
      $s("sdf").innerHTML = "";
      $s("sdt").value = "";
      panel.style.display = "none";
    }
  }, 500);
})();
