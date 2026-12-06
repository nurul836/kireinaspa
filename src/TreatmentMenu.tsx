import { useState } from 'react'
import { CalendarDays, Clock3, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories, treatments, treatmentPath, priceLabel, timeLabel, type Treatment } from './catalog'
import { Button, Section } from './ui'

function TreatmentFacts({ item }: { item: Treatment }) {
  const duration = item.minutes ?? item.freshaMinutes
  const freshaDetails = [
    item.freshaPrice !== null && item.freshaPrice !== item.price ? priceLabel(item.freshaPrice) : '',
    item.freshaMinutes !== null && item.freshaMinutes !== duration ? timeLabel(item.freshaMinutes) : '',
  ].filter(Boolean)

  return <div className="service-facts">
    <dl className="service-metrics">
      <div><dt>{item.freshaPrice !== null && item.freshaPrice !== item.price ? 'Original menu price' : 'Price'}</dt><dd className="service-price">{priceLabel(item.price)}</dd></div>
      <div><dt>Duration</dt><dd><Clock3 size={16} aria-hidden="true"/>{timeLabel(duration)}</dd></div>
    </dl>
    <p className="service-availability">
      <CalendarDays size={16} aria-hidden="true"/>
      <span>{item.availability === 'listed'
        ? <>Listed on Fresha{freshaDetails.length > 0 && ' · ' + freshaDetails.join(' · ')}</>
        : 'Availability at Reform Fitness unconfirmed · check Fresha'}</span>
    </p>
  </div>
}

export function TreatmentGrid({ items }: { items: Treatment[] }) {
  return <ul className="service-grid" role="list">
    {items.map(item => <li key={item.id} className="service-card">
      <div className="service-summary">
        <h3><Link to={treatmentPath(item)}>{item.name}</Link></h3>
        <p>{item.description}</p>
      </div>
      <div className="service-card-bottom">
        <TreatmentFacts item={item}/>
        <Button to={item.booking} label={'Book Now: ' + item.name + ' on Fresha'}>Book Now</Button>
      </div>
    </li>)}
  </ul>
}

export function TreatmentDetails({ item }: { item: Treatment }) {
  return <Section>
    <div className="service-detail">
      <div className="service-detail-copy">
        <h2>What to expect</h2><p>{item.benefits}</p>
        <h3>Preparation</h3><p>{item.preparation}</p>
        <h3>Aftercare</h3><p>{item.aftercare}</p>
      </div>
      <div className="service-card service-reservation">
        <h2>Treatment menu</h2>
        <TreatmentFacts item={item}/>
        <div className="actions">
          <Button to={item.booking}>Book Now</Button>
          <Button to={'/' + item.category} secondary>Browse Category</Button>
        </div>
      </div>
    </div>
  </Section>
}

export function Catalogue({ category }: { category?: string }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('')
  const [listed, setListed] = useState(false)
  const search = query.trim().toLowerCase()
  const results = treatments.filter(item => {
    const group = categories.find(entry => entry.id === item.category)
    const categoryMatch = !category || item.category === category || (category === 'advanced-skin' && ['dermapen', 'biorepeel'].includes(item.category))
    return categoryMatch && (!filter || item.category === filter) && (!listed || item.availability === 'listed') && (item.name + ' ' + item.description + ' ' + group?.title).toLowerCase().includes(search)
  })

  return <Section className="service-catalogue">
    <h2>{category ? 'Treatment menu' : 'Find a treatment'}</h2>
    <p>Prices and times are from the original menu unless a Fresha value is shown. Check Fresha for current appointment options at Reform Fitness.</p>
    <div className="filters">
      <label><span><Search size={16} aria-hidden="true"/> Search treatments</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Swedish massage"/></label>
      {!category && <label>Category<select value={filter} onChange={event => setFilter(event.target.value)}><option value="">All categories</option>{categories.map(group => <option key={group.id} value={group.id}>{group.title}</option>)}</select></label>}
      <label className="check"><input type="checkbox" checked={listed} onChange={event => setListed(event.target.checked)}/> Verified Fresha listings</label>
    </div>
    <p className="result-count" role="status">{results.length} {results.length === 1 ? 'treatment' : 'treatments'}</p>
    {results.length ? <TreatmentGrid items={results}/> : <p>Try a different search or clear your filters.</p>}
  </Section>
}
