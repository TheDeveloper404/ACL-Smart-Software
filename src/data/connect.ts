import type { ConnectContent } from '@/types';

export const CONNECT_SLUG = 'connect';

// Smart Connect — decizii proprietar (2026-12-03): 4 procese exemplu, 3-4 săptămâni,
// „Cere ofertă” fără sumă, până la 3 aplicații conectate în pachetul de bază.
export const CONNECT: Record<'ro' | 'en', ConnectContent> = {
  ro: {
    title: 'Smart Connect',
    tagline: 'Un proces conectat cap-coadă. Datele nu se mai copiază de mână.',
    intro: 'Alegi un proces care îți consumă timp — plăți, programări, oferte sau comenzi. Îl analizăm, conectăm aplicațiile pe care le folosești deja și îți predăm procesul funcțional, verificat și documentat.',
    howItWorks: 'Alegi un proces pe care azi îl faci de mână, în mai multe aplicații. Îl conectăm o singură dată, apoi rulează singur, de fiecare dată când apare o plată, un mesaj, o cerere sau o comandă.',
    price: 'Cere ofertă',
    term: '3-4 săptămâni',
    limit: 'Până la 3 aplicații conectate',
    processes: [
      { title: 'Plată → factură', manual: 'Verifici plata în Stripe, emiți factura în SmartBill și o trimiți clientului pe email.', steps: [{ tool: 'Stripe', text: 'Plata e confirmată în site' }, { tool: 'SmartBill', text: 'Factura se emite automat' }, { tool: 'Email', text: 'Factura ajunge la client' }] },
      { title: 'Mesaj → programare', manual: 'Citești mesajul pe WhatsApp, întrebi ce serviciu vrea clientul, cauți o oră liberă și o treci în calendar.', steps: [{ tool: 'WhatsApp', text: 'Clientul cere o programare' }, { tool: 'AI', text: 'Află serviciul și ora potrivită' }, { tool: 'Google Calendar', text: 'Programarea e salvată' }] },
      { title: 'Cerere → ofertă', manual: 'Copiezi cererea din formular în CRM, scrii oferta pe email și ții minte să revii la client.', steps: [{ tool: 'Formular', text: 'Cererea vine din site' }, { tool: 'HubSpot', text: 'Ajunge în CRM, cu toate detaliile' }, { tool: 'Gmail', text: 'Oferta pleacă și e urmărită' }] },
      { title: 'Comandă → livrare', manual: 'Copiezi datele comenzii în Fan Courier, generezi AWB-ul și trimiți clientului numărul de urmărire.', steps: [{ tool: 'WooCommerce', text: 'Comanda e plasată în magazin' }, { tool: 'Fan Courier', text: 'AWB-ul se generează automat' }, { tool: 'Email', text: 'Clientul primește numărul de urmărire' }] },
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
    seo: {
      title: 'Smart Connect: automatizarea unui proces cap-coadă',
      description: 'Conectăm un proces al firmei tale, de la plată la factură sau de la cerere la ofertă, în 3-4 săptămâni, cu până la 3 aplicații și un an de suport.',
    },
  },
  en: {
    title: 'Smart Connect',
    tagline: 'One process, connected end to end. No more copying data by hand.',
    intro: 'Pick a process that takes up your time — payments, appointments, quotes or orders. We analyse it, connect the applications you already use and hand over a working, checked and documented process.',
    howItWorks: 'Pick a process you do by hand today, across several applications. We connect it once, then it runs on its own every time a payment, message, request or order comes in.',
    price: 'Request a quote',
    term: '3-4 weeks',
    limit: 'Up to 3 connected applications',
    processes: [
      { title: 'Payment → invoice', manual: 'You check the payment in Stripe, issue the invoice in SmartBill and email it to the customer.', steps: [{ tool: 'Stripe', text: 'Payment confirmed on the website' }, { tool: 'SmartBill', text: 'Invoice issued automatically' }, { tool: 'Email', text: 'The invoice reaches the customer' }] },
      { title: 'Message → appointment', manual: 'You read the WhatsApp message, ask which service the customer wants, find a free slot and add it to the calendar.', steps: [{ tool: 'WhatsApp', text: 'The customer asks for an appointment' }, { tool: 'AI', text: 'Finds the right service and time' }, { tool: 'Google Calendar', text: 'The appointment is saved' }] },
      { title: 'Request → quote', manual: 'You copy the request from the form into your CRM, write the quote by email and remember to follow up.', steps: [{ tool: 'Form', text: 'The request comes from your website' }, { tool: 'HubSpot', text: 'It reaches your CRM, with all details' }, { tool: 'Gmail', text: 'The quote is sent and followed up' }] },
      { title: 'Order → delivery', manual: 'You copy the order details into Fan Courier, create the shipping label and send the customer the tracking number.', steps: [{ tool: 'WooCommerce', text: 'The order is placed in your store' }, { tool: 'Fan Courier', text: 'The shipping label is created automatically' }, { tool: 'Email', text: 'The customer receives the tracking number' }] },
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
    seo: {
      title: 'Smart Connect: one business process, end to end',
      description: 'We connect one of your business processes, from payment to invoice or request to quote, in 3-4 weeks, with up to 3 applications and one year of support.',
    },
  },
};
