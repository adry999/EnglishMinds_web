# Ce mai e de făcut

Lista detaliată, cu pașii exacți, e în [`docs/operare/lansare.md`](docs/operare/lansare.md). Aici sunt doar starea și ordinea.

## Stare (26 decembrie 2026)

- Codul este complet și toate verificările trec (`npm run verify`, E2E și Lighthouse în CI).
- Preview-ul pentru client e live la <https://adry999.github.io/EnglishMinds_web/> ([`publicare.md`](docs/operare/publicare.md) §8).
- Cele 4 articole de blog sunt scrise ca `draft`, în așteptarea aprobării clientului ([`continut.md`](docs/operare/continut.md) §2).
- Curățenia e făcută: fără comentarii în cod, designul vechi arhivat în tag-ul git `arhiva-design`.
- Auditurile din noiembrie și decembrie 2026 sunt rezolvate în cod (vezi „Rezolvat” mai jos). `npm audit` raportează 0 vulnerabilități.
- Rămân datele clientului ([`chestionar-client.md`](docs/operare/chestionar-client.md)), hostingul și domeniul, botul de Telegram, decizia pentru GTM, pictograma oficială ANPC SAL, fișierele cu mascota și logo-ul, și verificarea juridică.

## Acum

- [ ] Trimite clientului [chestionarul](docs/operare/chestionar-client.md).
- [ ] Descarcă pictograma oficială ANPC SAL de pe anpc.ro și salveaz-o ca `src/assets/legal/anpc-sal.png` ([`lansare.md`](docs/operare/lansare.md) §1).
- [ ] Creează botul de Telegram din @BotFather și află `TELEGRAM_CHAT_ID` ([`server.md`](docs/operare/server.md), „Notificarea pe Telegram”).
- [ ] Decide: Google Tag Manager sau tagurile direct ([`gtm.md`](docs/operare/gtm.md), [`taguri.md`](docs/operare/taguri.md)).
- [ ] Găsește un jurist pentru cele 3 pagini legale, bannerul de cookie-uri și bifa de acord ([`lansare.md`](docs/operare/lansare.md) §1).
- [ ] Trimite juristului lista de întrebări din [`lansare.md`](docs/operare/lansare.md) §1. Printre ele, UTM-urile: formularul trimite la server `utm_source`, `utm_medium` și `utm_campaign` din adresa paginii chiar și fără acord de cookie-uri (fără cookie, fără salvare în browser); se păstrează în baza de date și apar în email.
- [ ] Decide ce se amână după lansare: Telegram (atunci iese și din politica de confidențialitate), măsurarea (ID-urile rămân `''` în `site.ts`), blogul, pagina de tabără.

## Când vin răspunsurile clientului

- [ ] Completează `src/shared/content/site.ts` până nu mai rămâne niciun `TODO` ([`lansare.md`](docs/operare/lansare.md) §1, [`continut.md`](docs/operare/continut.md) §1).
- [ ] După avizul juristului, completează `legal.reviewedOn` în `site.ts`, ca să dispară nota de ciornă din paginile legale.
- [ ] Actualizează textele cu dată („Ofertă pre-sale 2026”, „Start înscrieri pentru noul an școlar”).
- [ ] Înlocuiește grafica mascotei (`src/assets/photos/ema-reading.jpg`, are text pe ea) și adaugă logo-ul în datele structurate (`src/shared/seo/json-ld.ts`).
- [ ] Înlocuiește copertele de 640 px ale articolelor `5-obiceiuri-de-10-minute` și `copilul-nu-vrea-sa-vorbeasca` cu fotografii mai mari ([`continut.md`](docs/operare/continut.md) §2).
- [ ] Publică articolele aprobate (`draft: false`, [`continut.md`](docs/operare/continut.md) §2).
- [ ] Build de producție local fără erori ([`lansare.md`](docs/operare/lansare.md) §2).
- [ ] Pe un telefon real, trimite formularul din browserul din Instagram și din Facebook (deschide linkul dintr-o postare sau reclamă): verifică dacă se deschide WhatsApp, dacă rămâne vreun tab gol și dacă mesajul e precompletat. Acolo ajunge traficul din reclamele Meta.

## Când avem hostingul

