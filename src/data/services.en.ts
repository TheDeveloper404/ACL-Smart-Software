import type { Service } from '@/types';

export const SERVICES_EN: Service[] = [
  {
    "slug": "ai",
    "title": "API integrations and AI assistants",
    "need": "You want less manual work",
    "feature": "integration",
    "problems": [
      { "pkg": "integration", "before": "You copy the same data from one app to another: payments into invoicing, orders to the courier.", "after": "Your applications are connected and data moves on its own. You only check." },
      { "pkg": "customer-assistant", "before": "Enquiries that arrive in the evening or at the weekend go unanswered.", "after": "The assistant replies, asks for missing details and saves the appointment in your calendar." },
      { "pkg": "shop-assistant", "before": "Shoppers keep asking where their order is or which product suits them.", "after": "The assistant recommends products from your catalogue and shows each customer only their own order status." },
      { "pkg": "ai-readiness", "before": "You have heard about AI but don't know whether it is worth it for your business.", "after": "You get a clear recommendation: where AI helps, what it costs each month and what to build first." }
    ],
    "fact": { "value": "3", "label": "applications connected in the base Smart Connect package" },
    "short": "We connect the applications you already use — payments, invoicing, calendar, CRM, store — and put an AI assistant in charge of customer enquiries.",
    "tags": [
      "API integrations",
      "Automation",
      "AI assistants"
    ],
    "tagline": "Connected applications. Captured enquiries. Less repetitive work.",
    "longDesc": "We connect your website to Stripe, SmartBill, WhatsApp, Google Calendar or your CRM, through APIs or platforms such as n8n and Make. Where it helps, we add an AI assistant that answers customers and carries the enquiry through to the end.",
    "packages": [
      {
        "id": "integration",
        "name": "Automation between applications",
        "from": "€379",
        "duration": "Estimated after checking the applications",
        "model": "API integrations and automation",
        "includes": [
          "We connect your website to payments, invoicing, CRM, couriers or suppliers",
          "We use n8n, Make or existing connectors; we write code only where a link is missing",
          "We test the workflow end to end, including errors: failed payment, missing data"
        ],
        "deliverable": "A workflow that runs on its own. Example: a confirmed Stripe payment issues the invoice in SmartBill and emails it to the customer.",
        "priceNote": "From €379 for the agreed scope. External service subscriptions (n8n, Make, invoicing) are discussed separately."
      },
      {
        "id": "customer-assistant",
        "name": "AI assistant on WhatsApp and your website",
        "from": "€699",
        "duration": "Estimated after defining the workflow",
        "model": "AI assistants",
        "includes": [
          "An assistant on your website or WhatsApp Business, trained on information about your services",
          "Asks for missing details and saves the appointment in Google Calendar or sends it to your team",
          "Hands the conversation over to a person in the agreed situations"
        ],
        "deliverable": "An assistant that takes the enquiry, asks for the details and books the appointment — including evenings and weekends.",
        "priceNote": "From €699 for the agreed workflow. AI platform and WhatsApp Business costs are estimated separately."
      },
      {
        "id": "shop-assistant",
        "name": "AI assistant for your online store",
        "from": "€799",
        "duration": "Estimated after checking the store",
        "model": "AI assistants",
        "includes": [
          "Integrated into WooCommerce, Shopify or your store platform",
          "Recommends products from the catalog and answers questions about order status",
          "Customers only see their own order data; exceptions go to your team"
        ],
        "deliverable": "An assistant that helps shoppers choose the right product and tells them where their order is.",
        "priceNote": "From €799 for the agreed store and features. Subscriptions and AI usage are discussed separately."
      },
      {
        "id": "ai-readiness",
        "name": "AI assessment for your business",
        "from": "€499",
        "duration": "1–2 weeks",
        "model": "Assessment before implementation",
        "includes": [
          "We analyse 1–2 processes and the data you use",
          "We compare an AI solution with a non-AI one, with risks and estimated monthly costs",
          "A clear recommendation: whether it is worth it and what to build first"
        ],
        "deliverable": "A report with the processes suited to AI, estimated costs and next steps.",
        "priceNote": "From €499 for 1–2 processes. If you continue with implementation, the amount is deducted from the quote."
      }
    ],
    "pricing": {
      "from": "€379",
      "duration": "After checking applications and the workflow",
      "model": "Implementation with an agreed scope"
    },
    "timeline": "Agreed after defining the workflow",
    "seo": {
      "title": "AI assistants and API integrations for businesses",
      "description": "AI assistants for enquiries, appointments and online stores, connected to the apps you already use: payments, invoicing, calendar, CRM."
    }
  },
  {
    "slug": "produse",
    "title": "Websites, portals and SaaS",
    "need": "You are building something new",
    "feature": "app-web",
    "problems": [
      { "pkg": "website", "before": "Customers look for you online and find nothing clear about your business.", "after": "A fast, mobile-first website with your services and a simple way to get in touch." },
      { "pkg": "online-store", "before": "You sell through messages and phone calls, and orders get lost.", "after": "Customers choose, pay by card and receive their order; you see every order in one panel." },
      { "pkg": "app-web", "before": "You work in Excel and email, and your data is scattered.", "after": "A portal with role-based accounts, where requests and documents live in one place." },
      { "pkg": "mvp-saas", "before": "You want to sell software by subscription but don't have the product yet.", "after": "A SaaS product with separate customer accounts and online subscription payments." },
      { "pkg": "product-mvp", "before": "You have an idea but don't know whether people will use it.", "after": "A first version with the core flow, tested with real users before you invest more." }
    ],
    "fact": { "value": "1 year", "label": "of free support after launch, for the delivered product" },
    "short": "From a company website to a user portal or a product sold through subscriptions.",
    "tags": [
      "Websites",
      "Portals",
      "SaaS products"
    ],
    "tagline": "A product built around what people need to do.",
    "longDesc": "We build in stages, with a demo roughly every two weeks, so you see the product as it develops. At handover you get the code and administration instructions.",
    "packages": [
      {
        "id": "website",
        "name": "Company website",
        "from": "€439",
        "duration": "2–3 weeks",
        "model": "Agreed pages and content",
        "includes": [
          "Design built on your identity, mobile first",
          "Contact form and technical SEO",
          "Launch on your domain, with code access"
        ],
        "deliverable": "A public website that clearly explains what you do and how to contact you.",
        "priceNote": "From €439 for a presentation website with agreed pages. Shop, portal and application features are estimated separately."
      },
      {
        "id": "online-store",
        "name": "Online store",
        "from": "€699",
        "duration": "Estimated after defining the catalogue and payments",
        "model": "Selling online, with payments and delivery",
        "includes": [
          "Product catalogue, cart and checkout, built for mobile",
          "Online card payments, connected to invoicing and courier",
          "Panel for products, stock and orders"
        ],
        "deliverable": "An online store where customers choose products, pay by card and receive their order, while you manage everything from one panel.",
        "priceNote": "From €699 for the agreed catalogue, payment methods and connected applications (invoicing, courier). Payment processor fees are paid separately."
      },
      {
        "id": "app-web",
        "name": "Web application or portal",
        "from": "€2,799",
        "duration": "5–8 weeks",
        "model": "Agreed workflows and features",
        "includes": [
          "User accounts and roles",
          "Tools for the main workflows and the integrations in the quote",
          "Tests, launch and administration instructions"
        ],
        "deliverable": "An application or portal for customers, your team, students or teachers.",
        "priceNote": "From €2,799 for agreed main workflows and roles. Additional features and integrations are quoted separately."
      },
      {
        "id": "mvp-saas",
        "name": "SaaS product",
        "from": "€2,999",
        "duration": "6–10 weeks",
        "model": "First version with agreed scope",
        "includes": [
          "Accounts, with each customer’s data kept separate",
          "Subscriptions and online payments",
          "Admin panel, tests and launch"
        ],
        "deliverable": "A first version of your SaaS product, ready for customers to use.",
        "priceNote": "From €2,999 for the first SaaS version with agreed essential features. Expansion after validation is estimated separately."
      },
      {
        "id": "product-mvp",
        "name": "MVP for your idea",
        "from": "Request a quote",
        "duration": "Estimated after defining the first version",
        "model": "Essential features for validation",
        "includes": [
          "We define the users and the problem to solve",
          "We build only the main workflow",
          "Launch for the first users and a plan for the next version"
        ],
        "deliverable": "A working first version to test your idea with users before expanding the product.",
        "priceNote": "A first version can mean different things. We define its essential workflow before setting a budget."
      }
    ],
    "pricing": {
      "from": "€439",
      "duration": "Website: 2–3 weeks; portal or SaaS: 5–10",
      "model": "Agreed project scope"
    },
    "timeline": "2–10 weeks, indicative",
    "seo": {
      "title": "Company websites, web portals and SaaS development",
      "description": "Company website from €439, web app or portal from €2,799, SaaS product from €2,999. Demos about every two weeks, and the code is yours."
    }
  },
  {
    "slug": "consultanta",
    "title": "Consultation, audit and maintenance",
    "need": "You already have an application",
    "feature": "security-audit",
    "problems": [
      { "pkg": "security-audit", "before": "You are launching an application and don't know whether customer data is protected.", "after": "A report with the issues found, evidence for each one and the order in which to fix them." },
      { "pkg": "ai-app-review", "before": "You built your app yourself, with AI, and don't know whether it is safe for customers.", "after": "A list of the issues found, ordered by severity, and what to fix first." },
      { "pkg": "maintenance", "before": "Nobody is left to update and fix the application you were handed.", "after": "Periodic updates and checks, with bugs fixed within the package." },
      { "pkg": "modernization", "before": "The application runs on old technology, and every change is slow and risky.", "after": "A staged plan: what to modernise first, with tests and a rollback option." },
      { "pkg": "data-migration", "before": "You are changing systems, but your data sits in spreadsheets and an old application, and moving it by hand is slow and error-prone.", "after": "Your data reaches the new system clean and checked, with a rollback option." },
      { "pkg": "project-consultation", "before": "You want to build something but don't know where to start.", "after": "A clear plan: what is worth building, in what order and on what budget." }
    ],
    "fact": { "value": "OWASP", "label": "ASVS and Top 10 — the standards we audit against" },
    "short": "We plan new projects, assess existing applications and provide support after launch.",
    "tags": [
      "Project planning",
      "Web and API audits",
      "Post-launch support"
    ],
    "tagline": "Understand what needs checking and what to fix first.",
    "longDesc": "We check your application’s security against OWASP, maintain it after launch or help you plan what to build.",
    "packages": [
      {
        "id": "security-audit",
        "name": "Security audit and code review",
        "from": "€799",
        "duration": "1 day–1 week",
        "model": "Authorised and agreed scope",
        "includes": [
          "Checks within the agreed scope, against OWASP ASVS and Top 10",
          "Code review: authorisation, validation, secrets and dependencies — including AI-generated applications",
          "Evidence for every issue found",
          "Report with impact and remediation order"
        ],
        "deliverable": "An audit report with documented issues and remediation recommendations.",
        "priceNote": "From €799 for the agreed scope and audit report. Remediation is quoted separately."
      },
      {
        "id": "ai-app-review",
        "name": "AI-built app check",
        "from": "€199",
        "duration": "2–3 business days",
        "model": "Fixed check, no production access",
        "includes": [
          "Keys and passwords left in the code or visible in the browser",
          "Database access rules: can one customer see another customer's data?",
          "Accounts and roles: who may see and change what",
          "Payments and personal data (GDPR)",
          "Backup: what happens if the app goes down or data is deleted",
          "Monthly costs that grow with your users: AI usage and hosting"
        ],
        "deliverable": "A list of the issues found, ordered by severity, and what we recommend fixing first.",
        "priceNote": "From €199 for the app check. Fixes are quoted separately; if you then choose the full audit or the fixes, the amount is deducted from the quote."
      },
      {
        "id": "maintenance",
        "name": "Application maintenance",
        "from": "€299 / month",
        "duration": "Monthly collaboration",
        "model": "Agreed work and availability",
        "includes": [
          "Periodic updates and checks",
          "Bug fixes within the package",
          "Usage support and progress reporting"
        ],
        "deliverable": "A maintenance plan with clear activities and conditions.",
        "priceNote": "From €299 per month. Tasks, allocated time and availability are agreed in the quote; interventions are not unlimited."
      },
      {
        "id": "modernization",
        "name": "Application modernisation assessment",
        "from": "€599",
        "duration": "1–2 weeks",
        "model": "Assessment before migration",
        "includes": [
          "We review the code, dependencies, database and infrastructure",
          "Risks ordered by impact: what is outdated and what could break",
          "A staged modernisation plan, with tests and a rollback option"
        ],
        "deliverable": "A staged modernisation plan, with risks and estimates for each stage.",
        "priceNote": "From €599 for the assessment. The migration is quoted separately, after the assessment."
      },
      {
        "id": "data-migration",
        "name": "Data migration",
        "from": "€499",
        "duration": "Estimated after reviewing the data",
        "model": "Checked transfer, with a rollback option",
        "includes": [
          "A review of your existing data: spreadsheets, the old application or another platform",
          "Cleaning duplicates and incomplete records, based on agreed rules",
          "A test migration, checked together with you",
          "The full migration, with checks and a rollback option"
        ],
        "deliverable": "Your data moved to the new system and checked, plus a report of what was moved.",
        "priceNote": "From €499 for the agreed data sources and volume. The final price depends on how clean the data is."
      },
      {
        "id": "project-consultation",
        "name": "Consultation for your project",
        "from": "€49 / hour",
        "duration": "Agreed sessions and deliverables",
        "model": "Planning or reviewing an existing product",
        "includes": [
          "Goals, users and budget",
          "Review of the idea or existing application",
          "Staged implementation plan, with priorities"
        ],
        "deliverable": "A clear recommendation and plan for what to build or improve.",
        "priceNote": "From €49 per hour. The number of hours and the deliverables are agreed together."
      }
    ],
    "pricing": {
      "from": "€799",
      "duration": "Audit estimate follows scope definition",
      "model": "Fixed audit; optional monthly maintenance"
    },
    "timeline": "Audit: 1 day–1 week, indicative",
    "seo": {
      "title": "Web security audit, maintenance and IT consulting",
      "description": "Web and API security audit based on OWASP from €799, monthly maintenance from €299 and consulting for new projects or existing applications."
    }
  }
];
