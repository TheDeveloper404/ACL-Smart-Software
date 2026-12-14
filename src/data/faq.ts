import { getServiceBySlug } from './index';

/**
 * Pagina „Întrebări frecvente” (cerere proprietar 2026-12-07): singurul loc cu întrebări de pe site, afișat în meniu.
 * Întrebările sunt formulate cum le pun clienții, grupate pe teme. Răspunsurile folosesc doar fapte deja publicate
 * pe site (prețuri și durate din pachete, condiții din paginile de servicii). Un preț schimbat în `services.ts`
 * trebuie schimbat și aici.
 */
export type FaqItem = { q: string; a: string };
export type FaqTopic = { id: string; title: string; href?: string; items: FaqItem[] };

function appReviewPricing(locale: 'ro' | 'en'): FaqItem[] {
  const review = getServiceBySlug(locale, 'consultanta')?.packages.find(item => item.id === 'ai-app-review');
  if (!review) return [];
  return locale === 'en'
    ? [{ q: 'How much does the AI app review cost and how long does it take?', a: `It starts at ${review.from} and takes ${review.duration}.` }]
    : [{ q: 'Cât costă și cât durează verificarea unei aplicații făcute cu AI?', a: `Pornește de la ${review.from} și durează ${review.duration}.` }];
}

