"use strict";
/* ---------- small helpers ---------- */
const LSK = "onebinder-v1";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sum = a => a.reduce((x, y) => x + y, 0), pad = n => String(n).padStart(2, "0");
const avg = a => a.length ? sum(a) / a.length : null, median = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const plural = (n, w, ws) => n + " " + (n === 1 ? w : ws || w + "s");

/* ---------- time: day 0 = 1 Jan 2026, "abs" = minutes since then ---------- */
const EPOCH = new Date(2026, 0, 1, 12);
const dOf = dt => Math.round((new Date(dt.getFullYear(), dt.getMonth(), dt.getDate(), 12) - EPOCH) / 864e5);
const dateOf = d => new Date(2026, 0, 1 + d, 12);
const WD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], WDL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], MNL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const wd = d => (((d + 3) % 7) + 7) % 7;
const fmtD = d => { const x = dateOf(d); return `${WD[wd(d)]} ${x.getDate()} ${MN[x.getMonth()]} ${x.getFullYear()}`; };
const fmtDs = d => { const x = dateOf(d); return `${x.getDate()} ${MN[x.getMonth()]}`; };
const fmtDw = d => `${WD[wd(d)]} ${fmtDs(d)}`;
const fmtDn = d => { const x = dateOf(d); return `${pad(x.getDate())}/${pad(x.getMonth() + 1)}/${x.getFullYear()}`; };
const fmtT = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };
const dayOf = t => Math.floor(t / 1440);
const fmtA = t => fmtD(dayOf(t)) + " · " + fmtT(t);
const fmtAs = t => fmtDs(dayOf(t)) + ", " + fmtT(t);
const fmtAn = t => fmtDn(dayOf(t)) + " " + fmtT(t);
const TODAY = dOf(new Date());
const PRESET = { live: null, open: 580, hand: 965, close: 1390 };
const PRESETN = { live: "Live clock", open: "Before opening", hand: "Shift handover", close: "Closing time" };
let NOW = 0;
function nowMin() { const p = PRESET[OV.clock]; if (p != null) return p; const n = new Date(); return n.getHours() * 60 + n.getMinutes(); }
function tick() { NOW = TODAY * 1440 + nowMin(); }
function ago(t) { const m = NOW - t; if (m < 1) return "just now"; if (m < 60) return m + " min ago"; if (m < 1440) return Math.floor(m / 60) + " h ago"; const d = Math.floor(m / 1440); return d === 1 ? "yesterday" : d + " days ago"; }
function dur(m) { m = Math.max(0, Math.round(m)); if (m < 60) return m + " min"; if (m < 1440) { const h = Math.floor(m / 60), r = m % 60; return h + " h" + (r ? " " + r + " min" : ""); } const d = m / 1440; return (d < 10 ? Math.round(d * 10) / 10 : Math.round(d)) + " days"; }
const MONTHS = []; { let y = 2026, m = 0; for (;;) { const a = dOf(new Date(y, m, 1)), b = dOf(new Date(y, m + 1, 0)); if (a > TODAY) break; MONTHS.push({ y, m, a, b, i: MONTHS.length, label: MN[m] + " " + y, long: MNL[m] + " " + y }); if (++m > 11) { m = 0; y++; } } }
const monthOf = d => MONTHS.find(x => d >= x.a && d <= x.b) || MONTHS[MONTHS.length - 1];
const CURM = MONTHS[MONTHS.length - 1];

/* ---------- seeded random ---------- */
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const seedOf = (...n) => { let h = 2166136261; for (const x of n) { h ^= x + 0x9e3779b9; h = Math.imul(h, 16777619); h ^= h >>> 13; } return h >>> 0; };
const R = (...n) => mulberry(seedOf(...n));
const pick = (r, a) => a[Math.floor(r() * a.length)], rint = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const norm = r => (r() + r() + r() + r() - 2) / 0.5774;
const pois = (r, l) => { const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= r(); } while (p > L); return k - 1; };
const wpick = (r, ws) => { let x = r() * sum(ws); for (let i = 0; i < ws.length; i++) { x -= ws[i]; if (x < 0) return i; } return ws.length - 1; };

