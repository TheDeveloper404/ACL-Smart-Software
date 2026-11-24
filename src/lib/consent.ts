// Consimțământ pentru tehnologiile opționale (Legea 506/2004 art. 4 alin. (5), (5^2)-(5^6), modificată
// prin Legea 219/2026; GDPR art. 7). Totul este default-deny: fără o înregistrare validă, nicio
// tehnologie opțională nu pornește. Detalii și decizii: docs/compliance/privacy-and-cookie-compliance.md.

export const CONSENT_KEY = 'acl-cookie-consent';
export const CONSENT_SCHEMA_VERSION = 2;
/** Se schimbă DOAR când scopurile sau informarea se schimbă material — o valoare nouă cere din nou alegerea. */
export const CONSENT_POLICY_VERSION = '2026-11-24';
/** Reînnoire după 12 luni de la ultima alegere (decizie de proiect, nu termen legal). */
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
const CLOCK_SKEW_MS = 24 * 60 * 60 * 1000;
const CONSENT_EVENT = 'acl-consent-change';
export const OPEN_SETTINGS_EVENT = 'acl-open-cookie-settings';

export type ConsentPurpose = 'analytics' | 'performance';
export const CONSENT_PURPOSES: readonly ConsentPurpose[] = ['analytics', 'performance'];
export type ConsentPurposes = Record<ConsentPurpose, boolean>;
export type ConsentAction = 'accept_all' | 'reject_all' | 'custom';

export interface ConsentRecord {
  schema: typeof CONSENT_SCHEMA_VERSION;
  policy: string;
  purposes: ConsentPurposes;
  action: ConsentAction;
  /** Momentul primei alegeri sub această versiune de politică (ISO). */
  createdAt: string;
  /** Momentul ultimei alegeri, modificări sau retrageri (ISO). */
  updatedAt: string;
  /** Prezent doar când un refuz din formatul vechi a fost păstrat. */
  migratedFrom?: 'v1-declined';
}

export const NO_PURPOSES: ConsentPurposes = { analytics: false, performance: false };
export const ALL_PURPOSES: ConsentPurposes = { analytics: true, performance: true };

/** Scripturile injectate de SDK-urile Vercel (producție: /_vercel/..., dezvoltare: va.vercel-scripts.com). */
const TRACKER_SCRIPTS: Record<ConsentPurpose, string> = {
  analytics: 'script[src*="/_vercel/insights/"], script[src*="va.vercel-scripts.com/v1/script"]',
  performance: 'script[src*="speed-insights/script"]',
};
/** Cheie citită de scriptul Vercel Web Analytics (scrisă doar de funcția `identify`, nefolosită aici). */
const TRACKER_STORAGE: Record<ConsentPurpose, string[]> = { analytics: ['__va_attribution'], performance: [] };

// Alegere făcută când Local Storage nu este disponibil: ascunde bannerul pentru pagina curentă, dar
// NU activează nimic — fără înregistrare persistată nu există dovada cerută de alin. (5^6).
let unpersistedChoice = false;

function validDate(value: unknown): number | null {
  if (typeof value !== 'string') return null;
  const time = Date.parse(value);
  return Number.isNaN(time) || new Date(time).toISOString() !== value ? null : time;
}

/** Validează strict; orice abatere (format vechi, alt schema/politică, expirat, inconsecvent) → null. */
export function parseConsent(raw: string | null, now: number = Date.now()): ConsentRecord | null {
  if (!raw) return null;
  let value: unknown;
  try { value = JSON.parse(raw); } catch { return null; }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  if (record.schema !== CONSENT_SCHEMA_VERSION || record.policy !== CONSENT_POLICY_VERSION) return null;
  const purposes = record.purposes as Record<string, unknown> | null;
  if (!purposes || typeof purposes !== 'object' || Array.isArray(purposes)) return null;
  if (Object.keys(purposes).length !== CONSENT_PURPOSES.length) return null;
  if (!CONSENT_PURPOSES.every(purpose => typeof purposes[purpose] === 'boolean')) return null;
  const all = CONSENT_PURPOSES.every(purpose => purposes[purpose] === true);
  const none = CONSENT_PURPOSES.every(purpose => purposes[purpose] === false);
  if (record.action === 'accept_all' ? !all : record.action === 'reject_all' ? !none : record.action !== 'custom') return null;
  if (record.migratedFrom !== undefined && (record.migratedFrom !== 'v1-declined' || !none)) return null;
  const created = validDate(record.createdAt);
  const updated = validDate(record.updatedAt);
  if (created === null || updated === null || created > updated) return null;
  if (updated > now + CLOCK_SKEW_MS || now - updated > CONSENT_MAX_AGE_MS) return null;
  return value as ConsentRecord;
}

