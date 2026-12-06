import Image from 'next/image';
import type { Case } from '@/types';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import { projectAnchor } from '@/lib/project-selection';

interface Props { cases: Case[]; labels?: { done: string; link: string; problem: string; built: string; how: string }; }
const DEFAULT_LABELS = { done: 'Realizat', link: 'Vezi proiectul', problem: 'Problema', built: 'Ce am construit', how: 'Cum' };

/**
 * /portofoliu (decizie proprietar 2026-12-06: „Ce am construit” mutat de pe Acasă aici): fiecare proiect ca rând
 * alternant — problema, ce am construit, cum (funcțiile și integrările reale), captura și linkul spre site.
 * Ancorele `projectAnchor()` și clasele `article.case` / `.case-done-badge` rămân (folosite de linkuri și teste).
 */
export default function PortofoliuGrid({ cases, labels = DEFAULT_LABELS }: Props) {
  return <section className="section"><div className="wrap"><ol className="cases case-list">
    {cases.map((c, i) => <li key={c.slug}><article className="case" id={projectAnchor(c.slug)} data-slug={c.slug} data-side={i % 2 ? 'right' : 'left'}>
      <div className="case-body">
        <div className="case-meta"><span>{String(i + 1).padStart(2, '0')}</span><span>{c.tag}</span><span>{c.year}</span></div>
        <h3>{c.title}</h3>
        <p className="case-label">{labels.problem}</p>
        <p className="case-problem">{c.problem}</p>
        <p className="case-label">{labels.built}</p>
        <p className="case-built">{c.desc}</p>
        <p className="case-label">{labels.how}</p>
        <ul className="case-how">{c.how.map(item => <li key={item}>{item}</li>)}</ul>
        {c.link && <a href={c.link} target="_blank" rel="noopener noreferrer" className="read-more" aria-label={`${labels.link}: ${c.label}`}>
          {labels.link}<ArrowUpRightIcon size={18} aria-hidden="true" /></a>}
      </div>
      <div className="case-img">{c.image && <Image src={c.image} alt={c.title} width={1440} height={900} sizes="(max-width: 1000px) 100vw, 50vw" />}
        <span className="case-done-badge">{labels.done}</span></div>
    </article></li>)}
  </ol></div></section>;
}