/* ---------- saved demo state (this browser only) ---------- */
const OV0 = () => ({ v: 1, clock: "live", role: null, pi: 2, cl: {}, kev: [], kconf: {}, kack: {}, vis: [], visOut: {}, vsr: {}, lf: [], lfUp: {}, inc: [], incUp: {}, iss: [], issUp: {}, decl: [], dack: {}, vault: [], pts: [], pack: {}, photo: {}, rota: {}, sign: {}, expl: {}, hud: {}, aud: [], audUp: {} });
let OV; try { OV = Object.assign(OV0(), JSON.parse(localStorage.getItem(LSK) || "{}")); } catch (e) { OV = OV0(); }
const save = () => { try { localStorage.setItem(LSK, JSON.stringify(OV)); return true; } catch (e) { return false; } };
let SVT; const saveSoon = () => { clearTimeout(SVT); SVT = setTimeout(save, 500); };

/* ---------- stores and people (all invented) ---------- */
const STORES = [["JN", "Jeddah North", "SA 9001", "KSA"], ["JS", "Jeddah South", "SA 9002", "KSA"], ["MK", "Makkah", "SA 9003", "KSA"], ["RN", "Riyadh North", "SA 9004", "KSA"], ["RE", "Riyadh East", "SA 9005", "KSA"], ["KH", "Al Khobar", "SA 9006", "KSA"],
["DC", "Dubai Creek", "AE 9001", "UAE & Gulf"], ["DS", "Dubai South", "AE 9002", "UAE & Gulf"], ["AD", "Abu Dhabi", "AE 9003", "UAE & Gulf"], ["DH", "Doha", "QA 9001", "UAE & Gulf"], ["KW", "Kuwait City", "KW 9001", "UAE & Gulf"], ["MN", "Manama", "BH 9001", "UAE & Gulf"]]
  .map(([id, name, code, area], i) => ({ id, name, code, area, i, from: id === "MN" ? 72 : 0 }));
const FEAT = 0, SIX = Object.fromEntries(STORES.map(s => [s.id, s.i]));
const AREAS = { "KSA": { am: "Tariq Al-Mansour", id: "70118" }, "UAE & Gulf": { am: "Dana Haddad", id: "70124" } };
const MYAREA = "KSA";
const FN = ["Omar", "Yousef", "Khalid", "Faisal", "Majed", "Nawaf", "Saud", "Rakan", "Rayan", "Hamza", "Bilal", "Imran", "Karim", "Ziad", "Anas", "Mazen", "Sami", "Hadi", "Jaber", "Adel", "Noura", "Sara", "Reem", "Layla", "Maha", "Dalal", "Huda", "Mariam", "Aisha", "Rania", "Joud", "Lina", "Hala", "Nada", "Salma", "Yara", "Dima", "Ghada", "Amal", "Farah", "Zain"];
const LN = ["Al-Amri", "Al-Qahtani", "Al-Dosari", "Al-Otaibi", "Al-Ghamdi", "Al-Mutairi", "Al-Shammari", "Al-Subaie", "Al-Balushi", "Al-Mansoori", "Al-Kuwari", "Al-Sayed", "Al-Najjar", "Al-Hashimi", "Al-Rashid", "Al-Khatib", "Khan", "Hussain", "Santos", "Reyes", "Nair", "Fernandes", "Haddad", "Mansour", "Saleh", "Nasser", "Darwish", "Qasim", "Habib", "Rahman", "Iqbal", "Mathew", "Cruz", "Yousufzai", "Barakat", "Shaheen", "Suleiman"];
const ROLE = ["Store Manager", "Assistant Store Manager", "Senior Sales", "Senior Sales", "Sales Associate", "Sales Associate", "Sales Associate", "Sales Associate"];
const PEOPLE = STORES.map((s, si) => ROLE.map((rn, pi) => { const k = si * 8 + pi, first = FN[(k * 7 + 3) % FN.length], last = LN[(k * 11 + 5) % LN.length]; return { si, pi, id: String(9001 + si * 10 + pi), first, name: first + " " + last, short: first + " " + last.replace("Al-", "").charAt(0) + ".", ini: first[0] + last.replace("Al-", "")[0], rn, lead: pi < 4 }; }));
const P = (si, pi) => PEOPLE[si][pi] || { name: "—", short: "—", id: "", ini: "–", first: "—", rn: "" };
const HQ = [["70118", "Tariq Al-Mansour", "Area Manager, KSA"], ["70124", "Dana Haddad", "Area Manager, UAE & Gulf"], ["70231", "Rami Saleh", "Visual Merchandising"], ["70233", "Leen Barakat", "Visual Merchandising"], ["70310", "Imad Qasim", "IT Support"], ["70312", "Sana Iqbal", "IT Support"], ["70402", "Kareem Darwish", "Operational Risk, store audit"], ["70405", "Nour Habib", "Finance, cash audit"], ["70511", "Hisham Rahman", "Human Resources"], ["70608", "Maya Shaheen", "Marketing"], ["70702", "Fares Suleiman", "Brand team"]];
const VEN = [["AC contractor", "Air-conditioning service"], ["Cleaning contractor", "Supervisor visit, deep clean"], ["CCTV contractor", "Camera maintenance"], ["Pest control contractor", "Monthly treatment"], ["Fire safety contractor", "Extinguisher service"], ["Mall maintenance", "Lighting repair"], ["Internet provider", "Line check"], ["Bank, card terminals", "Terminal replacement"], ["Shopfitting contractor", "Fixture repair"], ["Mall security", "Alarm test"]];

