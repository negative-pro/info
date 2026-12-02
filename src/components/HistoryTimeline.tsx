import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import shared from '../data/history/shared.json'
import './HistoryTimeline.css'

type Era = keyof typeof shared.eraLabels
type EventType = keyof typeof shared.typeLabels
type HistoryEvent = { year: number; era: Era; type: EventType; title: string; description: string; source: string }
type Country = { id: string; name: string; intro: string; events: HistoryEvent[] }
const countries = Object.values(import.meta.glob<{ default: Country }>('../data/history/countries/*.json', { eager: true })).map(module => module.default).sort((a, b) => a.id === 'syria' ? -1 : b.id === 'syria' ? 1 : a.name.localeCompare(b.name, 'ar'))

export default function HistoryTimeline() {
  const [params, setParams] = useSearchParams()
  const country = countries.find(item => item.id === params.get('country')) ?? countries[0]
  const timeline = useRef<HTMLOListElement>(null)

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
      <span className="history-kicker">{shared.scrollHint}</span>
      <h1>{shared.title}</h1>
      <p>{shared.description}</p>
      <div className="history-country-picker" role="group" aria-label={shared.chooseCountry}>
        <span>{shared.chooseCountry}</span>
        {countries.map(item => <button key={item.id} type="button" className={item.id === country.id ? 'selected' : ''} aria-pressed={item.id === country.id} onClick={() => setParams({ country: item.id })}>{item.name}</button>)}
      </div>
      <div className="history-hero-bottom"><strong>{country.name}</strong><span>{country.intro}</span></div>
    </div>
    <ol className="history-timeline" key={country.id} ref={timeline} aria-label={`تاريخ السينما والتلفزيون في ${country.name}`}>
      {[shared.openingEvent as HistoryEvent, ...country.events].map((event, index) => <li className={`history-event${index === 0 ? ' history-world-origin' : ''}`} data-era={event.era} key={`${event.year}-${event.title}`} style={{ '--event-index': index } as React.CSSProperties}>
        <div className="history-marker" aria-hidden="true"><span/></div>
        <div className="history-card">
          <div className="history-card-top"><time dateTime={String(event.year)} dir="ltr">{event.year}</time><span className="history-era">{shared.eraLabels[event.era]}</span></div>
          {index === 1 && <span className="history-country-beginning">{shared.countryBeginning} {country.name}</span>}
          <span className="history-type">{shared.typeLabels[event.type]}</span>
          <h2>{event.title}</h2><p>{event.description}</p>
        </div>
      </li>)}
    </ol>
    <div className="history-ending"><span aria-hidden="true">✦</span><h2>{shared.ending}</h2><p>{shared.endingDescription}</p></div>
  </section>
}
