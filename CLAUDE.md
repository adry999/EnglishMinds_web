<!-- baza-proiect v1 -->
# English Minds Academy — site — bază proiect

| | |
|---|---|
| Proiect Claude | Client · EnglishMinds |
| Repo | adry999/EnglishMinds_web |
| Trunk | `main` |
| Folder | `D:\CODE\english-minds` |

## Ce e
Site pentru academia de engleză pentru copii English Minds Academy (Cluj-Napoca): pagini statice plus server Node pentru formularul de contact (`/api/lead`).

## Stack
Astro 7, TypeScript, Vitest, Playwright, Lighthouse CI, dependency-cruiser.

## Comenzi
- `npm run dev`: dezvoltare
- `npm run verify`: tot lanțul din CI: lint, tipuri, teste, granițe, build, verificări pe dist
- `npm run test:e2e`: teste în browser

## Deploy și mediu
Preview pentru client pe GitHub Pages (noindex, formular în mod demo), publicat automat din `main`. Server formular: `.env` după `.env.example`.

## Reguli
- Răspunde și scrie documentația în română, direct și concis.
- Structura `D:\CODE` (vezi `D:\CODE\README.md`): worktree-uri doar în `../wt/<task>`, loguri și output de verificări în `../logs`, materiale client în `../assets`.
- Nu comite `.env*` cu valori reale. Orice variabilă nouă merge și în `.env.example`.
- Cod modular, componente reutilizabile, fără aspect de cod generat de AI.
- Verificările grele (`npm run verify`, E2E, Lighthouse) rulează pe CI. Un PR intră în `main` doar cu CI verde.

## Sesiuni
- Lead-ul e `[EnglishMinds] - Cloud code`. El primește cererile, scrie codul, face review și merge-urile, pe rând.
- `[EnglishMinds] - Local code` și `[EnglishMinds] - Local UI UX` se deschid doar pentru ce cere PC-ul: `.env` și secrete, CLI-uri logate, `../assets`, verificare vizuală în browser, deploy. Pe PC rulează o singură sesiune locală odată, și se închide când termină.
- Puntea dintre ele e [`docs/STATUS.md`](docs/STATUS.md): „In progress” și „Needs local”.
- Executanții lucrează pe branch-ul lor, își anunță fișierele și nu fac merge, release sau deploy. Nu schimbă `CLAUDE.md` sau `docs/STATUS.md` în afara pasului lor. Întrebările merg la lead, nu la proprietar.
- Release, deploy, plăți și deciziile de business rămân la proprietar.

## Mai mult
- `docs/STATUS.md` (cine ce lucrează acum)
- `README.md`, `TODO.md` (ce mai e până la lansare)
- `docs/arhitectura.md`, `docs/operare/README.md`
