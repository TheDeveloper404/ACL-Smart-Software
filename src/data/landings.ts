import type { Landing } from '@/types';

// Pagini dedicate intențiilor comerciale RO, pe slug-urile istorice (aveau deja istoric în
// Google). Conținutul descrie doar servicii livrate efectiv; prețurile vin din pachetele
// existente (`offers`), nu sunt duplicate aici.
export const LANDINGS: Landing[] = [
  {
    slug: 'software-custom',
    hub: 'produse',
    title: 'Dezvoltare software la comandă',
    short: 'Aplicații web, portaluri și platforme SaaS pentru procese pe care un produs standard nu le acoperă.',
    seo: {
      title: 'Dezvoltare software la comandă și aplicații web',
      description: 'Aplicații web, portaluri și platforme SaaS dezvoltate la comandă pentru firme din România. Scop agreat, demo la aproximativ două săptămâni, codul îți rămâne.',
    },
    eyebrow: 'SOFTWARE LA COMANDĂ',
    h1: 'Dezvoltare software',
    h1Em: 'la comandă',
    intro: 'Construim aplicații web, portaluri și platforme SaaS pentru procese pe care un produs standard nu le acoperă. Stabilim împreună scopul primei versiuni, îți arătăm progresul în demo-uri și îți predăm codul la lansare.',
    problems: [
      { title: 'Lucrezi în Excel și pe email', text: 'Datele sunt împrăștiate în fișiere, mesaje și aplicații diferite, iar fiecare cerere se urmărește manual.' },
      { title: 'Aplicațiile standard nu se potrivesc', text: 'Plătești pentru funcții pe care nu le folosești și îți lipsesc exact pașii specifici firmei tale.' },
      { title: 'Ai nevoie de acces pe roluri', text: 'Clienții, colegii sau partenerii trebuie să vadă doar datele și acțiunile care îi privesc.' },
      { title: 'Vrei să vinzi software prin abonament', text: 'Ai o idee de produs și ai nevoie de o primă versiune pe care s-o testezi cu clienți reali.' },
    ],
    scenarios: [
      { title: 'Portal pentru clienți sau membri', text: 'Conturi, cereri, documente și un panou de administrare pentru echipă.' },
      { title: 'Aplicație internă pentru echipă', text: 'Evidențe, fluxuri de aprobare și rapoarte în locul fișierelor partajate.' },
      { title: 'Platformă SaaS', text: 'Conturi separate pentru fiecare client, abonamente și plăți online.' },
    ],
    deliverables: [
      'Fluxurile și funcțiile primei versiuni, agreate înainte de dezvoltare',
      'Versiuni de lucru în demo-uri la aproximativ două săptămâni',
      'Testarea fluxurilor principale, a erorilor și a regulilor de acces',
      'Lansare, codul sursă, accesurile agreate și instrucțiuni de administrare',
      'Un an de suport gratuit pentru utilizare și remedierea erorilor produsului livrat',
    ],
    offers: [
      { service: 'produse', pkg: 'app-web' },
      { service: 'produse', pkg: 'mvp-saas' },
      { service: 'produse', pkg: 'product-mvp' },
    ],
    cases: ['seminarul-teologic-filadelfia', 'flotapro', 'detalia'],
    faq: [
      { q: 'Cât costă o aplicație web la comandă?', a: 'O aplicație web sau un portal pornește de la €3.500 pentru fluxurile principale și rolurile agreate, iar un produs SaaS de la €4.500. Prețul final depinde de funcții, integrări și conținut și îl stabilim după ce clarificăm prima versiune.' },
      { q: 'Cât durează dezvoltarea?', a: 'Orientativ, 5–8 săptămâni pentru o aplicație web sau un portal și 6–10 săptămâni pentru prima versiune a unui produs SaaS. Termenul exact apare în ofertă, după definirea scopului.' },
      { q: 'Codul rămâne al meu?', a: 'Da. La predare primești codul proiectului, accesul la resursele agreate și documentația necesară.' },
      { q: 'Ce se întâmplă după lansare?', a: 'Primești un an de suport gratuit pentru utilizare și remedierea erorilor produsului livrat. Funcționalitățile noi și mentenanța continuă se stabilesc separat.' },
    ],
  },
  {
    slug: 'integrari-api',
    hub: 'ai',
    title: 'Integrări API și automatizări',
    short: 'Conectăm aplicațiile firmei — plăți, facturare, CRM, furnizori — ca datele să circule fără copiere manuală.',
    seo: {
      title: 'Integrări API și automatizări de procese pentru firme',
      description: 'Conectăm site-ul, magazinul și aplicațiile firmei: plăți, facturare, CRM, curieri, furnizori, calendar. Prin API, n8n sau Make, testat cap-coadă.',
    },
    eyebrow: 'INTEGRĂRI API',
    h1: 'Integrări API',
    h1Em: 'și automatizări',
    intro: 'Conectăm aplicațiile pe care firma ta le folosește deja, ca datele să circule fără copiere manuală. Folosim conectori existenți, n8n sau Make acolo unde acoperă cerința și scriem cod doar pentru legăturile care lipsesc.',
    problems: [
      { title: 'Copiezi aceleași date de mai multe ori', text: 'Comenzile, plățile sau clienții se introduc manual în facturare, CRM sau tabele.' },
      { title: 'Facturile se emit manual', text: 'După fiecare plată confirmată, cineva trebuie să emită și să trimită factura.' },
      { title: 'Furnizorii trimit date în formate diferite', text: 'Feed-uri XML, fișiere CSV sau API-uri care trebuie aduse în magazinul sau aplicația ta.' },
      { title: 'Afli prea târziu când ceva nu merge', text: 'O plată eșuată sau o comandă blocată se descoperă abia când reclamă clientul.' },
    ],
    scenarios: [
      { title: 'Plată → factură → email', text: 'Plata Stripe confirmată emite factura în SmartBill și o trimite clientului pe email.' },
      { title: 'Furnizori → magazin online', text: 'Produsele și stocurile din feed-urile furnizorilor ajung în magazin fără import manual.' },
      { title: 'Formular → CRM → echipă', text: 'Cererile de pe site intră în CRM, iar echipa vede imediat ce are de preluat.' },
    ],
    deliverables: [
      'Verificarea aplicațiilor: API-uri, conectori și permisiuni disponibile',
      'Fluxul configurat sau dezvoltat, cu n8n, Make sau cod propriu unde e nevoie',
      'Testare cap-coadă, inclusiv erorile: plată eșuată, date lipsă',
      'Documentarea fluxului și a accesurilor folosite',
    ],
    offers: [{ service: 'ai', pkg: 'integration' }],
    cases: ['itcustom', 'flotapro'],
    faq: [
      { q: 'Cât costă o integrare API?', a: 'Depinde de aplicațiile implicate și de numărul de pași din flux. Verificăm întâi API-urile și conectorii disponibili, apoi îți trimitem oferta. Abonamentele serviciilor externe (n8n, Make, facturare) se discută separat.' },
      { q: 'Puteți conecta orice aplicație?', a: 'Depinde de accesul oferit de fiecare aplicație și de acțiunile disponibile. Verificăm API-urile, conectorii și permisiunile înainte să confirmăm ce putem livra.' },
      { q: 'Ce se întâmplă când o aplicație nu răspunde?', a: 'Stabilim împreună ce se reîncearcă, ce se oprește și cine este anunțat, apoi testăm aceste cazuri înainte de lansare.' },
      { q: 'Aveți nevoie de AI pentru o integrare?', a: 'Nu. Transferul datelor și pașii cu reguli stabilite funcționează prin API și automatizări. AI-ul îl folosim doar unde trebuie interpretate cereri sau conversații.' },
    ],
  },
  {
    slug: 'mentenanta-suport',
    hub: 'consultanta',
    title: 'Mentenanță și preluare aplicații web',
    short: 'Preluăm aplicații construite de alții, le stabilizăm, le actualizăm și le întreținem.',
    seo: {
      title: 'Mentenanță aplicații web și preluare proiecte existente',
      description: 'Preluăm aplicații web construite de alți dezvoltatori: evaluare inițială, remedieri, actualizări, mutare pe alt hosting și mentenanță lunară de la €500.',
    },
    eyebrow: 'MENTENANȚĂ ȘI PRELUARE',
    h1: 'Mentenanță și preluare',
    h1Em: 'aplicații web',
    intro: 'Preluăm aplicații web existente, inclusiv construite de alți dezvoltatori, le stabilizăm și le întreținem. Începem cu o evaluare, ca să știi în ce stare este aplicația înainte să stabilim un plan.',
    problems: [
      { title: 'Dezvoltatorul inițial nu mai este disponibil', text: 'Aplicația funcționează, dar nimeni nu mai știe exact cum e construită și cine o poate modifica.' },
      { title: 'Erori care se repetă', text: 'Problemele apar din nou, iar utilizatorii le raportează înaintea echipei.' },
      { title: 'Dependențe și servere neactualizate', text: 'Versiuni vechi de framework, biblioteci sau sistem de operare, cu vulnerabilități cunoscute.' },
      { title: 'Găzduire scumpă sau instabilă', text: 'Vrei să muți aplicația pe alt server sau la alt furnizor fără să pierzi date.' },
    ],
    scenarios: [
      { title: 'Preluare', text: 'Evaluăm codul, accesurile și găzduirea, apoi îți spunem ce merită reparat întâi.' },
      { title: 'Modernizare', text: 'Actualizăm dependențele și părțile fragile pe etape, fără rescriere de la zero când nu e nevoie.' },
      { title: 'Mutare pe alt hosting', text: 'Mutăm aplicația și datele pe alt server sau furnizor și verificăm funcționarea după mutare.' },
    ],
    deliverables: [
      'Evaluare inițială: cod, dependențe, accesuri și găzduire',
      'Lista problemelor, în ordinea în care merită rezolvate',
      'Actualizări și verificări periodice',
      'Remedierea erorilor în limita pachetului',
      'Raportarea activităților și a progresului',
    ],
    offers: [
      { service: 'consultanta', pkg: 'maintenance' },
      { service: 'consultanta', pkg: 'security-audit' },
      { service: 'consultanta', pkg: 'project-consultation' },
    ],
    cases: [],
    faq: [
      { q: 'Preluați aplicații construite de alții?', a: 'Da. Pornim cu o evaluare a codului, a accesurilor și a găzduirii. După evaluare îți spunem ce putem prelua și ce recomandăm să reparăm întâi.' },
      { q: 'Cât costă mentenanța?', a: 'Mentenanța pornește de la €500 pe lună. Activitățile, timpul alocat și disponibilitatea se stabilesc în ofertă; nu include intervenții nelimitate.' },
      { q: 'Pot cere doar o remediere punctuală?', a: 'Da. Descrie problema în formularul de contact și îți spunem cum o verificăm și ce estimare are.' },
      { q: 'Mutați aplicația pe alt hosting?', a: 'Da, după ce verificăm cerințele aplicației și accesul la serverul actual și la cel nou. Costurile de găzduire se discută separat.' },
    ],
  },
];