export const FAQ: Record<'ro' | 'en', FaqTopic[]> = {
  ro: [
    {
      id: 'ai', title: 'AI în firma ta', href: '/servicii#solution-ai',
      items: [
        { q: 'Chiar am nevoie de AI sau e doar o modă?', a: 'Nu orice proces are nevoie de AI. Pașii cu reguli clare funcționează prin integrări și automatizări simple. Folosim AI doar unde trebuie înțeles un mesaj, o cerere sau o conversație. Dacă AI nu merită pentru tine, îți spunem, iar recomandarea poate fi o soluție fără AI, mai simplă și mai ieftină.' },
        { q: 'Cum aflu dacă AI merită pentru firma mea?', a: 'Prin Evaluarea AI: analizăm 1–2 procese și datele pe care le folosești și îți spunem clar unde ajută AI, cât costă lunar și ce construim mai întâi. Costă de la 2.499 lei și durează 1–2 săptămâni.' },
        { q: 'Dacă fac evaluarea și apoi implementarea, plătesc de două ori?', a: 'Nu. Dacă alegi implementarea, suma plătită pentru evaluare se scade din ofertă.' },
        { q: 'Ce poate face concret un asistent AI pentru firma mea?', a: 'Răspunde la întrebările clienților, preia cereri și programări și îi informează despre comenzile lor. Lucrează pe site sau pe WhatsApp Business, în funcție de unde îți scriu clienții.' },
        { q: 'Ce se întâmplă dacă asistentul AI greșește?', a: 'Se poate întâmpla. De aceea stabilim dinainte situațiile în care asistentul predă conversația unui om din echipa ta și testăm fluxul complet înainte de lansare.' },
        { q: 'Clienții mei pot vedea datele altor clienți prin asistent?', a: 'Nu. Fiecare client vede doar datele propriei comenzi sau cereri. Situațiile neclare ajung la echipa ta.' },
        { q: 'Nu îmi ajunge un abonament ChatGPT?', a: 'Uneori da, și verificăm întâi varianta asta. Dacă un instrument existent îți rezolvă cerința fără implementare, îți spunem. Noi intervenim când trebuie aleasă și configurată soluția, conectată la aplicațiile tale și testată pe fluxul complet.' },
      ],
    },
    {
      id: 'automatizari', title: 'Integrări și automatizări', href: '/servicii/connect',
      items: [
        { q: 'Ce fel de procese puteți automatiza?', a: 'Orice șir de pași care pornește dintr-un eveniment și se termină cu un rezultat: o plată care ajunge factură, un mesaj care devine programare, o cerere care devine ofertă sau o comandă care pleacă la curier.' },
        { q: 'Puteți conecta aplicațiile pe care le folosesc deja?', a: 'Depinde de accesul pe care îl oferă fiecare aplicație. Verificăm API-urile, conectorii și permisiunile înainte să confirmăm ce putem livra. Dacă aplicația ta nu e în exemplele noastre, dar are API sau un conector, o verificăm în analiză.' },
        { q: 'Pot lega magazinul online de facturare și de curier?', a: 'Da, dacă aplicațiile tale permit conectarea. Verificăm asta înainte de ofertă.' },
        { q: 'Ce se întâmplă dacă o aplicație conectată nu răspunde?', a: 'Stabilim împreună ce se reîncearcă, ce se oprește și cine este anunțat. Testăm aceste situații înainte de lansare.' },
        { q: 'De ce Smart Connect leagă cel mult 3 aplicații?', a: 'Ca termenul de 3–4 săptămâni să rămână realist și procesul să poată fi testat complet. Dacă ai nevoie de mai multe aplicații, îți facem o ofertă separată.' },
        { q: 'Construiți totul de la zero?', a: 'Nu, dacă nu e nevoie. Folosim platforme și conectori existenți când acoperă cerința, iar dezvoltarea personalizată o facem doar pentru ce lipsește.' },
      ],
    },
    {
      id: 'costuri', title: 'Costuri și oferte',
      items: [
        { q: 'De ce nu văd un preț fix pentru fiecare serviciu?', a: 'Prețurile „de la” sunt repere pentru un proiect cu scop delimitat. Prețul final depinde de funcții, integrări și conținut. Îl primești într-o ofertă scrisă, înainte să începem, iar dacă apar cerințe noi discutăm impactul înainte să extindem proiectul.' },
        { q: 'Cât costă o aplicație web sau un portal?', a: 'Pornește de la 13.999 lei pentru fluxurile principale și rolurile agreate. Un produs SaaS pornește de la 14.999 lei, iar un site de prezentare de la 2.199 lei.' },
        { q: 'Ce costuri am după lansare?', a: 'Abonamentele aplicațiilor conectate, consumul AI, WhatsApp, găzduirea sau alte servicii externe pot avea costuri lunare. Le identificăm în ofertă, înainte să începem. Suportul după primul an se stabilește separat.' },
        { q: 'Cât costă un site de prezentare sau un magazin online?', a: 'Un site de prezentare pornește de la 2.199 lei, iar un magazin online de la 3.499 lei. Prețul final depinde de pagini, produse, metodele de plată și aplicațiile conectate.' },
        { q: 'Cât costă un asistent AI sau o automatizare?', a: 'O automatizare între aplicații pornește de la 1.899 lei, asistentul AI pe WhatsApp și site de la 3.499 lei, iar asistentul pentru magazinul online de la 3.999 lei. Abonamentele aplicațiilor și consumul AI se plătesc separat.' },
        { q: 'Cât costă consultanța tehnică?', a: 'Pornește de la 249 lei pe oră. Numărul de ore și livrabilele le stabilim împreună, înainte să începem.' },
        { q: 'Cât costă mentenanța?', a: 'De la 1.499 lei pe lună. Activitățile, timpul alocat și disponibilitatea sunt scrise în ofertă. Mentenanța nu înseamnă intervenții nelimitate.' },
      ],
    },
    {
      id: 'proiecte', title: 'Site-uri, aplicații și SaaS', href: '/servicii#solution-produse',
      items: [
        { q: 'Cât durează să îmi faceți aplicația?', a: 'Orientativ, 5–8 săptămâni pentru o aplicație web sau un portal și 6–10 săptămâni pentru prima versiune a unui produs SaaS. Un site de prezentare durează 2–3 săptămâni. Termenul exact apare în ofertă.' },
        { q: 'Care e diferența dintre un site și un portal?', a: 'Un site prezintă informații publice. Un portal le dă utilizatorilor conturi și acces la funcții sau materiale, în funcție de rol.' },
        { q: 'Am o idee de aplicație. Cu ce încep?', a: 'Cu un MVP: prima versiune, care conține doar fluxul principal. Așa afli repede dacă oamenii folosesc ideea, înainte să plătești pentru restul funcțiilor. Stabilim împreună ce intră în prima versiune și apoi bugetul.' },
        { q: 'Pot vedea aplicația înainte de lansare?', a: 'Da. Îți arătăm versiuni de lucru pe parcurs, ca să verifici fluxurile și să ne dai feedback.' },
        { q: 'Ce platformă folosiți pentru magazinul online?', a: 'Lucrăm cu WooCommerce, Shopify sau platforma pe care o ai deja. Alegem împreună, după catalog, metodele de plată și aplicațiile pe care le folosești.' },
        { q: 'Cine are acces la aplicație?', a: 'Doar rolurile stabilite împreună, de exemplu clienți, echipă sau administratori, fiecare cu accesul lui. Datele unui client nu se amestecă cu ale altora.' },
      ],
    },
    {
      id: 'colaborare', title: 'Colaborare și după lansare',
      items: [
        { q: 'Cu cine vorbesc pe parcursul proiectului?', a: 'Direct cu cel care scrie codul, de la prima discuție până după lansare.' },
        { q: 'Codul rămâne al meu?', a: 'Da. La predare primești codul proiectului, accesul la resursele agreate și documentația necesară.' },
        { q: 'Ce se întâmplă după lansare?', a: 'Ai un an de suport gratuit pentru produsul livrat: ajutor la utilizare și remedierea erorilor. Funcțiile noi și mentenanța continuă se stabilesc separat.' },
        { q: 'Puteți prelua o aplicație făcută de altă firmă?', a: 'Da. Pornim cu o evaluare a codului, a accesurilor și a găzduirii. După evaluare îți spunem ce putem prelua și ce recomandăm să reparăm întâi.' },
        { q: 'Îmi puteți muta datele din Excel sau din aplicația veche?', a: 'Da, prin pachetul Migrare de date. Analizăm datele, curățăm dublurile și datele incomplete, rulăm întâi o migrare de test, apoi mutăm tot, cu verificare și variantă de revenire. Pornește de la 2.499 lei; prețul final depinde de volumul datelor și de numărul surselor.' },
        { q: 'Trebuie să îmi rescriu aplicația de la zero?', a: 'De obicei nu. Planul pornește de la modernizarea pe etape și propune rescrierea doar dacă evaluarea o justifică. Fiecare etapă are teste și o variantă de revenire.' },
        { q: 'Pot cere doar o reparație punctuală?', a: 'Da. Descrie problema în formularul de contact și îți spunem cum o verificăm și ce estimare are.' },
        { q: 'Mă ajutați să mut aplicația pe alt hosting?', a: 'Da, după ce verificăm cerințele aplicației și accesul la serverul actual și la cel nou. Costurile de găzduire se discută separat.' },
      ],
    },
    {
      id: 'securitate', title: 'Audit de securitate', href: '/servicii#solution-consultanta',
      items: [
        { q: 'Auditul îmi garantează că aplicația e sigură?', a: 'Nu. Raportul descrie verificările făcute și problemele găsite în perimetrul și intervalul agreat. Nu este o garanție că aplicația nu are alte vulnerabilități.' },
        { q: 'Ce acord trebuie să vă dau pentru audit?', a: 'Autorizarea pentru sistemele verificate și un perimetru stabilit înainte de începere. Nu testăm sisteme fără autorizare.' },
        { q: 'Reparați și problemele găsite la audit?', a: 'Auditul livrează raportul și recomandările. Remedierile se stabilesc separat, pe baza problemelor găsite.' },
        { q: 'Cât costă și cât durează un audit?', a: 'Auditul de securitate și review-ul de cod pornesc de la 3.999 lei și durează între o zi și o săptămână, în funcție de perimetru.' },
        ...appReviewPricing('ro'),
        { q: 'Ce acoperă verificarea unei aplicații făcute cu AI?', a: 'Verificăm cheile și parolele, accesul la date, rolurile, plățile și datele personale, copiile de siguranță și costurile lunare. Stabilim separat perimetrul unui audit complet.' },
        { q: 'Trebuie să refac aplicația după verificare?', a: 'Decizia depinde de ce găsim. Raportul îți arată ce probleme poți remedia mai întâi.' },
        { q: 'Ce se întâmplă dacă vreau să repar problemele găsite în aplicația făcută cu AI?', a: 'Remedierea se ofertează separat. Dacă alegi remedierea sau un audit complet, scădem costul verificării din ofertă.' },
      ],
    },
  ],
  en: [
    {
      id: 'ai', title: 'AI in your business', href: '/servicii#solution-ai',
      items: [
        { q: 'Do I really need AI, or is it just a trend?', a: 'Not every process needs AI. Steps with clear rules work with plain integrations and automation. We use AI only where a message, a request or a conversation has to be understood. If AI is not worth it for you, we tell you, and the recommendation can be a simpler, cheaper solution without AI.' },
        { q: 'How do I find out whether AI is worth it for my business?', a: 'Through the AI assessment: we analyse 1–2 processes and the data you use and tell you clearly where AI helps, what it costs per month and what to build first. It starts at €499 and takes 1–2 weeks.' },
        { q: 'If I do the assessment and then the implementation, do I pay twice?', a: 'No. If you go ahead with the implementation, the assessment fee is deducted from the quote.' },
        { q: 'What can an AI assistant actually do for my business?', a: 'It answers customer questions, takes requests and bookings and keeps customers informed about their orders. It works on your website or on WhatsApp Business, wherever your customers write to you.' },
        { q: 'What happens if the AI assistant makes a mistake?', a: 'It can happen. That is why we agree in advance when the assistant hands the conversation to someone on your team, and we test the full flow before launch.' },
        { q: 'Can my customers see other customers’ data through the assistant?', a: 'No. Each customer sees only the data of their own order or request. Unclear cases go to your team.' },
        { q: 'Isn’t a ChatGPT subscription enough?', a: 'Sometimes it is, and we check that option first. If an existing tool solves your need without implementation, we tell you. We step in when the solution has to be chosen, configured, connected to your applications and tested on the full flow.' },
      ],
    },
    {
      id: 'automatizari', title: 'Integrations and automation', href: '/servicii/connect',
      items: [
        { q: 'What kind of processes can you automate?', a: 'Any sequence of steps that starts with an event and ends with a result: a payment that becomes an invoice, a message that becomes a booking, a request that becomes a quote or an order that goes to the courier.' },
        { q: 'Can you connect the applications I already use?', a: 'It depends on the access each application offers. We check the APIs, connectors and permissions before we confirm what we can deliver. If your application is not in our examples but has an API or a connector, we check it during the analysis.' },
        { q: 'Can I connect my online store to invoicing and the courier?', a: 'Yes, if your applications allow it. We check this before the quote.' },
        { q: 'What happens if a connected application does not respond?', a: 'We agree on what is retried, what stops and who is notified. We test these cases before launch.' },
        { q: 'Why does Smart Connect link at most 3 applications?', a: 'So the 3–4 week timeline stays realistic and the process can be fully tested. If you need more applications, we prepare a separate quote.' },
        { q: 'Do you build everything from scratch?', a: 'Not unless it is needed. We use existing platforms and connectors when they cover the requirement and build custom code only for what is missing.' },
      ],
    },
    {
      id: 'costuri', title: 'Costs and quotes',
      items: [
        { q: 'Why don’t I see a fixed price for every service?', a: '“From” prices are reference points for a project with a defined scope. The final price depends on features, integrations and content. You get it in a written quote before we start, and if new requirements come up we discuss the impact before expanding the project.' },
        { q: 'How much does a web application or portal cost?', a: 'It starts at €2,799 for the main flows and agreed roles. A SaaS product starts at €2,999 and a presentation website at €439.' },
        { q: 'What costs do I have after launch?', a: 'Subscriptions for connected applications, AI usage, WhatsApp, hosting or other external services can have monthly costs. We identify them in the quote before we start. Support after the first year is agreed separately.' },
        { q: 'How much does a company website or an online store cost?', a: 'A company website starts at €439 and an online store at €699. The final price depends on the pages, products, payment methods and connected applications.' },
        { q: 'How much does an AI assistant or an automation cost?', a: 'An automation between applications starts at €379, the AI assistant on WhatsApp and your website at €699 and the online store assistant at €799. App subscriptions and AI usage are paid separately.' },
        { q: 'How much does technical consulting cost?', a: 'It starts at €49 per hour. We agree the number of hours and the deliverables together before we start.' },
        { q: 'How much does maintenance cost?', a: 'From €299 per month. The activities, allocated time and availability are written in the quote. Maintenance does not mean unlimited work.' },
      ],
    },
    {
      id: 'proiecte', title: 'Websites, applications and SaaS', href: '/servicii#solution-produse',
      items: [
        { q: 'How long will it take to build my application?', a: 'As a guide, 5–8 weeks for a web application or portal and 6–10 weeks for the first version of a SaaS product. A presentation website takes 2–3 weeks. The exact timeline is in the quote.' },
        { q: 'What is the difference between a website and a portal?', a: 'A website presents public information. A portal gives users accounts and access to features or materials based on their role.' },
        { q: 'I have an app idea. Where do I start?', a: 'With an MVP: a first version with only the main flow. It shows you quickly whether people use the idea before you pay for the rest of the features. We agree on what goes into the first version, then on the budget.' },
        { q: 'Can I see the application before launch?', a: 'Yes. We show you working versions along the way so you can check the flows and give feedback.' },
        { q: 'Which platform do you use for an online store?', a: 'We work with WooCommerce, Shopify or the platform you already have. We choose together, based on your catalogue, payment methods and the applications you use.' },
        { q: 'Who can access the application?', a: 'Only the roles we agree on, for example customers, team members or administrators, each with their own access. One customer’s data never mixes with another’s.' },
      ],
    },
    {
      id: 'colaborare', title: 'Working together and after launch',
      items: [
        { q: 'Who do I talk to during the project?', a: 'Directly to the person who writes the code, from the first conversation to after launch.' },
        { q: 'Do I own the code?', a: 'Yes. At handover you receive the project code, access to the agreed resources and the necessary documentation.' },
        { q: 'What happens after launch?', a: 'You get one year of free support for the delivered product: help with using it and bug fixes. New features and ongoing maintenance are agreed separately.' },
        { q: 'Can you take over an application built by another company?', a: 'Yes. We start by reviewing the code, the access and the hosting. After the review we tell you what we can take over and what we recommend fixing first.' },
        { q: 'Can you move my data from spreadsheets or my old application?', a: 'Yes, with the Data migration package. We review the data, clean duplicates and incomplete records, run a test migration first, then move everything, with checks and a rollback option. It starts at €499; the final price depends on the data volume and the number of sources.' },
        { q: 'Do I need to rewrite my application from scratch?', a: 'Usually not. The plan starts with step-by-step modernisation and proposes a rewrite only if the assessment justifies it. Each step has tests and a way to roll back.' },
        { q: 'Can I ask for a one-off fix?', a: 'Yes. Describe the problem in the contact form and we tell you how we will check it and what it is likely to cost.' },
        { q: 'Can you help me move the application to another host?', a: 'Yes, after we check the application’s requirements and the access to the current and new servers. Hosting costs are discussed separately.' },
      ],
    },
    {
      id: 'securitate', title: 'Security audit', href: '/servicii#solution-consultanta',
      items: [
        { q: 'Does the audit guarantee that my application is secure?', a: 'No. The report describes the checks performed and the issues found within the agreed scope and time frame. It is not a guarantee that the application has no other vulnerabilities.' },
        { q: 'What authorisation do you need for an audit?', a: 'Authorisation for the systems we check and a scope agreed before we start. We do not test systems without authorisation.' },
        { q: 'Do you also fix the issues found in the audit?', a: 'The audit delivers the report and recommendations. Fixes are agreed separately, based on the issues found.' },
        { q: 'How much does an audit cost and how long does it take?', a: 'A security audit and code review start at €799 and take between one day and one week, depending on the scope.' },
        ...appReviewPricing('en'),
        { q: 'What does the AI app review cover?', a: 'We check secrets, data access, user roles, payments and personal data, backups, and monthly costs. We agree on the scope of a full audit separately.' },
        { q: 'Will I have to rebuild the application after the review?', a: 'That depends on the findings. The report shows which issues to fix first.' },
        { q: 'What happens if I want to fix the issues found in my AI-built app?', a: 'Fixes are quoted separately. If you go ahead with fixes or a full audit, we deduct the review fee from the quote.' },
      ],
    },
  ],
};
