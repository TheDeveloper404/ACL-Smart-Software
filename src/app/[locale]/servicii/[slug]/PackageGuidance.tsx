import type { ReviewSection } from '@/data/package-guidance';

export default function PackageGuidance({ sections }: { sections: ReviewSection[] }) {
  return sections.map(section => (
    <section className="pkg-facts-wide pkg-facts-guide" key={section.title}>
      <h3>{section.title}</h3>
      <ul>
        {section.items?.map(item => <li key={item}>{item}</li>)}
        {section.points?.map(point => <li key={point.title}><strong>{point.title}.</strong> {point.text}</li>)}
      </ul>
    </section>
  ));
}
