/* ---------- start ---------- */
genAll(); render();
setInterval(() => { if (OV.clock !== "live" || $("#sheet").classList.contains("on") || $("#pin").classList.contains("on") || document.body.classList.contains("paper")) return; if (TODAY * 1440 + nowMin() !== NOW) render(); }, 20000);
