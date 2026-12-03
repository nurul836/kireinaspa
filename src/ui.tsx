import { useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, ChevronRight, Menu, X, MapPin, Instagram, CalendarDays, Search } from 'lucide-react'
import { motion, MotionConfig } from 'framer-motion'
import { categories, treatments, treatmentPath, priceLabel, timeLabel, type Treatment } from './catalog'
import { photo, site, phoneLink } from './config'

export function Button({to, children, secondary = false}: {to: string; children: ReactNode; secondary?: boolean}) {
  const className = 'button' + (secondary ? ' secondary' : '')
  return to.startsWith('/') ? <Link className={className} to={to}>{children}</Link> : <a className={className} href={to}>{children}</a>
}
export function Brand() {
  return <Link to="/" className="brand" aria-label="Kireina Beauty and Spa home"><img src={import.meta.env.BASE_URL + 'images/kireina-logo.avif'} alt="" width={690} height={382}/></Link>
}
export function Header() {
  const [menu, setMenu] = useState(false)
  const [treat, setTreat] = useState(false)
  return <header className="header" onKeyDown={event => {if (event.key === 'Escape') {setMenu(false); setTreat(false)}}}>
    {site.temporary && <Link to="/contact" className="notice"><MapPin size={14}/> Temporarily welcoming you at Reform Fitness Petone <ChevronRight size={14}/></Link>}
    <div className="nav-shell">
      <Brand/>
      <button className="menu-toggle" aria-controls="main-nav" aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
      <nav id="main-nav" className={menu ? 'nav open' : 'nav'} aria-label="Main navigation" onClick={event => {if ((event.target as Element).closest('a')) {setMenu(false);setTreat(false)}}}>
        <div className="drawer-brand"><Brand/></div>
        <NavLink to="/" end>Home</NavLink><NavLink to="/about">About</NavLink>
        <button aria-expanded={treat} aria-controls="treatments-nav" onClick={() => setTreat(!treat)}>Treatments <ChevronDown size={14}/></button>
        <div id="treatments-nav" hidden={!treat} className="mega">
          <Link to="/treatments">All Treatments</Link>{categories.map(group => <Link key={group.id} to={'/' + group.id}>{group.title}</Link>)}
        </div>
        <NavLink to="/spa-packages">Packages</NavLink><NavLink to="/gift-vouchers">Gift Vouchers</NavLink><NavLink to="/shop">Shop</NavLink><NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="desktop-book"><Button to="/book">Book Now</Button></div>
    </div>
  </header>
}
export function Footer() {
  return <><footer><div className="wrap footer-grid">
    <div><Brand/><p>Japanese-inspired beauty and wellness in Petone, Lower Hutt.</p><a href={site.instagram} aria-label="Kireina on Instagram"><Instagram size={20}/></a></div>
    <div><h2>Explore</h2><Link to="/about">Our story</Link><Link to="/team">Our team</Link><Link to="/reviews">Reviews</Link><Link to="/offers">Offers</Link><Link to="/faq">FAQs</Link></div>
    <div><h2>Treatments</h2><Link to="/treatments">All treatments</Link><Link to="/facials">Facials</Link><Link to="/massage">Massage</Link><Link to="/advanced-skin">Advanced skin</Link><Link to="/gift-vouchers">Gift vouchers</Link></div>
    <div><h2>Visit us</h2><Link to="/contact">{site.venue}<br/>{site.address}</Link><a href={phoneLink(site.phone)}>{site.phone}</a><a href={'mailto:' + site.email}>{site.email}</a><Button to="/book">Book Now</Button></div>
    <div className="footline"><span>© Kireina Beauty & Spa</span><Link to="/cancellation-policy">Appointment policy</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div>
  </div></footer><Link to="/book" className="mobile-book"><CalendarDays size={18}/> Book Now</Link></>
}
export function Section({children, className = ''}: {children: ReactNode; className?: string}) {
  return <section className={'section ' + className}><motion.div className="wrap" initial={{opacity:.85,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55}}>{children}</motion.div></section>
}
export function Editorial({label, title, image, children, reverse = false}: {label?: string; title: string; image: string; children: ReactNode; reverse?: boolean}) {
  return <Section className="editorial-section"><div className={'editorial ' + (reverse ? 'reverse' : '')}>
    <figure><img src={photo(image)} loading="lazy" decoding="async" alt=""/><figcaption>Concept photography</figcaption></figure>
    <div>{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2>{children}</div>
  </div></Section>
}
export function PageIntro({title, description, image}: {title: string; description: string; image: string}) {
  return <section className="page-intro"><div className="wrap"><div><Link className="crumb" to="/">Home</Link><h1>{title}</h1><p>{description}</p></div><figure><img src={photo(image)} alt="" fetchPriority="high"/><figcaption>Concept photography</figcaption></figure></div></section>
}
export function TreatmentRows({items}: {items: Treatment[]}) {
  return <ul className="treatment-list">{items.map(item => <li key={item.id}>
    <div><Link className="treatment-name" to={treatmentPath(item)}>{item.name}</Link><p>{item.description}</p></div>
    <div className="treatment-meta"><strong>{priceLabel(item.price)}</strong><span>{timeLabel(item.minutes ?? item.freshaMinutes)}</span>{item.availability === 'listed' && <span className="status">Listed on Fresha{item.freshaPrice !== null && item.freshaPrice !== item.price ? ' · ' + priceLabel(item.freshaPrice) : ''}{item.minutes !== null && item.freshaMinutes !== null && item.freshaMinutes !== item.minutes ? ' · ' + timeLabel(item.freshaMinutes) : ''}</span>}{item.availability === 'check' && <span>Check current availability</span>}</div>
    <Button to={item.booking} secondary>Book Now</Button>
  </li>)}</ul>
}
export function Catalogue({category}: {category?: string}) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('')
  const [listed, setListed] = useState(false)
  const results = treatments.filter(item => {
    const group = categories.find(entry => entry.id === item.category)
    const categoryMatch = !category || item.category === category || (category === 'advanced-skin' && ['dermapen','biorepeel'].includes(item.category))
    return categoryMatch && (!filter || item.category === filter) && (!listed || item.availability === 'listed') && (item.name + ' ' + item.description + ' ' + group?.title).toLowerCase().includes(query.trim().toLowerCase())
  })
  return <Section>
    <h2>{category ? 'Treatment menu' : 'Find a treatment'}</h2>
    <p>Prices and times are from the original menu unless a Fresha value is shown. Check Fresha for current appointment options at Reform Fitness.</p>
    <div className="filters">
      <label><span><Search size={16}/> Search treatments</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Swedish massage"/></label>
      {!category && <label>Category<select value={filter} onChange={event => setFilter(event.target.value)}><option value="">All categories</option>{categories.map(group => <option key={group.id} value={group.id}>{group.title}</option>)}</select></label>}
      <label className="check"><input type="checkbox" checked={listed} onChange={event => setListed(event.target.checked)}/> Verified Fresha listings</label>
    </div>
    <p className="result-count" role="status">{results.length} {results.length === 1 ? 'treatment' : 'treatments'}</p>
    {results.length ? <TreatmentRows items={results}/> : <p>Try a different search or clear your filters.</p>}
  </Section>
}
export function Layout({children}: {children: ReactNode}) {
  return <MotionConfig reducedMotion="user"><a href="#main" className="skip" onClick={event => {event.preventDefault();document.getElementById('main')?.focus()}}>Skip to content</a><Header/><main id="main" tabIndex={-1}>{children}</main><Footer/></MotionConfig>
}