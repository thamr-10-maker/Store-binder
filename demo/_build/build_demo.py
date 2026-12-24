"""Builds the binder demo (demo/index.html) from the live app page. The demo has no database: it never loads Firebase or config.js."""
import re, json, sys, os
SRC = "/home/claude/store-binder/index.html"; OUT = "/home/claude/store-binder/demo"
s = open(SRC).read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
seed = json.load(open("seed_ls.json")) if os.path.exists("seed_ls.json") else None
pre = '''<script>
/* DEMO COPY. Nothing here talks to a database. All entries stay in this browser, under their own names, apart from the real app. */
window.SB_DEMO = true;
(function () { var P = "bd-", S = Storage.prototype, g = S.getItem, st = S.setItem, r = S.removeItem;
  S.getItem = function (k) { return g.call(this, P + k); }; S.setItem = function (k, v) { return st.call(this, P + k, v); }; S.removeItem = function (k) { return r.call(this, P + k); };
  window.demoReset = function () { var ks = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(P) === 0) ks.push(k); } ks.forEach(function (k) { r.call(localStorage, k); }); location.replace(location.pathname); };
  var SEED = __SEED__;
  if (SEED && (!localStorage.getItem("sb-local-v1") || /[?&]reset=1/.test(location.search))) {
    var pad = function (n) { return (n < 10 ? "0" : "") + n; }, iso = function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
    var now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), ws = new Date(t0); ws.setDate(ws.getDate() - ws.getDay());
    var day = function (n) { var d = new Date(t0); d.setDate(d.getDate() + n); return iso(d); };
    Object.keys(SEED).forEach(function (k) { var v = SEED[k].replace(/@WS@/g, iso(ws)).replace(/@D(-?\\d+)@/g, function (_, n) { return day(+n); }).replace(/"@NOW@"/g, String(Date.now())).replace(/@OFF2@/g, String((t0.getDay() + 2) % 7)); localStorage.setItem(k, v); });
    if (/[?&]reset=1/.test(location.search)) history.replaceState(null, "", location.pathname);
  } })();
</script>
'''.replace("__SEED__", json.dumps(seed) if seed else "null")
# 1. no database, no config
rep('<script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"></script>\n', "")
rep('<script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js"></script>\n', "")
rep('<script src="config.js"></script>\n', pre)
# 2. only the binder: five tabs
a = s.index("const NAV = [["); b = s.index("\n", s.index("const HUB_OF = {", a))
s = s[:a] + '''const NAV = [["home", ["Today", "اليوم"], "home"], ["plan", ["Who does what", "توزيع المهام"], "team"], ["forms", ["Forms", "النماذج"], "stock"], ["binder", ["Binder", "الملف"], "sales"], ["more", ["More", "المزيد"], "more"]];
const HUB_OF = { rota: "more", records: "more", printing: "more", review: "more", audit: "more", config: "more", zones: "more" };''' + s[b:]
# 3. home: only the day card and the tasks
rep("let h = myDayCard(me) + homeAlerts(me) + trainCard() + brkCard(me, mgr) + rackCard(me, mgr) + cbCard();", "let h = myDayCard(me);")
# 4. the More page
a = s.rindex("VIEWS.more = (me, mgr) => {"); b = s.index("VIEWS.forms = (me, mgr) => {", a)
s = s[:a] + '''VIEWS.more = (me, mgr) => {
  const ar = LANG === "ar";
  return `<h1>${T("more")}</h1>
    ${hubGroup(ar ? "الورق النهائي" : "The finished paperwork", [hubRow("records", ar ? "السجلات" : "Records"), mgr ? hubRow("printing", ar ? "الطباعة بنماذج الشركة" : "Print in the company layout") : ""])}
    ${mgr ? hubGroup(ar ? "المراجعة" : "Reviews", [hubRow("review", T("review")), hubRow("audit", T("audit"))]) : ""}
    ${mgr ? hubGroup(ar ? "الإعداد" : "Set-up", [hubRow("rota", ar ? "جدول الدوام" : "Weekly rota"), hubRow("config", ar ? "المتجر والفريق والنماذج" : "Store, team and forms"), hubRow("zones", ar ? "أسماء المناطق" : "Zone names")]) : ""}
    <section class="hgrp"><div class="hlab">${ar ? "شاهد التطبيق بعين موظف" : "See the app as a team member"}</div><div class="stack">
      ${mgr && !REAL ? `<div class="field"><label for="mrAs">${T("viewAs")}</label><select class="in" id="mrAs"><option value="">—</option>${staffList().filter(s => s.id !== ME).map(s => `<option value="${esc(s.id)}">${esc(s.short || s.name)} · ${esc(L(ROLES[s.role]))}</option>`).join("")}</select></div>` : ""}
      <button class="btn alt sm" onclick="if (confirm('${ar ? "إعادة النسخة التجريبية إلى بدايتها؟" : "Put the demo back to its starting point?"}')) demoReset()">${ar ? "إعادة ضبط النسخة التجريبية" : "Reset the demo"}</button></div></section>
    <button id="mrPin" hidden></button><button id="mrOut" hidden></button><p class="small muted" style="text-align:center">${ar ? "نسخة تجريبية" : "Demo copy"} · ${BUILD}</p>`;
};
''' + s[b:]
# 5. a banner on every page
rep("<main>${banners()}${verBar()}${backBar()}", '''<main><div class="banner" style="background:var(--surface2);color:var(--ink);font-size:.82rem">${LANG === "ar" ? "<b>نسخة تجريبية.</b> فريق وهمي وبيانات تجريبية. كل ما تكتبه يبقى في هذا المتصفح فقط، ولا يُرسل إلى أي خادم." : "<b>Demo copy.</b> Sample team, sample entries. Everything you enter stays in this browser only. Nothing is sent to a server."}</div>${banners()}${backBar()}''')
rep('if (S.mode === "local") h += `<div class="banner">${T("localOnly")}</div>`;', "")
s = s.replace("setTimeout(verCheck, 2500); setInterval(verCheck, 10 * 60 * 1000);", "")
# the text reader builds its own file addresses from the page address, so in the demo folder they are spelled out in full
n0 = s.count('workerPath: "ocr/worker.min.js", corePath: "ocr/", langPath: "ocr/"'); assert n0 >= 1
s = s.replace('workerPath: "ocr/worker.min.js", corePath: "ocr/", langPath: "ocr/"', 'workerPath: new URL("ocr/worker.min.js", document.baseURI).href, corePath: new URL("ocr/", document.baseURI).href, langPath: new URL("ocr/", document.baseURI).href')
s = s.replace("<title>", '<base href="../">\n<title>Demo · ', 1)
os.makedirs(OUT, exist_ok=True); open(OUT + "/index.html", "w").write(s)
print("demo built", len(s), "seed" if seed else "NO SEED")
