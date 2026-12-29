/* ---------- store profiles: how each sample store behaves through the year ---------- */
const ramp = (d, a, b) => clamp((d - a) / (b - a), 0, 1), inr = (d, a, b) => d >= a && d <= b;
const PF = (q, o) => Object.assign({ q, fm: () => 1, fs: () => 1, miss: .38, slow: .05, fast: () => .004, nocheck: .02, dlate: .06, dmiss: 0, inc: .045, vis: 1.15, lf: .05, lateRep: .05, slowAct: .06, wk: 0 }, o);
const PROF = [
  PF(d => .962 + .028 * ramp(d, 0, 200), { fm: () => .8, fs: () => .7, slow: .02, fast: () => .002, nocheck: 0, dlate: 0, lateRep: .02, slowAct: .02 }),
  PF(d => .90 + .06 * ramp(d, 30, 260), {}),
  PF(d => .93 + .035 * ramp(d, 0, 300) - (inr(d, 48, 77) ? .10 : 0) - (inr(d, 141, 150) ? .09 : 0), {}),
  PF(d => .968 + .027 * ramp(d, 0, 150), { fm: () => .7, fs: () => .6, slow: .01, fast: () => .003, nocheck: .005, dlate: 0, lateRep: .01, slowAct: .01 }),
  PF(d => .68 + .28 * ramp(d, 105, 170), { fm: d => 1.7 - .8 * ramp(d, 105, 170), fs: d => 1.9 - 1.0 * ramp(d, 105, 170), miss: .5, slow: .12, fast: d => .06 - .056 * ramp(d, 105, 170), dlate: .25, lateRep: .1, slowAct: .12 }),
  PF(d => .945 - (inr(d, 212, 272) ? .16 : 0) + .02 * ramp(d, 280, 330), { fs: d => inr(d, 212, 280) ? 1.8 : 1 }),
  PF(d => .94 + .04 * ramp(d, 0, 220), { fm: () => .9, fs: () => .8 }),
  PF(d => .935 + .035 * ramp(d, 0, 250), { wk: .30 }),
  PF(d => .952 + .03 * ramp(d, 0, 200), { fm: () => .85, fs: () => .8, slow: .03 }),
  PF(d => .90 + .06 * ramp(d, 20, 240), { fs: () => 1.2 }),
  PF(d => .89 + .04 * ramp(d, 0, 200) - .15 * ramp(d, 296, 330), { fm: d => 1.2 + .6 * ramp(d, 296, 330), fs: d => 1.3 + 1.2 * ramp(d, 296, 330), slow: .22, fast: d => .012 + .06 * ramp(d, 296, 330), nocheck: .06, dlate: .3, dmiss: .12, lateRep: .15, slowAct: .2 }),
  PF(d => .80 + .165 * ramp(d, 72, 130), { fs: d => 1.4 - .5 * ramp(d, 72, 130), fast: d => .02 - .016 * ramp(d, 72, 130) })
];
const FOCUS = ["Greeting every customer in the first 10 seconds", "Second item with every pair of shoes", "New season wall: know three facts per style", "Fitting room service: bring the next size before they ask", "Clean cash desk, clean handover", "Stockroom order after the delivery", "Membership sign-ups at the cash desk", "Tax-free steps for visitors"];
const WHY = { o: ["Mall power cut until midday; store opened late", "Opening lead called in sick; store opened by the evening team", "Tablet not charged; checklist not completed"], h: ["Evening lead arrived after the handover window", "Busy with customers during handover; not completed"], c: ["Closed in a hurry after a late customer; checklist not completed", "Network down at closing; checklist could not be signed"] };
const ITEMS = ["Mobile phone", "Sunglasses", "Wallet", "Bank card", "Car key", "Shopping bag from another store", "Child's toy", "Wrist watch", "Earphones case", "Scarf", "Cap", "Water bottle", "Umbrella"];
const FLOC = ["Fitting room 1", "Fitting room 3", "Cash desk", "Shoe wall bench", "Entrance", "Apparel tables"];
const HQP = ["Store visit", "Store visit", "Window change", "Wall update", "POS update", "Network check", "Store audit", "Cash audit", "Team meeting", "Campaign set-up", "Product training"];

