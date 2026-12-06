import json, re, csv, sys, collections

BASE = sys.argv[1]  # data-beta/latest
OUT = sys.argv[2]
VERSION = sys.argv[3]

pt = json.load(open(f"{BASE}/ptb/cards.json"))
en = {c["id"]: c for c in json.load(open(f"{BASE}/eng/cards.json"))}

def clean(s):
    if not s:
        return ""
    s = re.sub(r"(\d+) ?\[energy:\d+\]", r"\1⚡", s)
    s = re.sub(r"(\d+) ?\[star:\d+\]", r"\1★", s)
    s = re.sub(r"\[energy:(\d+)\]", lambda m: f"{m.group(1)}⚡", s)
    s = re.sub(r"\[star:(\d+)\]", lambda m: f"{m.group(1)}★", s)
    s = re.sub(r"\[/?[a-z_]+\]", "", s)
    s = s.replace("\n", " ").strip()
    return re.sub(r"\s+", " ", s)

NUM = re.compile(r"(\d+)")

def merge(base, up):
    if not up or base == up:
        return base, ""
    a, b = NUM.split(base), NUM.split(up)
    if len(a) == len(b) and all(a[i] == b[i] for i in range(0, len(a), 2)):
        out = []
        for i, (x, y) in enumerate(zip(a, b)):
            out.append(x if i % 2 == 0 or x == y else f"{x} ({y})")
        return "".join(out), ""
    return base, up

def cost_str(c, up_cost=None):
    if c.get("is_x_cost"):
        s = "X"
    elif c["cost"] is None or c["cost"] < 0:
        s = "—"
    else:
        s = str(c["cost"])
        if up_cost is not None and up_cost != c["cost"]:
            s += f" ({up_cost})"
    if c.get("is_x_star_cost"):
        s += " + X★"
    elif c.get("star_cost"):
        s += f" + {c['star_cost']}★"
    return s

KW_UP = {"remove_exhaust": "perde Exaurir", "add_innate": "ganha Inata", "add_retain": "ganha Manter",
         "remove_ethereal": "perde Etérea"}

CHAR = {"ironclad": "Ironclad", "silent": "Silent", "regent": "Regent", "necrobinder": "Necrobinder",
        "defect": "Defect", "fool": "The Fool (só beta)", "colorless": "Incolores", "event": "Evento/Ancestral",
        "token": "Fichas (geradas em combate)", "status": "Condições (Status)", "curse": "Maldições", "quest": "Missões"}
CHAR_ORDER = list(CHAR)
RAR_ORDER = ["Básica", "Comum", "Incomum", "Rara", "Ancestral", "Evento", "Ficha", "Condição", "Maldição", "Missão"]

rows = []
for c in pt:
    up = c.get("upgrade") or {}
    up_cost = up.get("cost") if isinstance(up.get("cost"), int) else None
    desc, up_desc = merge(clean(c["description"]), clean(c.get("upgrade_description")))
    notes = [v for k, v in KW_UP.items() if k in up]
    if up_desc:
        notes.append("melhorada: " + up_desc)
    kws = c.get("keywords") or []
    rows.append({
        "id": c["id"],
        "personagem": CHAR.get(c["color"], c["color"]),
        "color": c["color"],
        "nome_pt": c["name"],
        "nome_en": en.get(c["id"], {}).get("name", ""),
        "custo": cost_str(c, up_cost),
        "custo_num": c["cost"] if (c["cost"] is not None and c["cost"] >= 0 and not c.get("is_x_cost")) else "",
        "tipo": c["type"],
        "tipo_en": c.get("type_key", ""),
        "raridade": c["rarity"],
        "raridade_en": c.get("rarity_key", ""),
        "palavras_chave": ", ".join(kws),
        "efeito": desc,
        "melhoria": "; ".join(notes),
        "so_coop": "sim" if c.get("multiplayer_only") else "",
    })

def sk(r):
    ro = RAR_ORDER.index(r["raridade"]) if r["raridade"] in RAR_ORDER else 99
    cn = r["custo_num"] if r["custo_num"] != "" else 99
    return (CHAR_ORDER.index(r["color"]) if r["color"] in CHAR_ORDER else 99, ro, cn, r["nome_pt"])
rows.sort(key=sk)