/* ---------- schedule (rota) ---------- */
/* Who closes tonight opens tomorrow, so one store key and one safe key travel with the duty lead. */
const LEADROTA = [["OFF", "PM", "AM", "AM", "PM", "AM", "OFF"], ["AM", "OFF", "OFF", "PM", "AM", "PM", "PM"], ["PM", "AM", "OFF", "OFF", "PM", "AM", "AM"], ["OFF", "OFF", "PM", "AM", "AM", "PM", "AM"]];
const OPENER = [1, 2, 0, 3, 1, 0, 3], CLOSER = [2, 0, 3, 1, 0, 3, 1], SAOFF = [[6, 0], [1, 2], [2, 3], [3, 4]];
const SHIFT = { AM: [510, 1020], PM: [930, 1500] }, SHIFTN = { AM: "Morning 08:30 to 17:00", PM: "Evening 15:30 to close", OFF: "Day off" };
function shift0(si, pi, d) { const w = (wd(d) + si * 3) % 7; if (pi < 4) return LEADROTA[pi][w]; if (SAOFF[pi - 4].includes(w)) return "OFF"; return (pi + Math.floor((d + 3) / 7)) % 2 ? "PM" : "AM"; }
function shift(si, pi, d) { if (si === FEAT) { const o = OV.rota[d + ":" + pi]; if (o) return o; } return shift0(si, pi, d); }
const crew0 = (si, d, s) => [0, 1, 2, 3, 4, 5, 6, 7].filter(p => shift0(si, p, d) === s), crew = (si, d, s) => [0, 1, 2, 3, 4, 5, 6, 7].filter(p => shift(si, p, d) === s);
const opener0 = (si, d) => OPENER[(wd(d) + si * 3) % 7], closer0 = (si, d) => CLOSER[(wd(d) + si * 3) % 7];
function opener(si, d) { const p = opener0(si, d); if (shift(si, p, d) === "AM") return p; const c = crew(si, d, "AM"); return c.length ? c[0] : -1; }
function closer(si, d) { const p = closer0(si, d); if (shift(si, p, d) === "PM") return p; const c = crew(si, d, "PM"); return c.length ? c[0] : -1; }
const mgr0 = (si, d) => shift0(si, 0, d) !== "OFF" ? 0 : 1, mgr = (si, d) => shift(si, 0, d) !== "OFF" ? 0 : shift(si, 1, d) !== "OFF" ? 1 : 0;
function onNow(si, pi) { const s = shift(si, pi, TODAY), m = NOW - TODAY * 1440; return s !== "OFF" && m >= SHIFT[s][0] && m <= SHIFT[s][1]; }

