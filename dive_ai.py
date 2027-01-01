"""SmashedDive: Gemini proxy. Key stays on the server; private data is scrubbed."""
import json, os, re, urllib.request, urllib.error

SYS = """You are SmashedDive, assistant inside the Smashed Burgers restaurant ERP. Reply in the user's language (English, Bangla or Banglish). Money is BDT.
Never guess figures: call read_data or profit_report first. Before any change, read the collection to learn its exact row shape and IDs, then call propose_changes. Do the whole task yourself step by step without asking permission to continue; ask only if a needed value is missing. Never invent values. Trust the tool result about whether it was saved. You cannot touch passwords, staff or salaries.
Tabs (0-10): Dashboard, Sales, Reviews, Menu, Expenses (XT: o overview, b bills/rent, t transport, c cash), Inventory (IV: m product master, else stock by date), Dispatch (DSV: d daily dispatch, o overview), Vendors, Staff Management, Admin, Wastage.
Row shapes (dates YYYY-MM-DD): stock-in/purchases "rc" {d,i:exact item name from items[].n,q,t:total Tk,v:vendor}; dispatch "dp" {d,b:branch,i,q}; transport "tr" {d,k:branch,to,from,p:purpose,a:amount,v:vehicle}; cash expense "cx" {d,k,p,a}; monthly bills "ex.YYYY-MM.Branch.Category" = amount. There is no "iv" collection. For others read existing rows first. If a value such as the vendor or date is unknown, put "" or "UNCLEAR".
For photos (bills, receipts, dispatch slips, wastage notes; English or Bangla) extract each row into propose_changes. Write UNCLEAR for anything you cannot read."""

def fn(name, desc, props):
    return {"name": name, "description": desc, "parameters": {"type": "OBJECT", "properties": props, "required": list(props)}}

S_ = {"type": "STRING"}
TOOLS = [{"functionDeclarations": [
    fn("open_tab", "Open a tab. sub is the subtab code or empty.", {"tab": {"type": "INTEGER"}, "sub": S_}),
    fn("read_data", "Read ERP data. path like '' (list of collections), 'tr', 'ex.2026-12'. filter is text rows must contain, or empty.", {"path": S_, "filter": S_}),
    fn("profit_report", "ERP's own profit calculation per branch/channel for month YYYY-MM.", {"month": S_}),
    fn("propose_changes", "Propose edits for user confirmation.", {"summary": S_, "changes": {"type": "ARRAY", "items": {"type": "OBJECT", "properties": {
        "op": {"type": "STRING", "enum": ["add", "set", "delete"]},
        "path": {"type": "STRING", "description": "dot path; for add, the array; for set/delete, the exact item e.g. tr.4.a"},
        "value": {"type": "STRING", "description": "JSON text of the new row or value"}}, "required": ["op", "path"]}}}),
]}]

def names(data, seed):
    out = {str(x.get("n", "")) for x in data.get("st", []) if isinstance(x, dict)}
    for line in (seed or "").splitlines():
        for p in line.split("|")[-1].split(","):
            out.add(p.rsplit(" ", 1)[0])
    return sorted((n.strip() for n in out if len(n.strip()) > 2), key=len, reverse=True)

def scrub(v, rx):
    if isinstance(v, str):
        return rx.sub("[private]", v) if rx else v
    if isinstance(v, list):
        return [scrub(x, rx) for x in v]
    if isinstance(v, dict):
        return {k: (x if k in ("inlineData", "thoughtSignature") else scrub(x, rx))
                for k, x in v.items() if not re.search(r"^(st|py)$|salary|passw|pin|token", k, re.I)}
    return v

def chat(contents, data_str, staff_seed):
    key = os.environ.get("GEMINI_API_KEY", "")
    if not key:
        return 503, {"error": "SmashedDive is not set up: add GEMINI_API_KEY on the server."}
    model = os.environ.get("GEMINI_MODEL") or "gemini-3.5-flash-lite"
    ns = names(json.loads(data_str or "{}"), staff_seed)
    rx = re.compile(r"\b(%s)\b" % "|".join(map(re.escape, ns)), re.I) if ns else None
    body = {"systemInstruction": {"parts": [{"text": SYS}]}, "tools": TOOLS, "contents": scrub(contents, rx)}
    req = urllib.request.Request(
        "https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent" % model,
        json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": key})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return 200, {"content": json.load(r)["candidates"][0]["content"]}
    except urllib.error.HTTPError as e:
        if e.code == 429:
            return 429, {"error": "The free Gemini limit is reached. Wait a minute and try again; if it still fails, the daily limit is used up."}
        try:
            why = json.load(e)["error"]["message"][:300].replace(key, "[key]")
        except Exception:
            why = "Check GEMINI_API_KEY and GEMINI_MODEL."
        return 502, {"error": "Gemini error %d: %s" % (e.code, why)}
    except Exception:
        return 502, {"error": "Could not get an answer from Gemini. Try again."}
