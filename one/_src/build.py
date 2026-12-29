# Builds ../index.html from the parts in this folder. Run: python3 one/_src/build.py
import pathlib
src = pathlib.Path(__file__).resolve().parent; out = src.parent
js = "\n".join((src / f).read_text() for f in ["a_core.js", "b_data.js", "c_ui.js", "d_store.js", "e_mgmt.js", "f_print.js", "g_audit.js", "z_init.js"])
css = (src / "style.css").read_text()
html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#000000">
<title>ON Binder · demo with sample data</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='5'/%3E%3Ctext x='16' y='21.5' font-family='Arial' font-weight='700' font-size='13' fill='%23fff' text-anchor='middle'%3EON%3C/text%3E%3C/svg%3E">
<link rel="preload" href="fonts/bg.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="fonts/is.woff2" as="font" type="font/woff2" crossorigin>
<style>
{css}
</style></head>
<body><div id="app"></div><div id="sheet"></div><div id="pin"></div><div id="thump"></div><div id="toast" role="status"></div><div id="paper"></div>
<noscript>This demo needs JavaScript.</noscript>
<script>
{js}
</script></body></html>
"""
(out / "index.html").write_text(html); print("built", out / "index.html", len(html))
