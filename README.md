# ACL Smart Software — site

Site-ul firmei ACL Smart Software SRL (RO/EN): https://acl-smartsoftware.ro

## Stack

Next.js 16 (App Router) · React 19 · TypeScript 5 · Tailwind CSS 4 · next-intl · Resend (formularul de
contact) · Playwright (teste e2e). Găzduit pe Vercel, DNS prin Cloudflare.

## Pornire locală

```bash
npm install
npm run dev        # http://localhost:3000
```

Formularul de contact (`src/app/api/contact/route.ts`) cere `RESEND_API_KEY` în `.env.local`; fără
ea, trimiterea eșuează.

Asistentul AI (`src/app/api/chat/route.ts`, OpenRouter) cere `OPENROUTER_API_KEY` și `AI_CHAT_MODEL`
(ex. `anthropic/claude-haiku-5.5`); fără ele, `/api/chat` răspunde 503. Butonul apare doar cu
`NEXT_PUBLIC_AI_CHAT_ENABLED=1`. Vercel BotID (`src/instrumentation-client.ts` + `checkBotId()`) merge doar pe
Vercel: local (`npm run dev`) raspunde mereu „om”, iar in productie `curl` primeste 403.

## Comenzi

| Comandă | Ce face |
|---|---|
| `npm run dev` | Server de dezvoltare |
| `npm run build` | Build de producție |
| `npm run lint` | ESLint |
| `npm test` | Teste Playwright |
| `npm run test:content` | Teste de conținut (Node) |
| `npm run test:security` | Teste de securitate ale formularului și ale consimțământului (Node) |
| `npm run verify:content` | Verificări de conținut |

## CI

`.github/workflows/`: `ci.yml` (gitleaks, `npm audit`, type-check, lint, testele Node, build), `codeql.yml`,
`semgrep.yml`, alerta Dependabot pe Slack. Dependabot (`.github/dependabot.yml`): lunar, doar patch/minor.

## Structură

```
src/app/[locale]/   paginile RO/EN (Acasă, servicii, portofoliu, despre-noi, întrebări frecvente, legale)
src/app/api/contact formularul de contact (Resend), validare în src/lib/contact-validation.ts
src/data/           servicii, pachete, întrebări frecvente
tests/              teste Playwright și Node
```

Contractul formularului e în documentația internă (`docs/`, în `.gitignore`).
