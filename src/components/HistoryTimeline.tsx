import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import shared from '../data/history/shared.json'
import './HistoryTimeline.css'

type Era = keyof typeof shared.eraLabels
type EventType = keyof typeof shared.typeLabels
type HistoryEvent = { year: number; era: Era; type: EventType; title: string; description: string; source: string; cast?: string[]; castSource?: string }
type Highlight = { year: number; works: { title: string; type: EventType; cast: string[]; source: string }[] }
type Country = { id: string; name: string; intro: string; events: HistoryEvent[]; yearHighlights: Highlight[] }
const countries = Object.values(import.meta.glob<{ default: Country }>('../data/history/countries/*.json', { eager: true })).map(module => module.default).sort((a, b) => a.id === 'syria' ? -1 : b.id === 'syria' ? 1 : a.name.localeCompare(b.name, 'ar'))

export default function HistoryTimeline() {
  const [params, setParams] = useSearchParams()
  const country = countries.find(item => item.id === params.get('country')) ?? countries[0]
  const timeline = useRef<HTMLOListElement>(null)
  const entries = [
    { kind: 'event' as const, event: shared.openingEvent as HistoryEvent, origin: true, firstCountry: false },
    ...country.events.map((event, index) => ({ kind: 'event' as const, event, origin: false, firstCountry: index === 0 })),
    ...country.yearHighlights.map(highlight => ({ kind: 'year' as const, highlight })),
  ].sort((a, b) => (a.kind === 'event' ? a.event.year : a.highlight.year) - (b.kind === 'event' ? b.event.year : b.highlight.year))

  useEffect(() => {
    const nodes = timeline.current?.querySelectorAll<HTMLElement>('.history-event')
    if (!nodes) return
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.12 })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [country.id])

  return <section className="history-page" dir="rtl">
    <div className="history-hero">
      <h1>{shared.title}</h1>
      <div className="history-country-picker" role="group" aria-label={shared.chooseCountry}>
        <span>{shared.chooseCountry}</span>
        {countries.map(item => <button key={item.id} type="button" className={item.id === country.id ? 'selected' : ''} aria-pressed={item.id === country.id} onClick={() => setParams({ country: item.id })}>{item.name}</button>)}
      </div>
    </div>
    <ol className="history-timeline" key={country.id} ref={timeline} aria-label={`تاريخ السينما والتلفزيون في ${country.name}`}>
      {entries.map((entry, index) => entry.kind === 'year' ? <li className="history-year" key={`year-${entry.highlight.year}`}>
        <div className="history-year-marker" aria-hidden="true"><span/></div>
        <details className="history-year-details"><summary><time dateTime={String(entry.highlight.year)} dir="ltr">{entry.highlight.year}</time><span>{shared.yearWorks}</span></summary>
          <div className="history-year-works">{entry.highlight.works.map(work => <article key={work.title}><span>{shared.typeLabels[work.type]}</span><h3>{work.title}</h3><p><strong>{shared.castLabel}:</strong> {work.cast.join('، ')}</p></article>)}</div>
        </details>
      </li> : <li className={`history-event${entry.origin ? ' history-world-origin' : ''}`} data-era={entry.event.era} key={`${entry.event.year}-${entry.event.title}`} style={{ '--event-index': index } as React.CSSProperties}>
        <div className="history-marker" aria-hidden="true"><span/></div>
        <div className="history-card">
          <div className="history-card-top"><time dateTime={String(entry.event.year)} dir="ltr">{entry.event.year}</time><div className="history-card-tags"><span className="history-type">{shared.typeLabels[entry.event.type]}</span><span className="history-era">{shared.eraLabels[entry.event.era]}</span></div></div>
          {entry.firstCountry && <span className="history-country-beginning">{shared.countryBeginning} {country.name}</span>}
          <h2>{entry.event.title}</h2><p>{entry.event.description}</p>
          {entry.event.cast && <div className="history-cast"><strong>{shared.castLabel}</strong><span>{entry.event.cast.length ? entry.event.cast.join('، ') : shared.castUnavailable}</span></div>}
        </div>
      </li>)}
    </ol>
    <div className="history-ending"><span aria-hidden="true">✦</span><h2>{shared.ending}</h2><p>{shared.endingDescription}</p></div>
  </section>
}
