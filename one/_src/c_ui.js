/* ---------- icons, small components ---------- */
const ICONS = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', clip: '<rect x="6" y="5" width="12" height="16" rx="1"/><path d="M9 5V3.5h6V5M9 13l2 2 4-4.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', dot: '<circle cx="12" cy="12" r="3.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', alert: '<path d="M12 4l9 15.5H3z"/><path d="M12 10v4.5M12 17.2v.3"/>',
  key: '<circle cx="8" cy="15" r="3.5"/><path d="M10.6 12.4L19 4M15.5 7.5l2.5 2.5"/>', flag: '<path d="M6 21V4M6 5h11l-2 3.5 2 3.5H6"/>',
  door: '<path d="M6 21V4h10v17M4 21h16M13 12.5v.5"/>', box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.500-3.200 8-7.500 9.500-4.300-1.500-7.500-5-7.500-9.500V6z"/>', print: '<path d="M7 9V4h10v5M7 17H4.500v-7h15v7H17M7 14h10v6H7z"/>',
  right: '<path d="M9 5l7 7-7 7"/>', down: '<path d="M5 9l7 7 7-7"/>', left: '<path d="M15 5l-7 7 7 7"/>', home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
  grid: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  book: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11"/>', chart: '<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.5M4 12h.5M4 18h.5"/>', user: '<circle cx="12" cy="8" r="3.500"/><path d="M5 20c.8-3.500 3.500-5.500 7-5.500s6.200 2 7 5.500"/>',
  users: '<circle cx="9" cy="8.500" r="3"/><path d="M3 19.500c.6-3 2.900-4.800 6-4.800s5.400 1.800 6 4.800M16 5.800a3 3 0 010 5.600M17.500 14.900c1.900.5 3.100 2 3.500 4.600"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', swap: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>', bolt: '<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/>',
  eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.500"/>',
  trend: '<path d="M4 17l5-5 4 3 7-8M15 7h5v5"/>', cal: '<rect x="4" y="5.500" width="16" height="14.500"/><path d="M4 10h16M8 3.500v4M16 3.500v4"/>',
  bell: '<path d="M6 16.500V11a6 6 0 1112 0v5.500l1.500 2h-15zM10 20.500a2 2 0 004 0"/>', lock: '<rect x="5.500" y="10.500" width="13" height="9.500"/><path d="M8.500 10.500V8a3.500 3.500 0 017 0v2.500"/>',
  pen: '<path d="M4 20l1-4L16.500 4.500l3 3L8 19z"/>', cam: '<path d="M4 8h3.500l1.500-2.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.200"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.400 1.400M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>',
  moon: '<path d="M19 14.500A7.500 7.500 0 019.500 5 7.500 7.500 0 1019 14.500z"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>', info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 7.800v.3"/>'
};
const ic = (n, c) => `<svg class="ic ${c || ""}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const STN = { ok: ["On time", "check"], late: ["Late", "clock"], miss: ["Missed", "x"], pend: ["To do", "dot"], na: ["Not open", "dot"], info: ["", "info"] };
const pill = (st, tx, icn) => `<span class="pill ${st}">${ic(icn || STN[st][1])}${esc(tx || STN[st][0])}</span>`;
const stamp = (label, who, t, cls) => `<span class="stamp ${cls || ""}"><b>${esc(label)}</b><span>${esc(who)}</span><i>${fmtA(t)}</i></span>`;
const who = (si, pi) => { const p = P(si, pi); return p.name + " · " + p.id; };
const av = (p, cls) => `<span class="av ${cls || ""}">${esc(p.ini)}</span>`;
const sc = v => v == null ? "–" : (Math.round(v * 10) / 10).toFixed(1);
const sci = v => v == null ? "–" : Math.round(v);
const tone = v => v == null ? "na" : v >= 95 ? "ok" : v >= 88 ? "late" : "miss";
const pct = v => v == null ? "–" : Math.round(v * 100) + "%";
const delta = (a, b) => { if (a == null || b == null) return ""; const d = Math.round((a - b) * 10) / 10; return `<span class="delta ${d > 0 ? "up" : d < 0 ? "dn" : ""}">${d > 0 ? "+" : ""}${d.toFixed(1)}</span>`; };
const empty = t => `<div class="empty">${esc(t)}</div>`;
function spark(v, w = 110, h = 30) {
  const a = v.filter(x => x != null); if (a.length < 2) return ""; const lo = Math.min(70, ...a), hi = 100, n = v.length, X = i => 3 + i * (w - 6) / (n - 1), Y = x => h - 4 - (x - lo) / (hi - lo) * (h - 8);
  let d = "", pen = false; v.forEach((x, i) => { if (x == null) { pen = false; return; } d += (pen ? "L" : "M") + X(i).toFixed(1) + " " + Y(x).toFixed(1); pen = true; });
  const li = v.length - 1 - [...v].reverse().findIndex(x => x != null);
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${d}"/><circle cx="${X(li).toFixed(1)}" cy="${Y(v[li]).toFixed(1)}" r="2.6"/></svg>`;
}
const dots = si => `<span class="dots">${FKEYS.map(f => { const s = clState(si, TODAY, f); const st = s.st === "pend" ? (s.late ? "over" : NOW >= TODAY * 1440 + WIN[f].from ? "due" : "pend") : s.st; return `<span class="dt ${st}" title="${WIN[f].short}: ${st === "over" ? "overdue" : st === "due" ? "open now" : STN[s.st][0].toLowerCase()}">${st === "ok" ? ic("check") : st === "late" ? ic("clock") : st === "miss" || st === "over" ? ic("x") : ""}<em>${WIN[f].short[0]}</em></span>`; }).join("")}</span>`;

