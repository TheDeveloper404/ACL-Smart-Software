type PackageCosts = { notes?: string[]; factors: string[]; recurring: string[]; aftercare?: string };

export type ReviewSection = {
  title: string;
  items?: string[];
  points?: { title: string; text: string }[];
};

export const PACKAGE_SUPPORT = {
  ro: 'Un an de suport gratuit pentru utilizare și remedierea erorilor în produsul livrat.',
  en: 'One year of free usage support and bug fixes for the delivered product.',
};

export const PACKAGE_COSTS_RO: Readonly<Record<string, PackageCosts | undefined>> = {
  "website": {
    notes: ["Preț final în scris, înainte de începere."],
    factors: [
      "Mai multe pagini sau pagini cu structură diferită, de exemplu câte o pagină pentru fiecare serviciu.",
      "Mai multe limbi: fiecare limbă înseamnă texte, adrese și verificări în plus.",
      "Conectarea la alte aplicații, de exemplu programări, CRM sau facturare.",
      "Textele și fotografiile: dacă nu sunt gata, lansarea depinde de ele.",
    ],
    recurring: [
      "Abonamentele serviciilor externe, dacă le folosești.",
    ],
    aftercare: "După primul an, suportul se stabilește separat.",
  },
  "online-store": {
    notes: ["Alegem platforma după catalog, metodele de plată și aplicațiile folosite."],
    factors: [
      "Numărul de produse și de variante (mărimi, culori, pachete).",
      "Metodele de plată și de livrare pe care le vrei.",
      "Conectarea la facturare și la curier, ca să nu mai copiezi comenzile de mână.",
      "Importul catalogului dintr-un magazin vechi sau dintr-un fișier Excel.",
      "Mai multe limbi sau valute.",
    ],
    recurring: [
      "Abonamentul platformei (de exemplu Shopify) sau găzduirea (de exemplu pentru WooCommerce).",
      "Domeniul, plătit anual.",
    ],
  },
  "app-web": {
    notes: ["Versiuni de lucru la aproximativ două săptămâni."],
    factors: [
      "Numărul de roluri și de fluxuri: fiecare rol are ecranele și regulile lui de acces.",
      "Integrările cu alte aplicații: plăți, facturare, email sau aplicațiile pe care le folosești deja.",
      "Rapoartele și exporturile de date.",
      "Mutarea datelor existente din Excel sau dintr-o aplicație veche.",
    ],
    recurring: [
      "Mentenanța continuă se stabilește separat.",
    ],
  },
  "mvp-saas": {
    notes: ["Versiuni de lucru la aproximativ două săptămâni."],
    factors: [
      "Numărul de roluri și de fluxuri: fiecare rol are ecranele și regulile lui de acces.",
      "Integrările cu alte aplicații: plăți, facturare, email sau aplicațiile pe care le folosești deja.",
      "Rapoartele și exporturile de date.",
      "Mutarea datelor existente din Excel sau dintr-o aplicație veche.",
    ],
    recurring: [
      "Mentenanța continuă se stabilește separat.",
    ],
  },
  "customer-assistant": {
    notes: ["Răspunsuri și programări inclusiv seara și în weekend."],
    factors: [
      "Numărul de canale: doar site-ul sau și WhatsApp.",
      "Aplicațiile la care se conectează asistentul, de exemplu calendarul sau CRM-ul.",
      "Cât de multe informații trebuie să știe asistentul ca să răspundă corect.",
      "Regulile pentru momentul în care conversația trece la un om din firmă.",
    ],
    recurring: [
      "Abonamentele aplicațiilor conectate.",
    ],
  },
  "shop-assistant": {
    factors: [
      "Dimensiunea catalogului și informațiile necesare pentru recomandări.",
      "Platforma magazinului și integrarea pentru a prelua statusul comenzilor.",
      "Regulile pentru momentul în care conversația trece la un om din firmă.",
    ],
    recurring: [
      "Abonamentele aplicațiilor conectate.",
    ],
  },
  "ai-readiness": {
    notes: ["Dacă alegi implementarea, scădem costul evaluării din ofertă."],
    factors: [
      "Numărul și complexitatea proceselor evaluate.",
      "Datele disponibile și aplicațiile implicate.",
    ],
    recurring: [],
  },
  "integration": {
    factors: [
      "Aplicații care nu permit conectarea: verificăm asta înainte de ofertă.",
      "Regulile speciale: excepții, aprobări sau date care trebuie verificate de un om.",
    ],
    recurring: [],
    aftercare: "După primul an, suportul se stabilește separat.",
  },
  "maintenance": {
    notes: ["Oferta precizează activitățile, timpul alocat și disponibilitatea.", "Un audit poate stabili starea aplicației înainte de preluare."],
    factors: [
      "Dimensiunea aplicației și numărul de integrări.",
      "Cât de repede vrei să primești răspuns la o problemă.",
      "O aplicație făcută de altă firmă: pornim cu o evaluare a codului, a accesurilor și a găzduirii.",
      "Dependențele vechi, care trebuie actualizate înainte de mentenanța obișnuită.",
    ],
    recurring: [
      "Găzduirea aplicației, plătită separat la furnizor.",
    ],
  },
  "security-audit": {
    factors: [
      "Dimensiunea aplicației și numărul de integrări din perimetrul auditului.",
    ],
    recurring: [],
  },
};