let DB = [];
function gen(si) {
  const S = STORES[si], F = PROF[si], D = { days: [], iss: [], kev: [], vis: [], lf: [], inc: [], vault: [], decl: [], sign: [] }, open = {};
  let incN = 0;
  const addInc = (ti, t, by, r, o) => {
    const T = INC[ti], rt = t + (r() < F.lateRep ? 1440 + rint(r, 0, 120) : rint(r, 8, 75)), m = rt % 1440, dd = dayOf(rt);
    const seen = m > 1290 ? (dd + 1) * 1440 + rint(r, 500, 590) : m < 500 ? dd * 1440 + rint(r, 500, 590) : rt + Math.round(Math.exp(3.4 + norm(r) * 1.1));
    const at = seen + (r() < F.slowAct ? rint(r, 3, 7) * 1440 : Math.round(Math.exp(5.6 + norm(r) * .9))), rv = at + Math.round(Math.exp(7.6 + norm(r) * .8));
    const cr = crew0(si, dayOf(t), (t % 1440) < 960 ? "AM" : "PM").filter(p => p !== by);
    D.inc.push(Object.assign({ id: `INC-${S.id}-${String(++incN).padStart(3, "0")}`, si, ti, t, rt, loc: pick(r, T.loc), info: pick(r, T.i), by, wit: cr.slice(0, 1 + (r() < .4 ? 1 : 0)), seen, act: { t: at, text: pick(r, T.a), esc: T.esc, by: r() < .55 ? "am" : "sm" }, rev: rv }, o || {}));
  };
  for (let d = S.from; d <= TODAY; d++) {
    const r = R(si, d, 7), q = F.q(d), w = wd(d), day = D.days[d] = {}, op = opener0(si, d), cl = closer0(si, d), mg = mgr0(si, d), feat = si === FEAT && d >= TODAY - 1;
    const am = crew0(si, d, "AM"), pm = crew0(si, d, "PM");
    day.hu = feat || r() < q + .01 ? { t: d * 1440 + rint(r, 545, 572), by: am.includes(mg) ? mg : op, focus: pick(r, FOCUS) } : null;
    for (const f of FKEYS) {
      const W = WIN[f]; let qq = q - (f === "h" ? .015 : f === "c" ? .01 : 0); if (f === "c" && F.wk && (w === 4 || w === 5)) qq -= F.wk;
      const x = r(), st = feat || x < qq ? "ok" : x < qq + (1 - qq) * (1 - F.miss) ? "late" : "miss";
      const g1 = norm(r), u1 = r(), u2 = r(), u3 = r(), u4 = r(), g2 = norm(r);
      if (st === "miss") { day[f] = { st, t: d * 1440 + W.lock, x: u1 < .62 ? WHY[f][Math.floor(u2 * WHY[f].length)] : null, xb: mg }; continue; }
      let at = st === "ok" ? clamp(Math.round(W.mu + g1 * W.sd), W.from + 4, W.due - 1) : W.due + 2 + Math.floor(u1 * (W.lock - W.due - 5));
      if (si === FEAT && d === TODAY) at = { o: 586, h: 972, c: 1404 }[f];
      const base = f === "c" ? pm : am, lead = f === "c" ? cl : op, fp = F.fast(d);
      const rec = day[f] = { st, t: d * 1440 + at, by: feat || u2 < .88 || !base.length ? lead : base[Math.floor(u3 * base.length)], dur: 0, f: [] };
      const B = { o: [320, 90, 150, 720], h: [110, 35, 50, 300], c: [235, 60, 110, 540] }[f];
      rec.dur = !feat && u4 < fp ? 16 + Math.floor(u4 / fp * 38) : Math.round(clamp(B[0] + g2 * B[1], B[2], B[3]));
      if (f === "h") rec.by2 = cl;
      for (const p of PTS) {
        if (p.l !== f) continue;
        let is = open[p.n]; if (is && is.t2 <= rec.t) { delete open[p.n]; is = null; }
        const u = r();
        if (is) { rec.f.push(p.n); continue; }
        const force = si === FEAT && d === TODAY - 2 && p.n === 14;
        if (force || (!(si === FEAT && d >= TODAY - 2) && u < p.p * F.fm(d))) {
          const tpl = force ? p.is[0] : p.is[Math.floor(r() * p.is.length)];
          const days = force ? 4.4 : Math.max(.2, -Math.log(1 - r() * .999) * (p.crit ? 1.1 : 2.4) * F.fs(d) * (p.n === 4 || p.n === 26 ? 4.5 : 1));
          let t2 = rec.t + Math.round(days * 1440); t2 = dayOf(t2) * 1440 + clamp(t2 % 1440, 600, 1260); if (t2 <= rec.t) t2 = rec.t + 50;
          is = { id: S.id + "-" + (D.iss.length + 101), si, n: p.n, t: rec.t, by: rec.by, note: tpl[0], fix: tpl[1], crit: p.crit, due: rec.t + (p.crit ? 2 : 5) * 1440, t2 };
          D.iss.push(is); open[p.n] = is; rec.f.push(p.n);
          if (p.inc != null) addInc(p.inc, rec.t - rint(r, 5, 25), rec.by, r, { src: p.n, info: tpl[0] + ". Raised from the checklist." });
        }
      }
    }
    /* keys: the duty lead hands the store key and the safe key to the closing lead at shift handover */
    { const hk = day.h, th = d * 1440 + (si === FEAT && d === TODAY ? 975 : hk.st !== "miss" ? (hk.t % 1440) + rint(r, 1, 5) : rint(r, 955, 1005)), slow = !feat && r() < F.slow, a = r(), b = r();
      const ta = slow ? th + rint(r, 1, 4) * 1440 + rint(r, 0, 300) : shift0(si, mg, d) === "PM" || a < .55 ? th + 8 + Math.floor(b * 190) : (d + 1) * 1440 + 560 + Math.floor(b * 140);
      D.kev.push({ id: S.id + "k" + D.kev.length, si, k: ["SK", "SF"], from: op, to: cl, t: th, tc: th + (feat || r() < .93 ? rint(r, 0, 3) : rint(r, 30, 240)), ta, ab: mgr0(si, dayOf(ta)) }); }
    if ((w + si) % 7 === 1 || (w + si) % 7 === 4) { const sa = am.find(p => p >= 4); if (sa != null) { const t = d * 1440 + rint(r, 615, 700), t2 = t + rint(r, 40, 130); D.kev.push({ id: S.id + "k" + D.kev.length, si, k: ["BD"], from: op, to: sa, t, tc: t + 1, t2, ta: t2 + rint(r, 10, 240), ab: mg, why: "Delivery: stockroom and back door" }); } }
    if (!feat && r() < .006) { const t = d * 1440 + rint(r, 515, 555); D.kev.push({ id: S.id + "k" + D.kev.length, si, k: ["SP"], from: mg, to: op, t, tc: t + 2, t2: d * 1440 + rint(r, 700, 900), ta: t + rint(r, 20, 200), ab: mg, why: "Shutter lock stiff with the duty key; spare taken from the safe, used and returned" }); }
    /* visitors */
    if (!(si === FEAT && d === TODAY)) for (let i = pois(r, F.vis * (w === 4 || w === 5 ? .6 : 1.1)); i > 0; i--) {
      const emp = r() < .52, t = d * 1440 + rint(r, 615, 1250), len = rint(r, 15, emp ? 110 : 150), cn = (t % 1440) < 960 ? am : pm, by = cn.length ? pick(r, cn) : op; let v;
      if (emp) { let hi = rint(r, 0, HQ.length - 1); if (hi < 2) hi = S.area === "KSA" ? 0 : 1; v = { cat: "emp", co: HQ[hi][2], name: HQ[hi][1], eid: HQ[hi][0], why: HQP[hi], boh: r() < .45 }; }
      else { const ve = pick(r, VEN); v = { cat: "ven", co: ve[0], why: ve[1], name: FN[rint(r, 0, FN.length - 1)] + " " + LN[rint(r, 16, LN.length - 1)], eid: String(rint(r, 1000, 9999)), sr: r() < .82 ? "SR-" + rint(r, 10000, 99999) : null, boh: r() < .75 }; }
      D.vis.push(Object.assign(v, { id: S.id + "v" + D.vis.length, si, t, t2: !feat && r() < F.nocheck ? null : t + len, by }));
    }
    /* lost and found */
    if (r() < F.lf) { const t = d * 1440 + rint(r, 640, 1340), o = r(), known = r() < .35, mins = o < .38 ? rint(r, 20, 500) : o < .95 ? rint(r, 120, 1380) : rint(r, 2, 6) * 1440, cn = (t % 1440) < 960 ? am : pm;
      D.lf.push({ id: S.id + "f" + D.lf.length, si, item: pick(r, ITEMS), t, loc: pick(r, FLOC), by: cn.length ? pick(r, cn) : op, owner: known || o < .38 ? [FN[rint(r, 0, 40)] + " " + LN[rint(r, 0, 36)], "05" + rint(r, 0, 9) + " ••• ••" + rint(r, 10, 99)] : null, end: o < .38 ? "returned" : "mall", t2: t + mins, rep: FN[rint(r, 0, 40)] + " " + LN[rint(r, 16, 36)], stor: pick(r, ["Lost and found box, back office", "Safe, shelf 2", "Locked drawer, cash desk"]) }); }
    /* incidents */
    if (!feat && r() < F.inc) { const ti = wpick(r, INC.map(x => x.w)), t = d * 1440 + rint(r, 620, 1350), cn = (t % 1440) < 960 ? am : pm; addInc(ti, t, cn.length ? pick(r, cn) : op, r); }
    if (d === 96 + si * 4 || d === 281 + si * 3) addInc(14, d * 1440 + 630, am.includes(mg) ? mg : op, r);
    if (S.id === "KH" && d === 255) addInc(16, d * 1440 + 1385, cl, r);
  }
  /* vault code changes (the code itself is never recorded) */
  { const r = R(si, 991); let list = [];
    if (S.id === "KW") list = [TODAY - 412, TODAY - 231]; else if (S.id === "MK") list = [TODAY - 350, TODAY - 172];
    else { let d = S.from + rint(r, 12, 70); if (si === FEAT) d = 40; while (d <= TODAY) { list.push(d); d += rint(r, 166, 181); } }
    for (let d of list) { if (d < S.from) continue; while (shift0(si, 0, d) === "OFF") d++; if (d > TODAY) continue; const wit = [1, 2, 3].find(p => shift0(si, p, d) !== "OFF"); D.vault.push({ si, t: d * 1440 + rint(r, 600, 840), sm: 0, wit, rem: r() < .22 ? "Changed after a key holder left the team" : "Scheduled 6-month change" }); } }
  /* key declarations */
  for (const m of MONTHS) {
    if (m.b < S.from) continue; const r = R(si, m.i, 55), a = Math.max(m.a, S.from), x = r();
    if ((x < F.dmiss && m !== CURM) || (S.id === "KW" && m === CURM)) continue;
    const dd = a + (x < F.dmiss + F.dlate ? rint(r, 5, 13) : rint(r, 0, 3)), by = mgr0(si, dd), t = dd * 1440 + rint(r, 620, 1000), acks = {};
    for (let p = 0; p < 8; p++) { if (p === by) { acks[p] = t; continue; } let ad = dd + (r() < .7 ? 0 : rint(r, 1, 4)); while (shift0(si, p, ad) === "OFF") ad++; const skip = r() < (F.dlate > .2 ? .12 : .012); if (!skip) acks[p] = Math.max(t + 5, ad * 1440 + rint(r, 560, 1300)); }
    D.decl.push({ id: S.id + "d" + m.i, si, mi: m.i, t, by, why: "Monthly declaration", acks });
  }
  if (si === FEAT && TODAY > 3) { const d = TODAY - 1, by = mgr0(si, d), t = d * 1440 + 1040; D.decl.push({ id: "JNdx", si, mi: monthOf(d).i, t, by, why: "Back door lock replaced; new key K-03 issued", acks: { [by]: t, [by === 0 ? 1 : 0]: t + 95 } }); }
  /* month sign-off by the store manager, then review by the area manager */
  for (const m of MONTHS) { if (m === CURM || m.b < S.from) continue; const r = R(si, m.i, 77), sd = m.b + (r() < F.dlate ? rint(r, 6, 15) : rint(r, 1, 4)); D.sign[m.i] = { sm: sd * 1440 + rint(r, 600, 1100), am: (sd + rint(r, 1, 5)) * 1440 + rint(r, 540, 1080) }; }
  return D;
}
function anchors() {
  const T = TODAY * 1440, Y = T - 1440;
  const inc = (sid, ti, t, o) => { const si = SIX[sid], D = DB[si], I = INC[ti], d = dayOf(t), by = (t % 1440) < 960 ? opener0(si, d) : closer0(si, d); D.inc.push(Object.assign({ id: `INC-${sid}-${String(D.inc.length + 1).padStart(3, "0")}`, si, ti, t, rt: t + 15, loc: I.loc[0], info: I.i[0], by, wit: [], seen: null, act: null, rev: null }, o)); };
  const act = (ti, t, by) => ({ t, text: INC[ti].a[0], esc: INC[ti].esc, by: by || "am" });
  inc("KH", 1, Y + 1295, {});
  inc("JS", 0, T + 665, { seen: T + 850, act: act(0, T + 1010, "sm") });
  inc("RE", 1, T + 925, { info: INC[1].i[2] });
  inc("MK", 3, T + 1230, {});
  inc("KH", 13, T - 3 * 1440 + 780, { seen: T - 3 * 1440 + 820 });
  inc("DC", 12, T - 2 * 1440 + 700, { seen: T - 2 * 1440 + 730, act: act(12, T - 2 * 1440 + 990) });
  inc("AD", 4, T - 3 * 1440 + 1100, { seen: T - 3 * 1440 + 1130, act: act(4, T - 2 * 1440 + 640) });
  inc("DH", 9, Y + 640, { seen: Y + 700, act: act(9, Y + 900, "sm") });
  inc("KW", 11, T - 4 * 1440 + 1400, { rt: T - 3 * 1440 + 660, seen: T - 3 * 1440 + 700, act: act(11, T - 1440 + 800, "sm") });
  /* an overdue critical issue at the store that is slipping */
  { const si = SIX.KW, D = DB[si], d0 = TODAY - 6, r0 = D.days[d0] && D.days[d0].o;
    if (r0) { const t = r0.st === "miss" ? d0 * 1440 + 590 : r0.t; D.iss.push({ id: "KW-900", si, n: 4, t, by: opener0(si, d0), note: PTS[3].is[0][0], fix: PTS[3].is[0][1], crit: true, due: t + 2880, t2: T + 3 * 1440 + 700 }); for (let d = d0; d <= TODAY; d++) { const o = D.days[d].o; if (o.st !== "miss" && !o.f.includes(4)) o.f.push(4); } } }
  /* today at the featured store */
  { const D = DB[FEAT], pm = crew0(FEAT, TODAY, "PM"), am = crew0(FEAT, TODAY, "AM");
    D.vis.push({ id: "JNva", si: FEAT, cat: "emp", co: HQ[2][2], name: HQ[2][1], eid: HQ[2][0], why: "Window change", boh: false, t: T + 620, t2: T + 695, by: am[0] });
    D.vis.push({ id: "JNvb", si: FEAT, cat: "ven", co: VEN[0][0], why: VEN[0][1], name: "Bilal Rahman", eid: "4471", sr: null, boh: true, t: T + 920, t2: T + 1060, by: pm[0] });
    D.lf.push({ id: "JNfa", si: FEAT, item: "Sunglasses", t: T - 1440 + 1360, loc: "Fitting room 1", by: closer0(FEAT, TODAY - 1), owner: null, end: "mall", t2: T + 1050, rep: "Mall customer service", stor: "Lost and found box, back office" }); }
  for (const D of DB) { D.inc.sort((a, b) => a.rt - b.rt); D.vis.sort((a, b) => a.t - b.t); D.lf.sort((a, b) => a.t - b.t); D.iss.sort((a, b) => a.t - b.t); D.decl.sort((a, b) => a.t - b.t); }
}
function genAll() { tick(); DB = STORES.map((_, si) => gen(si)); anchors(); genAudits(); }

