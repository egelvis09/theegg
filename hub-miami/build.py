import re, html

s = open('orig/prototipos-hub-miami.html', encoding='utf-8').read()

# Asegurar que exista el iframe f-pda y el id "pda" en el router
if 'id="f-pda"' not in s:
    pda_iframe = '<iframe id="f-pda" title="PDA · Inbound de sacas" srcdoc="" hidden></iframe>\n<script>'
    s = s.replace('<script>\n(function(){var ids=', pda_iframe + '\n(function(){var ids=', 1)
    s = s.replace('var ids=["plano","fulfillment","reglas"];', 'var ids=["plano","fulfillment","reglas","pda"];', 1)

if 'id="f-expedicion"' not in s:
    exp_iframe = '<iframe id="f-expedicion" title="Expedición · Pallets" srcdoc="" hidden></iframe>\n<script>'
    s = s.replace('<script>\n(function(){var ids=', exp_iframe + '\n(function(){var ids=', 1)
    s = s.replace('var ids=["plano","fulfillment","reglas","pda"];', 'var ids=["plano","fulfillment","reglas","pda","expedicion"];', 1)

for fid, fname in [
    ('f-plano', 'f-plano.html'),
    ('f-fulfillment', 'f-fulfillment.html'),
    ('f-reglas', 'f-reglas.html'),
    ('f-pda', 'f-pda.html'),
    ('f-expedicion', 'f-expedicion.html'),
]:
    new = open(fname, encoding='utf-8').read()
    pat = re.compile(rf'(<iframe id="{fid}" title="[^"]*" srcdoc=")(.*?)("(?: hidden)?>)', re.S)
    assert pat.search(s), f'no encontrado {fid}'
    s = pat.sub(lambda m: m.group(1) + html.escape(new, quote=True) + m.group(3), s, count=1)

open('prototipos-hub-miami.html', 'w', encoding='utf-8').write(s)
print('ok', len(s))