export const LANDING_BY_SLUG: Record<string, Landing> = Object.fromEntries(LANDINGS.map(l => [l.slug, l]));

export interface Recommendation { service: string; pkg: string; tag: string; reason: string }

/**
 * „Recomandate împreună” (3 per pagină): pachete din alte servicii, fiecare cu motivul recomandării.
 * Numele și prețul vin din datele pachetului; landing-urile există doar în RO.
 */
export const RECOMMENDED: Record<'ro' | 'en', Record<string, Recommendation[]>> = {
  ro: {
    connect: [
      { service: 'ai', pkg: 'customer-assistant', tag: 'Mesaje repetitive', reason: 'Asistentul AI preia cererile și programările clienților.' },
      { service: 'produse', pkg: 'app-web', tag: 'Cereri de la clienți', reason: 'Un portal în care clienții își fac cont și trimit cereri.' },
      { service: 'consultanta', pkg: 'maintenance', tag: 'După primul an', reason: 'Procesul și aplicațiile rămân actualizate lunar.' },
    ],
    ai: [
      { service: 'produse', pkg: 'website', tag: 'Fără site încă', reason: 'Un site de prezentare pe care poți adăuga apoi asistentul AI.' },
      { service: 'produse', pkg: 'app-web', tag: 'Cereri de la clienți', reason: 'Un portal în care clienții își fac cont și trimit cereri.' },
      { service: 'consultanta', pkg: 'security-audit', tag: 'Date ale clienților', reason: 'Verificăm accesul la date înainte de lansare.' },
    ],
    produse: [
      { service: 'consultanta', pkg: 'security-audit', tag: 'Înainte de lansare', reason: 'Verificăm conturile, accesul și datele înainte să intre utilizatorii.' },
      { service: 'ai', pkg: 'integration', tag: 'Plăți și facturi', reason: 'Plata din site emite factura automat, fără muncă manuală.' },
      { service: 'consultanta', pkg: 'maintenance', tag: 'După lansare', reason: 'Aplicația rămâne actualizată și verificată lunar.' },
    ],
    consultanta: [
      { service: 'produse', pkg: 'app-web', tag: 'Aplicație nouă', reason: 'Construim pe etape aplicația stabilită în consultanță.' },
      { service: 'produse', pkg: 'product-mvp', tag: 'Validezi o idee', reason: 'O primă versiune funcțională, pentru utilizatori reali.' },
      { service: 'ai', pkg: 'integration', tag: 'Procese manuale', reason: 'Conectăm aplicațiile pe care le folosești deja.' },
    ],
    'software-custom': [
      { service: 'consultanta', pkg: 'security-audit', tag: 'Înainte de lansare', reason: 'Verificăm conturile, accesul și datele înainte să intre utilizatorii.' },
      { service: 'ai', pkg: 'integration', tag: 'Plăți și facturi', reason: 'Plata din aplicație emite factura automat, fără muncă manuală.' },
      { service: 'consultanta', pkg: 'maintenance', tag: 'După lansare', reason: 'Aplicația rămâne actualizată și verificată lunar.' },
    ],
    'integrari-api': [
      { service: 'ai', pkg: 'customer-assistant', tag: 'Mesaje repetitive', reason: 'Asistentul AI preia cererile și programările clienților.' },
      { service: 'produse', pkg: 'app-web', tag: 'Cereri de la clienți', reason: 'Un portal în care clienții își fac cont și trimit cereri.' },
      { service: 'consultanta', pkg: 'maintenance', tag: 'După integrare', reason: 'Aplicațiile și integrările rămân actualizate lunar.' },
    ],
    'mentenanta-suport': [
      { service: 'produse', pkg: 'website', tag: 'Site învechit', reason: 'Un site nou, pe identitatea ta, gândit pentru mobil.' },
      { service: 'produse', pkg: 'app-web', tag: 'Aplicație nouă', reason: 'Un portal cu conturi, roluri și panou de administrare.' },
      { service: 'ai', pkg: 'integration', tag: 'Procese manuale', reason: 'Conectăm aplicațiile pe care le folosești deja.' },
    ],
  },
  en: {
    connect: [
      { service: 'ai', pkg: 'customer-assistant', tag: 'Repetitive messages', reason: 'The AI assistant handles customer requests and appointments.' },
      { service: 'produse', pkg: 'app-web', tag: 'Customer requests', reason: 'A portal where customers sign up and send requests.' },
      { service: 'consultanta', pkg: 'maintenance', tag: 'After the first year', reason: 'The process and applications stay updated monthly.' },
    ],
    ai: [
      { service: 'produse', pkg: 'website', tag: 'No website yet', reason: 'A company website you can later add the AI assistant to.' },
      { service: 'produse', pkg: 'app-web', tag: 'Customer requests', reason: 'A portal where customers sign up and send requests.' },
      { service: 'consultanta', pkg: 'security-audit', tag: 'Customer data', reason: 'We check data access before launch.' },
    ],
    produse: [
      { service: 'consultanta', pkg: 'security-audit', tag: 'Before launch', reason: 'We check accounts, access and data before users arrive.' },
      { service: 'ai', pkg: 'integration', tag: 'Payments and invoices', reason: 'A payment on your website issues the invoice automatically.' },
      { service: 'consultanta', pkg: 'maintenance', tag: 'After launch', reason: 'The application stays updated and checked monthly.' },
    ],
    consultanta: [
      { service: 'produse', pkg: 'app-web', tag: 'New application', reason: 'We build the application planned in the consultation, in stages.' },
      { service: 'produse', pkg: 'product-mvp', tag: 'Validate an idea', reason: 'A first working version, for real users.' },
      { service: 'ai', pkg: 'integration', tag: 'Manual processes', reason: 'We connect the applications you already use.' },
    ],
  },
};
