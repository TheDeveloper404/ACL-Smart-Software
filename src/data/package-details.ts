import type { PackageDetail } from '@/types';

/**
 * Pagina separată a fiecărui pachet (decizie proprietar 2026-12-06): `/servicii/<categorie>/<slug>`.
 * Textele sunt scrise din datele existente ale pachetului (ce include, durată, notă de preț) și din procesul
 * real (ofertă înainte de lucru, demo-uri la ~2 săptămâni, 1 an de suport după lansare pentru produsele
 * livrate). Fără cifre, clienți, platforme sau termene noi. `integration` nu are pagină: are /servicii/connect.
 */
export const PACKAGE_SLUGS: Record<string, string> = {
  'customer-assistant': 'asistent-ai-programari',
  'shop-assistant': 'asistent-ai-magazin',
  'ai-readiness': 'evaluare-ai',
  website: 'site-de-prezentare',
  'online-store': 'magazin-online',
  'app-web': 'aplicatie-web-portal',
  'mvp-saas': 'produs-saas',
  'product-mvp': 'mvp',
  'security-audit': 'audit-securitate-cod',
  'ai-app-review': 'verificare-aplicatie-ai',
  maintenance: 'mentenanta',
  modernization: 'modernizare-aplicatii',
  'project-consultation': 'consultanta-proiect',
  'data-migration': 'migrare-date',
};

/** Pachetele construite (pașii BUILD_STEPS), care includ un an de suport gratuit după lansare. */
export const PACKAGES_WITH_SUPPORT = new Set(['customer-assistant', 'shop-assistant', 'website', 'online-store', 'app-web', 'mvp-saas', 'product-mvp']);

const BUILD_STEPS_RO = (build: string) => [
  { title: 'Discutăm', text: 'Înțelegem ce vrei să rezolvi, cine folosește soluția și ce aplicații ai deja.' },
  { title: 'Stabilim oferta', text: 'Agreăm funcțiile, livrabilele și prețul înainte să începem.' },
  { title: 'Construim', text: `${build} Îți arătăm versiuni de lucru aproximativ la două săptămâni.` },
  { title: 'Lansăm și predăm', text: 'Primești codul și accesul agreat, plus un an de suport pentru produsul livrat.' },
];
const BUILD_STEPS_EN = (build: string) => [
  { title: 'We talk', text: 'We understand what you want to solve, who will use it and which applications you already have.' },
  { title: 'We agree the quote', text: 'We agree features, deliverables and price before we start.' },
  { title: 'We build', text: `${build} We show you working versions roughly every two weeks.` },
  { title: 'We launch and hand over', text: 'You get the code and agreed access, plus one year of support for the delivered product.' },
];
const REVIEW_STEPS_RO = (check: string, result: string) => [
  { title: 'Stabilim perimetrul', text: 'Agreăm în scris ce verificăm, cu ce acces și în ce interval.' },
  { title: 'Analizăm', text: check },
  { title: 'Primești rezultatul', text: result },
  { title: 'Discutăm pașii următori', text: 'Îți explicăm ce contează mai întâi; implementarea, dacă o vrei, se ofertează separat.' },
];
const REVIEW_STEPS_EN = (check: string, result: string) => [
  { title: 'We agree the scope', text: 'We agree in writing what we review, with what access and in what time frame.' },
  { title: 'We analyse', text: check },
  { title: 'You get the result', text: result },
  { title: 'We discuss next steps', text: 'We explain what matters first; implementation, if you want it, is quoted separately.' },
];

