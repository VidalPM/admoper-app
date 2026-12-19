# ADMOPER GESTÃO — app instalável

Casca instalável (PWA) do ADMOPER GESTÃO da 1ª Cia PMA. Ela só abre o Web App do Apps Script em tela cheia e mostra o aviso de nova versão.
**Este repositório não guarda nenhum dado**: o login, os dados e as permissões ficam no servidor (Apps Script + Google Drive).

- `config.js`: link do Web App (`/exec`).
- `index.html`: tela de abertura + o app em tela cheia; repassa `?diario=1&vtr=...` para o diário de bordo.
- `manifest.webmanifest`, `sw.js`, `icons/`: instalação no celular e no computador.
