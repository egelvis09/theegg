"""Quita la vista "Sorting de sacas" del prototipo de Fulfillment; deja solo Recepción de sacas.

Entrada:  orig/f-fulfillment.downloads.html (versión con Recepción + Sorting)
Salida:   f-fulfillment.html
"""
import re

SRC = "orig/f-fulfillment.downloads.html"
OUT = "f-fulfillment.html"

s = open(SRC, encoding="utf-8").read()
n0 = len(s)


def cut(pattern, repl="", flags=re.S, count=1):
    global s
    new, n = re.subn(pattern, repl, s, count=count, flags=flags)
    assert n == count, f"no encontrado: {pattern[:70]}"
    s = new


# 1. CSS del bloque de Sorting (hasta </style>)
cut(r"/\* ===== Sorting de sacas ===== \*/.*?(?=</style>)")
# 2. Botón "Ir a sorting" en la lista de sacas procesadas
cut(r'<button class="ma-btn ma-btn--secondary" type="button" id="goSort">Ir a sorting</button>')
# 3. Vista completa de Sorting
cut(r'<main class="wrap view" id="vSort" hidden>.*?</main>\s*')
# 4. Modal de cierre/conciliación (solo lo usaba Sorting)
cut(r'<div class="cmodal" id="cm" hidden>.*?</div>\s*</div>\s*</div>\s*(?=<footer)')
# 5. Pie del prototipo: enlace a Sorting y chips de simulación de Sorting
cut(r'\s*<a class="pcta pcta--go" id="navSort" href="#sorting">Sorting de sacas</a>')
cut(r'\s*<div class="grp" id="sSamples".*?</div>(?=\s*<div class="grp pfoot__opts">)')
# 6. JS de Sorting y cambio de vistas
cut(r"/\* ================= SORTING DE SACAS ================= \*/.*?(?=I\.print2=)")
cut(r"render\(\);setView\(curView\(\)\);",
    'render();document.title="Recepción de sacas";setTimeout(()=>$("code").focus(),0);')

for leftover in ("vSort", "sSamples", "navSort", "goSort", "renderSort", "setView", 'id="cm"'):
    assert leftover not in s, f"queda referencia a {leftover}"

open(OUT, "w", encoding="utf-8").write(s)
print(f"ok {n0} -> {len(s)} bytes")