export const COMPARISON_RO = {
  ownership: ["La predarea unui proiect de dezvoltare primești codul, accesurile agreate și documentația.", "Discuți direct cu dezvoltatorul pe durata proiectului."],
  items: [
    "Pagini, funcții și integrări în oferta scrisă.",
    "Drepturile asupra codului și accesurile la predare.",
    "Costuri lunare cu găzduirea, abonamentele și consumul AI.",
    "Termenul, primele versiuni și durata suportului.",
  ],
};

export const APP_REVIEW_RO: { sections: ReviewSection[]; delivery: { title: string; items: string[] } } = {
  sections: [
    { title: "Ce verifici înainte de lansare",
      points: [
        { title: "Chei și parole", text: "Păstrează cheile pentru email și AI în configurarea serverului." },
        { title: "Accesul fiecărui client la propriile date", text: "Aplicația trebuie să verifice cine poate citi sau modifica fiecare comandă, programare ori document." },
        { title: "Drepturile clienților și administratorilor", text: "Aplică drepturile de invitare, schimbare a rolurilor și ștergere la fiecare operațiune." },
        { title: "Plăți și date personale", text: "Verifică ce date trimiți, unde le păstrezi și cine le poate vedea." },
        { title: "Copii de siguranță", text: "Verifică frecvența copiilor, cine le poate restaura și dacă poți recupera datele în test." },
        { title: "Costurile lunare", text: "Verifică tarifele de consum pentru AI și stocare, alertele și limitele de buget." },
      ],
    },
    { title: "Ce poți verifica singur",
      items: [
        "Folosește date fictive și două conturi de test. Fiecare client trebuie să vadă doar programările lui.",
        "Intră cu un cont de client și verifică dacă meniul afișează doar acțiunile destinate clienților.",
        "Caută în contul de găzduire data ultimei copii de siguranță. Notează cine poate restaura datele.",
        "Compară consumul afișat cu factura pentru găzduire și serviciile AI.",
      ],
    },
    { title: "Când să ceri o verificare tehnică",
      items: [
        "Înainte de primii clienți, de activarea plăților sau de colectarea datelor personale.",
        "Pentru o aplicație publică, începe cu accesul la conturi, plăți și datele clienților.",
        "Analiza codului și a configurării arată unde aplică serverul regulile de acces.",
      ],
    },
  ],
  delivery: {
    title: "Ce primești din verificarea ACL",
    items: [
      "Ne arăți codul și ne spui cine folosește aplicația.",
      "Verificăm codul și configurarea pentru cele șase puncte, fără acces la producție.",
      "Primești lista problemelor, impactul și ordinea recomandată a remedierilor.",
    ],
  },
};

const WEB_APPLICATION_COSTS_EN = {
  factors: [
    'The number of user roles and workflows, including the screens and permissions for each role.',
    'Integrations for payments, invoicing, email or the applications you already use.',
    'Reports and data exports.',
    'Migration from spreadsheets or an older application.',
  ],
  recurring: [
    'Ongoing maintenance is agreed separately.',
  ],
};

