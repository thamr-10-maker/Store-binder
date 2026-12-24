import json, re
src = open("/home/claude/store-binder/index.html").read()
n_items = 20
team = [("9001", "Omar Saleh", "sm"), ("9002", "Noura Hadi", "dsm"), ("9003", "Yousef Karim", "sc"), ("9004", "Sara Nabil", "ss"), ("9005", "Majed Aziz", "ss"),
        ("9006", "Reem Fahad", "sa"), ("9007", "Khalid Nasser", "sa"), ("9008", "Huda Sami", "sa"), ("9009", "Tariq Adel", "sa")]
staff = {i: {"name": n, "short": n, "role": r, "ord": k + 1, "active": True} for k, (i, n, r) in enumerate(team)}
pat = {"9001": "AAAAAAA", "9002": "PPOPPPA", "9003": "AAAOAAA", "9004": "APAPOAP", "9005": "PAPAPOA", "9006": "OAPAPAP", "9007": "PPAOAPA", "9008": "AOPPAPP", "9009": "PAOAPAA"}
cells = {i: {str(d): {"A": "AM", "P": "PM", "O": "OFF"}[c] for d, c in enumerate(p)} for i, p in pat.items()}
tryon = json.load(open("/home/claude/store-binder/seed.json")).get("tryon", {})
cfg = {"store": {"name": "Demo Store", "code": "DEMO"}, "staff": staff, "forms": {k: {"on": False} for k in ("dsr", "salesup", "safe", "request")}, "huddle": {}, "tryon": tryon, "liveFrom": "@D0@"}
opening = {"form": "opening", "date": "@D0@", "at": "@NOW@", "by": "9002", "done": True, "data": {"items": {f"i{k}": {"v": "y", "by": "9002", "at": "@NOW@"} for k in range(1, n_items + 1)}}}
ls = {i: {str(d): {"A": "AM", "P": "PM", "O": "OFF"}[c] for d, c in enumerate(p)} for i, p in pat.items()}
tryon = json.load(open("/home/claude/store-binder/seed.json")).get("tryon", {})
cfg = {"store": {"name": "Demo Store", "code": "DEMO"}, "staff": staff, "forms": {k: {"on": False} for k in ("dsr", "salesup", "safe", "request")}, "huddle": {}, "tryon": tryon, "liveFrom": "@D0@"}
opening = {"form": "opening", "date": "@D0@", "at": "@NOW@", "by": "9002", "done": True, "data": {"items": {f"i{k}": {"v": "y", "by": "9002", "at": "@NOW@"} for k in range(1, n_items + 1)}}}
ROTA = json.dumps({"ws": "@WS@", "cells": cells, "t": {}, "keys": {}}).replace('"9001": {', '"9001": {' + ", ".join(f'"{d}": "AM"' for d in range(7)) + ', "@OFF2@": "OFF", "x": {', 1)
ls = {"sb-local-v1": json.dumps({"cfg": cfg, "recs": [["opening_@D0@", opening]], "plans": {}, "audits": {}, "binder": {}, "reviews": {}, "rotas": {"@WS@": {"ws": "@WS@", "cells": cells, "t": {}, "keys": {}}}, "budgets": {}}),
      "sb-me": "9001", "sb-lang": "en"}
full = ", ".join(f'"{d}": "AM"' for d in range(7)); assert ls["sb-local-v1"].count('{' + full + '}') == 1
ls["sb-local-v1"] = ls["sb-local-v1"].replace('{' + full + '}', '{' + full + ', "@OFF2@": "OFF"}')   # the demo manager is off two days from "today", never today
json.dump(ls, open("seed_ls.json", "w")); print("seed written", len(ls["sb-local-v1"]))
