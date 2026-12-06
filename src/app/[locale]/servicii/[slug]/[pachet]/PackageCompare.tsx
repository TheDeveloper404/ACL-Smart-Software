import { CheckIcon } from '@phosphor-icons/react/dist/ssr/Check';

/** „Ce primești” (panou verde cu bife) și „Ce nu include” (chenar punctat, discret) pe pagina unui pachet. */
export default function PackageCompare({ includes, excludes, support, locale }: { includes: string[]; excludes: string[]; support: boolean; locale: string }) {
  const en = locale === 'en';
  return <section className="pkg-page-section"><div className="wrap">
    <h2 className="pkg-page-title">{en ? 'What you get' : 'Ce primești'}</h2>
    <div className="pkg-get">
      <div className="pkg-get-yes">
        <ul>{includes.map(item => <li key={item}><span className="pkg-check" aria-hidden="true"><CheckIcon size={14} weight="bold" /></span>{item}</li>)}</ul>
        {support && <p className="pkg-get-extra">{en ? '+ One year of free support' : '+ Un an de suport gratuit'}</p>}
      </div>
      <div className="pkg-get-no">
        <p className="pkg-get-no-label">{en ? 'Not included' : 'Ce nu include'}</p>
        <ul>{excludes.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  </div></section>;
}
