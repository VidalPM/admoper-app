# Gera diario/index.html a partir do index.html (app só do diário de bordo).
# Rode depois de mudar o index.html:  python3 gerar-diario.py
s = open('index.html', encoding='utf-8').read()
troca = [
    ('<title>A D M O P E R - 1 C I A P M A</title>', '<title>Diário de Bordo - ADMOPER 1CIA PMA</title>'),
    ('content="ADMOPER 1CIA PMA"', 'content="Diário ADMOPER"'),
    ('href="icons/favicon-48.png"', 'href="../icons/favicon-48.png"'),
    ('href="icons/apple-touch-icon.png"', 'href="../icons/diario-apple-touch-icon.png"'),
    ('src="icons/logo.png"', 'src="../icons/logo.png"'),
    ('<script src="config.js"></script>', '<script>window.ADMOPER_MODO = "diario";</script>\n<script src="../config.js"></script>'),
    ('Abrindo o ADMOPER…</div>', 'Abrindo o Diário de Bordo…</div>'),
]
for a, b in troca:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
open('diario/index.html', 'w', encoding='utf-8').write(s.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- GERADO por gerar-diario.py a partir do index.html: não edite aqui -->', 1))
print('diario/index.html gerado')
