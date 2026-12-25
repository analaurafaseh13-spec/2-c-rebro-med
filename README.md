# 2 Cérebro MED

## Estrutura
index.html (entrada) · js/motor.js (molde) · js/trilhas/ (uma por arquivo) · dados/ (normas) · css/ · sw.js

## Publicar no GitHub Pages
git add . ; git commit -m "Atualiza" ; git push
No repositório: Settings > Pages > Deploy from a branch > main > / (root).

## Personalizar
- Nova trilha: copie js/trilhas/exemplo.js, troque `TRILHAS.exemplo` por `TRILHAS.anatomia` e adicione o script no index.html antes do motor.js.
- Nova aula: inclua `aula("a5","Título","Texto")` na lista `aulas` de um módulo (id único).
- Nova carta: inclua `["pergunta","resposta"]` no fim de `cartas`.
- Após mudar arquivos: aumente `V` no sw.js e o `?v=` no index.html e no sw.js.

## Plano de emergência
Site quebrado: rode `git revert HEAD` e depois `git push`.
