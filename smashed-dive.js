/* SmashedDive: AI chat (Gemini through /api/dive). Admin only. Nothing is saved before Confirm. */
(() => {
  const el = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.firstElementChild; };
  const btn = el(`<button style="position:fixed;right:16px;bottom:84px;z-index:90;width:62px;height:62px;border-radius:50%;border:0;padding:4px;background:#2a2a2a;display:none"><img src="/icon-192.png" alt="SmashedDive" style="width:100%"></button>`);
  const box = el(`<div style="position:fixed;right:8px;bottom:154px;z-index:91;width:min(420px,calc(100vw - 16px));max-height:65vh;display:none;flex-direction:column;gap:6px;padding:10px;background:#fff;color:#222;border:1px solid #999;border-radius:12px"><b>SmashedDive</b><div id="dvl" style="overflow:auto;flex:1;white-space:pre-wrap"></div><input id="dvf" type="file" accept="image/*"><input id="dvt" placeholder="Ask or tell me what to do"><div><button id="dvs">Send</button> <button id="dvm">Speak</button> <button id="dvu">Undo</button></div></div>`);
  document.body.append(btn, box);
  const $d = (i) => box.querySelector("#" + i), log = $d("dvl");
  let hist = [], undo = null, busy = false;
  const say = (t) => { const d = el("<div style='margin:4px 0'></div>"); d.textContent = t; log.append(d); log.scrollTop = 1e9; return d; };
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
    propose_changes({ summary, changes }) {
      const card = say(summary), rows = changes.map((c) => {
        const k = walk(c.path), cur = get(k);
        const dup = c.op == "add" && Array.isArray(cur) && cur.some((x) => JSON.stringify(x) == c.value);
        const line = el("<div style='border-top:1px solid #ccc'><small></small><textarea rows=2 style='width:100%'></textarea></div>");
        line.firstChild.textContent = `${c.op.toUpperCase()} ${c.path}` + (c.op == "add" ? "" : ` | old: ${JSON.stringify(cur)}`) + (dup ? " | POSSIBLE DUPLICATE" : "");
        line.lastChild.value = c.op == "delete" ? "(will be removed)" : c.value;
        const x = el("<button>Remove row</button>");
        const row = { c, k, line };
        x.onclick = () => { row.off = true; line.remove(); };
        line.append(x);
        card.append(line);
        return row;
      });
      const ok = el("<button><b>Confirm</b></button>");
      card.append(ok);
      ok.onclick = async () => {
        const before = copy(S);
        try {
          // delete last, highest index first, so earlier indexes stay valid
          const live = rows.filter((x) => !x.off).sort((a, b) => (a.c.op == "delete") - (b.c.op == "delete") || (a.c.op == "delete" ? b.k.at(-1) - a.k.at(-1) : 0));
          for (const { c, k, line } of live) {
            const text = line.querySelector("textarea").value;
            if (c.op != "delete" && /UNCLEAR/i.test(text)) throw Error("Fix the UNCLEAR values first.");
            const v = c.op == "delete" ? null : JSON.parse(text);
            const p = c.op == "add" ? k : k.slice(0, -1), key = k.at(-1), o = get(p);
            if (!o) throw Error("Not found: " + c.path);
            if (c.op == "add") { if (!Array.isArray(o)) throw Error("Add needs a list: " + c.path); o.push(v); }
            else if (c.op == "set") o[key] = v;
            else if (Array.isArray(o)) o.splice(+key, 1);
            else delete o[key];
          }
          ok.remove();
          await pushSrv();
          undo = { before, after: JSON.stringify(S) };
          r();
          say("Done. Check the screen; Undo reverses this.");
        } catch (e) { S = before; r(); say("Not saved: " + e.message); }
      };
      return "Shown to the user. Waiting for Confirm; not saved yet.";
    },
  };

  async function send() {
    const text = $d("dvt").value.trim(), file = $d("dvf").files[0];
    if (busy || (!text && !file)) return;
    busy = true;
    const parts = [{ text: `Today ${today()}. ${text || "Read this photo and propose the entries."}` }];
    if (file) parts.push({ inlineData: { mimeType: file.type, data: await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result.split(",")[1]); f.readAsDataURL(file); }) } });
    say("You: " + (text || file.name));
    $d("dvt").value = $d("dvf").value = "";
    const start = hist.length;
    hist.push({ role: "user", parts });
    try {
      for (let i = 0; i < 6; i++) {
        const x = await api("/api/dive", { method: "POST", body: JSON.stringify({ contents: hist }) });
        if (x.st != 200) throw Error((x.j && x.j.error) || "Request failed (" + x.st + ")");
        const c = x.j.content;
        hist.push(c);
        (c.parts || []).forEach((p) => p.text && !p.thought && say(p.text));
        const calls = (c.parts || []).filter((p) => p.functionCall).map((p) => p.functionCall);
        if (!calls.length) break;
        hist.push({ role: "user", parts: calls.map((f) => {
          let result;
          try { result = tools[f.name](f.args || {}); } catch (e) { result = "Error: " + e.message; }
          return { functionResponse: { name: f.name, id: f.id, response: { result } } };
        }) });
      }
      hist.slice(start).forEach((h) => (h.parts = h.parts.filter((p) => !p.inlineData)));
      if (hist.length > 24) hist = [];
    } catch (e) { hist.length = start; say(e.message); }
    busy = false;
  }
  $d("dvs").onclick = send;
  $d("dvt").onkeydown = (e) => e.key == "Enter" && send();
  $d("dvu").onclick = async () => {
    if (!undo) return say("Nothing to undo.");
    if (JSON.stringify(S) != undo.after) return say("Data changed since then, so I will not undo over it.");
    S = undo.before; undo = null;
    await pushSrv(); r(); say("Undone.");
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
  btn.onclick = () => (box.style.display = box.style.display == "none" ? "flex" : "none");
  setInterval(() => {
    const on = role == "admin" && document.getElementById("lo").style.display == "none";
    btn.style.display = on ? "block" : "none";
    if (!on) { box.style.display = "none"; hist = []; undo = null; log.innerHTML = ""; }
  }, 500);
})();
