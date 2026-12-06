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
  maintenance: 'mentenanta',
  modernization: 'modernizare-aplicatii',
  'project-consultation': 'consultanta-proiect',
};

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
const SUPPORT_FAQ_RO = { q: 'Ce se întâmplă după lansare?', a: 'Ai un an de suport gratuit pentru produsul livrat: ajutor la utilizare și remedierea erorilor. Funcțiile noi se stabilesc separat.' };
const SUPPORT_FAQ_EN = { q: 'What happens after launch?', a: 'You get one year of free support for the delivered product: help with using it and bug fixes. New features are agreed separately.' };

export const PACKAGE_DETAILS: Record<'ro' | 'en', Record<string, PackageDetail>> = {
  ro: {
    'customer-assistant': {
      intro: 'Un asistent AI care răspunde clienților pe site sau pe WhatsApp Business, cere detaliile lipsă și face programarea. Când situația o cere, predă conversația unui om din echipa ta.',
      forWho: ['Firme de servicii care primesc cereri și programări zilnic', 'Echipe care nu pot răspunde seara și în weekend', 'Afaceri care pierd clienți pentru că răspund prea târziu'],
      steps: BUILD_STEPS_RO('Instruim asistentul cu informațiile despre serviciile tale și îl conectăm la calendar.'),
      excludes: ['Abonamentul platformei AI și al WhatsApp Business (estimate separat)', 'Decizii pe care asistentul nu trebuie să le ia singur: acestea ajung la echipă'],
      faq: [
        { q: 'Poate asistentul să greșească?', a: 'Da. De aceea stabilim situațiile în care predă conversația unui om și testăm fluxul înainte de lansare.' },
        { q: 'Pe ce canale funcționează?', a: 'Pe site sau pe WhatsApp Business, în funcție de ce folosesc clienții tăi.' },
      ],
      seo: { title: 'Asistent AI pentru programări și cereri de la clienți', description: 'Asistent AI pe site sau WhatsApp Business care preia cererile, cere detaliile lipsă și salvează programarea în calendar.' },
    },
    'shop-assistant': {
      intro: 'Un asistent AI integrat în magazinul tău online, care recomandă produse din catalog și spune fiecărui client unde este comanda lui.',
      forWho: ['Magazine online cu multe întrebări repetitive', 'Echipe care răspund mereu la „unde e comanda mea?”', 'Magazine pe WooCommerce, Shopify sau altă platformă'],
      steps: BUILD_STEPS_RO('Conectăm asistentul la catalog și la comenzi, cu acces doar la datele necesare.'),
      excludes: ['Abonamentele și consumul platformei AI (discutate separat)', 'Accesul unui client la comenzile altor clienți: fiecare vede doar comanda lui'],
      faq: [
        { q: 'Vede un client comenzile altora?', a: 'Nu. Clientul vede doar datele propriei comenzi; excepțiile ajung la echipa ta.' },
        { q: 'Funcționează pe platforma mea?', a: 'Lucrăm cu WooCommerce, Shopify sau platforma magazinului tău; verificăm magazinul înainte de ofertă.' },
      ],
      seo: { title: 'Asistent AI pentru magazinul online', description: 'Asistent AI integrat în magazinul online: recomandă produse din catalog și arată fiecărui client statusul comenzii lui.' },
    },
    'ai-readiness': {
      intro: 'O evaluare scurtă, înainte să investești în AI: analizăm 1–2 procese și îți spunem clar dacă AI merită, cât costă lunar și ce construim mai întâi.',
      forWho: ['Firme care vor AI, dar nu știu de unde să înceapă', 'Echipe cu procese repetitive și multe documente', 'Manageri care vor o decizie înainte de buget'],
      steps: REVIEW_STEPS_RO('Analizăm procesele alese și datele pe care le folosești, apoi comparăm o soluție cu AI cu una fără AI.', 'Un raport cu procesele potrivite pentru AI, riscurile, costurile lunare estimate și ce construim mai întâi.'),
      excludes: ['Implementarea soluției (ofertată separat)', 'Promisiuni de economii sau rezultate garantate'],
      faq: [
        { q: 'Ce se întâmplă dacă AI nu merită?', a: 'Ți-o spunem. Recomandarea poate fi și o soluție fără AI, mai simplă și mai ieftină.' },
        { q: 'Plătesc de două ori dacă continui?', a: 'Nu. Dacă alegi implementarea, suma evaluării se scade din ofertă.' },
      ],
      seo: { title: 'Evaluare AI pentru firme: merită sau nu', description: 'Evaluare AI de la €800 pentru 1–2 procese: unde ajută AI, cât costă lunar și ce construiești mai întâi.' },
    },
    website: {
      intro: 'Un site de prezentare clar, gândit întâi pentru mobil, care spune ce faci și cum poți fi contactat. Îl lansăm pe domeniul tău, cu acces la cod.',
      forWho: ['Firme care nu au încă un site', 'Firme cu un site vechi, greu de folosit pe telefon', 'Afaceri care primesc clienți din căutări locale și recomandări'],
      steps: BUILD_STEPS_RO('Construim paginile agreate, cu formular de contact și SEO tehnic.'),
      excludes: ['Funcții de magazin, portal sau aplicație (estimate separat)', 'Costurile de găzduire și de domeniu (discutate separat)'],
      faq: [
        { q: 'Primesc acces la cod?', a: 'Da. Site-ul se lansează pe domeniul tău și primești acces la cod.' },
        SUPPORT_FAQ_RO,
      ],
      seo: { title: 'Realizare site de prezentare pentru firme', description: 'Site de prezentare de la €1.200, în 2–3 săptămâni: design pentru mobil, formular de contact, SEO tehnic și acces la cod.' },
    },
    'online-store': {
      intro: 'Un magazin online în care clienții aleg produsele, plătesc cu cardul și primesc comanda, iar tu gestionezi produsele, stocurile și comenzile dintr-un singur panou.',
      forWho: ['Firme care vând acum prin mesaje și telefon', 'Producători și comercianți care vor vânzare online', 'Magazine care vor plata conectată la facturare și curier'],
      steps: BUILD_STEPS_RO('Construim catalogul, coșul și plata, apoi conectăm facturarea și curierul.'),
      excludes: ['Comisioanele procesatorului de plăți', 'Abonamentele aplicațiilor de facturare și curierat (discutate separat)'],
      faq: [
        { q: 'Ce platformă folosiți?', a: 'O alegem împreună, după catalog, metodele de plată și aplicațiile pe care le folosești deja.' },
        { q: 'Pot conecta facturarea și curierul?', a: 'Da, dacă aplicațiile tale permit conectarea. Verificăm asta înainte de ofertă.' },
      ],
      seo: { title: 'Magazin online cu plată cu cardul și facturare', description: 'Magazin online cu catalog, coș, plată cu cardul și panou pentru produse, stocuri și comenzi, conectat la facturare și curier.' },
    },
    'app-web': {
      intro: 'O aplicație web sau un portal pentru clienți, echipă, studenți ori profesori, cu conturi pe roluri și fluxurile de care ai nevoie zi de zi.',
      forWho: ['Firme care lucrează în Excel și pe email', 'Organizații care dau acces diferit clienților, echipei sau partenerilor', 'Instituții care au nevoie de un portal pentru membri'],
      steps: BUILD_STEPS_RO('Construim conturile, rolurile și fluxurile principale, cu integrările din ofertă.'),
      excludes: ['Extinderi și integrări în afara ofertei (ofertă separată)', 'Costurile de găzduire și ale serviciilor externe (discutate separat)'],
      faq: [
        { q: 'Cine poate folosi aplicația?', a: 'Rolurile pe care le stabilim împreună: de exemplu clienți, echipă sau administratori, fiecare cu accesul lui.' },
        SUPPORT_FAQ_RO,
      ],
      seo: { title: 'Dezvoltare aplicație web și portal pentru firme', description: 'Aplicație web sau portal de la €3.500, în 5–8 săptămâni: conturi pe roluri, fluxurile principale, teste și lansare.' },
    },
    'mvp-saas': {
      intro: 'Prima versiune a produsului tău SaaS: conturi cu datele fiecărui client separate, abonamente cu plată online și un panou de administrare.',
      forWho: ['Fondatori care vor să vândă software prin abonament', 'Firme care transformă un instrument intern în produs', 'Echipe care au validat ideea și au nevoie de produs'],
      steps: BUILD_STEPS_RO('Construim conturile separate, abonamentele și panoul de administrare.'),
      excludes: ['Extinderea produsului după validare (estimată separat)', 'Costurile de găzduire și comisioanele de plată'],
      faq: [
        { q: 'Datele clienților mei sunt separate?', a: 'Da. Fiecare client are contul lui, iar datele lui nu se amestecă cu ale altora.' },
        SUPPORT_FAQ_RO,
      ],
      seo: { title: 'Dezvoltare produs SaaS cu abonamente', description: 'Prima versiune a produsului SaaS de la €4.500, în 6–10 săptămâni: conturi separate, abonamente, plăți online și panou de administrare.' },
    },
    'product-mvp': {
      intro: 'O primă versiune care conține doar fluxul principal al ideii tale, ca s-o testezi cu utilizatori reali înainte să investești mai mult.',
      forWho: ['Oameni cu o idee de produs nevalidată', 'Firme care vor să testeze un serviciu digital nou', 'Echipe care vor să afle repede dacă ideea merge'],
      steps: BUILD_STEPS_RO('Construim doar fluxul principal și îl pregătim pentru primii utilizatori.'),
      excludes: ['Funcțiile care nu sunt necesare pentru validare', 'Garanția că ideea va avea succes'],
      faq: [
        { q: 'Cât costă un MVP?', a: 'Depinde de fluxul esențial. Îl stabilim împreună înainte de a fixa bugetul.' },
        { q: 'De ce doar fluxul principal?', a: 'Ca să afli repede dacă oamenii folosesc ideea, înainte să plătești pentru restul funcțiilor.' },
      ],
      seo: { title: 'Dezvoltare MVP pentru validarea ideii', description: 'MVP cu fluxul esențial al ideii tale, lansat pentru primii utilizatori, cu planul versiunii următoare.' },
    },
    'security-audit': {
      intro: 'Verificăm securitatea aplicației tale web și a API-ului după OWASP ASVS și Top 10 și facem review de cod: autorizare, validare, secrete și dependențe, inclusiv pentru aplicații generate cu AI.',
      forWho: ['Firme care lansează o aplicație cu date ale clienților', 'Echipe care au construit rapid, inclusiv cu AI, și vor o verificare', 'Proprietari de aplicații preluate de la alt furnizor'],
      steps: REVIEW_STEPS_RO('Verificăm aplicația pe perimetrul agreat și facem review de cod, cu dovezi pentru fiecare problemă.', 'Un raport cu problemele găsite, impactul lor și ordinea în care merită reparate.'),
      excludes: ['Remedierea problemelor (ofertată separat)', 'Certificare sau garanția că nu mai există vulnerabilități', 'Sisteme din afara perimetrului agreat'],
      faq: [
        { q: 'Auditul garantează că nu mai există vulnerabilități?', a: 'Nu. Raportul descrie verificările și problemele găsite în perimetrul și intervalul agreat.' },
        { q: 'Aveți nevoie de acord pentru testare?', a: 'Da. Verificăm doar sistemele pentru care există autorizare și un perimetru stabilit înainte de începere.' },
      ],
      seo: { title: 'Audit de securitate aplicații web și review de cod', description: 'Audit de securitate web și API după OWASP și review de cod de la €1.500, cu raport, dovezi și ordinea de remediere.' },
    },
    maintenance: {
      intro: 'Mentenanță lunară pentru aplicația ta: actualizări și verificări periodice, remedierea erorilor în limita pachetului și suport la utilizare.',
      forWho: ['Firme cu o aplicație care nu mai are cine s-o întrețină', 'Echipe fără un dezvoltator dedicat', 'Proprietari care vor actualizări regulate și raportarea progresului'],
      steps: REVIEW_STEPS_RO('Analizăm aplicația, accesul și actualizările necesare, apoi stabilim activitățile lunare.', 'Un plan de mentenanță cu activități, timp alocat și disponibilitate, apoi raportarea progresului.'),
      excludes: ['Intervenții nelimitate', 'Funcționalități noi (stabilite separat)'],
      faq: [
        { q: 'Ce include mentenanța?', a: 'Activitățile, timpul alocat și disponibilitatea sunt definite în ofertă și contract, în funcție de aplicație.' },
        { q: 'Preluați aplicații făcute de altcineva?', a: 'Da, după o analiză a codului și a accesului, ca să știm ce preluăm.' },
      ],
      seo: { title: 'Mentenanță aplicații web, lunar', description: 'Mentenanță aplicații web de la €500 pe lună: actualizări, verificări, remedierea erorilor în limita pachetului și suport.' },
    },
    modernization: {
      intro: 'O evaluare înainte de modernizare: analizăm codul, dependențele, baza de date și infrastructura și îți dăm un plan pe etape, cu teste și variantă de revenire.',
      forWho: ['Firme cu aplicații pe tehnologie veche', 'Echipe pentru care orice schimbare durează și riscă să strice ceva', 'Proprietari care vor să știe ce costă modernizarea înainte s-o înceapă'],
      steps: REVIEW_STEPS_RO('Analizăm codul, dependențele, baza de date și infrastructura și ordonăm riscurile după impact.', 'Un plan de modernizare pe etape, cu riscuri și estimări pentru fiecare etapă.'),
      excludes: ['Migrarea propriu-zisă (ofertată separat, după evaluare)', 'Promisiunea de zero întreruperi înainte de evaluare'],
      faq: [
        { q: 'Rescrieți aplicația de la zero?', a: 'Nu ca primă variantă. Planul pornește de la modernizarea pe etape și propune rescrierea doar dacă evaluarea o justifică.' },
        { q: 'Garantați că nu se oprește nimic?', a: 'Nu promitem asta înainte de evaluare. Planul include teste și o variantă de revenire pentru fiecare etapă.' },
      ],
      seo: { title: 'Modernizare aplicații software: evaluare și plan', description: 'Evaluare pentru modernizarea aplicației de la €1.500: cod, dependențe, bază de date, riscuri și plan pe etape cu variantă de revenire.' },
    },
    'project-consultation': {
      intro: 'Te ajutăm să planifici un proiect nou sau să evaluezi o aplicație existentă: obiective, utilizatori, buget și un plan de implementare pe etape.',
      forWho: ['Oameni care vor să construiască ceva și nu știu de unde să înceapă', 'Firme care compară variante înainte de buget', 'Echipe care vor o a doua opinie despre o aplicație existentă'],
      steps: REVIEW_STEPS_RO('Discutăm obiectivele, utilizatorii și bugetul și analizăm ideea sau aplicația existentă.', 'O recomandare clară și un plan pe etape pentru ce merită construit sau îmbunătățit.'),
      excludes: ['Implementarea (ofertată separat)', 'Sesiuni în afara celor agreate'],
      faq: [
        { q: 'Cât costă consultanța?', a: 'Depinde de analiza necesară, de numărul de sesiuni și de livrabilele agreate.' },
        { q: 'Ce primesc la final?', a: 'O recomandare clară și un plan de implementare pe etape, cu priorități.' },
      ],
      seo: { title: 'Consultanță IT pentru proiecte software', description: 'Consultanță pentru proiecte noi sau aplicații existente: obiective, utilizatori, buget și plan de implementare pe etape.' },
    },
  },
  en: {
    'customer-assistant': {
      intro: 'An AI assistant that replies to customers on your website or WhatsApp Business, asks for missing details and books the appointment. When needed, it hands the conversation to someone on your team.',
      forWho: ['Service businesses that receive enquiries and bookings every day', 'Teams that cannot reply in the evening or at the weekend', 'Businesses that lose customers because they reply too late'],
      steps: BUILD_STEPS_EN('We train the assistant on your services and connect it to your calendar.'),
      excludes: ['AI platform and WhatsApp Business subscriptions (estimated separately)', 'Decisions the assistant should not take on its own: these go to your team'],
      faq: [
        { q: 'Can the assistant make mistakes?', a: 'Yes. That is why we agree when it hands the conversation to a person and test the flow before launch.' },
        { q: 'Which channels does it work on?', a: 'Your website or WhatsApp Business, depending on what your customers use.' },
      ],
      seo: { title: 'AI assistant for bookings and customer enquiries', description: 'AI assistant on your website or WhatsApp Business that takes enquiries, asks for missing details and saves bookings in your calendar.' },
    },
    'shop-assistant': {
      intro: 'An AI assistant built into your online store that recommends products from your catalogue and tells each customer where their order is.',
      forWho: ['Online stores with many repetitive questions', 'Teams that keep answering “where is my order?”', 'Stores on WooCommerce, Shopify or another platform'],
      steps: BUILD_STEPS_EN('We connect the assistant to your catalogue and orders, with access only to the data it needs.'),
      excludes: ['AI subscriptions and usage (discussed separately)', 'Any customer seeing other customers’ orders: each sees only their own'],
      faq: [
        { q: 'Can a customer see other people’s orders?', a: 'No. Customers see only their own order data; exceptions go to your team.' },
        { q: 'Does it work on my platform?', a: 'We work with WooCommerce, Shopify or your store’s platform; we check your store before quoting.' },
      ],
      seo: { title: 'AI assistant for your online store', description: 'AI assistant built into your online store: it recommends products from your catalogue and shows each customer their own order status.' },
    },
    'ai-readiness': {
      intro: 'A short assessment before you invest in AI: we analyse 1–2 processes and tell you clearly whether AI is worth it, what it costs each month and what to build first.',
      forWho: ['Businesses that want AI but don’t know where to start', 'Teams with repetitive processes and many documents', 'Managers who want a decision before a budget'],
      steps: REVIEW_STEPS_EN('We analyse the chosen processes and the data you use, then compare an AI solution with a non-AI one.', 'A report with the processes suited to AI, the risks, estimated monthly costs and what to build first.'),
      excludes: ['Implementing the solution (quoted separately)', 'Promised savings or guaranteed results'],
      faq: [
        { q: 'What if AI is not worth it?', a: 'We tell you. The recommendation can also be a simpler, cheaper solution without AI.' },
        { q: 'Do I pay twice if I continue?', a: 'No. If you choose implementation, the assessment fee is deducted from the quote.' },
      ],
      seo: { title: 'AI assessment for businesses: is it worth it', description: 'AI assessment from €800 for 1–2 processes: where AI helps, what it costs each month and what to build first.' },
    },
    website: {
      intro: 'A clear, mobile-first company website that says what you do and how to reach you. We launch it on your domain, with code access.',
      forWho: ['Businesses without a website yet', 'Businesses with an old site that is hard to use on a phone', 'Businesses that get customers from local search and referrals'],
      steps: BUILD_STEPS_EN('We build the agreed pages, with a contact form and technical SEO.'),
      excludes: ['Store, portal or application features (estimated separately)', 'Hosting and domain costs (discussed separately)'],
      faq: [
        { q: 'Do I get access to the code?', a: 'Yes. The website launches on your domain and you get access to the code.' },
        SUPPORT_FAQ_EN,
      ],
      seo: { title: 'Company website design and development', description: 'Company website from €1,200 in 2–3 weeks: mobile-first design, contact form, technical SEO and code access.' },
    },
    'online-store': {
      intro: 'An online store where customers choose products, pay by card and receive their order, while you manage products, stock and orders from one panel.',
      forWho: ['Businesses that sell through messages and phone calls today', 'Producers and retailers who want to sell online', 'Stores that want payments connected to invoicing and couriers'],
      steps: BUILD_STEPS_EN('We build the catalogue, cart and payment, then connect invoicing and the courier.'),
      excludes: ['Payment processor fees', 'Invoicing and courier app subscriptions (discussed separately)'],
      faq: [
        { q: 'Which platform do you use?', a: 'We choose it together, based on your catalogue, payment methods and the applications you already use.' },
        { q: 'Can you connect invoicing and the courier?', a: 'Yes, if your applications allow it. We check this before quoting.' },
      ],
      seo: { title: 'Online store with card payments and invoicing', description: 'Online store with catalogue, cart, card payments and a panel for products, stock and orders, connected to invoicing and couriers.' },
    },
    'app-web': {
      intro: 'A web application or portal for customers, staff, students or teachers, with role-based accounts and the workflows you need every day.',
      forWho: ['Businesses that work in Excel and email', 'Organisations that give different access to customers, staff or partners', 'Institutions that need a portal for their members'],
      steps: BUILD_STEPS_EN('We build accounts, roles and the main workflows, with the integrations in the quote.'),
      excludes: ['Extensions and integrations outside the quote (separate quote)', 'Hosting and third-party service costs (discussed separately)'],
      faq: [
        { q: 'Who can use the application?', a: 'The roles we agree together: for example customers, staff or administrators, each with their own access.' },
        SUPPORT_FAQ_EN,
      ],
      seo: { title: 'Web application and portal development', description: 'Web application or portal from €3,500 in 5–8 weeks: role-based accounts, main workflows, testing and launch.' },
    },
    'mvp-saas': {
      intro: 'The first version of your SaaS product: accounts with each customer’s data kept separate, subscriptions with online payments and an admin panel.',
      forWho: ['Founders who want to sell software by subscription', 'Businesses turning an internal tool into a product', 'Teams that have validated the idea and need the product'],
      steps: BUILD_STEPS_EN('We build separate accounts, subscriptions and the admin panel.'),
      excludes: ['Extending the product after validation (estimated separately)', 'Hosting costs and payment fees'],
      faq: [
        { q: 'Is my customers’ data kept separate?', a: 'Yes. Each customer has their own account, and their data never mixes with anyone else’s.' },
        SUPPORT_FAQ_EN,
      ],
      seo: { title: 'SaaS product development with subscriptions', description: 'First version of your SaaS product from €4,500 in 6–10 weeks: separate accounts, subscriptions, online payments and admin panel.' },
    },
    'product-mvp': {
      intro: 'A first version with only the core flow of your idea, so you can test it with real users before investing more.',
      forWho: ['People with an unvalidated product idea', 'Businesses that want to test a new digital service', 'Teams that want to learn quickly whether the idea works'],
      steps: BUILD_STEPS_EN('We build only the core flow and prepare it for the first users.'),
      excludes: ['Features not needed for validation', 'Any guarantee that the idea will succeed'],
      faq: [
        { q: 'How much does an MVP cost?', a: 'It depends on the core flow. We define it together before setting the budget.' },
        { q: 'Why only the core flow?', a: 'So you learn quickly whether people use the idea, before paying for the rest of the features.' },
      ],
      seo: { title: 'MVP development to validate your idea', description: 'An MVP with the core flow of your idea, launched for the first users, with a plan for the next version.' },
    },
    'security-audit': {
      intro: 'We review the security of your web application and API against OWASP ASVS and Top 10 and review the code: authorisation, validation, secrets and dependencies, including AI-generated applications.',
      forWho: ['Businesses launching an application with customer data', 'Teams that built fast, including with AI, and want a review', 'Owners of applications taken over from another supplier'],
      steps: REVIEW_STEPS_EN('We review the application within the agreed scope and review the code, with evidence for every issue.', 'A report with the issues found, their impact and the order in which to fix them.'),
      excludes: ['Fixing the issues (quoted separately)', 'Certification or a guarantee that no vulnerabilities remain', 'Systems outside the agreed scope'],
      faq: [
        { q: 'Does the audit guarantee there are no vulnerabilities?', a: 'No. The report describes the checks and the issues found within the agreed scope and time frame.' },
        { q: 'Do you need permission for testing?', a: 'Yes. We only test systems that are authorised, within a scope agreed before we start.' },
      ],
      seo: { title: 'Web application security audit and code review', description: 'Web and API security audit against OWASP plus code review from €1,500, with a report, evidence and remediation order.' },
    },
    maintenance: {
      intro: 'Monthly maintenance for your application: periodic updates and checks, bug fixes within the package and usage support.',
      forWho: ['Businesses with an application nobody maintains anymore', 'Teams without a dedicated developer', 'Owners who want regular updates and progress reports'],
      steps: REVIEW_STEPS_EN('We review the application, access and required updates, then agree the monthly activities.', 'A maintenance plan with activities, allocated time and availability, followed by progress reports.'),
      excludes: ['Unlimited interventions', 'New features (agreed separately)'],
      faq: [
        { q: 'What does maintenance include?', a: 'Activities, allocated time and availability are defined in the quote and contract, depending on the application.' },
        { q: 'Do you take over applications built by someone else?', a: 'Yes, after reviewing the code and access, so we know what we are taking over.' },
      ],
      seo: { title: 'Monthly web application maintenance', description: 'Web application maintenance from €500 per month: updates, checks, bug fixes within the package and support.' },
    },
    modernization: {
      intro: 'An assessment before modernisation: we review the code, dependencies, database and infrastructure and give you a staged plan, with tests and a rollback option.',
      forWho: ['Businesses with applications on old technology', 'Teams for whom every change is slow and risky', 'Owners who want to know the cost of modernisation before starting'],
      steps: REVIEW_STEPS_EN('We review the code, dependencies, database and infrastructure and rank the risks by impact.', 'A staged modernisation plan, with risks and estimates for each stage.'),
      excludes: ['The migration itself (quoted separately, after the assessment)', 'A promise of zero downtime before the assessment'],
      faq: [
        { q: 'Do you rewrite the application from scratch?', a: 'Not as a first option. The plan starts from staged modernisation and proposes a rewrite only if the assessment justifies it.' },
        { q: 'Do you guarantee nothing will stop?', a: 'We don’t promise that before the assessment. The plan includes tests and a rollback option for each stage.' },
      ],
      seo: { title: 'Application modernisation: assessment and plan', description: 'Application modernisation assessment from €1,500: code, dependencies, database, risks and a staged plan with rollback.' },
    },
    'project-consultation': {
      intro: 'We help you plan a new project or review an existing application: goals, users, budget and a staged implementation plan.',
      forWho: ['People who want to build something and don’t know where to start', 'Businesses comparing options before setting a budget', 'Teams that want a second opinion on an existing application'],
      steps: REVIEW_STEPS_EN('We discuss goals, users and budget and review the idea or the existing application.', 'A clear recommendation and a staged plan for what is worth building or improving.'),
      excludes: ['Implementation (quoted separately)', 'Sessions beyond those agreed'],
      faq: [
        { q: 'How much does consultation cost?', a: 'It depends on the analysis needed, the number of sessions and the agreed deliverables.' },
        { q: 'What do I get at the end?', a: 'A clear recommendation and a staged implementation plan, with priorities.' },
      ],
      seo: { title: 'IT consulting for software projects', description: 'Consulting for new projects or existing applications: goals, users, budget and a staged implementation plan.' },
    },
  },
};
