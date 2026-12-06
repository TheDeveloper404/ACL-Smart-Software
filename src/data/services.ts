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
    "fact": { "value": "3", "label": "aplicații conectate în pachetul ACL Connect de bază" },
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
        "name": "Integrare între aplicații (API, n8n, Make)",
        "from": "Cere ofertă",
        "duration": "Estimare după verificarea aplicațiilor",
        "model": "Integrări API și automatizări",
        "includes": [
          "Conectăm site-ul la plăți, facturare, CRM, curieri sau furnizori",
          "Folosim n8n, Make sau conectori existenți; scriem cod doar unde lipsește o legătură",
          "Testăm fluxul cap-coadă, inclusiv erorile: plată eșuată, date lipsă"
        ],
        "deliverable": "Un flux care rulează singur. Exemplu: plata Stripe confirmată emite factura în SmartBill și o trimite clientului pe email.",
        "priceNote": "Abonamentele serviciilor externe (n8n, Make, facturare) se discută separat."
      },
      {
        "id": "customer-assistant",
        "name": "Asistent AI pentru cereri și programări",
        "from": "Cere ofertă",
        "duration": "Estimare după definirea fluxului",
        "model": "Asistenți AI",
        "includes": [
          "Asistent pe site sau pe WhatsApp Business, instruit cu informațiile despre serviciile tale",
          "Cere detaliile lipsă și salvează programarea în Google Calendar sau o trimite echipei",
          "Predă conversația unui om în situațiile stabilite"
        ],
        "deliverable": "Un asistent care preia cererea, cere detaliile și face programarea — inclusiv seara și în weekend.",
        "priceNote": "Costurile platformei AI și ale WhatsApp Business se estimează separat."
      },
      {
        "id": "shop-assistant",
        "name": "Asistent AI pentru magazinul online",
        "from": "Cere ofertă",
        "duration": "Estimare după verificarea magazinului",
        "model": "Asistenți AI",
        "includes": [
          "Integrat în WooCommerce, Shopify sau platforma magazinului tău",
          "Recomandă produse din catalog și răspunde despre statusul comenzii",
          "Clientul vede doar datele propriei comenzi; excepțiile ajung la echipă"
        ],
        "deliverable": "Un asistent care ajută cumpărătorul să aleagă produsul potrivit și îi spune unde este comanda.",
        "priceNote": "Abonamentele și consumul AI se discută separat."
      },
      {
        "id": "ai-readiness",
        "name": "Evaluare AI pentru firma ta",
        "from": "€800",
        "duration": "1–2 săptămâni",
        "model": "Evaluare înainte de implementare",
        "includes": [
          "Analizăm 1–2 procese și datele pe care le folosești",
          "Comparăm o soluție cu AI cu una fără AI, cu riscuri și costuri lunare estimate",
          "Recomandare clară: dacă merită și ce construim mai întâi"
        ],
        "deliverable": "Un raport cu procesele potrivite pentru AI, costurile estimate și pașii următori.",
        "priceNote": "De la €800 pentru 1–2 procese. Dacă continui cu implementarea, suma se scade din ofertă."
      }
    ],
    "pricing": {
      "from": "Cere ofertă",
      "duration": "După verificarea aplicațiilor și a fluxului",
      "model": "Implementare cu scop stabilit"
    },
    "timeline": "Stabilită după definirea fluxului",
    "faq": [
      {
        "q": "Ce primesc în plus față de un abonament AI sau un MCP?",
        "a": "Instrumentele pot acoperi deja o parte sau tot fluxul. Verificăm întâi această variantă. Serviciul nostru acoperă alegerea și configurarea soluției, conectarea la aplicațiile tale, adaptările necesare și testarea fluxului complet. Dacă instrumentul existent îți rezolvă cerința fără implementare, îți spunem."
      },
      {
        "q": "Aveți nevoie de AI pentru orice integrare?",
        "a": "Nu. Transferul datelor și pașii cu reguli stabilite pot funcționa prin API și automatizări. Folosim AI pentru interpretarea solicitărilor și conversațiile cu clienții, unde este util."
      },
      {
        "q": "Construiți totul de la zero?",
        "a": "Folosim platforme și conectori existenți când acoperă cerința. Dezvoltarea personalizată este pentru legăturile sau comportamentul care lipsesc, după verificarea alternativelor."
      },
      {
        "q": "Puteți conecta orice aplicație?",
        "a": "Depinde de accesul oferit de fiecare aplicație și de acțiunile disponibile. Verificăm API-urile, conectorii și permisiunile înainte să confirmăm ce putem livra."
      },
      {
        "q": "Ce costuri rămân după implementare?",
        "a": "Platforma asistentului, consumul AI, WhatsApp, găzduirea sau alte servicii pot avea costuri recurente. Le identificăm în ofertă. Eventualul suport ulterior se stabilește separat."
      }
    ],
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
        "from": "€1.200",
        "duration": "2–3 săptămâni",
        "model": "Pagini și conținut agreate",
        "includes": [
          "Design pe identitatea ta, gândit întâi pentru mobil",
          "Formular de contact și SEO tehnic",
          "Lansare pe domeniul tău, cu acces la cod"
        ],
        "deliverable": "Un site public care prezintă clar ce faci și cum poți fi contactat.",
        "priceNote": "De la €1.200 pentru un site de prezentare cu paginile agreate. Funcțiile de magazin, portal sau aplicație se estimează separat."
      },
      {
        "id": "online-store",
        "name": "Magazin online",
        "from": "Cere ofertă",
        "duration": "Estimare după stabilirea catalogului și a plăților",
        "model": "Vânzare online, cu plăți și livrare",
        "includes": [
          "Catalog de produse, coș și comandă, gândite pentru mobil",
          "Plată online cu cardul, conectată la facturare și curier",
          "Panou pentru produse, stocuri și comenzi"
        ],
        "deliverable": "Un magazin online în care clienții aleg produsele, plătesc cu cardul și primesc comanda, iar tu o gestionezi dintr-un singur panou.",
        "priceNote": "Prețul depinde de numărul de produse, de metodele de plată și de aplicațiile conectate (facturare, curier). Comisioanele procesatorului de plăți se plătesc separat."
      },
      {
        "id": "app-web",
        "name": "Aplicație web sau portal",
        "from": "€3.500",
        "duration": "5–8 săptămâni",
        "model": "Fluxuri și funcții agreate",
        "includes": [
          "Conturi și roluri pentru utilizatori",
          "Instrumentele pentru fluxurile principale și integrările din ofertă",
          "Teste, lansare și instrucțiuni de administrare"
        ],
        "deliverable": "O aplicație sau un portal pentru clienți, echipă, studenți ori profesori.",
        "priceNote": "De la €3.500 pentru fluxurile principale și rolurile agreate. Extinderile și integrările suplimentare intră într-o ofertă separată."
      },
      {
        "id": "mvp-saas",
        "name": "Produs SaaS",
        "from": "€4.500",
        "duration": "6–10 săptămâni",
        "model": "Prima versiune cu scop agreat",
        "includes": [
          "Conturi, cu datele fiecărui client separate",
          "Abonamente și plăți online",
          "Panou de administrare, teste și lansare"
        ],
        "deliverable": "O primă versiune a produsului tău SaaS, pregătită pentru a fi folosită de clienți.",
        "priceNote": "De la €4.500 pentru prima versiune SaaS cu funcțiile esențiale agreate. Extinderea produsului după validare se estimează separat."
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
      "from": "€1.200",
      "duration": "Site: 2–3 săptămâni; portal sau SaaS: 5–10",
      "model": "Proiect cu scop agreat"
    },
    "timeline": "2–10 săptămâni, orientativ",
    "faq": [
      {
        "q": "Care este diferența dintre site și portal?",
        "a": "Un site prezintă informații publice. Un portal oferă utilizatorilor conturi și acces la funcții sau materiale, în funcție de rol."
      },
      {
        "q": "Codul rămâne al meu?",
        "a": "Da. Predăm codul proiectului și accesul la resursele agreate, împreună cu documentația necesară."
      },
      {
        "q": "Pot vedea produsul înainte de lansare?",
        "a": "Da. Îți prezentăm versiuni de lucru pe parcurs, pentru a putea verifica fluxurile și a da feedback."
      },
      {
        "q": "Ce înseamnă prețul de pornire?",
        "a": "Este un reper pentru un proiect cu scop delimitat. Oferta finală depinde de funcții, conținut, integrări și cerințe. Găzduirea și alte costuri recurente sunt discutate separat."
      },
      {
        "q": "Cum diferă un MVP de un produs SaaS?",
        "a": "MVP-ul este prima versiune cu care testezi o idee și fluxul principal. Un SaaS include și elementele necesare unui produs oferit prin abonament, precum gestionarea conturilor și a plăților. Stabilim funcțiile pentru fiecare proiect."
      }
    ],
    "seo": {
      "title": "Realizare site de prezentare, portal și aplicație SaaS",
      "description": "Site de prezentare de la €1.200, aplicație web sau portal de la €3.500, produs SaaS de la €4.500. Demo la aproximativ două săptămâni, codul îți rămâne."
    }
  },
  {
    "slug": "consultanta",
    "title": "Consultanță, audit și mentenanță",
    "need": "Ai deja o aplicație",
    "feature": "security-audit",
    "problems": [
      { "pkg": "security-audit", "before": "Lansezi o aplicație și nu știi dacă datele clienților sunt protejate.", "after": "Un raport cu problemele găsite, dovezi pentru fiecare și ordinea în care merită reparate." },
      { "pkg": "maintenance", "before": "Aplicația livrată nu mai are pe nimeni care s-o actualizeze și s-o repare.", "after": "Actualizări și verificări periodice, iar erorile se remediază în limita pachetului." },
      { "pkg": "modernization", "before": "Aplicația rulează pe tehnologie veche, iar orice schimbare durează și poate strica ceva.", "after": "Un plan pe etape: ce modernizăm întâi, cu teste și variantă de revenire." },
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
        "from": "€1.500",
        "duration": "1 zi–1 săptămână",
        "model": "Perimetru autorizat și agreat",
        "includes": [
          "Verificări pe perimetrul agreat, după OWASP ASVS și Top 10",
          "Review de cod: autorizare, validare, secrete și dependențe — inclusiv aplicații generate cu AI",
          "Dovezi pentru fiecare problemă găsită",
          "Raport cu impact și ordinea de remediere"
        ],
        "deliverable": "Un raport de audit cu probleme documentate și recomandări de remediere.",
        "priceNote": "De la €1.500 pentru perimetrul agreat și raportul de audit. Remedierea problemelor este ofertată separat."
      },
      {
        "id": "maintenance",
        "name": "Mentenanță pentru aplicația ta",
        "from": "€500 / lună",
        "duration": "Colaborare lunară",
        "model": "Intervenții și disponibilitate agreate",
        "includes": [
          "Actualizări și verificări periodice",
          "Remedierea erorilor în limita pachetului",
          "Suport la utilizare și raportarea progresului"
        ],
        "deliverable": "Un plan de mentenanță cu activități și condiții clare.",
        "priceNote": "De la €500 pe lună. Activitățile, timpul alocat și disponibilitatea se stabilesc în ofertă; nu include intervenții nelimitate."
      },
      {
        "id": "modernization",
        "name": "Evaluare pentru modernizarea aplicației",
        "from": "€1.500",
        "duration": "1–2 săptămâni",
        "model": "Evaluare înainte de migrare",
        "includes": [
          "Analizăm codul, dependențele, baza de date și infrastructura",
          "Riscuri ordonate după impact: ce e învechit și ce se poate rupe",
          "Plan de modernizare pe etape, cu teste și variantă de revenire"
        ],
        "deliverable": "Un plan de modernizare pe etape, cu riscuri și estimări pentru fiecare etapă.",
        "priceNote": "De la €1.500 pentru evaluare. Migrarea se ofertează separat, după evaluare."
      },
      {
        "id": "project-consultation",
        "name": "Consultanță pentru proiectul tău",
        "from": "Cere ofertă",
        "duration": "Sesiuni și livrabile agreate",
        "model": "Planificare sau evaluarea unui produs existent",
        "includes": [
          "Obiective, utilizatori și buget",
          "Analiza ideii sau a aplicației existente",
          "Plan de implementare pe etape, cu priorități"
        ],
        "deliverable": "O recomandare clară și un plan pentru ce merită construit sau îmbunătățit.",
        "priceNote": "Prețul depinde de analiza necesară, numărul de sesiuni și livrabilele agreate."
      }
    ],
    "pricing": {
      "from": "€1.500",
      "duration": "Auditul este estimat după definirea perimetrului",
      "model": "Audit fix; mentenanță lunară opțională"
    },
    "timeline": "Audit: 1 zi–1 săptămână, orientativ",
    "faq": [
      {
        "q": "Auditul garantează că nu mai există vulnerabilități?",
        "a": "Nu. Raportul descrie verificările și problemele identificate în perimetrul și intervalul agreat. Nu este o garanție că aplicația nu are alte vulnerabilități."
      },
      {
        "q": "Aveți nevoie de acord pentru testare?",
        "a": "Da. Verificăm doar sistemele pentru care există autorizare și un perimetru stabilit înainte de începere."
      },
      {
        "q": "Remedierea este inclusă în audit?",
        "a": "Auditul livrează raportul și recomandările. Eventualele remedieri se stabilesc separat, pe baza problemelor identificate."
      },
      {
        "q": "Ce include mentenanța?",
        "a": "Activitățile, timpul alocat și disponibilitatea sunt definite în oferta și contractul proiectului, în funcție de aplicație."
      }
    ],
    "seo": {
      "title": "Audit de securitate web, mentenanță și consultanță IT",
      "description": "Audit de securitate web și API după OWASP de la €1.500, mentenanță lunară de la €500 și consultanță pentru proiecte noi sau aplicații existente."
    }
  }
];
