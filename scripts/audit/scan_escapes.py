# Uso: python scripts/audit/scan_escapes.py src/data/exercises/cinematica.ts [otros .ts]
# Busca barras invertidas simples dentro de literales de string en un .ts
# (p. ej. '\circ' o '\tan'), que JavaScript interpreta como escapes y KaTeX recibe rotos.
import re, sys
VALID = set('\\\'"`nrtbfv0xu\n$')   # escapes que se usan a propósito
for path in sys.argv[1:]:
    src = open(path, encoding='utf-8').read()
    ex = None
    for ln_no, line in enumerate(src.splitlines(), 1):
        m = re.search(r"id: '([\w-]+)'", line)
        if m: ex = m.group(1)
        i = 0
        while True:
            i = line.find('\\', i)
            if i == -1: break
            nxt = line[i+1] if i+1 < len(line) else '\n'
            if nxt == '\\':
                i += 2; continue
            # \t, \b, \f, \v, \r, \n seguidos de letra suelen ser \tan, \text, \frac, \vec, \right, \neq... rotos
            rest = line[i+1:i+8]
            bad_n = nxt == 'n' and re.match(r'n(eq|abla|u[^a-z]|ot|eg)', rest)
            if nxt not in VALID or (nxt in 'tbfvr' and i+2 < len(line) and line[i+2].isalpha()) or bad_n:
                print(f'{path.split(chr(92))[-1]}:{ln_no} [{ex}] ...{line[max(0,i-25):i+20]!s}...')
            i += 2
