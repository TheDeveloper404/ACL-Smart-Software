type PackageCosts = { notes?: string[]; factors: string[]; recurring: string[]; aftercare?: string };

/** „Verificare aplicație făcută cu AI”: pe layoutul comun al pachetelor, plus motivul pentru care nu ajunge să întrebi un AI (proprietar, 2026-12-14). */
export type AppReviewContent = { whyNotAi: { title: string; items: string[] } };

export const PACKAGE_SUPPORT = {
  ro: 'Un an de suport gratuit: te ajutăm să folosești ce am livrat și reparăm erorile apărute.',
  en: 'One year of free support: we help you use what we delivered and fix any bugs that appear.',
};

export const PACKAGE_COSTS_RO: Readonly<Record<string, PackageCosts | undefined>> = {
  "website": {
    notes: ["Prețul final îl primești în scris, înainte să începem."],
    factors: [
      "Câte pagini are site-ul. De exemplu, o pagină separată pentru fiecare serviciu înseamnă mai multă muncă.",
      "În câte limbi e site-ul. Fiecare limbă în plus înseamnă texte și verificări în plus.",
      "Dacă site-ul trebuie legat de alte programe, de exemplu de programări sau de facturare.",
      "Dacă textele și pozele sunt gata. Dacă nu sunt, lansarea așteaptă după ele.",
    ],
    recurring: [
      "Abonamentele la alte servicii pe care le folosești, dacă există.",
    ],
    aftercare: "După primul an, suportul îl stabilim separat.",
  },
  "online-store": {
    notes: ["Alegem platforma împreună, după produsele tale, modul de plată și programele pe care le folosești deja."],
    factors: [
      "Câte produse ai și câte variante are fiecare (mărimi, culori, pachete).",
      "Cum vrei să plătească clienții și cum vrei să livrezi.",
      "Dacă vrei ca facturile și comenzile către curier să se facă singure, fără să le copiezi de mână.",
      "Dacă mutăm produsele dintr-un magazin vechi sau dintr-un fișier Excel.",
      "Dacă vinzi în mai multe limbi sau monede.",
    ],
    recurring: [
      "Abonamentul platformei (de exemplu Shopify) sau găzduirea (de exemplu pentru WooCommerce).",
      "Domeniul, adică adresa magazinului, plătit o dată pe an.",
    ],
  },
  "app-web": {
    notes: ["Vezi aplicația în lucru cam la fiecare două săptămâni, ca să ne spui din timp ce schimbăm."],
    factors: [
      "Câte tipuri de utilizatori are aplicația (de exemplu clienți, angajați, administratori) și ce poate face fiecare.",
      "Dacă aplicația trebuie legată de alte programe: plăți, facturare, email sau ce folosești deja.",
      "Ce rapoarte și exporturi îți trebuie.",
      "Dacă trebuie să mutăm date pe care le ai deja în Excel sau într-o aplicație veche.",
    ],
    recurring: [
      "Mentenanța după lansare o stabilim separat, dacă o vrei.",
    ],
  },
  "mvp-saas": {
    notes: ["Vezi aplicația în lucru cam la fiecare două săptămâni, ca să ne spui din timp ce schimbăm."],
    factors: [
      "Câte tipuri de utilizatori are aplicația (de exemplu clienți, angajați, administratori) și ce poate face fiecare.",
      "Dacă aplicația trebuie legată de alte programe: plăți, facturare, email sau ce folosești deja.",
      "Ce rapoarte și exporturi îți trebuie.",
      "Dacă trebuie să mutăm date pe care le ai deja în Excel sau într-o aplicație veche.",
    ],
    recurring: [
      "Mentenanța după lansare o stabilim separat, dacă o vrei.",
    ],
  },
  "customer-assistant": {
    notes: ["Asistentul răspunde și face programări și seara, și în weekend."],
    factors: [
      "Unde răspunde asistentul: doar pe site sau și pe WhatsApp.",
      "Cu ce programe lucrează, de exemplu calendarul tău sau lista de clienți.",
      "Cât de multe trebuie să știe ca să răspundă corect: servicii, program, reguli.",
      "Când predă discuția unui om din firmă.",
    ],
    recurring: [
      "Abonamentele programelor la care e legat asistentul.",
    ],
  },
  "shop-assistant": {
    factors: [
      "Câte produse ai și ce trebuie să știe asistentul despre ele ca să recomande bine.",
      "Pe ce platformă e magazinul și cum află asistentul unde e o comandă.",
      "Când predă discuția unui om din firmă.",
    ],
    recurring: [
      "Abonamentele programelor la care e legat asistentul.",
    ],
  },
  "ai-readiness": {
    notes: ["Dacă mergi mai departe cu implementarea, scădem din ofertă suma plătită pentru evaluare."],
    factors: [
      "Câte procese analizăm și cât de complicate sunt.",
      "Ce date ai și în ce programe lucrezi azi.",
    ],
    recurring: [],
  },
  "integration": {
    factors: [
      "Dacă programele tale permit să fie legate între ele. Verificăm asta înainte să-ți facem oferta.",
      "Dacă există excepții: aprobări, cazuri speciale sau date pe care trebuie să le verifice un om.",
    ],
    recurring: [],
    aftercare: "După primul an, suportul îl stabilim separat.",
  },
  "maintenance": {
    notes: ["În ofertă scriem clar ce facem lunar, câte ore lucrăm și când suntem disponibili.", "Dacă aplicația e făcută de altcineva, o verificăm întâi, ca să știm ce preluăm."],
    factors: [
      "Cât de mare e aplicația și cu câte alte programe e legată.",
      "Cât de repede vrei să intervenim când apare o problemă.",
      "Dacă aplicația a fost făcută de altă firmă: începem cu o verificare a codului, a accesurilor și a găzduirii.",
      "Dacă folosește componente vechi, care trebuie actualizate înainte de mentenanța obișnuită.",
    ],
    recurring: [
      "Găzduirea aplicației, plătită separat, direct la furnizor.",
    ],
  },
  "security-audit": {
    factors: [
      "Cât de mare e partea de aplicație pe care o verificăm și cu câte alte programe e legată.",
    ],
    recurring: [],
  },
};

