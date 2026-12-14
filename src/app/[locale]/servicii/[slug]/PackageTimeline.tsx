export default function PackageTimeline({ locale, steps }: { locale: string; steps: { title: string; text: string }[] }) {
  return (
    <section className="pkg-page-section pkg-timeline-section" aria-labelledby="package-timeline-title">
      <div className="wrap">
        <h2 className="pkg-page-title" id="package-timeline-title">{locale === 'en' ? 'What happens after you contact us' : 'Ce urmează după ce ne scrii'}</h2>
        <ol className="pkg-timeline">
          {steps.map((step, index) => <li key={step.title}>
            <span className="pkg-timeline-n" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}