/* ---------- form A: the checklist standard ---------- */
const WIN = {
  o: { from: 510, due: 600, lock: 720, mu: 578, sd: 9, name: "Opening checklist", short: "Opening", sh: "AM" },
  h: { from: 930, due: 1020, lock: 1110, mu: 968, sd: 13, name: "Handover checklist", short: "Handover", sh: "AM" },
  c: { from: 1350, due: 1425, lock: 1500, mu: 1400, sd: 8, name: "Closing checklist", short: "Closing", sh: "PM" }
};
const FKEYS = ["o", "h", "c"];
const PT = (n, l, c, t, crit, p, is, x) => Object.assign({ n, l, c, t, crit: !!crit, p, is }, x || {});
const PTS = [
  PT(1, "o", "Cleanliness & Ambience", "Cleaner completed all tasks: vacuuming, dusting, wiping of glass windows, shelves, mirrors, counters", 0, .010, [["Cleaner did not finish the glass and mirrors", "Cleaning supervisor called; finished before opening"], ["Stockroom corridor not vacuumed", "Done by the cleaner the same morning"]]),
  PT(2, "o", "Cleanliness & Ambience", "Lighting, music and air-conditioning set to brand standard", 0, .008, [["Air-conditioning not cooling at the front of the store", "Mall maintenance reset the unit"], ["Music system not playing", "Player restarted; working"], ["Two spotlights out above the shoe wall", "Bulbs replaced by maintenance"]]),
  PT(3, "o", "Visual Merchandising", "Products and windows displayed in line with the On VM guidelines", 0, .006, [["Window display missing two styles from the guideline", "Styles received and the window completed"], ["Wall 3 not in line with the latest VM guideline", "Re-merchandised with the VM team on a call"]]),
  PT(4, "o", "Access & Security", "CCTV checked and working; any issue highlighted to Group Control Room", 1, .004, [["Camera 3 above the cash desk shows no picture", "Technician replaced the cable; picture confirmed with Group Control Room"], ["Recorder shows a disk error", "Recorder replaced; recording confirmed"]]),
  PT(5, "o", "Access & Security", "Store keys and safe keys kept in a secure, designated place", 1, .002, [["Back door key found in the cash desk drawer, not in the key cabinet", "Team briefed; key returned to the cabinet and logged"]]),
  PT(6, "o", "Health & Safety", "Fire exits clear of obstructions; fire extinguishers updated and in correct locations", 1, .006, [["Delivery cartons blocking the back fire exit", "Cartons moved to the stockroom; exit clear"], ["Fire extinguisher service tag is out of date", "Extinguisher serviced; new tag fitted"]]),
  PT(7, "o", "Health & Safety", "First aid box updated and fully stocked", 1, .003, [["First aid box missing plasters and burn gel", "Box restocked"]]),
  PT(8, "o", "Stock Readiness", "Stockroom tidy; deliveries and transfers received and logged", 0, .008, [["Transfer cartons from yesterday not yet logged", "Transfer received and logged"], ["Stockroom aisle blocked with empty cartons", "Cartons flattened and removed"]]),
  PT(9, "o", "Cash & POS", "POS, card terminals and devices on and working; POS free of clutter", 0, .006, [["Card terminal 2 is not connecting", "Bank replaced the terminal"], ["Receipt printer on POS 1 jammed", "Printer cleaned; working"]]),
  PT(10, "o", "Cash & POS", "Petty cash and float counted; previous day's cash recounted and deposited (any discrepancy reported to Finance & GSSR)", 1, .003, [["Float count did not match the float sheet", "Recounted by two staff; reported to Finance and GSSR"]], { inc: 13 }),
  PT(11, "o", "Stock Security", "All garbage bags checked by staff before the cleaner disposes", 0, .004, [["Cleaner removed the garbage bags before they were checked", "Cleaner reminded; bags checked from today"]]),
  PT(12, "o", "Team Readiness", "All staff in correct uniform and groomed", 0, .004, [["One team member without a name badge", "Badge reissued"]]),
  PT(13, "o", "Team Readiness", "Huddle form prepared and completed fully", 0, .002, [["Huddle form not prepared", "Huddle held and the form completed"]], { auto: "hud" }),
  PT(14, "o", "Maintenance", "Maintenance issues highlighted to maintenance teams", 0, .010, [["Fitting room 2 door lock broken", "Lock repaired by maintenance"], ["Ceiling light flickering above the entrance", "Light replaced"], ["Stockroom door closer loose", "Door closer fixed"]]),
  PT(15, "o", "Final Check", "Manager walk-through from the client's view: store ready to greet clients", 0, .002, [["Front table not ready at opening time", "Completed 10 minutes after opening"]]),
  PT(16, "h", "Cash & POS", "Cash counted together by AM and PM shift and handed over; amount agreed", 1, .004, [["AM and PM count did not agree at handover", "Recounted together; difference found and corrected"]], { inc: 13 }),
  PT(17, "h", "Cash & POS", "Any cash, sales or banking discrepancies investigated and reported to management and Finance", 1, .003, [["Card settlement difference not yet explained", "Explained by a voided sale; Finance informed"]]),
  PT(18, "c", "Visual Merchandising", "Display products aligned and in correct locations per VM guidelines", 0, .004, [["Shoe wall not re-aligned after the evening rush", "Corrected before opening"]]),
  PT(19, "c", "Visual Merchandising", "Windows displayed per VM guidelines and lighting checked", 0, .004, [["Window spotlight not working", "Bulb replaced"]]),
  PT(20, "c", "Store Readiness", "Shopping bags and receipt rolls replenished", 0, .006, [["Receipt rolls running low", "New rolls delivered"], ["Large shopping bags out of stock", "Bags received from the warehouse"]]),
  PT(21, "c", "Cash & POS", "POS area clear of clutter, with no cash, cards or personal items left out", 0, .003, [["Personal phone left at the cash desk", "Team reminded; lockers in use"]]),
  PT(22, "c", "Cash & POS", "Daily sales report tallied with cash on hand and CC report, validated by 2 staff, and sent to management", 1, .004, [["Daily sales report did not tally with the card report", "Difference traced to a duplicate settlement; reported"]], { inc: 11 }),
  PT(23, "c", "Cash & POS", "Discrepancies reported to Finance and GSSR the same day.", 0, .001, [["Yesterday's difference not yet reported", "Reported to Finance and GSSR"]]),
  PT(24, "c", "Cash & POS", "Cash float, petty cash validated and locked in the safe", 1, .002, [["Float not validated by a second person", "Validated the next morning by two staff"]]),
  PT(25, "c", "Access & Security", "All store accesses and keys are accounted and logged", 1, .003, [["Back door key not returned to the key cabinet", "Key returned and logged"]], { auto: "keys" }),
  PT(26, "c", "Access & Security", "CCTV confirmed working and recording; any issue reported to Group Control Room", 1, .003, [["Recorder is not showing the recording light", "Recorder restarted; recording confirmed with Group Control Room"]]),
  PT(27, "c", "Stock Security", "Fitting rooms and shop floor checked for unreturned or misplaced items", 0, .004, [["Two unpaid items found in fitting room 3", "Items returned to stock; noted for the stock count"]])
];
const allPts = () => PTS.concat(OV.pts || []);
const ptsFor = (f, d) => allPts().filter(p => p.l === f && (p.from == null || d == null || d >= p.from));
const ptOf = n => allPts().find(p => p.n === n) || { n, t: "Point " + n, c: "", is: [["Problem", "Fixed"]] };
const VERSIONS = [{ v: "1.0", d: 0, note: "First regional standard: 27 points" }, { v: "1.1", d: 90, note: "Point 4: any CCTV issue must be highlighted to Group Control Room" }, { v: "1.2", d: 243, note: "Point 10: any cash discrepancy is reported to Finance and GSSR" }];
const curVer = () => { const n = (OV.pts || []).length; return n ? "1." + (2 + n) : "1.2"; };

