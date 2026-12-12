import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, ChevronRight, Menu, X, MapPin, Instagram, CalendarDays, Gift, ShoppingBag } from 'lucide-react'
import { motion, MotionConfig } from 'framer-motion'
import { SpaPhoto, PhotoCaption } from './Photography'
import { categories } from './catalog'
import { site, phoneLink } from './config'

export function Button({to, children, secondary = false, label}: {to: string; children: ReactNode; secondary?: boolean; label?: string}) {
  const className = 'button' + (secondary ? ' secondary' : '')
  return to.startsWith('/') ? <Link className={className} aria-label={label} to={to}>{children}</Link> : <a className={className} aria-label={label} href={to}>{children}</a>
}
export function Brand({ light = false }: { light?: boolean } = {}) {
  return <Link to="/" className="brand" aria-label="Kireina Beauty and Spa home"><img src={import.meta.env.BASE_URL + (light ? 'images/kireina-logo-white.webp' : 'images/kireina-logo-transparent.webp')} alt="" width={685} height={371}/></Link>
}
export function Header() {
  const treatmentLinks = categories.flatMap(group => [
    { to: '/' + group.id, title: group.id === 'dermapen' ? 'Dermapen' : group.title },
    ...(group.id === 'biorepeel' ? [
      { to: '/treatment/add-ons-esthemax-custom-jelly-mask', title: 'Jelly Mask' },
      { to: '/led-light-therapy', title: 'LED Therapy' },
    ] : []),
  ])
  const home = useLocation().pathname === '/'
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)
  const [menu, setMenu] = useState(false)
  const [treat, setTreat] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const treatmentToggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!home) return
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [home])
  const overHero = home && !scrolled && !menu && !treat
  const className = 'header' + (home ? ' home-header' : '') + (overHero ? ' over-hero' : '')
  return <header className={className} onKeyDown={event => {
    if (event.key !== 'Escape') return
    if (treat) {
      setTreat(false)
      treatmentToggle.current?.focus()
    } else if (menu) {
      setMenu(false)
      menuToggle.current?.focus()
    }
  }}>
    {site.temporary && <Link to="/contact" className="notice"><MapPin size={13} aria-hidden="true"/><span className="notice-full">Temporarily welcoming you at Reform Fitness Petone</span><span className="notice-short">Temporary location · Reform Fitness Petone</span><ChevronRight size={13} aria-hidden="true"/></Link>}
    <div className="nav-shell">
      <Brand light={overHero}/>
      <button ref={menuToggle} type="button" className="menu-toggle" aria-controls="main-nav" aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => {setMenu(!menu); if (menu) setTreat(false)}}>{menu ? <X/> : <Menu/>}</button>
      <nav id="main-nav" className={menu ? 'nav open' : 'nav'} aria-label="Main navigation" onClick={event => {if ((event.target as Element).closest('a')) {setMenu(false);setTreat(false)}}}>
        <div className="drawer-brand"><Brand/></div>
        <NavLink to="/" end>Home</NavLink><NavLink to="/about">About</NavLink><NavLink to="/team">Our Team</NavLink>
        <button ref={treatmentToggle} type="button" aria-expanded={treat} aria-controls="treatments-nav" onClick={() => setTreat(!treat)}>Treatments <ChevronDown size={14}/></button>
        <div id="treatments-nav" hidden={!treat} className="mega">
          <Link to="/treatments">All Treatments</Link>{treatmentLinks.map(item => <Link key={item.to} to={item.to}>{item.title}</Link>)}
        </div>
        <NavLink to="/spa-packages">Packages</NavLink><NavLink to="/gift-vouchers">Gift Vouchers</NavLink><NavLink to="/shop">Shop</NavLink><NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="header-actions">
        <a href={site.shop} aria-label="Shop on Shopify" title="Shop on Shopify"><ShoppingBag size={21} aria-hidden="true"/></a>
        <a href={site.vouchers} aria-label="Purchase a gift voucher" title="Purchase a gift voucher"><Gift size={21} aria-hidden="true"/></a>
        <a href={site.booking} aria-label="Book Now on Fresha" title="Book Now on Fresha"><CalendarDays size={21} aria-hidden="true"/></a>
      </div>
    </div>
  </header>
}
export function Footer() {
  return <><footer><div className="wrap footer-grid">
    <div><Link to="/" className="brand" aria-label="Kireina Beauty and Spa home"><img src={import.meta.env.BASE_URL + 'images/kireina-footer-logo.svg'} alt="" width={685} height={371}/></Link><p>Japanese-inspired beauty and wellness in Petone, Lower Hutt.</p><a href={site.instagram} aria-label="Kireina on Instagram"><Instagram size={20}/></a></div>
    <div><h2>Explore</h2><Link to="/about">Our story</Link><Link to="/team">Our team</Link><Link to="/reviews">Reviews</Link><Link to="/offers">Offers</Link><Link to="/faq">FAQs</Link></div>
    <div><h2>Treatments</h2><Link to="/treatments">All treatments</Link><Link to="/facials">Facials</Link><Link to="/massage">Massage</Link><Link to="/advanced-skin">Advanced skin</Link><Link to="/gift-vouchers">Gift vouchers</Link></div>
    <div><h2>Visit us</h2><Link to="/contact">{site.venue}<br/>{site.address}</Link><a href={phoneLink(site.phone)}>{site.phone}</a><a href={'mailto:' + site.email}>{site.email}</a><Button to={site.booking}>Book Now</Button></div>
    <div className="footline"><span>© Kireina Beauty & Spa</span><Link to="/cancellation-policy">Appointment policy</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div>
    <p className="developer-credit">Designed &amp; Developed by <a href="https://wa.me/8801970277595" target="_blank" rel="noopener noreferrer">Nurul Hoque</a></p>
  </div></footer><a href={site.booking} className="mobile-book"><CalendarDays size={18}/> Book Now</a></>
}
export function Section({children, className = ''}: {children: ReactNode; className?: string}) {
  return <section className={'section ' + className}><motion.div className="wrap" initial={{y:8}} whileInView={{y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55}}>{children}</motion.div></section>
}
export function Editorial({label, title, image, children, reverse = false}: {label?: string; title: string; image: string; children: ReactNode; reverse?: boolean}) {
  return <Section className="editorial-section"><div className={'editorial ' + (reverse ? 'reverse' : '')}>
    <figure><SpaPhoto name={image}/><PhotoCaption name={image}/></figure>
    <div>{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2>{children}</div>
  </div></Section>
}
export function PageIntro({title, description, image}: {title: string; description: string; image: string}) {
  return <section className="page-intro"><div className="wrap"><div><Link className="crumb" to="/">Home</Link><h1>{title}</h1><p>{description}</p></div><figure><SpaPhoto name={image} priority/><PhotoCaption name={image}/></figure></div></section>
}
export function Layout({children}: {children: ReactNode}) {
  return <MotionConfig reducedMotion="user"><a href="#main" className="skip" onClick={event => {event.preventDefault();document.getElementById('main')?.focus()}}>Skip to content</a><Header/><main id="main" tabIndex={-1}>{children}</main><Footer/></MotionConfig>
}