export const COMPARISON_RO = {
  ownership: ["La final primești codul, accesurile stabilite și instrucțiunile de folosire.", "Pe tot parcursul vorbești direct cu cel care scrie codul."],
  items: [
    "Ce pagini, funcții și legături cu alte programe sunt scrise în ofertă.",
    "Al cui este codul și ce accesuri primești la final.",
    "Ce costuri lunare vin după lansare: găzduire, abonamente, consum AI.",
    "Cât durează, când vezi primele versiuni și cât timp ai suport.",
  ],
};

export const APP_REVIEW_RO: AppReviewContent = {
  whyNotAi: { title: 'De ce nu ajunge să-l întrebi pe AI', items: [
    'AI-ul își verifică propriul cod cu aceleași puncte oarbe cu care l-a scris.',
    'Nu vede cum sunt configurate contul tău de găzduire, baza de date și plățile.',
    'Răspunsul depinde de întrebare, iar ca s-o pui bine trebuie să știi deja unde e problema.',
  ] },
};

const WEB_APPLICATION_COSTS_EN = {
  factors: [
    'How many kinds of users the application has (for example customers, staff, admins) and what each of them can do.',
    'Whether it has to connect to other tools: payments, invoicing, email or what you already use.',
    'Which reports and exports you need.',
    'Whether we need to move data you already have in spreadsheets or an older application.',
  ],
  recurring: [
    'Maintenance after launch is agreed separately, if you want it.',
  ],
};

