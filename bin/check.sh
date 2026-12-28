#!/usr/bin/env bash
# Check internal links and tag balance in docs/*.html. Prints only "done" when all is well. Usage: bin/check.sh
cd "$(dirname "$0")/.." || exit 1
python3 - <<'PY'
import re, pathlib, urllib.parse as u
D = pathlib.Path('docs')
for p in sorted(D.glob('*.html')):
    s = p.read_text()
    for a in re.findall(r'''(?:href|src)\s*=\s*["']([^"']+)["']''', s):
        if re.match(r'(https:|mailto:|tel:|#|javascript:)', a): continue
        f = u.unquote(re.split(r'[?#]', a)[0])
        if a.startswith(('/', 'http:')) or not (D / f).exists(): print(p.name, 'bad link:', a)
    for t in ('div', 'ul', 'li', 'a', 'table'):
        if len(re.findall(rf'<{t}\b', s)) != s.count(f'</{t}>'): print(p.name, 'tags do not balance:', t)
print('done')
PY
