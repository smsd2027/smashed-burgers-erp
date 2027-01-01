/* SmashedDive: AI chat (Gemini through /api/dive). Admin only. Nothing is saved before Confirm. */
(() => {
  const el = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
  const btn = el(`<button id="dvb" type="button" aria-label="Open SmashedDive" style="display:none"><img src="/icon-192.png" alt=""></button>`);
  const box = el(`<div id="dvp" style="display:none"><header><img src="/icon-192.png" alt=""><b>SmashedDive</b><button id="dva" type="button">Auto: off</button><button id="dvu" type="button">↶ Undo</button><button id="dvx" type="button" aria-label="Close">✕</button></header><div id="dvl"><div id="dvh"><h2>Hello, what can I do?</h2><button type="button">Open daily dispatch</button><button type="button">What is this month's profit by branch?</button><button type="button">Show today's transport</button></div></div><footer><div id="dvpv"></div><textarea id="dvt" rows="1" placeholder="Ask SmashedDive"></textarea><div class="bar"><label title="Add photo">＋ Photo<input id="dvf" type="file" accept="image/*" hidden></label><span></span><button id="dvm" type="button">🎤</button><button id="dvs" type="button">➤</button></div></footer></div>`);
  const css = document.createElement("style");
  css.textContent = `#dvb{position:fixed;right:16px;bottom:84px;z-index:990;width:60px;height:60px;padding:0;border:0;border-radius:50%;overflow:hidden;box-shadow:0 4px 14px #0006}#dvb img{width:100%;height:100%}
#dvp{position:fixed;right:10px;bottom:152px;z-index:991;width:min(440px,calc(100vw - 20px));height:min(620px,calc(100vh - 170px));flex-direction:column;background:var(--bg);color:var(--ink);border:1px solid var(--line);font:14px/1.5 "Roboto Serif",Georgia,serif;border-radius:16px;overflow:hidden;box-shadow:0 10px 40px #0007}
#dvp header,#dvp footer{display:flex;align-items:center;gap:8px;padding:10px}#dvp header{background:var(--side);color:#fff;border-bottom:3px solid var(--mu)}#dvp header img{width:32px}#dvp header b{flex:1}#dvp footer{background:var(--card);border-top:1px solid var(--line)}
#dvl{flex:1;overflow:auto;padding:10px;white-space:pre-wrap}#dvp .m{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px 12px;margin:0 24px 8px 0}#dvp .me{background:var(--mu);color:#232323;margin:0 0 8px 40px}
#dvp button,#dvp label{border:0;border-radius:8px;padding:8px 10px;font:inherit;background:var(--soft);color:var(--ink);border:1px solid var(--line);cursor:pointer}#dvp #dvs,#dvp .ok{background:var(--mu);color:#232323;border-color:var(--mu);font-weight:700}
#dvp input{font:inherit;background:var(--card)!important;color:var(--ink)!important;-webkit-text-fill-color:var(--ink);caret-color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:8px;min-width:0;width:100%;margin:0}#dvp #dvt{flex:1}
#dvp .row{border:1px solid var(--line);background:var(--soft);border-radius:10px;padding:8px;margin:6px 0;display:grid;grid-template-columns:1fr 1fr;gap:6px;white-space:normal}#dvp .row small{grid-column:1/-1}
#dvp h2{color:var(--mu2);font-size:22px}#dvh button{display:block;margin:6px 0;border-radius:18px!important}
#dvp footer{display:block;margin:8px;border:1px solid var(--line);border-radius:22px}#dvp .bar{display:flex;gap:8px;align-items:center}#dvp .bar span{flex:1}
#dvp #dvt{display:block;width:100%;box-sizing:border-box;resize:none;max-height:110px;margin:0 0 6px;padding:8px;border:0!important;outline:0;font:inherit;font-size:16px;background:var(--card);color:var(--ink);-webkit-text-fill-color:var(--ink);user-select:text;-webkit-user-select:text}
#dvpv{position:relative;width:max-content}#dvpv img,#dvl .me img{display:block;max-height:90px;max-width:160px;border-radius:10px;margin-bottom:6px}#dvpv button{position:absolute;top:2px;right:2px;padding:0 7px}
@media(max-width:600px){#dvp{inset:0!important;width:100%!important;height:100dvh!important;border-radius:0!important}}
#dvp header button{background:transparent;color:#fff;border-color:#ffffff33}#dvp header b{color:var(--mu)}`;
  document.head.append(css);
  document.body.append(btn, box);
  const $d = (i) => box.querySelector("#" + i), log = $d("dvl");
  let hist = [], busy = false, auto = false, photoTurn = false, undos = [];
  const say = (t, me) => { const d = el(`<div class="m${me ? " me" : ""}"></div>`); d.textContent = t; log.append(d); log.scrollTop = 1e9; return d; };
  const BAD = /^(st|py|adj)$|passw|pin|salary|__proto__|constructor|prototype/i;
  const walk = (path) => {
    const k = String(path).split(".").filter(Boolean);
    if (k.some((x) => BAD.test(x))) throw Error("That data is private.");
    return k;
  };
  const get = (k) => k.reduce((o, x) => (o == null ? o : o[x]), S);
  const copy = (v) => JSON.parse(JSON.stringify(v ?? null));

  const tools = {
    open_tab({ tab: t, sub }) {
      tab = +t;
      if (sub) { if (tab == 4) XT = sub; if (tab == 5) IV = sub; if (tab == 6) DSV = sub; }
      r();
      return "opened " + T[tab];
    },
    read_data({ path, filter }) {
      const k = walk(path);
      if (!k.length) return Object.keys(S).filter((x) => !BAD.test(x));
      let v = get(k);
      if (Array.isArray(v))
        v = v.map((row, index) => ({ index, row })).filter((x) => !filter || JSON.stringify(x.row).toLowerCase().includes(filter.toLowerCase())).slice(-150);
      const t = JSON.stringify(v ?? null);
      return t.length > 20000 ? "Too large. Use a deeper path or a filter. Starts: " + t.slice(0, 3000) : v;
    },
    profit_report({ month }) {
      const old = M;
      try { M = month; return copy(calc().map(({ m, b, ...x }) => x)); } finally { M = old; }
    },
    async propose_changes({ summary, changes }) {
      const parsed = changes.map((c) => {
        const k = walk(c.path), v = c.op == "delete" ? null : JSON.parse(c.value);
        if (c.op == "add" && !Array.isArray(get(k))) throw Error(`${c.path} is not a list. Stock-in goes to "rc". Call read_data to find the right path.`);
        if (c.op != "add" && get(k) === undefined && get(k.slice(0, -1)) === undefined) throw Error("Not found: " + c.path);
        if (c.op == "add" && k[0] == "rc" && !S.items.some((i) => i.n == v.i)) throw Error(`"${v.i}" is not an exact item name. Read items and use its n.`);
        return { c, k, v };
      });
      const card = say(summary), names = { d: "Date", i: "Item", q: "Quantity", t: "Total Tk", p: k0 => k0 == "rc" ? "Unit price" : "Purpose", v: k0 => k0 == "rc" ? "Vendor" : "Vehicle / value", a: "Amount", b: "Branch", k: "Branch" };
      const rows = parsed.map(({ c, k, v }) => {
        const cur = get(k), line = el("<div class=row><small></small></div>");
        const dup = c.op == "add" && cur.some((x) => Object.keys(v).every((f) => f == "id" || x[f] === v[f]));
        line.firstChild.textContent = { add: "New in ", set: "Change ", delete: "Delete " }[c.op] + c.path + (c.op == "add" ? "" : " — now: " + JSON.stringify(cur)) + (dup ? " ⚠ POSSIBLE DUPLICATE" : "");
        const obj = v !== null && typeof v == "object" && !Array.isArray(v), inputs = [];
        if (c.op != "delete") Object.entries(obj ? v : { value: v }).forEach(([f, val]) => {
          if (k[0] == "rc" && f == "p") return;
          const wrap = el("<div><small></small><input></div>");
          wrap.firstChild.textContent = typeof names[f] == "function" ? names[f](k[0]) : names[f] || f;
          wrap.lastChild.value = typeof val == "object" ? JSON.stringify(val) : val;
          inputs.push([f, val, wrap.lastChild]);
          line.append(wrap);
        });
        const row = { c, k, read() {
          const out = {};
          for (const [f, val, inp] of inputs) {
            const t = inp.value.trim();
            if (/UNCLEAR/i.test(t) || (k[0] == "rc" && !t)) throw Error("Fill in the empty or UNCLEAR boxes first.");
            out[f] = typeof val == "number" ? Number(t.replace(/,/g, "")) : typeof val == "object" ? JSON.parse(t) : t;
            if (Number.isNaN(out[f])) throw Error("Not a number: " + t);
          }
          if (k[0] == "rc" && c.op == "add") {
            if (!(out.q > 0 && out.t > 0)) throw Error("Quantity and total must be above 0.");
            out.p = out.t / out.q;
          }
          return obj ? out : out.value;
        } };
        const x = el("<button type=button>Remove</button>");
        x.onclick = () => { row.off = true; line.remove(); };
        line.append(x);
        card.append(line);
        return row;
      });
      const ok = el("<button type=button class=ok>Confirm</button>");
      card.append(ok);
      ok.onclick = async () => {
        const before = copy(S);
        try {
          // delete last, highest index first, so earlier indexes stay valid
          const live = rows.filter((x) => !x.off).sort((a, b) => (a.c.op == "delete") - (b.c.op == "delete") || (a.c.op == "delete" ? b.k.at(-1) - a.k.at(-1) : 0));
          for (const row of live) {
            const { c, k } = row, v = c.op == "delete" ? null : row.read();
            const p = c.op == "add" ? k : k.slice(0, -1), key = k.at(-1), o = get(p);
            if (!o) throw Error("Not found: " + c.path);
            if (c.op == "add") { if (!Array.isArray(o)) throw Error("Add needs a list: " + c.path); o.push(v); }
            else if (c.op == "set") o[key] = v;
            else if (Array.isArray(o)) o.splice(+key, 1);
            else delete o[key];
          }
          if (live.some((x) => x.k[0] == "rc")) [...new Set(S.rc.map((x) => x.i))].forEach(repriceItem);
          ok.remove();
          await pushSrv();
          undos.push({ before, after: JSON.stringify(S) });
          if (undos.length > 10) undos.shift();
          r();
          say("Done. Check the screen; Undo reverses this.");
        } catch (e) { S = before; r(); say("Not saved: " + e.message); }
      };
      const at = { rc: 5, dp: 6, tr: 4, cx: 4, ex: 4, wa: 10, oh: 10, menu: 3, sales: 1, vd: 7 }[parsed[0]?.k[0]];
      if (at !== undefined) { tab = at; r(); }
      if (auto && !photoTurn && parsed.every((x) => x.c.op != "delete")) {
        await ok.onclick();
        return ok.isConnected ? "NOT saved. The user must fix the boxes and tap Confirm." : "Saved.";
      }
      return "Shown to the user. Waiting for Confirm; not saved yet.";
    },
  };

  async function send() {
    const text = $d("dvt").value.trim(), file = $d("dvf").files[0];
    if (busy || (!text && !file)) return;
    busy = true;
    const parts = [{ text: `Today ${today()}. ${text || "Read this photo and propose the entries."}` }];
    if (file) parts.push({ inlineData: { mimeType: file.type, data: await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result.split(",")[1]); f.readAsDataURL(file); }) } });
    $d("dvh").style.display = "none";
    const mine = say(text, true), shown = $d("dvpv").querySelector("img");
    if (shown) mine.prepend(shown);
    const wait = say("Thinking…");
    $d("dvt").value = "";
    $d("dvt").style.height = "auto";
    clearPhoto();
    photoTurn = !!file;
    const start = hist.length;
    hist.push({ role: "user", parts });
    try {
      for (let i = 0; i < 12; i++) {
        const x = await api("/api/dive", { method: "POST", body: JSON.stringify({ contents: hist }) });
        if (x.st != 200) throw Error((x.j && x.j.error) || "Request failed (" + x.st + ")");
        const c = x.j.content;
        hist.push(c);
        (c.parts || []).forEach((p) => p.text && !p.thought && say(p.text));
        const calls = (c.parts || []).filter((p) => p.functionCall).map((p) => p.functionCall);
        if (!calls.length) break;
        const done = [];
        for (const f of calls) {
          wait.textContent = "Working: " + f.name.replace(/_/g, " ") + "…";
          let result;
          try { result = await tools[f.name](f.args || {}); } catch (e) { result = "Error: " + e.message; }
          done.push({ functionResponse: { name: f.name, id: f.id, response: { result } } });
        }
        hist.push({ role: "user", parts: done });
      }
      hist.slice(start).forEach((h) => (h.parts = h.parts.filter((p) => !p.inlineData).map((p) => p.functionResponse ? { functionResponse: { ...p.functionResponse, response: { result: "(old data removed; read again if needed)" } } } : p)));
      if (hist.length > 24) hist = [];
    } catch (e) { hist.length = start; say(e.message); }
    wait.remove();
    busy = false;
  }
  $d("dvs").onclick = send;
  $d("dvt").onkeydown = (e) => { if (e.key == "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(); } };
  $d("dvt").oninput = (e) => { e.target.style.height = "auto"; e.target.style.height = e.target.scrollHeight + "px"; };
  $d("dvh").querySelectorAll("button").forEach((b) => (b.onclick = () => { $d("dvt").value = b.textContent; send(); }));
  const clearPhoto = () => { $d("dvf").value = ""; $d("dvpv").innerHTML = ""; };
  $d("dvf").onchange = () => {
    const f = $d("dvf").files[0];
    if (!f) return;
    const img = el("<img alt='Attached photo'>"), x = el("<button type=button aria-label='Remove photo'>✕</button>");
    img.src = URL.createObjectURL(f);
    x.onclick = clearPhoto;
    $d("dvpv").replaceChildren(img, x);
    $d("dvt").focus();
  };
  $d("dvu").onclick = async () => {
    const u = undos.at(-1);
    if (!u) return say("Nothing to undo.");
    if (JSON.stringify(S) != u.after) return say("Data changed since then, so I will not undo over it.");
    S = u.before; undos.pop();
    await pushSrv(); r(); say("Undone.");
  };
  $d("dva").onclick = () => {
    auto = !auto;
    $d("dva").textContent = "Auto: " + (auto ? "on" : "off");
    say(auto ? "Auto is on. I will save adds and edits myself. Deletes and photo entries still wait for Confirm." : "Auto is off. I will wait for Confirm.");
  };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) $d("dvm").style.display = "none";
  $d("dvm").onclick = () => {
    const rec = new SR();
    rec.lang = navigator.language || "en-IN";
    rec.onresult = (e) => { $d("dvt").value = e.results[0][0].transcript; send(); };
    rec.onerror = () => say("I could not hear that. Try again or type it.");
    rec.start();
  };
  $d("dvx").onclick = () => (box.style.display = "none");
  box.addEventListener("keydown", (e) => e.stopPropagation());
  btn.onclick = () => (box.style.display = box.style.display == "none" ? "flex" : "none");
  setInterval(() => {
    const on = role == "admin" && document.getElementById("lo").style.display == "none";
    btn.style.display = on ? "block" : "none";
    if (!on) { box.style.display = "none"; hist = []; undos = []; auto = false; $d("dva").textContent = "Auto: off"; log.querySelectorAll(".m").forEach((m) => m.remove()); $d("dvh").style.display = ""; }
  }, 500);
})();
