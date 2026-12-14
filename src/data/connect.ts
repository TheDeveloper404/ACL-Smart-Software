import type { ConnectContent } from '@/types';

export const CONNECT_SLUG = 'connect';

// Smart Connect — decizii proprietar (2026-12-03): 4 procese exemplu, 3-4 săptămâni,
// până la 3 aplicații conectate în pachetul de bază. Preț (proprietar, 2026-12-14): de la 1.899 lei, ca pachetul de integrare.
export const CONNECT: Record<'ro' | 'en', ConnectContent> = {
  ro: {
    title: 'Smart Connect',
    tagline: 'Un proces conectat cap-coadă. Datele nu se mai copiază de mână.',
    intro: 'Alegi un proces care îți consumă timp — plăți, programări, oferte sau comenzi. Îl analizăm, conectăm aplicațiile pe care le folosești deja și îți predăm procesul funcțional, verificat și documentat.',
    howItWorks: 'Alegi un proces pe care azi îl faci de mână, în mai multe aplicații. Îl conectăm o singură dată, apoi rulează singur, de fiecare dată când apare o plată, un mesaj, o cerere sau o comandă.',
    price: '1.899 lei',
    term: '3-4 săptămâni',
    limit: 'Până la 3 aplicații conectate',
    processes: [
      {
        title: 'Plată → factură',
        manual: 'Verifici plata, emiți factura și o trimiți pe email.',
        steps: [
          { tool: 'Stripe', text: 'Confirmă plata din site' },
          { tool: 'SmartBill', text: 'Emite automat factura' },
          { tool: 'Email', text: 'Factura ajunge la client' },
        ],
      },
      {
        title: 'Mesaj → programare',
        manual: 'Ceri detalii, cauți o oră liberă și notezi programarea.',
        steps: [
          { tool: 'WhatsApp', text: 'Clientul cere o programare' },
          { tool: 'AI', text: 'Află serviciul și ora potrivită' },
          { tool: 'Google Calendar', text: 'Salvează programarea' },
        ],
      },
      {
        title: 'Cerere → ofertă',
        manual: 'Copiezi cererea în CRM, scrii oferta și revii la client.',
        steps: [
          { tool: 'Formular', text: 'Preia cererea din site' },
          { tool: 'HubSpot', text: 'Înregistrează toate detaliile în CRM' },
          { tool: 'Gmail', text: 'Oferta pleacă și e urmărită' },
        ],
      },
      {
        title: 'Comandă → livrare',
        manual: 'Copiezi comanda la curier, generezi AWB-ul și trimiți numărul de urmărire.',
        steps: [
          { tool: 'WooCommerce', text: 'Clientul plasează comanda' },
          { tool: 'Fan Courier', text: 'Generează automat AWB-ul' },
          { tool: 'Email', text: 'Clientul primește numărul de urmărire' },
        ],
      },
    ],
    includes: [
      'Harta procesului înainte și după. O aprobi înainte să implementăm.',
      'Aplicațiile conectate în fluxul agreat',
      'Un asistent AI, doar în pașii în care chiar ajută',
      'Verificarea de securitate a integrării: accesuri, chei și datele transmise',
    ],
    forWho: [
      'Firme care copiază de mână datele dintr-o aplicație în alta',
      'Afaceri care fac o factură sau o ofertă după fiecare plată ori cerere',
      'Magazine care trimit comenzile la curier de mână',
    ],
    support: 'Un an de suport gratuit pentru utilizare și remedierea erorilor',
    excludes: [
      'Peste 3 aplicații sau mai mult de un proces primesc o ofertă separată.',
      'Abonamentele și consumul aplicațiilor conectate și ale platformei de automatizare (de exemplu Stripe, n8n, Make sau servicii AI).',
      'Abonamentul platformei de facturare, dacă emiți facturi prin integrare.',
      'Funcționalitățile noi după lansare se stabilesc separat.',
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
    price: '€379',
    term: '3-4 weeks',
    limit: 'Up to 3 connected applications',
    processes: [
      {
        title: 'Payment → invoice',
        manual: 'You check the payment, issue the invoice and email it.',
        steps: [
          { tool: 'Stripe', text: 'Confirms payment on your site' },
          { tool: 'SmartBill', text: 'Issues the invoice automatically' },
          { tool: 'Email', text: 'The customer receives the invoice' },
        ],
      },
      {
        title: 'Message → appointment',
        manual: 'You ask for details, find a free slot and add it to the calendar.',
        steps: [
          { tool: 'WhatsApp', text: 'The customer asks for an appointment' },
          { tool: 'AI', text: 'Finds the right service and time' },
          { tool: 'Google Calendar', text: 'Saves the appointment' },
        ],
      },
      {
        title: 'Request → quote',
        manual: 'You copy the request into your CRM, write the quote and follow up.',
        steps: [
          { tool: 'Form', text: 'Collects the request from your site' },
          { tool: 'HubSpot', text: 'Records all details in your CRM' },
          { tool: 'Gmail', text: 'The quote is sent and followed up' },
        ],
      },
      {
        title: 'Order → delivery',
        manual: 'You copy the order to the courier, create the label and send the tracking number.',
        steps: [
          { tool: 'WooCommerce', text: 'The customer places the order' },
          { tool: 'Fan Courier', text: 'Creates the shipping label automatically' },
          { tool: 'Email', text: 'The customer receives the tracking number' },
        ],
      },
    ],
    includes: [
      'A before-and-after process map for you to approve before we build.',
      'The applications connected in the agreed workflow',
      'An AI assistant, only in the steps where it actually helps',
      'A security check of the integration: access, keys and transferred data',
    ],
    forWho: [
      'Businesses that copy data from one app to another by hand',
      'Businesses that issue an invoice or a quote after every payment or request',
      'Stores that send orders to the courier by hand',
    ],
    support: 'One year of free support for usage help and bug fixes',
    excludes: [
      'More than 3 applications or more than one process require a separate quote.',
      'Subscriptions and usage charges for connected apps and automation platforms such as Stripe, n8n, Make or AI services.',
      'A billing platform subscription if the workflow issues invoices.',
      'New features after launch are agreed separately.',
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
