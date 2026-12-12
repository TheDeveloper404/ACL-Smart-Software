export interface LegalDocument { title: string; sub: string; sections: { title: string; text: string }[]; }
export const LEGAL: Record<'ro' | 'en', Record<'privacy' | 'terms' | 'cookies', LegalDocument>> = {
  "ro": {
    "privacy": {
      "title": "Politică de confidențialitate",
      "sub": "Cum colectăm, folosim și protejăm datele tale personale.",
      "sections": [
        {
          "title": "1. Cine suntem",
          "text": "ACL Smart Software SRL, cu sediul în Str. Horea 2, Petroșani, Hunedoara, CUI 51219715, J2025007081009 — denumit în continuare „ACL”, „noi” sau „compania”. Ne poți contacta la office@acl-smartsoftware.ro."
        },
        {
          "title": "2. Ce date prelucrăm",
          "text": "Prin formularul de contact: nume, adresă de email și descrierea proiectului (obligatorii), denumirea companiei și bugetul estimat (opționale). Când ne scrii pe email, ne suni sau ne contactezi pe WhatsApp: datele pe care alegi să ni le transmiți. La fiecare accesare a site-ului, furnizorii de găzduire și livrare (Vercel și Cloudflare) prelucrează date tehnice — adresa IP, data și ora, pagina cerută și informații despre browser, inclusiv semnalele analizate de scriptul Cloudflare de detecție a roboților — necesare pentru afișarea paginilor și pentru securitate. Numai cu acordul tău: statistici de utilizare și de performanță, descrise în Politica Cookies. Nu solicităm date sensibile sau date ale minorilor."
        },
        {
          "title": "3. Scopuri și temei juridic",
          "text": "Răspunsul la solicitarea ta și pregătirea unei oferte: demersuri făcute la cererea ta înainte de încheierea unui contract (art. 6 alin. (1) lit. b) GDPR) sau, pentru alte întrebări, interesul nostru legitim de a răspunde mesajelor primite (art. 6 alin. (1) lit. f) GDPR). Livrarea și securitatea site-ului, inclusiv limitarea numărului de mesaje trimise prin formular de la aceeași adresă IP: interesul legitim de a funcționa în siguranță și de a preveni abuzurile (art. 6 alin. (1) lit. f) GDPR). Statistici de utilizare și de performanță: consimțământul tău (art. 6 alin. (1) lit. a) GDPR și art. 4 alin. (5) din Legea nr. 506/2004). Executarea contractelor și obligațiile legale financiar-contabile: art. 6 alin. (1) lit. b) și c) GDPR. Nu folosim datele pentru marketing automat fără acordul tău explicit."
        },
        {
          "title": "4. Cine primește datele",
          "text": "Folosim furnizori care prelucrează datele în numele nostru: Vercel Inc. (găzduirea site-ului, rularea formularului de contact și, cu acordul tău, statisticile), Cloudflare Inc. (DNS, livrarea paginilor și protecție împotriva abuzurilor), Resend (transmiterea mesajelor din formular către căsuța noastră de email) și Zoho (găzduirea căsuței office@acl-smartsoftware.ro, într-un centru de date din Uniunea Europeană). Alertele tehnice interne despre erorile formularului nu conțin datele tale. Dacă folosești butonul WhatsApp, conversația are loc în aplicația WhatsApp, potrivit politicii acesteia."
        },
        {
          "title": "5. Transferuri în afara SEE",
          "text": "Vercel, Cloudflare și Resend sunt furnizori din Statele Unite. Formularul de contact rulează în prezent pe infrastructura Vercel din estul SUA, așa că datele trimise prin formular ajung în afara Spațiului Economic European. Pentru informații despre garanțiile aplicate acestor transferuri (art. 44–46 GDPR), ne poți scrie la office@acl-smartsoftware.ro."
        },
        {
          "title": "6. Cât timp păstrăm datele",
          "text": "Mesajele primite prin formular sau pe email: maximum 24 de luni de la ultima comunicare, apoi sunt șterse, cu excepția celor care devin parte dintr-un contract. Documentele contractuale și financiar-contabile: pe durata impusă de legislația financiar-contabilă și fiscală aplicabilă. Pentru limitarea mesajelor, adresa IP este ținută doar în memoria temporară a serverului, fără a fi salvată într-o bază de date. Alegerea privind cookie-urile este păstrată în browserul tău și este valabilă 12 luni."
        },
        {
          "title": "7. Drepturile tale",
          "text": "Ai dreptul de acces, rectificare, ștergere, restricționare, portabilitate și dreptul de a te opune prelucrărilor bazate pe interesul legitim. Îți poți retrage oricând consimțământul din „Setări cookies”, în subsolul oricărei pagini, fără a afecta prelucrarea făcută înainte de retragere. Pentru solicitări, scrie-ne la office@acl-smartsoftware.ro; răspundem în cel mult o lună. Ai și dreptul de a depune plângere la ANSPDCP, pe dataprotection.ro."
        },
        {
          "title": "8. Date obligatorii și decizii automate",
          "text": "Numele, emailul și descrierea proiectului sunt necesare pentru a-ți putea răspunde; fără ele nu putem procesa solicitarea. Compania și bugetul sunt opționale. Nu luăm decizii bazate exclusiv pe prelucrare automată și nu creăm profiluri."
        },
        {
          "title": "9. Preferințe și măsurarea utilizării",
          "text": "Site-ul reține preferința de limbă, setările de accesibilitate și alegerea ta privind cookie-urile. Vercel Web Analytics și Speed Insights pornesc numai cu acordul tău. Detalii în Politica Cookies."
        },
        {
          "title": "10. Asistentul AI",
          "text": "Pe site poți folosi un asistent AI care răspunde la întrebări despre serviciile noastre, pe baza informațiilor publicate pe site. Mesajele pe care le scrii sunt transmise prin Vercel către OpenRouter Inc. (SUA), care le trimite furnizorului modelului AI pentru generarea răspunsului. Temeiul este interesul nostru legitim de a răspunde întrebărilor vizitatorilor sau demersurile făcute la cererea ta înainte de un contract (art. 6 alin. (1) lit. f) și b) GDPR). Conversația rămâne în browserul tău, în stocarea filei (Session Storage), cât timp fila este deschisă: o regăsești dacă reîncarci pagina sau treci pe altă pagină a site-ului și dispare când închizi fila. Ca să putem răspunde cererilor și să îmbunătățim răspunsurile asistentului, fiecare întrebare și răspunsul primit ajung, cu adresele de email și numerele de telefon mascate automat, într-un canal privat de Slack (Slack Technologies, LLC, SUA), unde le citește doar ACL Smart Software. Le păstrăm 90 de zile, apoi sunt șterse automat. Temeiul este același interes legitim. Pentru limitarea abuzurilor, adresa IP este ținută doar în memoria temporară a serverului. Te rugăm să nu scrii date personale în conversație. Răspunsurile sunt generate automat, pot conține erori și nu reprezintă o ofertă. Pentru a deosebi vizitatorii reali de programele automate, cât timp asistentul este activ, paginile site-ului încarcă scriptul Vercel BotID, care verifică semnale tehnice ale browserului la trimiterea unui mesaj către asistent. Temeiul este interesul nostru legitim de a preveni abuzurile (art. 6 alin. (1) lit. f) GDPR)."
        },
        {
          "title": "11. Modificări",
          "text": "Această politică poate fi actualizată. Versiunea 2026-11-24, ultima actualizare: 12 decembrie 2026."
        }
      ]
    },
    "terms": {
      "title": "Termeni și condiții",
      "sub": "Termenii de utilizare a site-ului ACL Smart Software.",
      "sections": [
        {
          "title": "1. Acceptarea termenilor",
          "text": "Prin accesarea site-ului acl-smartsoftware.ro accepți acești Termeni și Condiții. Dacă nu ești de acord, te rugăm să nu folosești site-ul."
        },
        {
          "title": "2. Proprietatea intelectuală",
          "text": "Conținutul acestui site — texte, design, cod și grafice — aparține ACL Smart Software SRL și este protejat de legislația privind drepturile de autor. Reproducerea fără acord scris este interzisă."
        },
        {
          "title": "3. Limitarea răspunderii",
          "text": "Site-ul este furnizat „ca atare”. ACL Smart Software nu garantează disponibilitatea neîntreruptă și nu răspunde pentru daune indirecte rezultate din utilizarea site-ului."
        },
        {
          "title": "4. Link-uri externe",
          "text": "Site-ul poate conține link-uri către site-uri terțe. ACL Smart Software nu răspunde pentru conținutul acestora și nu controlează politicile lor de confidențialitate."
        },
        {
          "title": "5. Contracte de prestări servicii",
          "text": "Relația comercială dintre ACL Smart Software și clienți este guvernată de contractele individuale semnate de ambele părți, nu de acești Termeni de utilizare a site-ului."
        },
        {
          "title": "6. Legea aplicabilă",
          "text": "Acești Termeni sunt guvernați de legislația română. Eventualele litigii se vor soluționa pe cale amiabilă sau, în lipsa unui acord, de instanțele competente din România."
        },
        {
          "title": "7. Contact",
          "text": "Pentru întrebări referitoare la acești termeni, ne poți scrie la office@acl-smartsoftware.ro."
        },
        {
          "title": "8. Modificări",
          "text": "ACL Smart Software își rezervă dreptul de a modifica acești termeni. Ultima revizuire: octombrie 2026."
        }
      ]
    },
    "cookies": {
      "title": "Politică Cookies",
      "sub": "Ce păstrăm în browser, ce pornește doar cu acordul tău și cum îți schimbi alegerea.",
      "sections": [
        {
          "title": "Ce sunt cookie-urile și tehnologiile similare",
          "text": "Cookie-urile sunt fișiere text mici păstrate de browser când vizitezi un site. Tehnologiile similare includ Local Storage și scripturile care citesc sau trimit informații de pe dispozitivul tău. Potrivit art. 4 alin. (5) din Legea nr. 506/2004, stocarea sau accesarea acestor informații necesită acordul tău, cu excepția celor strict necesare pentru un serviciu pe care îl ceri explicit."
        },
        {
          "title": "Ce folosim fără acord (strict necesare)",
          "text": "NEXT_LOCALE: cookie propriu, setat de server pentru a reține limba în care este afișat site-ul (detectată din browser sau aleasă de tine); expiră la închiderea browserului. acl-a11y-v1: Local Storage, creat doar când schimbi o setare din panoul de accesibilitate; rămâne până îl ștergi. acl-smarty-v1: Session Storage, creat doar când trimiți un mesaj asistentului AI; păstrează conversația până închizi fila. acl-cookie-consent: Local Storage, păstrează alegerea ta, versiunea politicii și momentul alegerii; alegerea este valabilă 12 luni. Nu conțin date de identificare și nu sunt folosite pentru măsurare. Protecție împotriva roboților (Cloudflare Inc., SUA): pe fiecare pagină, Cloudflare inserează un script (/cdn-cgi/challenge-platform/) care analizează semnale tehnice din browser pentru a deosebi vizitatorii de roboți și poate seta cookie-urile cf_clearance (rezultatul verificării, valabil circa 15 minute) și __cf_bm (expiră după 30 de minute de inactivitate), conform documentației Cloudflare. Le folosim doar pentru securitatea site-ului, nu pentru măsurare sau marketing."
        },
        {
          "title": "Ce folosim doar cu acordul tău",
          "text": "Statistici de utilizare (Vercel Web Analytics): adresa și ruta paginii, pagina de proveniență, parametrii filtrați ai adresei, țara, regiunea și orașul, sistemul de operare, browserul și tipul de dispozitiv. Potrivit Vercel, instrumentul nu folosește cookie-uri, vizitatorul este recunoscut printr-un hash calculat din cerere, iar sesiunea este ștearsă după 24 de ore. Scriptul citește cheia __va_attribution din Local Storage, pe care site-ul nu o creează. Performanță (Vercel Speed Insights): valorile Core Web Vitals, ruta paginii, tipul de dispozitiv, browserul, țara și viteza rețelei. Ambele trimit datele către adrese /_vercel/ de pe domeniul nostru, prelucrate de Vercel Inc. (SUA). Până la acordul tău, scripturile nu se încarcă și nu se trimite nimic."
        },
        {
          "title": "Cum îți dai, modifici sau retragi acordul",
          "text": "La prima vizită, bannerul îți oferă la același nivel „Acceptă toate” și „Refuză toate”, iar „Configurează preferințele” îți permite să alegi separat fiecare categorie. Oricând ulterior, butonul „Setări cookies” din subsolul fiecărei pagini (și cel de mai jos) redeschide aceleași opțiuni. Retragerea are efect imediat: evenimentele nu mai sunt trimise, pagina se reîncarcă dacă scripturile erau pornite, iar cheia __va_attribution este ștearsă. Un refuz este respectat: nu îți cerem din nou acordul până la expirarea alegerii. Poți șterge oricând datele salvate de site și din setările browserului."
        },
        {
          "title": "Cât timp păstrăm alegerea",
          "text": "Alegerea este valabilă 12 luni de la ultima modificare. După acest termen, sau dacă schimbăm material scopurile din această politică (o versiune nouă), îți cerem din nou acordul; până atunci, nimic opțional nu pornește. Acordurile salvate de versiunea anterioară a bannerului nu aveau data alegerii, așa că le cerem din nou; refuzurile sunt păstrate."
        },
        {
          "title": "Cadrul legal",
          "text": "Legea nr. 506/2004, art. 4, modificată prin Legea nr. 219/2026; Directiva 2002/58/CE (ePrivacy); Regulamentul (UE) 2016/679 (GDPR). Prelucrarea datelor personale este descrisă în Politica de confidențialitate."
        },
        {
          "title": "Versiune",
          "text": "Versiunea 2026-11-24, ultima actualizare: 12 decembrie 2026."
        },
        {
          "title": "Contact",
          "text": "Pentru întrebări despre cookie-uri și preferințe: office@acl-smartsoftware.ro."
        }
      ]
    }
  },
  "en": {
    "privacy": {
      "title": "Privacy policy",
      "sub": "How we collect, use and protect your personal data.",
      "sections": [
        {
          "title": "1. Who we are",
          "text": "ACL Smart Software SRL, registered at Str. Horea 2, Petroșani, Hunedoara, Romania, company tax ID 51219715, registration J2025007081009 — referred to as “ACL”, “we” or “the company”. Contact us at office@acl-smartsoftware.ro."
        },
        {
          "title": "2. Data we process",
          "text": "Through the contact form: your name, email address and project description (required), company name and estimated budget (optional). When you email, call or contact us on WhatsApp: the information you choose to share. Each time the site is accessed, our hosting and delivery providers (Vercel and Cloudflare) process technical data — IP address, date and time, the requested page and browser information, including the signals analysed by Cloudflare's bot-detection script — needed to serve pages and keep the site secure. Only with your consent: usage and performance statistics, described in the Cookie Policy. We do not request sensitive data or data about minors."
        },
        {
          "title": "3. Purposes and legal bases",
          "text": "Responding to your request and preparing an offer: steps taken at your request before entering into a contract (GDPR Article 6(1)(b)) or, for other questions, our legitimate interest in answering messages we receive (GDPR Article 6(1)(f)). Delivering and securing the site, including limiting how many messages the same IP address can send through the form: our legitimate interest in operating securely and preventing abuse (GDPR Article 6(1)(f)). Usage and performance statistics: your consent (GDPR Article 6(1)(a) and Article 4(5) of Romanian Law No. 506/2004). Performing contracts and meeting accounting obligations: GDPR Article 6(1)(b) and (c). We do not use the data for automated marketing without your explicit consent."
        },
        {
          "title": "4. Who receives the data",
          "text": "We use providers that process data on our behalf: Vercel Inc. (site hosting, running the contact form and, with your consent, statistics), Cloudflare Inc. (DNS, page delivery and abuse protection), Resend (delivering form messages to our mailbox) and Zoho (hosting the office@acl-smartsoftware.ro mailbox in a European Union data centre). Internal technical alerts about form errors do not contain your data. If you use the WhatsApp button, the conversation takes place in the WhatsApp app under its own policy."
        },
        {
          "title": "5. Transfers outside the EEA",
          "text": "Vercel, Cloudflare and Resend are United States providers. The contact form currently runs on Vercel infrastructure in the eastern United States, so data submitted through the form leaves the European Economic Area. For information about the safeguards applied to these transfers (GDPR Articles 44–46), email office@acl-smartsoftware.ro."
        },
        {
          "title": "6. Data retention",
          "text": "Messages received through the form or by email: a maximum of 24 months after the last communication, then deleted, unless they become part of a contract. Contract and accounting records: for the period required by applicable accounting and tax law. For message limiting, the IP address is held only in the server's temporary memory and is not saved to a database. Your cookie choice is kept in your browser and is valid for 12 months."
        },
        {
          "title": "7. Your rights",
          "text": "You have the rights of access, rectification, erasure, restriction and portability, and the right to object to processing based on legitimate interest. You can withdraw consent at any time from “Cookie settings” in the footer of any page, without affecting processing carried out before withdrawal. Send requests to office@acl-smartsoftware.ro; we reply within one month at the latest. You may also complain to the Romanian supervisory authority, ANSPDCP, at dataprotection.ro."
        },
        {
          "title": "8. Required data and automated decisions",
          "text": "Your name, email and project description are needed so we can reply; without them we cannot handle the request. Company and budget are optional. We do not take decisions based solely on automated processing and do not create profiles."
        },
        {
          "title": "9. Preferences and usage measurement",
          "text": "The site remembers your language preference, accessibility settings and cookie choice. Vercel Web Analytics and Speed Insights start only with your consent. See the Cookie Policy for details."
        },
        {
          "title": "10. AI assistant",
          "text": "You can use an AI assistant on the site that answers questions about our services, based on the information published on the site. The messages you write are sent through Vercel to OpenRouter Inc. (USA), which forwards them to the AI model provider to generate the answer. The legal basis is our legitimate interest in answering visitors' questions, or steps taken at your request before a contract (Art. 6(1)(f) and (b) GDPR). The conversation stays in your browser, in the tab's storage (Session Storage), while the tab is open: you find it again if you reload the page or move to another page of the site, and it disappears when you close the tab. So that we can answer requests and improve the assistant's answers, each question and the answer it received are sent, with email addresses and phone numbers masked automatically, to a private Slack channel (Slack Technologies, LLC, USA), where only ACL Smart Software reads them. We keep them for 90 days, after which they are deleted automatically. The legal basis is the same legitimate interest. To limit abuse, the IP address is kept only in the server's temporary memory. Please do not write personal data in the conversation. Answers are generated automatically, may contain errors and are not an offer. To tell real visitors from automated programs, while the assistant is active, the site's pages load the Vercel BotID script, which checks technical browser signals when a message is sent to the assistant. The legal basis is our legitimate interest in preventing abuse (Art. 6(1)(f) GDPR)."
        },
        {
          "title": "11. Changes",
          "text": "This policy may be updated. Version 2026-11-24, last updated 12 December 2026."
        }
      ]
    },
    "terms": {
      "title": "Terms and conditions",
      "sub": "Terms for using the ACL Smart Software website.",
      "sections": [
        {
          "title": "1. Acceptance",
          "text": "By accessing acl-smartsoftware.ro you accept these Terms and Conditions. If you do not agree, please do not use the site."
        },
        {
          "title": "2. Intellectual property",
          "text": "Content on this site — text, design, code and graphics — belongs to ACL Smart Software SRL and is protected by copyright law. Reproduction without written permission is prohibited."
        },
        {
          "title": "3. Limitation of liability",
          "text": "The site is provided “as is”. ACL Smart Software does not guarantee uninterrupted availability and is not liable for indirect damages arising from use of the site."
        },
        {
          "title": "4. External links",
          "text": "The site may link to third-party websites. ACL Smart Software is not responsible for their content and does not control their privacy policies."
        },
        {
          "title": "5. Service contracts",
          "text": "The commercial relationship between ACL Smart Software and its clients is governed by individual contracts signed by both parties, rather than these website terms."
        },
        {
          "title": "6. Applicable law",
          "text": "These Terms are governed by Romanian law. Disputes will be resolved amicably or, if no agreement is reached, by the competent courts in Romania."
        },
        {
          "title": "7. Contact",
          "text": "For questions about these terms, email office@acl-smartsoftware.ro."
        },
        {
          "title": "8. Changes",
          "text": "ACL Smart Software reserves the right to modify these terms. Last revised: October 2026."
        }
      ]
    },
    "cookies": {
      "title": "Cookie policy",
      "sub": "What we keep in your browser, what starts only with your consent and how to change your choice.",
      "sections": [
        {
          "title": "What cookies and similar technologies are",
          "text": "Cookies are small text files kept by your browser when you visit a site. Similar technologies include Local Storage and scripts that read or send information from your device. Under Article 4(5) of Romanian Law No. 506/2004, storing or accessing such information requires your consent, except where it is strictly necessary for a service you explicitly request."
        },
        {
          "title": "What we use without consent (strictly necessary)",
          "text": "NEXT_LOCALE: first-party cookie set by the server to remember the language the site is shown in (detected from your browser or selected by you); it expires when you close the browser. acl-a11y-v1: Local Storage, created only when you change a setting in the accessibility panel; it remains until you delete it. acl-smarty-v1: Session Storage, created only when you send a message to the AI assistant; it keeps the conversation until you close the tab. acl-cookie-consent: Local Storage, keeps your choice, the policy version and when you made the choice; the choice is valid for 12 months. They contain no identifying data and are not used for measurement. Bot protection (Cloudflare Inc., USA): on every page, Cloudflare inserts a script (/cdn-cgi/challenge-platform/) that analyses technical browser signals to tell visitors from bots and may set the cf_clearance cookie (the check result, valid for about 15 minutes) and the __cf_bm cookie (expires after 30 minutes of inactivity), according to Cloudflare's documentation. We use them only to keep the site secure, not for measurement or marketing."
        },
        {
          "title": "What we use only with your consent",
          "text": "Usage statistics (Vercel Web Analytics): page address and route, referring page, filtered address parameters, country, region and city, operating system, browser and device type. According to Vercel, the tool does not use cookies, visitors are recognised through a hash calculated from the request, and the session is discarded after 24 hours. The script reads the __va_attribution key from Local Storage, which this site does not create. Performance (Vercel Speed Insights): Core Web Vitals values, page route, device type, browser, country and network speed. Both send data to /_vercel/ addresses on our domain, processed by Vercel Inc. (USA). Until you consent, the scripts are not loaded and nothing is sent."
        },
        {
          "title": "How to give, change or withdraw consent",
          "text": "On your first visit, the banner offers “Accept all” and “Reject all” at the same level, and “Customize preferences” lets you choose each category separately. At any time afterwards, the “Cookie settings” button in the footer of every page (and the one below) reopens the same options. Withdrawal takes effect immediately: events stop being sent, the page reloads if the scripts were running, and the __va_attribution key is deleted. A refusal is respected: we do not ask again until your choice expires. You can also delete the site's stored data from your browser settings at any time."
        },
        {
          "title": "How long we keep your choice",
          "text": "Your choice is valid for 12 months from the last change. After that, or if we materially change the purposes in this policy (a new version), we ask for your consent again; until then nothing optional starts. Consents saved by the previous version of the banner did not record when the choice was made, so we ask again; refusals are kept."
        },
        {
          "title": "Legal framework",
          "text": "Romanian Law No. 506/2004, Article 4, as amended by Law No. 219/2026; Directive 2002/58/EC (ePrivacy); Regulation (EU) 2016/679 (GDPR). Processing of personal data is described in the Privacy Policy."
        },
        {
          "title": "Version",
          "text": "Version 2026-11-24, last updated 12 December 2026."
        },
        {
          "title": "Contact",
          "text": "For questions about cookies and preferences, email office@acl-smartsoftware.ro."
        }
      ]
    }
  }
};
