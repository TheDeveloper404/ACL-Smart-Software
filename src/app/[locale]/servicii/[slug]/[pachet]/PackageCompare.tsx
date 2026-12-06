/** „Ce include / Ce nu include” pe pagina unui pachet: două coloane, fără borduri. */
export default function PackageCompare({ includes, excludes, locale }: { includes: string[]; excludes: string[]; locale: string }) {
  const en = locale === 'en';
  return <section className="pkg-page-section"><div className="wrap pkg-page-pair">
    <div><h2 className="pkg-page-title">{en ? 'What is included' : 'Ce include'}</h2>
      <ul className="pkg-page-list" data-tone="yes">{includes.map(item => <li key={item}>{item}</li>)}</ul></div>
    <div><h2 className="pkg-page-title">{en ? 'What is not included' : 'Ce nu include'}</h2>
      <ul className="pkg-page-list" data-tone="no">{excludes.map(item => <li key={item}>{item}</li>)}</ul></div>
  </div></section>;
}
