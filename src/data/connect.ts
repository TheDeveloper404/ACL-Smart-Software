import type { ConnectContent } from '@/types';

export const CONNECT_SLUG = 'connect';

// ACL Connect — decizii proprietar (2026-12-03): 4 procese exemplu, 3-4 săptămâni,
// „Cere ofertă” fără sumă, până la 3 aplicații conectate în pachetul de bază.
export const CONNECT: Record<'ro' | 'en', ConnectContent> = {
  ro: {
    title: 'ACL Connect',
    tagline: 'Un proces conectat cap-coadă. Datele nu se mai copiază de mână.',
    intro: 'Alegi un proces care îți consumă timp — plăți, programări, oferte sau comenzi. Îl analizăm, conectăm aplicațiile pe care le folosești deja și îți predăm procesul funcțional, verificat și documentat.',
    price: 'Cere ofertă',
    term: '3-4 săptămâni',
    limit: 'Până la 3 aplicații conectate',
    processes: [
      { title: 'Plată → factură', steps: [{ tool: 'Stripe', text: 'Plata e confirmată în site' }, { tool: 'SmartBill', text: 'Factura se emite automat' }, { tool: 'Email', text: 'Factura ajunge la client' }] },
      { title: 'Mesaj → programare', steps: [{ tool: 'WhatsApp', text: 'Clientul cere o programare' }, { tool: 'AI', text: 'Află serviciul și ora potrivită' }, { tool: 'Google Calendar', text: 'Programarea e salvată' }] },
      { title: 'Cerere → ofertă', steps: [{ tool: 'Formular', text: 'Cererea vine din site' }, { tool: 'HubSpot', text: 'Ajunge în CRM, cu toate detaliile' }, { tool: 'Gmail', text: 'Oferta pleacă și e urmărită' }] },
      { title: 'Comandă → livrare', steps: [{ tool: 'WooCommerce', text: 'Comanda e plasată în magazin' }, { tool: 'Fan Courier', text: 'AWB-ul se generează automat' }, { tool: 'Email', text: 'Clientul primește numărul de urmărire' }] },
    ],
    includes: [
      'Harta procesului, înainte și după, aprobată de tine înainte de implementare',
      'Integrările dintre aplicații, până la 3 aplicații conectate',
      'Un asistent AI, doar în pașii în care chiar ajută',
      'Verificarea de securitate a integrării: accesuri, chei și datele transmise',
      'Un an de suport gratuit pentru utilizare și remedierea erorilor',
    ],
    excludes: [
      'Abonamentele și consumul platformelor folosite (Stripe, SmartBill, AI etc.)',
      'Procese suplimentare sau peste 3 aplicații — ofertă separată',
      'Funcționalități noi după lansare — se stabilesc separat',
    ],
    steps: [
      { title: 'Analiză', text: 'Alegem procesul și verificăm aplicațiile, accesurile și API-urile.' },
      { title: 'Harta procesului', text: 'Îți arătăm fluxul nou, pas cu pas, înainte de implementare.' },
      { title: 'Implementare', text: 'Conectăm aplicațiile, testăm cazurile de eroare și verificăm securitatea.' },
      { title: 'Lansare și suport', text: 'Procesul pornește, primești documentația și un an de suport.' },
    ],
    faq: [
      { q: 'Ce înseamnă un proces?', a: 'Un șir de pași care pornește dintr-un eveniment și se termină cu un rezultat: o plată care ajunge factură, un mesaj care devine programare, o cerere care devine ofertă sau o comandă care pleacă la curier.' },
      { q: 'De ce cel mult 3 aplicații?', a: 'Ca termenul de 3-4 săptămâni să rămână realist și procesul să poată fi testat complet. Dacă procesul tău are nevoie de mai multe aplicații, îți facem o ofertă separată.' },
      { q: 'Am nevoie de AI?', a: 'Nu neapărat. Pașii cu reguli clare funcționează prin API și automatizări. Adăugăm AI doar unde trebuie interpretat un mesaj sau o cerere.' },
      { q: 'Ce costuri rămân după lansare?', a: 'Abonamentele aplicațiilor conectate și eventualul consum AI. Le identificăm în ofertă, înainte să începem.' },
      { q: 'Aplicația mea nu e în exemple. O puteți conecta?', a: 'Dacă are API sau un conector, o verificăm în analiză și îți spunem ce putem livra înainte de ofertă.' },
    ],
    seo: {
      title: 'ACL Connect: automatizarea unui proces cap-coadă',
      description: 'Conectăm un proces al firmei tale, de la plată la factură sau de la cerere la ofertă, în 3-4 săptămâni, cu până la 3 aplicații și un an de suport.',
    },
  },
  en: {
    title: 'ACL Connect',
    tagline: 'One process, connected end to end. No more copying data by hand.',
    intro: 'Pick a process that takes up your time — payments, appointments, quotes or orders. We analyse it, connect the applications you already use and hand over a working, checked and documented process.',
    price: 'Request a quote',
    term: '3-4 weeks',
    limit: 'Up to 3 connected applications',
    processes: [
      { title: 'Payment → invoice', steps: [{ tool: 'Stripe', text: 'Payment confirmed on the website' }, { tool: 'SmartBill', text: 'Invoice issued automatically' }, { tool: 'Email', text: 'The invoice reaches the customer' }] },
      { title: 'Message → appointment', steps: [{ tool: 'WhatsApp', text: 'The customer asks for an appointment' }, { tool: 'AI', text: 'Finds the right service and time' }, { tool: 'Google Calendar', text: 'The appointment is saved' }] },
      { title: 'Request → quote', steps: [{ tool: 'Form', text: 'The request comes from your website' }, { tool: 'HubSpot', text: 'It reaches your CRM, with all details' }, { tool: 'Gmail', text: 'The quote is sent and followed up' }] },
      { title: 'Order → delivery', steps: [{ tool: 'WooCommerce', text: 'The order is placed in your store' }, { tool: 'Fan Courier', text: 'The shipping label is created automatically' }, { tool: 'Email', text: 'The customer receives the tracking number' }] },
    ],
    includes: [
      'A before-and-after process map, approved by you before implementation',
      'The integrations between applications, up to 3 connected applications',
      'An AI assistant, only in the steps where it actually helps',
      'A security check of the integration: access, keys and transferred data',
      'One year of free support for usage help and bug fixes',
    ],
    excludes: [
      'Subscriptions and usage of the platforms involved (Stripe, SmartBill, AI etc.)',
      'Additional processes or more than 3 applications — separate quote',
      'New features after launch — agreed separately',
    ],
    steps: [
      { title: 'Analysis', text: 'We pick the process and check the applications, access and APIs.' },
      { title: 'Process map', text: 'We show you the new workflow, step by step, before implementation.' },
      { title: 'Implementation', text: 'We connect the applications, test error cases and check security.' },
      { title: 'Launch and support', text: 'The process goes live, you get the documentation and one year of support.' },
    ],
    faq: [
      { q: 'What counts as a process?', a: 'A chain of steps that starts with an event and ends with a result: a payment that becomes an invoice, a message that becomes an appointment, a request that becomes a quote or an order that goes to the courier.' },
      { q: 'Why at most 3 applications?', a: 'So the 3-4 week timeline stays realistic and the process can be tested end to end. If your process needs more applications, we prepare a separate quote.' },
      { q: 'Do I need AI?', a: 'Not necessarily. Steps with clear rules run through APIs and automation. We add AI only where a message or request has to be interpreted.' },
      { q: 'What costs remain after launch?', a: 'The subscriptions of the connected applications and any AI usage. We list them in the quote, before we start.' },
      { q: 'My application is not in the examples. Can you connect it?', a: 'If it has an API or a connector, we check it during the analysis and tell you what we can deliver before the quote.' },
    ],
    seo: {
      title: 'ACL Connect: one business process, end to end',
      description: 'We connect one of your business processes, from payment to invoice or request to quote, in 3-4 weeks, with up to 3 applications and one year of support.',
    },
  },
};
