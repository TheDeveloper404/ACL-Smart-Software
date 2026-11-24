# Backlog

## Code review complet pe tot website-ul

Adăugat 2026-08-05. Review-urile de până acum au acoperit doar diff-ul din sesiuni (migrarea
multilingv + SEO), nu codul preexistent neatins: `api/contact/route.ts`, `ThemeProvider.tsx`,
restul componentelor UI, `PortofoliuGrid` vizual, CSS-ul global, dependențele din `npm audit`
(4 high severity, nu au fost investigate).

## Consimțământ cookies — decizii ASSUMED (2026-11-24)

- ASSUMED — needs ratification: dovada acordului (L506 art. 4 alin. (5^6)) = înregistrare locală versionată + UI/politică versionate în git, FĂRĂ registru server. Motiv: analytics fără identificator; un registru ar adăuga ID/IP pseudonime + infrastructură. Review juridic; alternativa (`POST /api/consent`, fără IP/UA, retenție 12 luni + 30 zile) e descrisă în `docs/compliance/privacy-and-cookie-compliance.md` §5.
- ASSUMED — needs ratification: valabilitatea alegerii 12 luni (`CONSENT_MAX_AGE_MS`), nu e termen legal.
- ASSUMED — needs ratification: retenția „10 ani” pentru contracte înlocuită în politică cu „durata impusă de legislația financiar-contabilă”.
- Confirmări proprietar: DPA + DPF/SCC pentru Vercel, Cloudflare, Resend, Zoho; regiunea funcțiilor Vercel (iad1); retenția jurnalelor; DPO; RoPA; proceduri DSR/breach.