/* ---------- reading the data as it stands "now" ---------- */
let MEMO = {}, MKEY = "", VER = 0;
const memo = (k, fn) => { const mk = NOW + ":" + VER; if (MKEY !== mk) { MEMO = {}; MKEY = mk; } return k in MEMO ? MEMO[k] : (MEMO[k] = fn()); };
const commit = () => { VER++; save(); };
function clState(si, d, f) {
  if (d < STORES[si].from || d > TODAY) return { st: "na" };
  const o = OV.cl[si + ":" + d + ":" + f]; if (o) return o;
  const r = DB[si].days[d][f];
  if (r.st !== "miss" && r.t <= NOW) return r;
  if (NOW >= d * 1440 + WIN[f].lock) { const x = OV.expl[si + ":" + d + ":" + f]; return r.st === "miss" ? (x ? Object.assign({}, r, x) : r) : Object.assign({ st: "miss", t: d * 1440 + WIN[f].lock }, x || {}); }
  return { st: "pend", late: NOW > d * 1440 + WIN[f].due };
}
const hudOf = (si, d) => { if (d < STORES[si].from || d > TODAY) return null; const o = OV.hud[si + ":" + d]; if (o) return o; const h = DB[si].days[d].hu; return h && h.t <= NOW ? h : null; };
function issuesOf(si) { return memo("is" + si, () => DB[si].iss.filter(i => i.t <= NOW).concat(OV.iss.filter(i => i.si === si)).map(i => { const u = OV.issUp[i.id], c = u ? u.t2 : i.t2 != null && i.t2 <= NOW ? i.t2 : null; return Object.assign({}, i, { c, open: c == null, over: c == null ? NOW > i.due : c > i.due, fix: u ? u.fix : i.fix, fb: u ? u.fb : mgr0(si, dayOf(i.t2 == null ? NOW : i.t2)) }); })); }
const openIssues = si => issuesOf(si).filter(i => i.open);
function keyEvents(si) {
  return memo("ke" + si, () => {
    let g = DB[si].kev.filter(e => e.t <= NOW); const o = OV.kev.filter(e => e.si === si);
    if (o.length) { const mv = {}; for (const e of o) if (dayOf(e.t) === TODAY) for (const k of e.k) mv[k] = 1; g = g.filter(e => !(dayOf(e.t) === TODAY && e.k.some(k => mv[k]))); }
    return g.concat(o).sort((a, b) => a.t - b.t).map(e => { const tc = e.ret ? e.t : OV.kconf[e.id] != null ? OV.kconf[e.id] : e.tc != null && e.tc <= NOW ? e.tc : null, ua = OV.kack[e.id], ta = ua ? ua.t : e.ta != null && e.ta <= NOW && tc != null ? e.ta : null; return Object.assign({}, e, { tc, ta, ab: ua ? ua.ab : e.ab, back: e.t2 != null && e.t2 <= NOW ? e.t2 : null }); });
  });
}
function holders(si) {
  return memo("ho" + si, () => {
    const first = opener0(si, STORES[si].from), H = { SK: { pi: first, since: STORES[si].from * 1440 }, SF: { pi: first, since: STORES[si].from * 1440 }, BD: { pi: -1, since: 0 }, SP: { pi: -1, since: 0 } };
    for (const e of keyEvents(si)) for (const k of e.k) H[k] = e.ret || e.back != null ? { pi: -1, since: e.ret ? e.t : e.back, ev: e } : { pi: e.to, since: e.t, ev: e, wait: e.tc == null };
    return H;
  });
}
function visOf(si) { return memo("vi" + si, () => DB[si].vis.filter(v => v.t <= NOW).concat(OV.vis.filter(v => v.si === si)).sort((a, b) => a.t - b.t).map(v => { const out = OV.visOut[v.id] != null ? OV.visOut[v.id] : v.t2 != null && v.t2 <= NOW ? v.t2 : null; return Object.assign({}, v, { out, inside: out == null && dayOf(v.t) === TODAY, noOut: out == null && dayOf(v.t) < TODAY }); })); }
function lfOf(si) { return memo("lf" + si, () => DB[si].lf.filter(v => v.t <= NOW).concat(OV.lf.filter(v => v.si === si)).sort((a, b) => a.t - b.t).map(x => { const u = OV.lfUp[x.id], end = u ? u.end : x.t2 != null && x.t2 <= NOW ? x.end : null; return Object.assign({}, x, { end, c: u ? u.t : end ? x.t2 : null, owner: u && u.owner ? u.owner : x.owner, rep: u && u.rep ? u.rep : x.rep, old: !end && NOW - x.t > 1440 }); })); }
function incSt(i) {
  const u = OV.incUp[i.id] || {}, act = u.act || (i.act && i.act.t <= NOW ? i.act : null), seen = u.seen != null ? u.seen : i.seen != null && i.seen <= NOW ? i.seen : act ? act.t : null, rev = u.rev != null ? u.rev : act && i.rev != null && i.rev <= NOW ? i.rev : null;
  return { seenT: seen, actD: act, revT: rev, s: rev != null ? "closed" : act ? "review" : seen != null ? "action" : "new", notes: u.notes || [] };
}
function incOf(si) { return memo("in" + si, () => DB[si].inc.filter(i => i.rt <= NOW).concat(OV.inc.filter(i => i.si === si)).map(i => Object.assign({}, i, incSt(i))).sort((a, b) => b.rt - a.rt)); }
const incAll = stores => stores.flatMap(s => incOf(s.i)).sort((a, b) => b.rt - a.rt);
const incById = id => { for (const s of STORES) { const x = incOf(s.i).find(i => i.id === id); if (x) return x; } return null; };
function declsOf(si) { return memo("de" + si, () => DB[si].decl.filter(q => q.t <= NOW).concat(OV.decl.filter(q => q.si === si)).sort((a, b) => a.t - b.t).map(q => { const acks = {}; for (let p = 0; p < 8; p++) { const o = OV.dack[q.id + ":" + p], g = q.acks[p]; if (o != null) acks[p] = o; else if (g != null && g <= NOW) acks[p] = g; } return Object.assign({}, q, { acks, n: Object.keys(acks).length }); })); }
const declCur = (si, mi) => { const l = declsOf(si).filter(q => q.mi === mi); return l[l.length - 1] || null; };
function vaultOf(si) { return memo("va" + si, () => { const list = DB[si].vault.filter(v => v.t <= NOW).concat(OV.vault.filter(v => v.si === si)).sort((a, b) => a.t - b.t), last = list[list.length - 1], due = last ? last.t + 183 * 1440 : null, left = due == null ? null : Math.floor((due - NOW) / 1440); return { list, last, due, left, st: left == null ? "none" : left < 0 ? "over" : left <= 14 ? "soon" : "ok" }; }); }
function signOf(si, mi) { const g = DB[si].sign[mi] || {}, o = OV.sign[si + ":" + mi] || {}; return { sm: o.sm != null ? o.sm : g.sm != null && g.sm <= NOW ? g.sm : null, am: o.am != null ? o.am : g.am != null && g.am <= NOW ? g.am : null }; }