export const PACKAGE_COSTS_EN: typeof PACKAGE_COSTS_RO = {
  website: {
    notes: ["You get the final price in writing before we start."],
    factors: ['How many pages the site has. A separate page for each service, for example, means more work.', 'How many languages it has. Each extra language means more text and more checks.', 'Whether the site has to connect to other tools, such as bookings or invoicing.', 'Whether your text and photos are ready. If they are not, the launch waits for them.'],
    recurring: ['Subscriptions to any other services you use.'],
    aftercare: 'After the first year, support is agreed separately.',
  },
  'online-store': {
    notes: ["We choose the platform together, based on your products, payment options and the tools you already use."],
    factors: ['How many products you have and how many variants each has (sizes, colours, bundles).', 'How you want customers to pay and how you want to deliver.', 'Whether invoices and courier orders should be created automatically, without copying them by hand.', 'Whether we move products from an older store or a spreadsheet.', 'Whether you sell in several languages or currencies.'],
    recurring: ['A platform subscription, such as Shopify, or hosting, such as for WooCommerce.', 'The domain, your store’s address, paid once a year.'],
  },
  'app-web': {
    notes: ["You see the application in progress about every two weeks, so you can tell us early what to change."],
    ...WEB_APPLICATION_COSTS_EN,
  },
  'mvp-saas': {
    notes: ["You see the application in progress about every two weeks, so you can tell us early what to change."],
    ...WEB_APPLICATION_COSTS_EN,
  },
  'customer-assistant': {
    notes: ["The assistant replies and books appointments in the evenings and at weekends too."],
    factors: ['Where the assistant replies: only on your site or on WhatsApp too.', 'Which tools it works with, such as your calendar or customer list.', 'How much it needs to know to answer correctly: services, opening hours, rules.', 'When it hands the conversation to someone in your team.'],
    recurring: ['Subscriptions to the tools the assistant connects to.'],
  },
  'shop-assistant': {
    factors: ['How many products you have and what the assistant needs to know about them to recommend well.', 'Which platform your store runs on and how the assistant finds out where an order is.', 'When it hands the conversation to someone in your team.'],
    recurring: ['Subscriptions to the tools the assistant connects to.'],
  },
  'ai-readiness': {
    notes: ["If you go ahead with the implementation, we deduct what you paid for the assessment from the quote."],
    factors: ['How many processes we analyse and how complex they are.', 'What data you have and which tools you use today.'],
    recurring: [],
  },
  integration: {
    factors: ['Whether your tools can be connected to each other. We check this before we quote.', 'Whether there are exceptions: approvals, special cases or data a person has to check.'],
    recurring: [],
    aftercare: 'After the first year, support is agreed separately.',
  },
  maintenance: {
    notes: ["The quote states clearly what we do each month, how many hours we work and when we are available.", "If someone else built the application, we check it first, so we know what we are taking over."],
    factors: ['How large the application is and how many other tools it connects to.', 'How quickly you want us to step in when something goes wrong.', 'If another company built it: we start by checking the code, the access and the hosting.', 'Whether it uses outdated components that must be updated before regular maintenance.'],
    recurring: ['Hosting, paid separately, directly to the provider.'],
  },
  'security-audit': {
    factors: ['How large the part of the application we check is and how many other tools it connects to.'],
    recurring: [],
  },
};

export const COMPARISON_EN = {
  ownership: ["At the end you get the code, the agreed access and instructions for using it.", "Throughout the project you talk directly to the person who writes the code."],
  items: [
    'Which pages, features and connections to other tools are written into the quote.',
    'Who owns the code and what access you get at the end.',
    'Which monthly costs come after launch: hosting, subscriptions, AI usage.',
    'How long it takes, when you see the first versions and how long support lasts.',
  ],
};

export const APP_REVIEW_EN: AppReviewContent = {
  whyNotAi: { title: 'Why asking the AI is not enough', items: [
    'The AI checks its own code with the same blind spots it wrote it with.',
    'It cannot see how your hosting account, database and payments are set up.',
    'The answer depends on the question, and asking the right one means already knowing where the problem is.',
  ] },
};