/* ---------- shell, routing ---------- */
const TABS = {
  risk: [["overview", "Overview", "home"], ["stores", "Stores", "grid"], ["audits", "Audits", "clip"], ["incidents", "Incidents", "flag"], ["year", "Year", "chart"], ["standard", "Standard", "book"]],
  am: [["overview", "My area", "home"], ["incidents", "Inbox", "bell"], ["stores", "Stores", "grid"], ["audits", "Audits", "clip"], ["year", "Year", "chart"]],
  sm: [["today", "Today", "home"], ["binder", "Binder", "book"], ["logs", "Logs", "list"], ["team", "Team", "users"], ["score", "Score", "chart"]],
  tm: [["today", "Today", "home"], ["logs", "Logs", "list"], ["me", "Me", "user"]]
};
const TABOF = { store: "stores", inc: "incidents", issues: "overview", alerts: "overview", audit: "audits" };
const VIEW = {}, ACT = {}, INP = {};
let ROUTE = [];
function go(p) { const h = "#/" + p; if (location.hash === h) render(); else location.hash = h; }
function render() {
  tick(); ROUTE = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  const app = $("#app");
  if (!OV.role) { document.body.className = "landing"; app.innerHTML = vLanding(); return; }
  document.body.className = "r-" + OV.role;
  const tabs = TABS[OV.role], name = ROUTE[0] && VIEW[ROUTE[0]] ? ROUTE[0] : tabs[0][0], tab = TABOF[name] || name;
  let body; try { body = VIEW[name](ROUTE.slice(1)); } catch (e) { console.error(e); body = `<div class="card"><h2>Something went wrong on this page</h2><p class="mute">${esc(e.message)}</p></div>`; }
  const p = me(), ctx = OV.role === "risk" ? "All stores" : OV.role === "am" ? MYAREA + " area" : STORES[FEAT].name;
  app.innerHTML = `${demoBar()}<header class="top"><a class="brand" href="#/" data-a="tabhome"><b>ON</b> Binder</a><span class="ctx">${esc(ctx)}</span><span class="sp"></span>
    <button class="chipbtn ${OV.clock !== "live" ? "setc" : ""}" data-a="clock" title="Demo time">${ic("clock")}<span>${fmtDw(TODAY)} · <b>${fmtT(NOW)}</b>${OV.clock !== "live" ? `<span class="hm"> · demo time</span>` : ""}</span></button>
    <button class="chipbtn who" data-a="who" title="Change who is viewing">${p ? av(p) : `<span class="av dark">${OV.role === "risk" ? "OR" : "AM"}</span>`}<span><b>${esc(p ? p.short : OV.role === "risk" ? "Risk team" : AREAS[MYAREA].am)}</b><small>${ROLEN[OV.role]}</small></span>${ic("down")}</button></header>
    <nav class="tabs" aria-label="Sections">${tabs.map(t => `<a href="#/${t[0]}" class="${t[0] === tab ? "on" : ""}">${ic(t[2])}<span>${t[1]}</span>${badge(t[0])}</a>`).join("")}</nav>
    <main class="wrap">${body}</main>`;
}
const demoBar = () => `<div class="demo">${ic("info")}<span><b>Demo.</b> Every store, person and record here is invented sample data.</span></div>`;
function badge(tab) { let n = 0; if (OV.role === "am" && tab === "incidents") n = incAll(myStores()).filter(i => i.s === "new").length; if (OV.role === "risk" && tab === "incidents") n = incAll(STORES).filter(i => i.s === "review").length; if (OV.role === "risk" && tab === "audits") n = auditsAll(STORES).reduce((k, a) => k + Object.values(a.act).filter(x => x.done != null && x.ver == null).length, 0); if ((OV.role === "sm" || OV.role === "tm") && tab === "today" && typeof forYou === "function") n = forYou().filter(x => x.act).length; return n ? `<i class="bdg">${n}</i>` : ""; }
ACT.tabhome = () => go(TABS[OV.role][0][0]);
ACT.go = d => go(d.to);
window.addEventListener("hashchange", () => { closeSheet(); render(); window.scrollTo(0, 0); });
document.addEventListener("click", e => { const el = e.target.closest("[data-a]"); if (!el) return; const fn = ACT[el.dataset.a]; if (fn) { e.preventDefault(); fn(el.dataset, el, e); } });
document.addEventListener("input", e => { const el = e.target.closest("[data-i]"); if (el && INP[el.dataset.i]) INP[el.dataset.i](el, e); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { if ($("#pin").classList.contains("on")) closePin(); else closeSheet(); } if ($("#pin").classList.contains("on") && /^[0-9]$/.test(e.key)) pinKey(e.key); });