with open(f"{OUT}/sts2-cartas.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=[k for k in rows[0] if k != "color"], extrasaction="ignore")
    w.writeheader(); w.writerows(rows)
with open(f"{OUT}/sts2-cartas.json", "w", encoding="utf-8") as f:
    json.dump([{k: v for k, v in r.items() if k != "color"} for r in rows], f, ensure_ascii=False, indent=1)

# ---------- Markdown ----------
L = []
L.append("# Slay the Spire 2 — referência de cartas\n")
L.append(f"Referência de design para o **Carnaval Manager**. Dados do jogo na versão **{VERSION}** (branch beta, que já inclui o 6º personagem, The Fool), extraídos dos arquivos do jogo com nomes e textos da **localização oficial em português**. Nome em inglês entre parênteses.\n")
L.append("**Como ler:** `6 (9)` = valor base (valor com a carta melhorada). Custo em ⚡ energia; ★ = custo em Estrelas (Regent). `X` = gasta toda a energia. `—` = não jogável. Coluna *Melhoria* só aparece quando a melhoria muda algo além de números.\n")

# summary
playable = ["ironclad", "silent", "regent", "necrobinder", "defect", "fool", "colorless"]
L.append("## Panorama\n")
L.append(f"Total: **{len(rows)} cartas** (incluindo fichas, condições, maldições e cartas de evento).\n")
L.append("### Cartas por personagem e raridade\n")
rars = ["Básica", "Comum", "Incomum", "Rara", "Ancestral"]
L.append("| Personagem | " + " | ".join(rars) + " | Total |")
L.append("|---|" + "---|" * (len(rars) + 1))
for col in playable:
    rs = [r for r in rows if r["color"] == col]
    cnt = collections.Counter(r["raridade"] for r in rs)
    L.append(f"| {CHAR[col]} | " + " | ".join(str(cnt.get(x, 0)) for x in rars) + f" | {len(rs)} |")
L.append("")
L.append("### Curva de custo (cartas de personagem, sem básicas)\n")
costs = ["0", "1", "2", "3", "4+", "X", "só ★"]
def cb(r):
    if r["custo"].startswith("X"): return "X"
    if r["custo_num"] == "": return None
    n = r["custo_num"]
    if n == 0 and "★" in r["custo"]: return "só ★"
    return str(n) if n <= 3 else "4+"
L.append("| Personagem | " + " | ".join(costs) + " | Ataque / Técnica / Poder |")
L.append("|---|" + "---|" * (len(costs) + 1))
for col in playable:
    rs = [r for r in rows if r["color"] == col and r["raridade"] in ("Comum", "Incomum", "Rara")]
    cnt = collections.Counter(cb(r) for r in rs)
    t = collections.Counter(r["tipo_en"] for r in rs)
    L.append(f"| {CHAR[col]} | " + " | ".join(str(cnt.get(x, 0)) for x in costs) + f" | {t['Attack']} / {t['Skill']} / {t['Power']} |")
L.append("")
L.append("### Palavras-chave mais usadas\n")
kc = collections.Counter(k for r in rows for k in r["palavras_chave"].split(", ") if k)
L.append(", ".join(f"{k} ({v})" for k, v in kc.most_common()) + "\n")

L.append("## Cartas\n")
for col in CHAR_ORDER:
    rs = [r for r in rows if r["color"] == col]
    if not rs: continue
    L.append(f"### {CHAR[col]} ({len(rs)})\n")
    for rar in RAR_ORDER:
        rr = [r for r in rs if r["raridade"] == rar]
        if not rr: continue
        has_up = any(r["melhoria"] for r in rr)
        L.append(f"#### {rar} ({len(rr)})\n")
        hdr = "| Carta | Custo | Tipo | Efeito |" + (" Melhoria |" if has_up else "")
        L.append(hdr)
        L.append("|---|---|---|---|" + ("---|" if has_up else ""))
        for r in rr:
            name = f"**{r['nome_pt']}** ({r['nome_en']})" if r["nome_en"] and r["nome_en"] != r["nome_pt"] else f"**{r['nome_pt']}**"
            if r["so_coop"]: name += " · co-op"
            eff = (f"*{r['palavras_chave']}.* " if r["palavras_chave"] else "") + r["efeito"]
            eff = eff.replace("|", "/")
            line = f"| {name} | {r['custo']} | {r['tipo']} | {eff} |"
            if has_up: line += f" {r['melhoria'].replace('|','/')} |"
            L.append(line)
        L.append("")
L.append("---\nFonte: arquivos do jogo extraídos pelo projeto aberto Spire Codex (github.com/ptrlrd/spire-codex). Valores de jogo em Early Access mudam a cada patch.\n")
open(f"{OUT}/sts2-cartas.md", "w", encoding="utf-8").write("\n".join(L))
print(len(rows))
