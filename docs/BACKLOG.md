# Backlog

## Conformitate GDPR — confirmări proprietar

- Confirmări proprietar: regiunea funcțiilor Vercel (iad1); retenția jurnalelor; DPO; RoPA; proceduri DSR/breach.

## Upgrade-uri majore de dependențe (2026-12-08)

Fără vulnerabilități cunoscute; de făcut separat, câte unul, cu build + Playwright.
- react/react-dom 19.2.7 → 19.3.x (`package.json`, fixate exact).
- eslint 9 → 10 (verifică `eslint-config-next` compatibil).
- TypeScript 5 → 7.
- `actions/checkout` v4.4.0 → v7 în `.github/workflows/` (păstrează pin pe SHA).
