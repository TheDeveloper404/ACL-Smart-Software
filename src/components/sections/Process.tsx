import { getLocale } from 'next-intl/server';
import { getSteps } from '@/data';
import ProcessJourney from './ProcessJourney';

export default async function Process() {
  const locale = await getLocale();
  const en = locale === 'en';
  return <section className="section process" id="proces"><div className="wrap">
    <div className="section-heading"><div><p className="eyebrow">{en ? 'How we work' : 'Cum lucrăm'}</p>
      <h2>{en ? 'From the first conversation' : 'De la prima discuție'}<br /><em>{en ? 'to a working product.' : 'la un produs funcțional.'}</em></h2></div>
      <p>{en ? 'Six stages, with a clear purpose. You know where the project stands and what comes next.' : 'Șase etape, fiecare cu un scop clar. Știi unde se află proiectul și ce urmează.'}</p>
    </div>
    <ProcessJourney steps={getSteps(locale)} locale={locale} />
  </div></section>;
}