function readRaw(): string | null {
  try { return window.localStorage.getItem(CONSENT_KEY); } catch { return null; }
}

export function readConsent(): ConsentRecord | null {
  return parseConsent(readRaw());
}

/** Bannerul se afișează doar cât timp nu există o alegere (validă sau făcută fără storage). */
export function hasDecided(): boolean {
  return readConsent() !== null || unpersistedChoice;
}

export function isPurposeAllowed(purpose: ConsentPurpose): boolean {
  return readConsent()?.purposes[purpose] === true;
}

/** Snapshot primitiv pentru useSyncExternalStore: "" = nimic permis. */
export function consentSnapshot(): string {
  const record = readConsent();
  return record ? CONSENT_PURPOSES.filter(purpose => record.purposes[purpose]).join(',') : '';
}

/**
 * Formatul vechi era un șir simplu. „declined” rămâne refuz (fără a cere din nou); „accepted” nu are
 * moment dovedibil și grupa două scopuri într-un singur acord, deci este șters și alegerea se cere din nou.
 */
export function migrateLegacyConsent(now: number = Date.now()): void {
  const raw = readRaw();
  if (raw !== 'accepted' && raw !== 'declined') return;
  try {
    if (raw === 'accepted') { window.localStorage.removeItem(CONSENT_KEY); return; }
    const at = new Date(now).toISOString();
    const record: ConsentRecord = { schema: CONSENT_SCHEMA_VERSION, policy: CONSENT_POLICY_VERSION, purposes: { ...NO_PURPOSES }, action: 'reject_all', createdAt: at, updatedAt: at, migratedFrom: 'v1-declined' };
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
  } catch {}
}

/** Oprește ce a fost pornit pentru scopurile nepermise. Întoarce true dacă pagina trebuie reîncărcată. */
function stopWithdrawn(withdrawn: ConsentPurpose[]): boolean {
  let reload = false;
  for (const purpose of withdrawn) {
    for (const key of TRACKER_STORAGE[purpose]) { try { window.localStorage.removeItem(key); } catch {} }
    if (document.querySelector(TRACKER_SCRIPTS[purpose])) reload = true;
  }
  return reload;
}

export function saveConsent(purposes: ConsentPurposes, action: ConsentAction, now: number = Date.now()): void {
  const previous = readConsent();
  const at = new Date(now).toISOString();
  const record: ConsentRecord = {
    schema: CONSENT_SCHEMA_VERSION, policy: CONSENT_POLICY_VERSION,
    purposes: { analytics: purposes.analytics === true, performance: purposes.performance === true },
    action, createdAt: previous?.createdAt ?? at, updatedAt: at,
  };
  const serialized = JSON.stringify(record);
  let persisted = false;
  try { window.localStorage.setItem(CONSENT_KEY, serialized); persisted = readRaw() === serialized; } catch {}
  if (!persisted) unpersistedChoice = true;
  const effective = persisted ? record.purposes : NO_PURPOSES;
  // Orice scop nepermis acum e tratat ca retras, inclusiv unul pornit înainte în această pagină.
  const mustReload = stopWithdrawn(CONSENT_PURPOSES.filter(purpose => !effective[purpose]));
  window.dispatchEvent(new Event(CONSENT_EVENT));
  // SDK-urile Vercel nu au teardown: scriptul rămâne încărcat după demontare. Reîncărcarea pornește o
  // pagină curată, fără scripturi; până atunci beforeSend (mai jos) aruncă orice eveniment.
  if (mustReload) window.location.reload();
}

export function subscribeConsent(listener: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === CONSENT_KEY) listener();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(CONSENT_EVENT, listener);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CONSENT_EVENT, listener);
  };
}

// Dialogul se încarcă dinamic (ssr:false): o cerere făcută înainte de montarea lui rămâne în așteptare.
let settingsRequested = false;

export function openCookieSettings(): void {
  settingsRequested = true;
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

export function takeSettingsRequest(): boolean {
  const requested = settingsRequested;
  settingsRequested = false;
  return requested;
}

// Verificate la fiecare trimitere: o retragere din alt tab oprește imediat evenimentele scriptului deja
// încărcat (ambele scripturi Vercel ignoră evenimentul când beforeSend întoarce null).
export function analyticsBeforeSend<T>(event: T): T | null {
  return isPurposeAllowed('analytics') ? event : null;
}

export function speedInsightsBeforeSend<T>(event: T): T | null {
  return isPurposeAllowed('performance') ? event : null;
}