/* ---------- form H: incident types ---------- */
const CATS = ["Customer-related", "Employee-related", "Store-related"];
const DEPTS = ["Brand Manager", "Retail Management Division", "Finance Department", "HR", "Logistics", "Facility Management", "Legal", "Marketing"];
const LOCS = ["Shop floor", "Cash desk", "Fitting rooms", "Stockroom", "Entrance", "Back office"];
const IT = (c, k, w, esc, i, a, loc) => ({ c, k, w, esc, i, a, loc: loc || LOCS });
const INC = [
  IT(0, "Damaged inventory", 10, [0], ["A customer spilled coffee on two T-shirts on table 2. The customer apologised; items removed from sale.", "A child pulled down a shoe display. One pair has a scratched sole."], ["Items moved to damaged stock; transfer raised to the warehouse."], ["Shop floor"]),
  IT(0, "Theft / burglary attempt", 22, [1, 6], ["The security tag alarm sounded at the exit. One pair of shoes was found in a bag without a receipt. Mall security was called and the item was recovered.", "An empty shoe box was found in fitting room 3 during the closing check. The count confirms one pair is missing.", "Two people left the store quickly with a jacket from the front table. Mall security was informed straight away."], ["CCTV footage saved and shared with Group Control Room. Team briefed on greeting every customer at the entrance.", "Item written off after a second count. Fitting room check added every hour during peak time."], ["Shop floor", "Fitting rooms", "Entrance"]),
  IT(0, "Argument / incident / assault", 6, [1, 3], ["A customer became upset about the exchange policy and raised their voice at the cash desk. The manager on duty spoke with them; they left calm after 10 minutes."], ["Policy explained again in writing by customer care. No further action needed."], ["Cash desk"]),
  IT(0, "Health condition / emergency", 4, [5], ["A customer felt dizzy near the fitting rooms. Seated and given water; the mall medic attended in 6 minutes. The customer left feeling well."], ["First aid box checked and restocked. Mall medic number added to the cash desk card."], ["Fitting rooms", "Shop floor"]),
  IT(0, "Forged currency or stolen card", 5, [2, 6], ["A banknote failed the detector pen twice. The sale was not completed and mall security was informed.", "A card was declined with the message 'pick up card'. The customer left before mall security arrived."], ["Bank informed by Finance. Team reminded to test every large note."], ["Cash desk"]),
  IT(0, "Others", 2, [1], ["A child was separated from the family for a few minutes. Found at the entrance with mall security."], ["Mall lost-child procedure shared with the team."], ["Entrance"]),
  IT(1, "Damaged inventory", 6, [0], ["A carton was dropped during delivery. Two shoe boxes crushed; the shoes are not damaged."], ["Boxes replaced from spare stock. Team reminded to use the trolley."], ["Stockroom"]),
  IT(1, "Theft / burglary attempt", 1, [3, 6, 1], ["A discount was applied without manager approval on three receipts. Referred for review."], ["Reviewed with HR. Discount rights limited to managers."], ["Cash desk"]),
  IT(1, "Argument / incident / assault", 1, [3], ["Two team members argued in the stockroom about the schedule. Separated by the manager; no customers involved."], ["Both met with the store manager and HR. Schedule request process explained."], ["Stockroom"]),
  IT(1, "Health condition / emergency", 4, [3], ["A team member cut a finger opening cartons. First aid given in store; returned to work.", "A team member felt unwell during the shift and was sent home."], ["Safety cutters issued to the stock team.", "Shift covered; team member back the next day."], ["Stockroom", "Shop floor"]),
  IT(1, "Others", 1, [3], ["A staff locker was left unlocked overnight. Nothing missing."], ["Locker check added to the closing walk."], ["Back office"]),
  IT(2, "End of day discrepancies", 9, [2], ["The card total on the daily sales report did not match the terminal settlement. The difference was traced to a voided sale."], ["Finance corrected the entry the next day. Second-person check confirmed at closing."], ["Cash desk"]),
  IT(2, "Stock discrepancies", 12, [4, 0], ["Cycle count: two pairs missing against the system for one style.", "Delivery received with one carton short against the transfer note."], ["Recount done with a second person; adjustment approved by Retail Management.", "Logistics confirmed the carton was left at the warehouse; delivered the next day."], ["Stockroom"]),
  IT(2, "Cash discrepancies", 8, [2], ["Till short at shift handover. Recounted by two staff; difference confirmed.", "Float count did not match the float sheet at opening."], ["Reported to Finance and GSSR the same day. Difference recovered: wrong change given, receipt attached."], ["Cash desk"]),
  IT(2, "Fire drill / evacuation", 0, [5], ["Mall fire drill at 10:30. Store evacuated in 3 minutes; all staff at the assembly point."], ["Evacuation time recorded. Fire exit route walked with new staff."], ["Shop floor"]),
  IT(2, "Fire in store", 0, [5, 1], ["Smell of burning from a ceiling light. Power to the light switched off; mall maintenance attended."], ["Light fitting replaced. No damage."], ["Shop floor"]),
  IT(2, "Lost keys", 1, [5, 1], ["The back door key could not be found at closing. Search completed; key not found."], ["Lock replaced the next day. New key added to the key declaration."], ["Back office"]),
  IT(2, "Others", 2, [5], ["Water leak from the ceiling above the stockroom door. Stock moved; mall maintenance called."], ["Leak fixed by the mall. No stock damaged."], ["Stockroom"])
];