/* ---------- sheets, toast, PIN, the stamp ---------- */
function sheet(html, cls) { const s = $("#sheet"); s.innerHTML = `<div class="sh-bg" data-a="close"></div><div class="sh ${cls || ""}" role="dialog" aria-modal="true">${html}</div>`; s.classList.add("on"); document.body.classList.add("noscroll"); }
function closeSheet() { const s = $("#sheet"); if (!s.classList.contains("on")) return; s.classList.remove("on"); s.innerHTML = ""; document.body.classList.remove("noscroll"); }
ACT.close = closeSheet;
const shHead = (title, sub) => `<div class="sh-h"><div><h2>${title}</h2>${sub ? `<div class="mute sm">${sub}</div>` : ""}</div><button class="xbtn" data-a="close" aria-label="Close">${ic("x")}</button></div>`;
let TOASTT; function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(TOASTT); TOASTT = setTimeout(() => t.classList.remove("on"), 3200); }
let PINCB = null, PINV = "";
function askPin(p, what, cb) { PINCB = cb; PINV = ""; const el = $("#pin"); el.innerHTML = `<div class="pinbox"><div class="pin-h">${av(p, "big")}<div><b>${esc(p.name)}</b><div class="mute sm">${esc(what)}</div></div><button class="xbtn" data-a="pinx" aria-label="Cancel">${ic("x")}</button></div><div class="pindots"><i></i><i></i><i></i><i></i></div><div class="mute sm ctr">Enter your 4-digit PIN. In this demo any four digits work.</div><div class="pinpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "<"].map(k => k === "" ? "<span></span>" : `<button data-a="pink" data-k="${k}">${k === "<" ? ic("left") : k}</button>`).join("")}</div></div>`; el.classList.add("on"); }
function closePin() { $("#pin").classList.remove("on"); $("#pin").innerHTML = ""; PINCB = null; }
function pinKey(k) { if (k === "<") PINV = PINV.slice(0, -1); else if (PINV.length < 4) PINV += k; $$("#pin .pindots i").forEach((d, i) => d.classList.toggle("on", i < PINV.length)); if (PINV.length === 4) { const cb = PINCB; setTimeout(() => { closePin(); if (cb) cb(); }, 160); } }
ACT.pink = d => pinKey(d.k); ACT.pinx = closePin;
function thump(label, whoTx, t, then) { const el = $("#thump"); el.innerHTML = `<div class="thump-in">${stamp(label, whoTx, t, "huge")}</div>`; el.classList.add("on"); setTimeout(() => { el.classList.remove("on"); el.innerHTML = ""; if (then) then(); }, 1250); }