- [ ] Configurare GitHub și cPanel ([`publicare.md`](docs/operare/publicare.md) §2–3), apoi activarea publicării ([`lansare.md`](docs/operare/lansare.md) §4).
- [ ] Staging complet ([`staging.md`](docs/operare/staging.md)), inclusiv verificarea IP-ului cu `DEBUG_CLIENT_IP` ([`server.md`](docs/operare/server.md), „Adresa IP a vizitatorului”).
- [ ] După verificare: scoate `DEBUG_CLIENT_IP` din cod și din documentație.
- [ ] Backup MySQL, SPF/DKIM/DMARC și fișierul `.env` pentru cron ([`lansare.md`](docs/operare/lansare.md) §3).
- [ ] Domeniu, SSL, redirecționare spre https ([`lansare.md`](docs/operare/lansare.md) §6).
- [ ] Testează pe staging întoarcerea la versiunea anterioară ([`staging.md`](docs/operare/staging.md), „Publicare”; [`publicare.md`](docs/operare/publicare.md) §5).
- [ ] Prima publicare pe producție, cu formular real și monitor pe `/api/health` imediat după ([`lansare.md`](docs/operare/lansare.md) §7).

## După lansare

- [ ] Search Console, Bing, Google Business Profile ([`seo.md`](docs/operare/seo.md)).
- [ ] Conversiile în GA4, Google Ads și Meta ([`lansare.md`](docs/operare/lansare.md) §8, [`taguri.md`](docs/operare/taguri.md)).
- [ ] Lighthouse pe producție.
- [ ] Antetul CSP, întâi în mod Report-Only ([`lansare.md`](docs/operare/lansare.md) §8).
- [ ] Predarea către client: [`conturi.md`](docs/operare/conturi.md), acces GitHub, documentația parcursă împreună ([`lansare.md`](docs/operare/lansare.md) §9).

## Rezolvat

Auditul de lansare din decembrie 2026 ([#36](https://github.com/adry999/EnglishMinds_web/pull/36), [#37](https://github.com/adry999/EnglishMinds_web/pull/37)):

- [x] `mysql2` 3.27.0 și pachetele CSS vulnerabile (#36).
- [x] Notificarea unei cereri se reîncearcă circa 40 de ore, nu 25 de minute (#37).
- [x] `/api/health` verifică baza de date (#37).
- [x] Nota „în curs de verificare juridică” depinde de `legal.reviewedOn` (#37).
- [x] Blogul gol nu mai apare în meniu, subsol și sitemap (#37).
- [x] Politica de confidențialitate, butonul de meniu pe mobil, logo-ul din datele structurate, subsolul paginii de test (#37).

Auditul de cod din noiembrie 2026:

- [x] `nodemailer` actualizat la 10.4.0 (vulnerabilități la parsarea adreselor și la autentificarea SMTP), plus `undici` și `zod` ([#25](https://github.com/adry999/EnglishMinds_web/pull/25)).
- [x] Limita de cereri: când plafonul general al site-ului refuză o cerere, vizitatorul își primește înapoi încercarea din limita lui de 5 pe oră (#25).
- [x] Imaginile JPG se comprimă la calitatea 75 (mozjpeg): cu 20% mai puțin de descărcat (#25).
- [x] Pachetele de dezvoltare vulnerabile actualizate (`happy-dom`, `@lhci/cli` cu Lighthouse 13, `overrides` pentru `basic-ftp` și `minimatch`); `npm audit` raportează 0 vulnerabilități ([#26](https://github.com/adry999/EnglishMinds_web/pull/26)).
- [x] Notificările duplicate: prima trimitere își rezervă încercarea în baza de date înainte să trimită, ca jobul de reîncercare să nu trimită aceeași cerere a doua oară ([#27](https://github.com/adry999/EnglishMinds_web/pull/27)).
- [x] Întoarcerea rapidă la o versiune anterioară, din workflow-ul **Deploy** → **Run workflow** ([`publicare.md`](docs/operare/publicare.md) §5, [#28](https://github.com/adry999/EnglishMinds_web/pull/28)).
- [x] Adăugate pe listă: testul formularului în browserul din Instagram și Facebook, și întrebarea pentru jurist despre UTM-uri (#25).