/* ---------- the score ---------- */
const WEIGHTS = [["Daily checklists on time", 60], ["Issues fixed in time", 15], ["Keys logged and acknowledged", 10], ["Incidents reported and actioned", 10], ["Vault code in date", 5]];
function clPart(si, a, b) { let n = 0, ok = 0, late = 0, miss = 0; for (let d = a; d <= b; d++) for (const f of FKEYS) { const s = clState(si, d, f).st; if (s === "ok") { ok++; n++; } else if (s === "late") { late++; n += .5; } else if (s === "miss") miss++; } const den = ok + late + miss; return { v: den ? n / den : null, ok, late, miss, den }; }
function score(si, a, b) {
  return memo(`sc${si}:${a}:${b}`, () => {
    const S = STORES[si]; a = Math.max(a, S.from); if (a > b) return null; const A = a * 1440, B = (b + 1) * 1440, c = clPart(si, a, b); if (!c.den) return null;
    let x = 0, y = 0; for (const i of issuesOf(si)) if (i.t >= A && i.t < B) { if (i.c != null) { y++; if (i.c <= i.due) x++; } else if (NOW > i.due) y++; } const iv = (x + 3) / (y + 3), iN = y;
    x = y = 0; for (const e of keyEvents(si)) if (e.t >= A && e.t < B) { if (e.ta != null) { y++; x += e.ta - e.t <= 1440 ? 1 : .5; } else if (NOW - e.t > 1440) y++; } let kv = y ? x / y : 1;
    let dx = 0, dy = 0; for (const m of MONTHS) { const due = Math.max(m.a, S.from) + 4; if (due < a || due > b || m.b < S.from) continue; const first = declsOf(si).find(q => q.mi === m.i); if (first) { dy++; dx += dayOf(first.t) <= due ? 1 : .5; } else if (TODAY > due) dy++; } if (dy) kv = (kv + dx / dy) / 2;
    x = y = 0; for (const i of incOf(si)) if (i.rt >= A && i.rt < B) { const same = i.rt - i.t <= 1440; if (i.actD) { y++; x += (i.actD.t - i.rt <= 2880 ? 1 : .5) * (same ? 1 : .7); } else if (NOW - i.rt > 2880) y++; } const nv = (x + 3) / (y + 3);
    const T = Math.min(B, NOW), lv = DB[si].vault.concat(OV.vault.filter(v => v.si === si)).filter(v => v.t <= T).sort((p, q) => p.t - q.t).pop(), va = !lv ? (b < S.from + 90 ? 1 : 0) : T - lv.t <= 183 * 1440 ? 1 : 0;
    return { total: 100 * (.6 * c.v + .15 * iv + .1 * kv + .1 * nv + .05 * va), parts: [c.v, iv, kv, nv, va], c, iN };
  });
}
const s30 = si => score(si, TODAY - 29, TODAY), sPrev = si => score(si, TODAY - 59, TODAY - 30);
const tot = s => s ? s.total : null;
const meanScore = (stores, a, b) => avg(stores.map(s => tot(score(s.i, a, b))).filter(v => v != null));
const ranks = () => memo("rk", () => { const l = STORES.map(s => [s.i, tot(s30(s.i)) || 0]).sort((a, b) => b[1] - a[1]), o = {}; l.forEach((x, i) => o[x[0]] = i + 1); return o; });
const dayTone = (si, d) => { const s = FKEYS.map(f => clState(si, d, f).st); return s.includes("na") && !s.some(x => x !== "na") ? "na" : s.includes("miss") ? "miss" : s.includes("late") ? "late" : s.every(x => x === "ok") ? "ok" : s.some(x => x === "ok") ? "part" : "pend"; };