/* ---------- forms C, D: keys ---------- */
const KEYS = { SK: { name: "Store key", serial: "K-01", access: "Main entrance and shutter", col: 0 }, SP: { name: "Store key (spare)", serial: "K-02", access: "Main entrance and shutter; sealed in the safe", col: 1 }, SF: { name: "Safe key", serial: "S-01", access: "Back office safe", col: 2 }, BD: { name: "Back door key", serial: "K-03", access: "Back door and stockroom", col: 3 } };
const KSTAT = ["In use", "Spare, sealed in the safe", "Lost, reported", "Damaged", "Returned, not in use"];
const HOME = { SP: "Sealed in the safe", BD: "Key cabinet" };

/* ---------- the eight forms and the rules built in ---------- */
const FORMS = [
  { k: "A", name: "Opening, handover and closing checklist", freq: "Daily", who: "Manager and all staff", rules: ["Date and time are stamped by the system when the form is signed", "Name and signature of the person on the opening and on the closing record", "Each person has their own login, so the name fills itself", "Opening is signed by the morning shift only, closing by the evening shift only", "After its time window a checklist locks and shows as missed"] },
  { k: "B", name: "Daily huddle", freq: "Daily", who: "Manager and all staff", rules: ["Owned by Retail Management; not part of the risk score", "Attendance and timings fill from the schedule"] },
  { k: "C", name: "Key declaration", freq: "Monthly, and when needed", who: "Manager or senior staff, acknowledged by each holder", rules: ["Completed by the manager or senior staff", "Each staff member acknowledges the keys and sensors in their name", "Serial number of each key; the employee code where a sensor has no serial", "Status updated monthly by the location manager"] },
  { k: "D", name: "Key handover log", freq: "Daily", who: "Manager and all staff", rules: ["The holder's name stays on every day's log until the keys are handed over", "The system records the date and time of each handover", "Complete handover history for every key", "The receiver confirms; the store manager acknowledges"] },
  { k: "E", name: "Visitor log", freq: "Daily, as and when required", who: "Manager and all staff", rules: ["Category chosen from a list: Company employee, or Vendor / Contractor", "Check-in and check-out date and time recorded by the system", "Service report number asked from every contractor"] },
  { k: "F", name: "Lost and found log", freq: "Daily, as and when required", who: "Manager and all staff", rules: ["Date, time and finder fill themselves", "Items not handed to mall management within 24 hours are flagged"] },
  { k: "G", name: "Vault code change", freq: "Every 6 months", who: "Manager and all staff", rules: ["Date of the last change is recorded and the next due date is counted", "The code itself is never typed in or stored", "Store manager and a witness both sign"] },
  { k: "H", name: "POS incident report", freq: "Daily, as and when required", who: "Manager and all staff", rules: ["Area Manager and the risk team are notified the moment a report is filed", "The report shows when each of them has seen it", "Management section for action, escalation and approval"] }
];

/* ---------- who is viewing ---------- */
const ROLEN = { risk: "Operational Risk team", am: "Area Manager", sm: "Store Manager", tm: "Team member" };
const me = () => OV.role === "sm" ? P(FEAT, 0) : OV.role === "tm" ? P(FEAT, OV.pi) : null;
const meName = () => OV.role === "risk" ? "Operational Risk team" : OV.role === "am" ? AREAS[MYAREA].am : me().name;
const myStores = () => OV.role === "am" ? STORES.filter(s => s.area === MYAREA) : OV.role === "risk" ? STORES : [STORES[FEAT]];
