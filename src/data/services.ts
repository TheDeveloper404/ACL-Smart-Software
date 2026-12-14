import type { Service } from '@/types';

// Slug-urile istorice rămân stabile pentru paginile deja indexate.
export const SERVICES: Service[] = [
  {
    "slug": "ai",
    "title": "Integrări API și asistenți AI",
    "need": "Vrei mai puțină muncă manuală",
    "feature": "integration",
    "problems": [
      { "pkg": "integration", "before": "Copiezi aceleași date dintr-o aplicație în alta: plata în facturare, comanda la curier.", "after": "Aplicațiile se conectează între ele, iar datele circulă singure. Tu doar verifici." },
      { "pkg": "customer-assistant", "before": "Cererile venite seara și în weekend rămân fără răspuns.", "after": "Asistentul răspunde, cere detaliile lipsă și salvează programarea în calendar." },
      { "pkg": "shop-assistant", "before": "Clienții magazinului întreabă mereu unde e comanda sau ce produs li se potrivește.", "after": "Asistentul recomandă produse din catalog și arată fiecărui client doar statusul comenzii lui." },
      { "pkg": "ai-readiness", "before": "Ai auzit de AI, dar nu știi dacă merită pentru firma ta.", "after": "Primești o recomandare clară: unde ajută AI, cât costă lunar și ce construim mai întâi." }
    ],
    "fact": { "value": "3", "label": "aplicații conectate în pachetul Smart Connect de bază" },
    "short": "Legăm aplicațiile pe care le folosești deja — plăți, facturare, calendar, CRM, magazin — și punem un asistent AI să preia cererile clienților.",
    "tags": [
      "Integrări API",
      "Automatizări",
      "Asistenți AI"
    ],
    "tagline": "Aplicații conectate. Cereri preluate. Mai puțină muncă repetitivă.",
    "longDesc": "Conectăm site-ul la Stripe, SmartBill, WhatsApp, Google Calendar sau CRM-ul tău, prin API sau prin platforme ca n8n și Make. Unde ajută, adăugăm un asistent AI care răspunde clienților și duce cererea până la capăt.",
    "packages": [
      {
        "id": "integration",
        "name": "Automatizare între aplicații",
        "from": "1.899 lei",
        "duration": "Estimare după verificarea aplicațiilor",
        "model": "Integrări API și automatizări",
        "includes": [
          "Conectăm site-ul la plăți, facturare, CRM, curieri sau furnizori",
          "Folosim n8n, Make sau conectori existenți; scriem cod doar unde lipsește o legătură",
          "Testăm fluxul cap-coadă, inclusiv erorile: plată eșuată, date lipsă"
        ],
        "deliverable": "Un flux care rulează singur. Exemplu: plata Stripe confirmată emite factura în SmartBill și o trimite clientului pe email.",
        "priceNote": "De la 1.899 lei pentru perimetrul agreat. Abonamentele serviciilor externe (n8n, Make, facturare) se discută separat."
      },
      {
        "id": "customer-assistant",
        "name": "Asistent AI pe WhatsApp și site",
        "from": "3.499 lei",
        "duration": "Estimare după definirea fluxului",
        "model": "Asistenți AI",
        "includes": [
          "Asistent pe site sau pe WhatsApp Business, instruit cu informațiile despre serviciile tale",
          "Cere detaliile lipsă și salvează programarea în Google Calendar sau o trimite echipei",
          "Predă conversația unui om în situațiile stabilite"
        ],
        "deliverable": "Un asistent care preia cererea, cere detaliile și face programarea — inclusiv seara și în weekend.",
        "priceNote": "De la 3.499 lei pentru fluxul agreat. Costurile platformei AI și ale WhatsApp Business se estimează separat."
      },
      {
        "id": "shop-assistant",
        "name": "Asistent AI pentru magazinul online",
        "from": "3.999 lei",
        "duration": "Estimare după verificarea magazinului",
        "model": "Asistenți AI",
        "includes": [
          "Integrat în WooCommerce, Shopify sau platforma magazinului tău",
          "Recomandă produse din catalog și răspunde despre statusul comenzii",
          "Clientul vede doar datele propriei comenzi; excepțiile ajung la echipă"
        ],
        "deliverable": "Un asistent care ajută cumpărătorul să aleagă produsul potrivit și îi spune unde este comanda.",
        "priceNote": "De la 3.999 lei pentru magazinul și funcțiile agreate. Abonamentele și consumul AI se discută separat."
      },
      {
        "id": "ai-readiness",
        "name": "Evaluare AI pentru firma ta",
        "from": "2.499 lei",
        "duration": "1–2 săptămâni",
        "model": "Evaluare înainte de implementare",
        "includes": [
          "Analizăm 1–2 procese și datele pe care le folosești",
          "Comparăm o soluție cu AI cu una fără AI, cu riscuri și costuri lunare estimate",
          "Recomandare clară: dacă merită și ce construim mai întâi"
        ],
        "deliverable": "Un raport cu procesele potrivite pentru AI, costurile estimate și pașii următori.",
        "priceNote": "De la 2.499 lei pentru 1–2 procese. Dacă continui cu implementarea, suma se scade din ofertă."
      }
    ],
    "pricing": {
      "from": "1.899 lei",
      "duration": "După verificarea aplicațiilor și a fluxului",
      "model": "Implementare cu scop stabilit"
    },
    "timeline": "Stabilită după definirea fluxului",
    "seo": {
      "title": "Asistenți AI și integrări API pentru firme",
      "description": "Asistenți AI pentru cereri, programări și magazine online, conectați la aplicațiile pe care le folosești deja: plăți, facturare, calendar, CRM."
    }
  },
  {
    "slug": "produse",
    "title": "Site-uri, portaluri și SaaS",
    "need": "Construiești ceva nou",
    "feature": "app-web",
    "problems": [
      { "pkg": "website", "before": "Clienții te caută online și nu găsesc nimic clar despre firma ta.", "after": "Un site rapid, gândit pentru mobil, cu serviciile tale și o cale simplă de contact." },
      { "pkg": "online-store", "before": "Vinzi prin mesaje și telefon, iar comenzile se pierd.", "after": "Clienții aleg, plătesc cu cardul și primesc comanda; tu vezi toate comenzile într-un panou." },
      { "pkg": "app-web", "before": "Lucrezi în Excel și pe email, iar datele sunt împrăștiate.", "after": "Un portal cu conturi pe roluri, unde cererile și documentele stau într-un singur loc." },
      { "pkg": "mvp-saas", "before": "Vrei să vinzi software prin abonament, dar nu ai încă produsul.", "after": "Un produs SaaS cu conturi separate pentru clienți și plăți online prin abonament." },
      { "pkg": "product-mvp", "before": "Ai o idee, dar nu știi dacă oamenii o vor folosi.", "after": "O primă versiune cu fluxul esențial, testată cu utilizatori reali înainte să investești mai mult." }
    ],
    "fact": { "value": "1 an", "label": "de suport gratuit după lansare, pentru produsul livrat" },
    "short": "De la un site de prezentare la un portal pentru utilizatori sau un produs vândut prin abonament.",
    "tags": [
      "Website-uri",
      "Portaluri",
      "Produse SaaS"
    ],
    "tagline": "Un produs construit pentru ce au nevoie oamenii să facă.",
    "longDesc": "Construim în etape, cu demo la aproximativ două săptămâni, ca să vezi produsul pe parcurs. La predare primești codul și instrucțiunile de administrare.",
    "packages": [
      {
        "id": "website",
        "name": "Site de prezentare",
        "from": "2.199 lei",
        "duration": "2–3 săptămâni",
        "model": "Pagini și conținut agreate",
        "includes": [
          "Design pe identitatea ta, gândit întâi pentru mobil",
          "Formular de contact și SEO tehnic",
          "Lansare pe domeniul tău, cu acces la cod"
        ],
        "deliverable": "Un site public care prezintă clar ce faci și cum poți fi contactat.",
        "priceNote": "De la 2.199 lei pentru un site de prezentare cu paginile agreate. Funcțiile de magazin, portal sau aplicație se estimează separat."
      },
      {
        "id": "online-store",
        "name": "Magazin online",
        "from": "3.499 lei",
        "duration": "Estimare după stabilirea catalogului și a plăților",
        "model": "Vânzare online, cu plăți și livrare",
        "includes": [
          "Catalog de produse, coș și comandă, gândite pentru mobil",
          "Plată online cu cardul, conectată la facturare și curier",
          "Panou pentru produse, stocuri și comenzi"
        ],
        "deliverable": "Un magazin online în care clienții aleg produsele, plătesc cu cardul și primesc comanda, iar tu o gestionezi dintr-un singur panou.",
        "priceNote": "De la 3.499 lei pentru catalogul, metodele de plată și aplicațiile conectate agreate (facturare, curier). Comisioanele procesatorului de plăți se plătesc separat."
      },
      {
        "id": "app-web",
        "name": "Aplicație web sau portal",
        "from": "13.999 lei",
        "duration": "5–8 săptămâni",
        "model": "Fluxuri și funcții agreate",
        "includes": [
          "Conturi și roluri pentru utilizatori",
          "Instrumentele pentru fluxurile principale și integrările din ofertă",
          "Teste, lansare și instrucțiuni de administrare"
        ],
        "deliverable": "O aplicație sau un portal pentru clienți, echipă, studenți ori profesori.",
        "priceNote": "De la 13.999 lei pentru fluxurile principale și rolurile agreate. Extinderile și integrările suplimentare intră într-o ofertă separată."
      },
      {
        "id": "mvp-saas",
        "name": "Produs SaaS",
        "from": "14.999 lei",
        "duration": "6–10 săptămâni",
        "model": "Prima versiune cu scop agreat",
        "includes": [
          "Conturi, cu datele fiecărui client separate",
          "Abonamente și plăți online",
          "Panou de administrare, teste și lansare"
        ],
        "deliverable": "O primă versiune a produsului tău SaaS, pregătită pentru a fi folosită de clienți.",
        "priceNote": "De la 14.999 lei pentru prima versiune SaaS cu funcțiile esențiale agreate. Extinderea produsului după validare se estimează separat."
      },
      {
        "id": "product-mvp",
        "name": "MVP pentru ideea ta",
        "from": "Cere ofertă",
        "duration": "Estimare după definirea primei versiuni",
        "model": "Funcțiile esențiale pentru validare",
        "includes": [
          "Definim utilizatorii și problema de rezolvat",
          "Construim doar fluxul principal",
          "Lansare pentru primii utilizatori și planul versiunii următoare"
        ],
        "deliverable": "O primă versiune funcțională prin care poți testa ideea cu utilizatori, înainte să extinzi produsul.",
        "priceNote": "Prima versiune poate însemna lucruri diferite. Stabilim fluxul esențial înainte de a fixa bugetul."
      }
    ],
    "pricing": {
      "from": "2.199 lei",
      "duration": "Site: 2–3 săptămâni; portal sau SaaS: 5–10",
      "model": "Proiect cu scop agreat"
    },
    "timeline": "2–10 săptămâni, orientativ",
    "seo": {
      "title": "Realizare site de prezentare, portal și aplicație SaaS",
      "description": "Site de prezentare de la 2.199 lei, aplicație web sau portal de la 13.999 lei, produs SaaS de la 14.999 lei. Demo cam la două săptămâni, codul îți rămâne."
    }
  },
  {
    "slug": "consultanta",
    "title": "Consultanță, audit și mentenanță",
    "need": "Ai deja o aplicație",
    "feature": "security-audit",
    "problems": [
      { "pkg": "security-audit", "before": "Lansezi o aplicație și nu știi dacă datele clienților sunt protejate.", "after": "Un raport cu problemele găsite, dovezi pentru fiecare și ordinea în care merită reparate." },
      { "pkg": "ai-app-review", "before": "Ți-ai făcut aplicația singur, cu AI, și nu știi dacă e sigură pentru clienți.", "after": "O listă cu problemele găsite, ordonate după gravitate, și ce să repari mai întâi." },
      { "pkg": "maintenance", "before": "Aplicația livrată nu mai are pe nimeni care s-o actualizeze și s-o repare.", "after": "Actualizări și verificări periodice, iar erorile se remediază în limita pachetului." },
      { "pkg": "modernization", "before": "Aplicația rulează pe tehnologie veche, iar orice schimbare durează și poate strica ceva.", "after": "Un plan pe etape: ce modernizăm întâi, cu teste și variantă de revenire." },
      { "pkg": "data-migration", "before": "Schimbi aplicația, dar datele sunt în Excel-uri și într-un sistem vechi, iar mutarea lor de mână durează și produce erori.", "after": "Datele ajung curate în sistemul nou, verificate, cu o variantă de revenire." },
      { "pkg": "project-consultation", "before": "Vrei să construiești ceva, dar nu știi de unde să începi.", "after": "Un plan clar: ce merită construit, în ce ordine și cu ce buget." }
    ],
    "fact": { "value": "OWASP", "label": "ASVS și Top 10 — standardele după care facem auditul" },
    "short": "Definim pașii unui proiect nou, verificăm o aplicație existentă și oferim suport după lansare.",
    "tags": [
      "Planificare de proiect",
      "Audit web și API",
      "Suport după lansare"
    ],
    "tagline": "Înțelegi ce trebuie verificat și ce merită reparat întâi.",
    "longDesc": "Verificăm securitatea aplicației după OWASP, o întreținem după lansare sau te ajutăm să planifici ce construiești.",
    "packages": [
      {
        "id": "security-audit",
        "name": "Audit de securitate și review de cod",
        "from": "3.999 lei",
        "duration": "1 zi–1 săptămână",
        "model": "Perimetru autorizat și agreat",
        "includes": [
          "Verificări pe perimetrul agreat, după OWASP ASVS și Top 10",
          "Review de cod: autorizare, validare, secrete și dependențe — inclusiv aplicații generate cu AI",
          "Dovezi pentru fiecare problemă găsită",
          "Raport cu impact și ordinea de remediere"
        ],
        "deliverable": "Un raport de audit cu probleme documentate și recomandări de remediere.",
        "priceNote": "De la 3.999 lei pentru perimetrul agreat și raportul de audit. Remedierea problemelor este ofertată separat."
      },
      {
        "id": "ai-app-review",
        "name": "Verificare aplicație făcută cu AI",
        "from": "999 lei",
        "duration": "2–3 zile lucrătoare",
        "model": "Verificare fixă, fără acces la producție",
        "includes": [
          "Chei și parole lăsate în cod sau vizibile în browser",
          "Reguli de acces la baza de date: un client poate vedea datele altui client?",
          "Conturi și roluri: cine are voie să vadă și să modifice ce",
          "Plăți și date personale (GDPR)",
          "Backup: ce se întâmplă dacă aplicația pică sau se șterg date",
          "Costuri lunare care cresc odată cu utilizatorii: consum AI și găzduire"
        ],
        "deliverable": "O listă cu problemele găsite, ordonate după gravitate, și ce recomandăm să repari mai întâi.",
        "priceNote": "De la 999 lei pentru verificarea aplicației. Remedierea se ofertează separat; dacă alegi apoi auditul complet sau remedierea, suma se scade din ofertă."
      },
      {
        "id": "maintenance",
        "name": "Mentenanță pentru aplicația ta",
        "from": "1.499 lei / lună",
        "duration": "Colaborare lunară",
        "model": "Intervenții și disponibilitate agreate",
        "includes": [
          "Actualizări și verificări periodice",
          "Remedierea erorilor în limita pachetului",
          "Suport la utilizare și raportarea progresului"
        ],
        "deliverable": "Un plan de mentenanță cu activități și condiții clare.",
        "priceNote": "De la 1.499 lei pe lună. Activitățile, timpul alocat și disponibilitatea se stabilesc în ofertă; nu include intervenții nelimitate."
      },
      {
        "id": "modernization",
        "name": "Evaluare pentru modernizarea aplicației",
        "from": "2.999 lei",
        "duration": "1–2 săptămâni",
        "model": "Evaluare înainte de migrare",
        "includes": [
          "Analizăm codul, dependențele, baza de date și infrastructura",
          "Riscuri ordonate după impact: ce e învechit și ce se poate rupe",
          "Plan de modernizare pe etape, cu teste și variantă de revenire"
        ],
        "deliverable": "Un plan de modernizare pe etape, cu riscuri și estimări pentru fiecare etapă.",
        "priceNote": "De la 2.999 lei pentru evaluare. Migrarea se ofertează separat, după evaluare."
      },
      {
        "id": "data-migration",
        "name": "Migrare de date",
        "from": "2.499 lei",
        "duration": "Estimare după analiza datelor",
        "model": "Mutare verificată, cu variantă de revenire",
        "includes": [
          "Analiza datelor existente: Excel, aplicația veche sau altă platformă",
          "Curățarea dublurilor și a datelor incomplete, după reguli agreate",
          "O migrare de test, verificată împreună cu tine",
          "Migrarea completă, cu verificare și variantă de revenire"
        ],
        "deliverable": "Datele tale mutate în sistemul nou și verificate, plus un raport cu ce s-a mutat.",
        "priceNote": "De la 2.499 lei pentru sursele și volumul de date agreate. Prețul final depinde de cât de curate sunt datele."
      },
      {
        "id": "project-consultation",
        "name": "Consultanță pentru proiectul tău",
        "from": "249 lei / oră",
        "duration": "Sesiuni și livrabile agreate",
        "model": "Planificare sau evaluarea unui produs existent",
        "includes": [
          "Obiective, utilizatori și buget",
          "Analiza ideii sau a aplicației existente",
          "Plan de implementare pe etape, cu priorități"
        ],
        "deliverable": "O recomandare clară și un plan pentru ce merită construit sau îmbunătățit.",
        "priceNote": "De la 249 lei pe oră. Numărul de ore și livrabilele se stabilesc împreună."
      }
    ],
    "pricing": {
      "from": "3.999 lei",
      "duration": "Auditul este estimat după definirea perimetrului",
      "model": "Audit fix; mentenanță lunară opțională"
    },
    "timeline": "Audit: 1 zi–1 săptămână, orientativ",
    "seo": {
      "title": "Audit de securitate web, mentenanță și consultanță IT",
      "description": "Audit de securitate web și API după OWASP de la 3.999 lei, mentenanță lunară de la 1.499 lei și consultanță pentru proiecte noi sau aplicații existente."
    }
  }
];