export const PACKAGE_COSTS_EN: typeof PACKAGE_COSTS_RO = {
  website: {
    notes: ["We confirm the final price in writing before work starts."],
    factors: ['The number and variety of pages, such as a separate page for each service.', 'Additional languages require more copy, URLs and checks.', 'Integrations for bookings, CRM or invoicing.', 'The launch schedule depends on the availability of copy and photos.'],
    recurring: ['Subscriptions to any external services you use.'],
    aftercare: 'Support after the first year is agreed separately.',
  },
  'online-store': {
    notes: ["We choose the platform based on your catalogue, payment methods and existing tools."],
    factors: ['The number of products and variants.', 'Payment and delivery options.', 'Invoicing and courier integrations.', 'Importing a catalogue from an older store or spreadsheet.', 'Additional languages or currencies.'],
    recurring: ['A platform subscription, such as Shopify, or hosting, such as for WooCommerce.', 'Annual domain renewal.'],
  },
  'app-web': {
    notes: ["Working versions to review about every two weeks."],
    ...WEB_APPLICATION_COSTS_EN,
  },
  'mvp-saas': {
    notes: ["Working versions to review about every two weeks."],
    ...WEB_APPLICATION_COSTS_EN,
  },
  'customer-assistant': {
    notes: ["Replies and bookings in the evenings and at weekends."],
    factors: ['Which channels the assistant uses, such as your site or WhatsApp.', 'The systems it connects to, such as a calendar or CRM.', 'The information it needs to answer accurately.', 'When it hands a conversation to your team.'],
    recurring: ['Subscriptions for connected applications.'],
  },
  'shop-assistant': {
    factors: ['Catalogue size and the information needed for recommendations.', 'The store platform and the integration that retrieves order status.', 'When the assistant hands a conversation to your team.'],
    recurring: ['Subscriptions for connected applications.'],
  },
  'ai-readiness': {
    notes: ["If you go ahead with implementation, we deduct the assessment fee."],
    factors: ['The number and complexity of the processes we assess.', 'The available data and the applications involved.'],
    recurring: [],
  },
  integration: {
    factors: ['We check whether your applications can connect before quoting.', 'Rules for exceptions, approvals or data that needs a manual check.'],
    recurring: [],
    aftercare: 'Support after the first year is agreed separately.',
  },
  maintenance: {
    notes: ["The quote lists activities, time and availability.", "An audit can establish the condition of an application before we take it over."],
    factors: ['Application size and the number of integrations.', 'How quickly you need us to respond to issues.', 'When another supplier built the application, we first review the code, access and hosting.', 'Legacy dependencies that need updates before regular maintenance starts.'],
    recurring: ['Hosting, paid separately to the provider.'],
  },
  'security-audit': {
    factors: ['Application size and the number of integrations in the audit scope.'],
    recurring: [],
  },
};

export const COMPARISON_EN = {
  ownership: ["At handover for a development project you receive the code, agreed access and documentation.", "You speak directly with the developer throughout the project."],
  items: [
    'Pages, features and integrations in the written quote.',
    'Code ownership and access at handover.',
    'Monthly hosting, subscription and AI usage costs.',
    'Timeline, first working versions and support duration.',
  ],
};

export const APP_REVIEW_EN: typeof APP_REVIEW_RO = {
  sections: [
    { title: 'What to check before launch', points: [
      { title: 'Keys and passwords', text: 'Store private keys for email and AI in the server configuration.' },
      { title: 'Access to customer data', text: 'The application should check who can read or change each order, booking or document.' },
      { title: 'Customer and admin permissions', text: 'Enforce invite, role change and deletion permissions on each operation.' },
      { title: 'Payments and personal data', text: 'Check what goes to your payment provider, what data the application stores and who can see it.' },
      { title: 'Backups', text: 'Check backup frequency, restore access and whether recovery works in a test environment.' },
      { title: 'Monthly costs', text: 'Check usage charges for AI and storage, spending alerts and limits.' },
    ] },
    { title: 'What you can check yourself', items: [
      'Use dummy data and two test accounts. Each customer should only see their own bookings.',
      'Sign in as a customer and check that the menu shows the actions available to customers.',
      'Find the date of the last backup in your hosting account and identify who can restore it.',
      'Compare reported usage with your hosting and AI invoices.',
    ] },
    { title: 'When to get a technical review', items: [
      'Before onboarding customers, enabling payments or collecting personal data.',
      'For a live application, start with accounts, payments and customer data.',
      'Review the code and configuration to see where the server applies access rules.',
    ] },
  ],
  delivery: {
    title: 'What you get from the review',
    items: [
      'Show us the code and tell us who uses the application.',
      'We review the six areas in the code and configuration without production access.',
      'You receive the findings, their impact and a suggested order for fixes.',
    ],
  },
};