/* ---------- first page: who is viewing ---------- */
function vLanding() {
  const al = alertsAll(STORES).filter(a => a.sev === 3).length, rv = incAll(STORES).filter(i => i.s === "review").length, mine = STORES.filter(s => s.area === MYAREA), un = incAll(mine).filter(i => i.s === "new").length;
  const rk = ranks()[FEAT], s = tot(s30(FEAT)), nxt = FKEYS.map(f => [f, clState(FEAT, TODAY, f)]).find(x => x[1].st === "pend");
  const cst = feed(STORES, 40).filter(x => x.ic === "check" && x.tx.includes("checklist signed")).slice(0, 3).map(x => { const f = FKEYS.find(k => x.tx.startsWith(WIN[k].short)), s = clState(x.si, dayOf(x.t), f); return stamp(WIN[f].short + " signed · " + STORES[x.si].name, who(x.si, s.by), x.t); }).join("");
  const role = (r, icn, h, p, facts) => `<button class="role" data-a="role" data-r="${r}"><span class="role-ic">${ic(icn)}</span><span class="role-tx"><b>${h}</b><span>${p}</span><span class="facts">${facts.map(f => `<i>${f}</i>`).join("")}</span></span>${ic("right", "go")}</button>`;
  return `${demoBar()}<section class="cover"><div class="cover-in"><div class="label"><span>Monthly operational binder</span><b>ON</b></div><h1>One standard for every store.</h1><p>The binder fills itself as the day happens: who opened, who holds the keys, who came in, what went wrong and who fixed it. Choose who is viewing.</p><div class="cover-st">${cst}</div></div></section>
  <section class="roles">
    ${role("risk", "shield", "Operational Risk team", "Every store in the region on one screen.", [`${STORES.length} stores`, `Region score ${sci(meanScore(STORES, TODAY - 29, TODAY))}`, `${plural(al, "alert")} to act on`, `${plural(rv, "incident")} to review`])}
    ${role("am", "flag", "Area Manager", "Incident reports land here the moment they are filed.", [`${mine.length} stores in ${MYAREA}`, `${plural(un, "unread report")}`, `Area score ${sci(meanScore(mine, TODAY - 29, TODAY))}`])}
    ${role("sm", "book", "Store Manager", "The store's day, its binder and what is waiting for a signature.", [STORES[FEAT].name, `Score ${sci(s)}`, `Rank ${rk} of ${STORES.length}`])}
    ${role("tm", "user", "Team member", "Sign in as yourself and do the next thing on the list.", [STORES[FEAT].name, nxt ? `Next: ${WIN[nxt[0]].short.toLowerCase()} checklist, due ${fmtT(WIN[nxt[0]].due)}` : "All three checklists signed today"])}
  </section>
  <section class="land-foot"><div><h3>Demo time</h3><p class="mute sm">The store day changes with the clock. Jump to a moment to see what is due then.</p><div class="chips">${Object.keys(PRESET).map(k => `<button class="chip ${OV.clock === k ? "on" : ""}" data-a="setclock" data-k="${k}">${PRESETN[k]}${PRESET[k] != null ? " · " + fmtT(PRESET[k]) : ""}</button>`).join("")}</div></div>
  <div><h3>Sample data</h3><p class="mute sm">${STORES.length} sample stores from 1 January 2026 to today, ${fmtD(TODAY)}. What you add here stays in this browser only.</p><button class="btn sm" data-a="reset">Clear what I added</button></div></section>`;
}
ACT.role = d => { if (d.r === "tm") return pickPerson(); OV.role = d.r; commit(); closeSheet(); go(TABS[d.r][0][0]); };
ACT.setclock = d => { OV.clock = d.k; commit(); closeSheet(); render(); toast(d.k === "live" ? "Back to the live clock" : `Demo time set to ${fmtT(PRESET[d.k])}`); };
ACT.reset = () => { const keep = { role: OV.role, pi: OV.pi, clock: OV.clock }; OV = Object.assign(OV0(), keep); commit(); closeSheet(); render(); toast("Cleared. The demo is back to its sample data."); };
function personRows() {
  const T = TODAY, op = opener(FEAT, T), cl = closer(FEAT, T), H = holders(FEAT);
  return PEOPLE[FEAT].filter(p => p.pi > 0).map(p => { const s = shift(FEAT, p.pi, T), tags = []; if (p.pi === op) tags.push("Opens today"); if (p.pi === cl) tags.push("Closes tonight"); if (H.SK.pi === p.pi) tags.push("Holds the store key"); return `<button class="li person ${s === "OFF" ? "off" : ""} ${OV.role === "tm" && OV.pi === p.pi ? "cur" : ""}" data-a="person" data-p="${p.pi}">${av(p)}<span class="gr"><b>${esc(p.name)}</b><span class="mute sm">${p.rn} · ${p.id}</span>${tags.length ? `<span class="tags">${tags.map(t => `<i>${t}</i>`).join("")}</span>` : ""}</span><span class="shift ${s}">${s === "AM" ? ic("sun") + "Morning" : s === "PM" ? ic("moon") + "Evening" : "Day off"}</span></button>`; }).join("");
}
function pickPerson() { sheet(`${shHead("Sign in as a team member", `${STORES[FEAT].name} · today's schedule decides what each person can do`)}<div class="list">${personRows()}</div>`); }
ACT.person = d => { OV.role = "tm"; OV.pi = +d.p; commit(); closeSheet(); go("today"); };
ACT.who = () => sheet(`${shHead("Who is viewing")}<div class="list">${["risk", "am", "sm"].map(r => `<button class="li ${OV.role === r ? "cur" : ""}" data-a="role" data-r="${r}"><span class="av dark">${r === "risk" ? "OR" : r === "am" ? "AM" : P(FEAT, 0).ini}</span><span class="gr"><b>${ROLEN[r]}</b><span class="mute sm">${r === "risk" ? "All 12 stores" : r === "am" ? AREAS[MYAREA].am + " · " + MYAREA : P(FEAT, 0).name + " · " + STORES[FEAT].name}</span></span>${ic("right")}</button>`).join("")}</div><h3 class="sh-sub">Team members at ${STORES[FEAT].name}</h3><div class="list">${personRows()}</div><div class="sh-f"><button class="btn ghost" data-a="first">Back to the first page</button></div>`);
ACT.first = () => { OV.role = null; commit(); closeSheet(); location.hash = "#/"; render(); };
ACT.clock = () => sheet(`${shHead("Demo time", "The store day follows the clock. Pick a moment to see what is due.")}<div class="list">${Object.keys(PRESET).map(k => `<button class="li ${OV.clock === k ? "cur" : ""}" data-a="setclock" data-k="${k}">${ic(k === "live" ? "clock" : k === "open" ? "sun" : k === "hand" ? "swap" : "moon")}<span class="gr"><b>${PRESETN[k]}${PRESET[k] != null ? " · " + fmtT(PRESET[k]) : ""}</b><span class="mute sm">${{ live: "The real time on this device", open: "The opening checklist is due before 10:00", hand: "Morning and evening shift meet; cash and keys change hands", close: "The closing checklist is open" }[k]}</span></span>${OV.clock === k ? ic("check") : ""}</button>`).join("")}</div><div class="sh-f"><button class="btn ghost" data-a="reset">Clear what I added in this demo</button></div>`);

/* ---------- shared bits used by several views ---------- */
const secH = (t, right) => `<div class="sec-h"><h2>${t}</h2>${right || ""}</div>`;
const kpi = (label, val, sub, cls) => `<div class="kpi ${cls || ""}"><span class="k-l">${label}</span><span class="k-v num">${val}</span>${sub ? `<span class="k-s">${sub}</span>` : ""}</div>`;
const alertRow = (a, showStore) => `<a class="li al sev${a.sev}" href="#/${a.go}"><span class="al-ic">${ic(a.ic)}</span><span class="gr">${showStore ? `<span class="st-name">${esc(STORES[a.si].name)}</span>` : ""}<b>${esc(a.t)}</b><span class="mute sm">${esc(a.s || "")}</span></span>${ic("right")}</a>`;
const feedRow = f => `<div class="fd ${f.tone}"><time>${dayOf(f.t) === TODAY ? fmtT(f.t) : "Yest. " + fmtT(f.t)}</time><span class="fd-ic">${ic(f.ic)}</span><span><b>${esc(STORES[f.si].name)}</b> ${esc(f.tx)}</span></div>`;
function partsBars(s) { return `<div class="parts">${WEIGHTS.map((w, i) => `<div class="part"><span>${w[0]}</span><span class="bar"><i style="width:${Math.round(s.parts[i] * 100)}%" class="${tone(s.parts[i] * 100)}"></i></span><b>${pct(s.parts[i])}</b><small>${w[1]}% of the score</small></div>`).join("")}</div>`; }
function yearCal(si, y) {
  const ms = MONTHS.filter(m => m.y === y);
  return `<div class="ycal">${ms.map(m => { const lead = wd(m.a); let cells = ""; for (let i = 0; i < lead; i++) cells += "<i class='e'></i>"; for (let d = m.a; d <= m.b; d++) { const t = d > TODAY ? "fut" : dayTone(si, d); cells += t === "fut" || t === "na" ? `<i class="${t}"></i>` : `<i class="${t}${d === TODAY ? " now" : ""}" data-a="day" data-s="${si}" data-d="${d}" title="${fmtD(d)}"></i>`; } return `<div class="ym"><span>${MN[m.m]}</span><div class="yg">${cells}</div></div>`; }).join("")}</div>
  <div class="legend"><span><i class="lg ok"></i>All three on time</span><span><i class="lg late"></i>One signed late</span><span><i class="lg miss"></i>One missed</span><span><i class="lg na"></i>Store not open</span></div>`;
}