export const PACKAGE_DETAILS: Record<'ro' | 'en', Record<string, PackageDetail>> = {
  ro: {
    'customer-assistant': {
      intro: 'Un asistent AI care răspunde clienților pe site sau pe WhatsApp Business, cere detaliile lipsă și face programarea. Când situația o cere, predă conversația unui om din echipa ta.',
      forWho: ['Firme de servicii care primesc cereri și programări zilnic', 'Echipe care nu pot răspunde seara și în weekend', 'Afaceri care pierd clienți pentru că răspund prea târziu'],
      steps: BUILD_STEPS_RO('Instruim asistentul cu informațiile despre serviciile tale și îl conectăm la calendar.'),
      excludes: ['Abonamentul și consumul AI, în funcție de numărul de conversații', 'Costurile WhatsApp Business, dacă folosești acest canal', 'Deciziile rezervate echipei'],
      seo: { title: 'Asistent AI pentru programări și cereri de la clienți', description: 'Asistent AI pe site sau WhatsApp Business care preia cererile, cere detaliile lipsă și salvează programarea în calendar.' },
    },
    'shop-assistant': {
      intro: 'Un asistent AI integrat în magazinul tău online, care recomandă produse din catalog și spune fiecărui client unde este comanda lui.',
      forWho: ['Magazine online cu multe întrebări repetitive', 'Echipe care răspund mereu la „unde e comanda mea?”', 'Magazine pe WooCommerce, Shopify sau altă platformă'],
      steps: BUILD_STEPS_RO('Conectăm asistentul la catalog și la comenzi, cu acces doar la datele necesare.'),
      excludes: ['Abonamentul și consumul AI, în funcție de numărul de conversații', 'Accesul unui client la comenzile altor clienți: fiecare vede doar comanda lui'],
      seo: { title: 'Asistent AI pentru magazinul online', description: 'Asistent AI integrat în magazinul online: recomandă produse din catalog și arată fiecărui client statusul comenzii lui.' },
    },
    'ai-readiness': {
      intro: 'O evaluare scurtă, înainte să investești în AI: analizăm 1–2 procese și îți spunem clar dacă AI merită, cât costă lunar și ce construim mai întâi.',
      forWho: ['Firme care vor AI, dar nu știu de unde să înceapă', 'Echipe cu procese repetitive și multe documente', 'Manageri care vor o decizie înainte de buget'],
      steps: REVIEW_STEPS_RO('Analizăm procesele alese și datele pe care le folosești, apoi comparăm o soluție cu AI cu una fără AI.', 'Un raport cu procesele potrivite pentru AI, riscurile, costurile lunare estimate și ce construim mai întâi.'),
      excludes: ['Implementarea soluției (ofertată separat)', 'Promisiuni de economii sau rezultate garantate'],
      seo: { title: 'Evaluare AI pentru firme: merită sau nu', description: 'Evaluare AI de la 2.499 lei pentru 1–2 procese: unde ajută AI, cât costă lunar și ce construiești mai întâi.' },
    },
    website: {
      intro: 'Un site de prezentare clar, gândit întâi pentru mobil, care spune ce faci și cum poți fi contactat. Îl lansăm pe domeniul tău, cu acces la cod.',
      forWho: ['Firme care nu au încă un site', 'Firme cu un site vechi, greu de folosit pe telefon', 'Afaceri care primesc clienți din căutări locale și recomandări'],
      steps: BUILD_STEPS_RO('Construim paginile agreate, cu formular de contact și SEO tehnic.'),
      excludes: ['Funcții de magazin, conturi de client, portal sau aplicație (estimate separat)', 'Domeniul (.ro sau .com), plătit anual la registrar', 'Găzduirea, în funcție de furnizor și de trafic'],
      seo: { title: 'Realizare site de prezentare pentru firme', description: 'Site de prezentare de la 2.199 lei, în 2–3 săptămâni: design pentru mobil, formular de contact, SEO tehnic și acces la cod.' },
    },
    'online-store': {
      intro: 'Un magazin online în care clienții aleg produsele, plătesc cu cardul și primesc comanda, iar tu gestionezi produsele, stocurile și comenzile dintr-un singur panou.',
      forWho: ['Firme care vând acum prin mesaje și telefon', 'Producători și comercianți care vor vânzare online', 'Magazine care vor plata conectată la facturare și curier'],
      steps: BUILD_STEPS_RO('Construim catalogul, coșul și plata, apoi conectăm facturarea și curierul.'),
      excludes: ['Comisioanele procesatorului pentru plățile cu cardul', 'Abonamentele aplicațiilor de facturare și curierat'],
      seo: { title: 'Magazin online cu plată cu cardul și facturare', description: 'Magazin online cu catalog, coș, plată cu cardul și panou pentru produse, stocuri și comenzi, conectat la facturare și curier.' },
    },
    'app-web': {
      intro: 'O aplicație web sau un portal pentru clienți, echipă, studenți ori profesori, cu conturi pe roluri și fluxurile de care ai nevoie zi de zi.',
      forWho: ['Firme care lucrează în Excel și pe email', 'Organizații care dau acces diferit clienților, echipei sau partenerilor', 'Instituții care au nevoie de un portal pentru membri'],
      steps: BUILD_STEPS_RO('Construim conturile, rolurile și fluxurile principale, cu integrările din ofertă.'),
      excludes: ['Extinderi și integrări în afara ofertei (ofertă separată)', 'Găzduirea aplicației și a bazei de date', 'Serviciile externe, cum ar fi emailul sau comisioanele de plată'],
      seo: { title: 'Dezvoltare aplicație web și portal pentru firme', description: 'Aplicație web sau portal de la 13.999 lei, în 5–8 săptămâni: conturi pe roluri, fluxurile principale, teste și lansare.' },
    },
    'mvp-saas': {
      intro: 'Prima versiune a produsului tău SaaS: conturi cu datele fiecărui client separate, abonamente cu plată online și un panou de administrare.',
      forWho: ['Fondatori care vor să vândă software prin abonament', 'Firme care transformă un instrument intern în produs', 'Echipe care au validat ideea și au nevoie de produs'],
      steps: BUILD_STEPS_RO('Construim conturile separate, abonamentele și panoul de administrare.'),
      excludes: ['Extinderea produsului după validare (estimată separat)', 'Găzduirea aplicației și a bazei de date', 'Serviciile externe, cum ar fi emailul sau comisioanele de plată'],
      seo: { title: 'Dezvoltare produs SaaS cu abonamente', description: 'Prima versiune a produsului SaaS de la 14.999 lei, în 6–10 săptămâni: conturi separate, abonamente, plăți online și panou de administrare.' },
    },
    'product-mvp': {
      intro: 'O primă versiune care conține doar fluxul principal al ideii tale, ca s-o testezi cu utilizatori reali înainte să investești mai mult.',
      forWho: ['Oameni cu o idee de produs nevalidată', 'Firme care vor să testeze un serviciu digital nou', 'Echipe care vor să afle repede dacă ideea merge'],
      steps: BUILD_STEPS_RO('Construim doar fluxul principal și îl pregătim pentru primii utilizatori.'),
      excludes: ['Funcțiile care nu sunt necesare pentru validare', 'Garanția că ideea va avea succes'],
      seo: { title: 'Dezvoltare MVP pentru validarea ideii', description: 'MVP cu fluxul esențial al ideii tale, lansat pentru primii utilizatori, cu planul versiunii următoare.' },
    },
    'ai-app-review': {
      intro: 'Ți-ai făcut aplicația cu AI, foarte bine. Verificăm ce nu îți spune AI-ul: chei lăsate în cod, reguli de acces la baza de date, conturi și roluri, plăți, date personale, backup și costurile care cresc odată cu utilizatorii.',
      outcomeTitle: 'Știi ce să repari înainte de lansare',
      forWho: ['Ai construit singur prima versiune.', 'Urmează să inviți primii clienți.', 'Vrei să verifici aplicația înainte să investești în funcții noi.'],
      steps: [
        { title: 'Ne dai acces', text: 'Ne dai acces la cod și ne spui ce face aplicația și cine o folosește.' },
        { title: 'Verificăm', text: 'Verificăm codul și configurarea pentru cele șase riscuri din pachet, fără să atingem aplicația live.' },
        { title: 'Primești lista', text: 'O listă cu problemele găsite, ordonate după gravitate, și ce să repari mai întâi.' },
        { title: 'Discutăm pașii următori', text: 'Remedierea, auditul complet sau mentenanța se ofertează separat, dacă le vrei.' },
      ],
      excludes: ['Remedierea problemelor (ofertată separat)', 'Un audit de securitate complet după OWASP', 'O garanție că nu există alte probleme'],
      seo: { title: 'Verificare aplicație făcută cu AI', description: 'Ți-ai făcut aplicația cu AI? Verificăm chei expuse, acces la baza de date, conturi, plăți, date personale, backup și costuri lunare.' },
    },
    'security-audit': {
      intro: 'Verificăm securitatea aplicației tale web și a API-ului după OWASP ASVS și Top 10 și facem review de cod: autorizare, validare, secrete și dependențe, inclusiv pentru aplicații generate cu AI.',
      forWho: ['Firme care lansează o aplicație cu date ale clienților', 'Echipe care au construit rapid, inclusiv cu AI, și vor o verificare', 'Proprietari de aplicații preluate de la alt furnizor'],
      steps: REVIEW_STEPS_RO('Verificăm aplicația pe perimetrul agreat și facem review de cod, cu dovezi pentru fiecare problemă.', 'Un raport cu problemele găsite, impactul lor și ordinea în care merită reparate.'),
      excludes: ['Remedierile se ofertează separat, pe baza problemelor găsite', 'Certificare sau garanția că nu mai există vulnerabilități', 'Sisteme din afara perimetrului agreat'],
      seo: { title: 'Audit de securitate aplicații web și review de cod', description: 'Audit de securitate web și API după OWASP și review de cod de la 3.999 lei, cu raport, dovezi și ordinea de remediere.' },
    },
    maintenance: {
      intro: 'Mentenanță lunară pentru aplicația ta: actualizări și verificări periodice, remedierea erorilor în limita pachetului și suport la utilizare.',
      forWho: ['Firme cu o aplicație care nu mai are cine s-o întrețină', 'Echipe fără un dezvoltator dedicat', 'Proprietari care vor actualizări regulate și raportarea progresului'],
      steps: REVIEW_STEPS_RO('Analizăm aplicația, accesul și actualizările necesare, apoi stabilim activitățile lunare.', 'Un plan de mentenanță cu activități, timp alocat și disponibilitate, apoi raportarea progresului.'),
      excludes: ['Intervenții nelimitate', 'Funcționalități noi (stabilite separat)'],
      seo: { title: 'Mentenanță aplicații web', description: 'Mentenanță aplicații web de la 1.499 lei pe lună: actualizări, verificări, remedierea erorilor în limita pachetului și suport.' },
    },
    modernization: {
      intro: 'O evaluare înainte de modernizare: analizăm codul, dependențele, baza de date și infrastructura și îți dăm un plan pe etape, cu teste și variantă de revenire.',
      forWho: ['Firme cu aplicații pe tehnologie veche', 'Echipe pentru care orice schimbare durează și riscă să strice ceva', 'Proprietari care vor să știe ce costă modernizarea înainte s-o înceapă'],
      steps: REVIEW_STEPS_RO('Analizăm codul, dependențele, baza de date și infrastructura și ordonăm riscurile după impact.', 'Un plan de modernizare pe etape, cu riscuri și estimări pentru fiecare etapă.'),
      excludes: ['Migrarea propriu-zisă (ofertată separat, după evaluare)', 'Promisiunea de zero întreruperi înainte de evaluare'],
      seo: { title: 'Modernizare aplicații software: evaluare și plan', description: 'Evaluare pentru modernizarea aplicației de la 2.999 lei: cod, dependențe, bază de date, riscuri și plan pe etape cu variantă de revenire.' },
    },
    'project-consultation': {
      intro: 'Te ajutăm să planifici un proiect nou sau să evaluezi o aplicație existentă: obiective, utilizatori, buget și un plan de implementare pe etape.',
      forWho: ['Oameni care vor să construiască ceva și nu știu de unde să înceapă', 'Firme care compară variante înainte de buget', 'Echipe care vor o a doua opinie despre o aplicație existentă'],
      steps: REVIEW_STEPS_RO('Discutăm obiectivele, utilizatorii și bugetul și analizăm ideea sau aplicația existentă.', 'O recomandare clară și un plan pe etape pentru ce merită construit sau îmbunătățit.'),
      excludes: ['Implementarea (ofertată separat)', 'Sesiuni în afara celor agreate'],
      seo: { title: 'Consultanță IT pentru proiecte software', description: 'Consultanță pentru proiecte noi sau aplicații existente: obiective, utilizatori, buget și plan de implementare pe etape.' },
    },
    'data-migration': {
      intro: 'Mutăm datele firmei tale din Excel, dintr-o aplicație veche sau de pe altă platformă în sistemul nou: curățăm dublurile, rulăm întâi un test și verificăm rezultatul, cu o variantă de revenire.',
      forWho: ['Firme care trec de la Excel la o aplicație', 'Firme care schimbă platforma: CRM, magazin online sau facturare', 'Proprietari care preiau o aplicație veche și vor datele în sistemul nou'],
      steps: [
        { title: 'Analizăm datele', text: 'Vedem de unde vin datele, cât de multe sunt și unde trebuie să ajungă.' },
        { title: 'Stabilim regulile', text: 'Agreăm ce câmp ajunge unde, ce facem cu dublurile și cu datele incomplete, apoi oferta.' },
        { title: 'Rulăm un test', text: 'Mutăm o parte din date într-un mediu de test și verificăm rezultatul împreună cu tine.' },
        { title: 'Migrăm și verificăm', text: 'Mutăm toate datele, comparăm înregistrările și păstrăm o variantă de revenire.' },
      ],
      excludes: ['Construirea sistemului nou (ofertată separat)', 'Abonamentele platformelor folosite'],
      seo: { title: 'Migrare date din Excel sau din aplicații vechi', description: 'Migrare de date din Excel, aplicații vechi sau alte platforme în sistemul nou: curățare, migrare de test, verificare și variantă de revenire.' },
    },
  },
  en: {
    'customer-assistant': {
      intro: 'An AI assistant that replies to customers on your website or WhatsApp Business, asks for missing details and books the appointment. When needed, it hands the conversation to someone on your team.',
      forWho: ['Service businesses that receive enquiries and bookings every day', 'Teams that cannot reply in the evening or at the weekend', 'Businesses that lose customers because they reply too late'],
      steps: BUILD_STEPS_EN('We train the assistant on your services and connect it to your calendar.'),
      excludes: ['The AI subscription and usage charges, based on conversation volume', 'WhatsApp Business charges if you use that channel', 'Decisions reserved for your team'],
      seo: { title: 'AI assistant for bookings and customer enquiries', description: 'AI assistant on your website or WhatsApp Business that takes enquiries, asks for missing details and saves bookings in your calendar.' },
    },
    'shop-assistant': {
      intro: 'An AI assistant built into your online store that recommends products from your catalogue and tells each customer where their order is.',
      forWho: ['Online stores with many repetitive questions', 'Teams that keep answering “where is my order?”', 'Stores on WooCommerce, Shopify or another platform'],
      steps: BUILD_STEPS_EN('We connect the assistant to your catalogue and orders, with access only to the data it needs.'),
      excludes: ['The AI subscription and usage charges, based on conversation volume', 'Any customer seeing other customers’ orders: each sees only their own'],
      seo: { title: 'AI assistant for your online store', description: 'AI assistant built into your online store: it recommends products from your catalogue and shows each customer their own order status.' },
    },
    'ai-readiness': {
      intro: 'A short assessment before you invest in AI: we analyse 1–2 processes and tell you clearly whether AI is worth it, what it costs each month and what to build first.',
      forWho: ['Businesses that want AI but don’t know where to start', 'Teams with repetitive processes and many documents', 'Managers who want a decision before a budget'],
      steps: REVIEW_STEPS_EN('We analyse the chosen processes and the data you use, then compare an AI solution with a non-AI one.', 'A report with the processes suited to AI, the risks, estimated monthly costs and what to build first.'),
      excludes: ['Implementing the solution (quoted separately)', 'Promised savings or guaranteed results'],
      seo: { title: 'AI assessment for businesses: is it worth it', description: 'AI assessment from €499 for 1–2 processes: where AI helps, what it costs each month and what to build first.' },
    },
    website: {
      intro: 'A clear, mobile-first company website that says what you do and how to reach you. We launch it on your domain, with code access.',
      forWho: ['Businesses without a website yet', 'Businesses with an old site that is hard to use on a phone', 'Businesses that get customers from local search and referrals'],
      steps: BUILD_STEPS_EN('We build the agreed pages, with a contact form and technical SEO.'),
      excludes: ['Store features, customer accounts, portals or applications (estimated separately)', 'Annual domain renewal through the registrar', 'Hosting costs, based on the provider and traffic'],
      seo: { title: 'Company website design and development', description: 'Company website from €439 in 2–3 weeks: mobile-first design, contact form, technical SEO and code access.' },
    },
    'online-store': {
      intro: 'An online store where customers choose products, pay by card and receive their order, while you manage products, stock and orders from one panel.',
      forWho: ['Businesses that sell through messages and phone calls today', 'Producers and retailers who want to sell online', 'Stores that want payments connected to invoicing and couriers'],
      steps: BUILD_STEPS_EN('We build the catalogue, cart and payment, then connect invoicing and the courier.'),
      excludes: ['Payment processing fees for card transactions', 'Invoicing and courier app subscriptions'],
      seo: { title: 'Online store with card payments and invoicing', description: 'Online store with catalogue, cart, card payments and a panel for products, stock and orders, connected to invoicing and couriers.' },
    },
    'app-web': {
      intro: 'A web application or portal for customers, staff, students or teachers, with role-based accounts and the workflows you need every day.',
      forWho: ['Businesses that work in Excel and email', 'Organisations that give different access to customers, staff or partners', 'Institutions that need a portal for their members'],
      steps: BUILD_STEPS_EN('We build accounts, roles and the main workflows, with the integrations in the quote.'),
      excludes: ['Extensions and integrations outside the quote (separate quote)', 'Hosting for the application and database', 'External services such as email or payment processing fees'],
      seo: { title: 'Web application and portal development', description: 'Web application or portal from €2,799 in 5–8 weeks: role-based accounts, main workflows, testing and launch.' },
    },
    'mvp-saas': {
      intro: 'The first version of your SaaS product: accounts with each customer’s data kept separate, subscriptions with online payments and an admin panel.',
      forWho: ['Founders who want to sell software by subscription', 'Businesses turning an internal tool into a product', 'Teams that have validated the idea and need the product'],
      steps: BUILD_STEPS_EN('We build separate accounts, subscriptions and the admin panel.'),
      excludes: ['Extending the product after validation (estimated separately)', 'Hosting for the application and database', 'External services such as email or payment processing fees'],
      seo: { title: 'SaaS product development with subscriptions', description: 'First version of your SaaS product from €2,999 in 6–10 weeks: separate accounts, subscriptions, online payments and admin panel.' },
    },
    'product-mvp': {
      intro: 'A first version with only the core flow of your idea, so you can test it with real users before investing more.',
      forWho: ['People with an unvalidated product idea', 'Businesses that want to test a new digital service', 'Teams that want to learn quickly whether the idea works'],
      steps: BUILD_STEPS_EN('We build only the core flow and prepare it for the first users.'),
      excludes: ['Features not needed for validation', 'Any guarantee that the idea will succeed'],
      seo: { title: 'MVP development to validate your idea', description: 'An MVP with the core flow of your idea, launched for the first users, with a plan for the next version.' },
    },
    'ai-app-review': {
      intro: 'You built your application with AI, which is great. We check what AI does not tell you: keys left in the code, database access rules, accounts and roles, payments, personal data, backup and the costs that grow with your users.',
      outcomeTitle: 'Know what to fix before launch',
      forWho: ['You built the first version yourself.', 'You are about to invite your first customers.', 'You want to check the application before investing in new features.'],
      steps: [
        { title: 'You give us access', text: 'You share access to the code and tell us what the application does and who uses it.' },
        { title: 'We check', text: 'We review the code and configuration for the six risks in the package, without touching your live application.' },
        { title: 'You get the list', text: 'A list of the issues found, ordered by severity, and what to fix first.' },
        { title: 'We discuss next steps', text: 'Fixes, a full audit or maintenance are quoted separately, if you want them.' },
      ],
      excludes: ['Fixing the issues (quoted separately)', 'A full security audit against OWASP', 'A guarantee that no other issues exist'],
      seo: { title: 'AI-built app check: security and data', description: 'Built your app with AI? We check exposed keys, database access, accounts, payments, personal data, backup and monthly costs.' },
    },
    'security-audit': {
      intro: 'We review the security of your web application and API against OWASP ASVS and Top 10 and review the code: authorisation, validation, secrets and dependencies, including AI-generated applications.',
      forWho: ['Businesses launching an application with customer data', 'Teams that built fast, including with AI, and want a review', 'Owners of applications taken over from another supplier'],
      steps: REVIEW_STEPS_EN('We review the application within the agreed scope and review the code, with evidence for every issue.', 'A report with the issues found, their impact and the order in which to fix them.'),
      excludes: ['Fixes are quoted separately based on the findings', 'Certification or a guarantee that no vulnerabilities remain', 'Systems outside the agreed scope'],
      seo: { title: 'Web application security audit and code review', description: 'Web and API security audit against OWASP plus code review from €799, with a report, evidence and remediation order.' },
    },
    maintenance: {
      intro: 'Monthly maintenance for your application: periodic updates and checks, bug fixes within the package and usage support.',
      forWho: ['Businesses with an application nobody maintains anymore', 'Teams without a dedicated developer', 'Owners who want regular updates and progress reports'],
      steps: REVIEW_STEPS_EN('We review the application, access and required updates, then agree the monthly activities.', 'A maintenance plan with activities, allocated time and availability, followed by progress reports.'),
      excludes: ['Unlimited interventions', 'New features (agreed separately)'],
      seo: { title: 'Monthly web application maintenance', description: 'Web application maintenance from €299 per month: updates, checks, bug fixes within the package and support.' },
    },
    modernization: {
      intro: 'An assessment before modernisation: we review the code, dependencies, database and infrastructure and give you a staged plan, with tests and a rollback option.',
      forWho: ['Businesses with applications on old technology', 'Teams for whom every change is slow and risky', 'Owners who want to know the cost of modernisation before starting'],
      steps: REVIEW_STEPS_EN('We review the code, dependencies, database and infrastructure and rank the risks by impact.', 'A staged modernisation plan, with risks and estimates for each stage.'),
      excludes: ['The migration itself (quoted separately, after the assessment)', 'A promise of zero downtime before the assessment'],
      seo: { title: 'Application modernisation: assessment and plan', description: 'Application modernisation assessment from €599: code, dependencies, database, risks and a staged plan with rollback.' },
    },
    'project-consultation': {
      intro: 'We help you plan a new project or review an existing application: goals, users, budget and a staged implementation plan.',
      forWho: ['People who want to build something and don’t know where to start', 'Businesses comparing options before setting a budget', 'Teams that want a second opinion on an existing application'],
      steps: REVIEW_STEPS_EN('We discuss goals, users and budget and review the idea or the existing application.', 'A clear recommendation and a staged plan for what is worth building or improving.'),
      excludes: ['Implementation (quoted separately)', 'Sessions beyond those agreed'],
      seo: { title: 'IT consulting for software projects', description: 'Consulting for new projects or existing applications: goals, users, budget and a staged implementation plan.' },
    },
    'data-migration': {
      intro: 'We move your business data from spreadsheets, an old application or another platform into the new system: we clean duplicates, run a test first and check the result, with a rollback option.',
      forWho: ['Businesses moving from spreadsheets to an application', 'Businesses changing platform: CRM, online store or invoicing', 'Owners taking over an old application who want the data in the new system'],
      steps: [
        { title: 'We review the data', text: 'We see where the data comes from, how much there is and where it needs to go.' },
        { title: 'We agree the rules', text: 'We agree which field goes where and what happens to duplicates and incomplete records, then the quote.' },
        { title: 'We run a test', text: 'We move part of the data to a test environment and check the result together with you.' },
        { title: 'We migrate and check', text: 'We move all the data, compare the records and keep a rollback option.' },
      ],
      excludes: ['Building the new system (quoted separately)', 'Subscriptions for the platforms involved'],
      seo: { title: 'Data migration from spreadsheets or old applications', description: 'Data migration from spreadsheets, old applications or other platforms into your new system: cleaning, test migration, checks and rollback.' },
    },
  },
};