/* ---------- what needs attention ---------- */
function alertsOf(si) {
  return memo("al" + si, () => {
    const out = [], T = TODAY, S = STORES[si], A = (sev, ic, t, s, go) => out.push({ si, sev, ic, t, s, go: go || `store/${S.id}` });
    for (const f of FKEYS) { const s = clState(si, T, f); if (s.st === "pend" && s.late) A(3, "clock", `${WIN[f].short} checklist not signed yet`, `Was due by ${fmtT(WIN[f].due)}, now ${dur(NOW - T * 1440 - WIN[f].due)} late. Locks at ${fmtT(WIN[f].lock)}.`); if (s.st === "miss") A(3, "x", `${WIN[f].short} checklist missed today`, s.x ? "Explained: " + s.x : "No explanation from the store yet."); }
    if (T - 1 >= S.from) for (const f of ["c", "o"]) { const y = clState(si, T - 1, f); if (y.st === "miss") A(2, "x", f === "c" ? "No closing checklist last night" : "Opening checklist missed yesterday", y.x ? "Explained: " + y.x : "No explanation from the store yet."); }
    for (const f of FKEYS) { let n = 0; for (let d = T - 7; d < T; d++) { const s = clState(si, d, f).st; if (s === "late" || s === "miss") n++; } if (n >= 3) A(2, "trend", `${WIN[f].short} late or missed on ${n} of the last 7 days`, "A pattern, not a one-off."); }
    const oi = openIssues(si), ov = oi.filter(i => i.over), cr = ov.filter(i => i.crit);
    for (const i of cr) A(3, "alert", `Critical issue overdue: ${i.note}`, `Point ${i.n}. Open ${dur(NOW - i.t)}; was due in 2 days.`, `store/${S.id}/issues`);
    if (ov.length - cr.length > 0) A(1, "alert", `${plural(ov.length - cr.length, "issue")} past the fix date`, ov.filter(i => !i.crit).map(i => "Point " + i.n).join(", "), `store/${S.id}/issues`);
    const v = vaultOf(si); if (v.st === "over") A(3, "shield", `Vault code overdue by ${plural(-v.left, "day")}`, `Last changed ${fmtD(dayOf(v.last.t))}.`, `store/${S.id}/keys`); else if (v.st === "soon") A(1, "shield", `Vault code change due in ${plural(v.left, "day")}`, `Last changed ${fmtD(dayOf(v.last.t))}.`, `store/${S.id}/keys`);
    const dueD = Math.max(CURM.a, S.from) + 4, dc = declsOf(si).find(q => q.mi === CURM.i); if (!dc && T > dueD) A(2, "key", `Key declaration for ${CURM.long} not done`, `Was due by ${fmtDs(dueD)}.`, `store/${S.id}/keys`);
    const ke = keyEvents(si), un = ke.filter(e => e.ta == null && NOW - e.t > 1440); if (un.length) A(un.length > 2 ? 2 : 1, "key", `${plural(un.length, "key handover")} not acknowledged by the manager`, `Oldest from ${fmtDs(dayOf(un[0].t))}.`, `store/${S.id}/keys`);
    const nc = ke.filter(e => e.tc == null && NOW - e.t > 120); if (nc.length) A(2, "key", "Key handover not confirmed by the receiver", `${P(si, nc[0].to).name} has not confirmed since ${fmtT(nc[0].t)}.`, `store/${S.id}/keys`);
    for (const i of incOf(si)) if (!i.actD && NOW - i.rt > 2880) A(2, "flag", `Incident waiting ${dur(NOW - i.rt)} for an action`, `${INC[i.ti].k}, ${i.id}.`, `inc/${i.id}`);
    const nv = visOf(si).filter(x => x.noOut && dayOf(x.t) >= T - 2); if (nv.length) A(1, "door", `${plural(nv.length, "visitor")} with no check-out recorded`, nv.map(x => x.co).join(", "), `store/${S.id}/visitors`);
    const ol = lfOf(si).filter(x => x.old); if (ol.length) A(1, "box", `${plural(ol.length, "found item")} held more than 24 hours`, ol.map(x => x.item).join(", ") + ". Should go to mall management within 24 hours.", `store/${S.id}/lost`);
    const la = auditsOf(si).slice(-1)[0]; if (la) { if (la.late) A(2, "clip", `${plural(la.late, "audit action")} past the agreed date`, `From the audit visit of ${fmtDs(dayOf(la.t))}.`, `audit/${la.id}`); if (la.ack == null && NOW - la.t2 > 3 * 1440) A(1, "clip", "Audit report not acknowledged by the store manager", `Visit of ${fmtDs(dayOf(la.t))}, result ${Math.round(la.pct)}%.`, `audit/${la.id}`); }
    let fast = 0; for (let d = T - 13; d <= T; d++) for (const f of ["o", "c"]) { const s = clState(si, d, f); if ((s.st === "ok" || s.st === "late") && s.dur < 60) fast++; } if (fast >= 3) A(2, "bolt", `${fast} checklists signed in under a minute in 14 days`, "Worth a look: were the checks really done?");
    return out.sort((a, b) => b.sev - a.sev);
  });
}
const alertsAll = stores => stores.flatMap(s => alertsOf(s.i)).sort((a, b) => b.sev - a.sev);
function feed(stores, n) {
  const out = [], lo = NOW - 1440;
  for (const S of stores) { const si = S.i;
    for (const d of [TODAY - 1, TODAY]) for (const f of FKEYS) { const s = clState(si, d, f); if ((s.st === "ok" || s.st === "late") && s.t > lo) out.push({ t: s.t, si, ic: s.st === "ok" ? "check" : "clock", tone: s.st, tx: `${WIN[f].short} checklist signed${s.st === "late" ? " late" : ""} by ${P(si, s.by).short}` }); }
    for (const i of issuesOf(si)) { if (i.t > lo) out.push({ t: i.t, si, ic: "alert", tone: i.crit ? "miss" : "late", tx: "Issue raised: " + i.note }); if (i.c != null && i.c > lo) out.push({ t: i.c, si, ic: "check", tone: "ok", tx: "Issue fixed: " + i.fix }); }
    for (const i of incOf(si)) if (i.rt > lo) out.push({ t: i.rt, si, ic: "flag", tone: "miss", tx: "Incident reported: " + INC[i.ti].k });
    for (const e of keyEvents(si)) if (e.t > lo && e.k.includes("SK") && !e.ret) out.push({ t: e.t, si, ic: "key", tone: "pend", tx: `Store key and safe key: ${P(si, e.from).short} to ${P(si, e.to).short}` });
  }
  return out.sort((a, b) => b.t - a.t).slice(0, n);
}
