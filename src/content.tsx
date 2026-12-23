import { motion } from 'framer-motion'
import { lazy, Suspense, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Star, MapPin, Sparkles, Leaf, ShieldCheck } from 'lucide-react'
import { categories, treatments, priceLabel, timeLabel, treatmentPath } from './catalog'
import { directions, mapEmbed, mapSearch, googleListing, photo, phoneLink, site } from './config'
import { SpaPhoto } from './Photography'
import { HomeHero } from './HomeHero'
import { TeamSection, TeamPage } from './Team'
import { Button, Editorial, Section } from './ui'
import { Catalogue, TreatmentGrid } from './TreatmentMenu'

const Shop = lazy(() => import('./Shop'))
const contactEnabled = import.meta.env.VITE_HOSTINGER === 'true'

const founder = 'Taryn Melhuish holds a Diploma in Beauty Therapy and certifications in Makeup Artistry and Skincare. She began working in beauty in 2020. An early interest in makeup developed into a passion for skincare during training. After working at a Wellington day spa, she established Kireina to give clients a calm space for personalised care.'
const intro = 'At Kireina, we believe that caring for yourself should be a meaningful experience. Our personalised treatments bring together professional skincare, restorative rituals and thoughtful attention to your individual needs.'
const brands = [
  ['Pure Fiji','Botanical facial care, coconut body oils, lotions and sugar scrubs.'],
  ['Aspect Skincare','Targeted skincare with active ingredients and daily sun protection.'],
  ['Esthemax','Hydrojelly masks selected to complement your treatment.'],
  ['DermapenWorld','Professional microneedling technology and companion skincare.'],
]
const faqs = [
  ['How do I book an appointment?', <>Choose a treatment, then <a href={site.booking}>continue to Fresha</a> to select a time and complete your booking.</>],
  ['How do I find the spa entrance?', <>{site.address}. Enter on the riverbank side behind Mag &amp; Turbo. <Link to="/contact">Plan your visit</Link>.</>],
  ['Which treatments are currently available?', <>Check <a href={site.booking}>Fresha</a> for the latest services and appointment times.</>],
  ['What is your cancellation policy?', <>Give at least 24 hours’ notice to cancel or reschedule. A late cancellation may incur a charge of up to 50%. <Link to="/cancellation-policy">Read the policy</Link>.</>],
  ['Can I purchase gift vouchers?', <>Yes. <a href={site.vouchers}>Buy a Kireina voucher through Fresha</a>.</>],
  ['Which facial is suitable for my skin?', <>Tell your therapist about your skin goals and routine. They can help you choose between hydration, brightening or a more targeted treatment.</>],
  ['Do you offer group bookings?', <>Fresha offers a group appointment option. <Link to="/contact">Contact the team</Link> in advance for groups of three or four.</>],
  ['How should I prepare for my treatment?', <>Read the preparation notes for your treatment and contact the spa if you have an allergy, recent treatment or another consideration you would like to discuss.</>],
]
export function Faq() {
  return <div className="faq">{faqs.map(([question, answer], index) => <details key={index}><summary>{question}</summary><p>{answer}</p></details>)}</div>
}
type ArrivalMedia = { photos?: {src: string; alt: string}[]; walkthrough?: string }

const arrivalMedia: ArrivalMedia = {}

function FindUs({ primary = false }: {primary?: boolean}) {
  const { photos = [], walkthrough } = arrivalMedia
  const Heading = primary ? 'h1' : 'h2'
  return <Section className="find-us">
    <div className="visit-grid">
      <div>
        <p className="eyebrow"><MapPin size={16} aria-hidden="true"/> Hutt Central</p>
        <Heading>Find Us</Heading>
        <address><strong>{site.street}</strong><br/>{site.suburb}, {site.city} {site.postcode}, {site.country}</address>
        <div className="visit-entry">
          <p className="eyebrow">Spa entrance</p>
          <p>{site.entrance}</p>
        </div>
        <div className="actions"><Button to={directions}>Get Directions</Button><Button to={site.booking} secondary>Book Now</Button></div>
      </div>
      <div className="visit-map">
        <iframe title="Google Maps · 4 Market Grove, riverbank entrance" src={mapEmbed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin"/>
        <p>Google Maps Plus Code · <a href={mapSearch}>{site.plusCode}, {site.city}, {site.country}</a></p>
      </div>
    </div>
    {(photos.length > 0 || walkthrough) && <div className="visit-media">
      {photos.map(photo => <img key={photo.src} {...photo} loading="lazy"/>)}
      {walkthrough && <video aria-label="Walk to the spa entrance" controls playsInline preload="none" src={walkthrough}/>}
    </div>}
  </Section>
}
export function Founder() {
  return <Section className="home-founder"><div className="home-founder-grid">
    <img src={photo('team/taryn-1600')} srcSet={[400,800,1600].map(width => `${photo(`team/taryn-${width}`)} ${width}w`).join(', ')} sizes="(max-width: 760px) 90vw, 45vw" alt="Taryn Melhuish in her Kireina uniform against a floral background" width={1600} height={2000} loading="lazy" decoding="async"/>
    <div><p className="eyebrow">Founder & advanced beauty therapist</p><h2>Meet Taryn</h2><p>{founder}</p><Button to="/team" secondary>Meet Our Team</Button></div>
  </div></Section>
}
export function Reviews() {
  return <Section className="reviews"><div className="centred"><p className="eyebrow">Client experiences</p><h2>Kind words from our guests.</h2>
    <div className="review-rating"><span className="review-stars" aria-hidden="true">{Array.from({length:5}, (_, i) => <Star key={i} size={19} fill="currentColor"/>)}</span><strong>{site.googleRating}/5 on Google</strong><span>{site.googleReviewCount} Google reviews</span></div>
    <blockquote>“Most relaxing massage I have had. Pressure was great”<cite>Maree C · Fresha</cite></blockquote>
    <div className="actions centre"><Button to={googleListing}>Find Google Reviews</Button><Button to={site.fresha} secondary>Read Fresha Reviews</Button></div>
  </div></Section>
}
export function Contact() {
  const [draft, setDraft] = useState('')
  const [feedback, setFeedback] = useState('')
  const [sending, setSending] = useState(false)
  async function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    if (fields.get('website')) return
    if (contactEnabled) {
      setSending(true)
      setFeedback('')
      try {
        const response = await fetch('/api/contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(fields)),
        })
        if (!response.ok || !(await response.json()).ok) throw new Error('Enquiry submission failed')
        form.reset()
        setFeedback('Thanks. Your enquiry has been sent.')
      } catch {
        setFeedback('Your enquiry could not be sent. Please try again or email the spa directly.')
      } finally {
        setSending(false)
      }
      return
    }
    const subject = String(fields.get('subject')).trim()
    const body = [String(fields.get('message')).trim(), '', 'Name: ' + fields.get('name'), 'Email: ' + fields.get('email'), 'Phone: ' + fields.get('phone')].join('\n')
    setDraft('mailto:' + site.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body))
  }
  return <Section><div className="contact-grid"><div><h2>Opening hours</h2><address><a href={phoneLink(site.phone)}>{site.phone}</a> · <a href={phoneLink(site.mobile)}>{site.mobile}</a><br/><a href={'mailto:' + site.email}>{site.email}</a></address>
  <dl className="hours">{site.hours.map(([day,time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl>
  <p>Hours are listed on Fresha. Select your appointment there to see available times.</p>
  </div><form className="enquiry" onSubmit={prepareEnquiry} onChange={() => {setDraft('');setFeedback('')}}><h2>Send an enquiry</h2><p>{contactEnabled ? 'Send a general enquiry to the Kireina team.' : 'Prepare a draft, then send it from your email app.'}</p>
  <label>Name<input name="name" autoComplete="name" maxLength={100} required/></label>
  <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
  <label>Phone <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label>
  <label>Subject<input name="subject" maxLength={100} pattern=".*\S.*" required/></label>
  <label>Message<textarea name="message" minLength={5} maxLength={1500} rows={4} required/></label>
  <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
  <button className="button" type="submit" disabled={sending}>{contactEnabled ? (sending ? 'Sending…' : 'Send Enquiry') : 'Prepare Email'}</button>
  <div role="status">{feedback}{draft && <a className="draft-link" href={draft}>Open draft in your email app</a>}</div>
  </form></div></Section>
}
export function Closing() {
  return <Section className="closing"><div className="centred"><h2>Your Moment of Calm Awaits.</h2><p>Make time for yourself and discover a beauty and wellness experience tailored to you.</p><Button to={site.booking}>Book Now</Button></div></Section>
}
export function Home() {
  const homeGroups = [
    ['facials','Facial Treatments'],['massage','Massage Therapy'],['advanced-skin','Advanced Skincare'],['infrared-sauna','Infrared Sauna'],['eyes','Brows & Lashes'],['waxing','Waxing'],['makeup','Makeup & Tanning'],['spa-packages','Spa Packages'],
  ]
  const featured = ['Dilo Coconut Hydration Facial','Purifying Papaya Enzyme Facial','Vitamin C Brightening Facial','Swedish Massage','Hot Stone Massage','BioRePeel']
  const dermapen = treatments.find(item => item.id === 'dermapen-dermapen')!
  return <>
    <HomeHero/>
    <div className="trust"><div className="wrap"><Link className="trust-rating" to="/reviews"><Star size={17} fill="currentColor"/> <strong>{site.googleRating}/5</strong> on Google <span>· {site.googleReviewCount} reviews</span></Link><span><ShieldCheck size={18}/> Qualified beauty therapist</span><span><Sparkles size={18}/> Personalised treatments</span><span><Leaf size={18}/> Premium skincare brands</span></div></div>
    <Editorial label="Our philosophy" title="Beauty, Balance & a Little Time for You." image="kireina-treatment-room"><p>{intro}</p><Button to="/about" secondary>Discover Our Story</Button></Editorial>
    <Section className="collection"><div className="section-heading"><div><p className="eyebrow">The treatment menu</p><h2>Find your ritual.</h2></div><Button to="/treatments" secondary>View All Treatments</Button></div>
    <div className="service-categories">{homeGroups.map(([id,title]) => <article key={id}><Link to={'/' + id}><span className="ritual-image-frame"><SpaPhoto name={id === 'massage' ? 'massage-back' : categories.find(group => group.id === id)!.image} sizes="(max-width: 650px) 50vw, (max-width: 1100px) 45vw, 25vw"/></span><h3>{title}</h3></Link>{id === 'makeup' && <Link className="sub-link" to="/spray-tanning">Explore spray tanning</Link>}</article>)}</div><p className="photo-note">Selected Kireina photographs alongside concept imagery. Check Fresha for the current menu.</p></Section>
    <Section className="featured-treatments"><p className="eyebrow">Signature care</p><h2>Time devoted to you.</h2><p>Explore the original spa menu and check Fresha for current availability.</p><TreatmentGrid items={featured.flatMap(name => treatments.filter(item => item.name === name))}/>
      <motion.article className="home-dermapen treatment-feature" aria-labelledby="home-dermapen-title" initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.5}}>
        <Link className="treatment-feature-image" to={treatmentPath(dermapen)} aria-label="Explore Dermapen"><SpaPhoto name={dermapen.image}/></Link>
        <div className="treatment-feature-copy">
          <p className="eyebrow">Advanced Skin Treatment</p><h3 id="home-dermapen-title"><Link to={treatmentPath(dermapen)}>{dermapen.name}</Link></h3>
          <p className="treatment-feature-description">{dermapen.description}</p>
          <dl className="service-metrics"><div><dt>Price</dt><dd className="service-price">{priceLabel(dermapen.price)}</dd></div><div><dt>Duration</dt><dd>{timeLabel(dermapen.minutes)}</dd></div></dl>
          <div className="actions"><Button to={dermapen.booking} label="Book Now: Dermapen on Fresha">Book Now</Button></div>
        </div>
      </motion.article>
    </Section>
    <Section className="gift-highlight">
      <div className="gift-feature">
        <div className="gift-feature-copy">
          <h2>Give the Gift of Beauty &amp; Relaxation</h2>
          <p>Treat someone special to a luxurious beauty and wellness experience at Kireina Beauty &amp; Spa.</p>
          <Button to={site.vouchers}>PURCHASE GIFT VOUCHER</Button>
        </div>
        <img src={photo('hero-editorial-gift')} srcSet={photo('hero-editorial-gift-mobile') + ' 800w, ' + photo('hero-editorial-gift') + ' 1920w'}
          sizes="(max-width: 760px) 100vw, 55vw" alt="Ivory and gold gift boxes with satin ribbons" width={1920} height={1280} loading="lazy" decoding="async"/>
      </div>
    </Section>
    <Editorial label="The Kireina experience" title="More Than a Treatment. A Moment of Renewal." image="kireina-matcha-ritual" reverse><p>Your visit begins with a conversation about what you need. Our therapists bring professional skincare, thoughtful touch and a Japanese-inspired sense of calm to each appointment.</p><Button to={site.booking} secondary>Book Now</Button></Editorial>
    <Editorial label="Warmth & stillness" title="A quieter kind of ritual." image="sauna"><p>Explore private Sunlighten infrared sauna sessions and combinations from the original Kireina menu. Check with the team for availability.</p><Button to="/infrared-sauna" secondary>Explore Infrared Sauna</Button></Editorial>
    <Section className="photo-journal"><div className="section-heading"><div><p className="eyebrow">The Kireina photo archive</p><h2>Little moments. Lasting calm.</h2></div><p>A glimpse into our spa story.</p></div><div className="journal-grid"><figure><SpaPhoto name="kireina-relaxation-lounge"/><figcaption>A place to pause</figcaption></figure><figure><SpaPhoto name="kireina-hydrojelly-facial"/><figcaption>Care, considered</figcaption></figure><figure><SpaPhoto name="kireina-lash-brow-detail"/><figcaption>The finishing details</figcaption></figure></div></Section>
    <Founder/>
    <TeamSection/>
    <Section className="soft"><h2>Spa Packages</h2><p>Set aside time for a sequence of treatments from the original spa menu.</p><TreatmentGrid items={treatments.filter(item => item.category === 'spa-packages')}/><Button to="/spa-packages" secondary>Explore Spa Packages</Button></Section>
    <Editorial label="Skin, considered" title="Advanced Skin Treatments" image="advanced-skin-treatment"><p>Explore Dermapen microneedling, BioRePeel, hydrodermabrasion, dermaplaning and professional facial peels. Your therapist can explain which treatments suit your goals, what recovery may involve and how to care for your skin afterwards.</p><Button to="/advanced-skin" secondary>Explore Advanced Skincare</Button></Editorial>
    <Section><div className="centred"><h2>Skincare at Kireina</h2><div className="brand-strip">{brands.map(([name]) => <span key={name}>{name}</span>)}</div><Button to="/shop" secondary>Explore Skincare</Button></div></Section>
    <Reviews/>
    <Section><h2>Frequently Asked Questions</h2><Faq/></Section>
    <Contact/><Closing/>
    <FindUs/>
  </>
}
export function Information({page}: {page: string}) {
  switch (page) {
    case 'about': return <><Editorial title="Beauty, Balance & a Little Time for You." image="facial-care"><p>{intro}</p><p>Kireina takes its name from the Japanese expression for beauty and cleanliness. That sense of care shapes how we prepare each visit.</p><Button to="/contact" secondary>Find Us</Button></Editorial><Founder/><Closing/><FindUs/></>
    case 'team': return <TeamPage/>
    case 'led-light-therapy': return <Section><h2>Treatments with LED</h2><TreatmentGrid items={treatments.filter(item => /\bLED\b/.test(item.description)).map(item => ({...item, image:'led-light-therapy'}))}/><div className="actions"><Button to={site.booking}>Book Now</Button><Button to="/advanced-skin" secondary>Advanced Skin Treatments</Button></div></Section>
    case 'gift-vouchers': return <Editorial title="Give the Gift of Time." image="gift-ritual"><p>Give someone an experience they can look forward to. Fresha handles voucher choices, checkout and delivery. Review the voucher conditions at purchase and contact Kireina if you need help with redemption.</p><Button to={site.vouchers}>Purchase a Gift Voucher</Button></Editorial>
    case 'shop': return <Suspense fallback={<Section><p role="status">Loading the skincare catalogue…</p></Section>}><Shop brands={brands}/></Suspense>
    case 'reviews': return <Reviews/>
    case 'offers': return <Section><h2>Seasonal offers</h2><p>Check Fresha for currently advertised packages, prices and redemption conditions. Fresha lists Autumn Restore as voucher redemption only. Contact the spa if you need help redeeming an earlier offer.</p><div className="actions"><Button to={site.booking}>Book Now</Button><Button to="/spa-packages" secondary>Explore Spa Packages</Button></div></Section>
    case 'book': return <><Section><h2>Reserve your appointment</h2><ol className="booking-steps"><li>Browse treatments and select a category.</li><li>Review the original menu price, duration and details.</li><li>Continue to Fresha for current booking options.</li><li>Choose a date, time and therapist in Fresha.</li><li>Enter your details and complete any payment requirements in Fresha.</li><li>Check your Fresha booking confirmation for your appointment details.</li></ol><div className="actions"><Button to={site.booking}>Book Now</Button><Button to={site.vouchers} secondary>Gift Vouchers</Button></div><p>Fresha also offers booking options for groups and packages. For group size or venue access questions, <Link to="/contact">contact the team</Link>.</p></Section><Catalogue/></>
    case 'contact': return <><FindUs primary/><Contact/></>
    case 'faq': return <Section><Faq/></Section>
    case 'cancellation-policy': return <Section><div className="prose"><h2>Before you arrive</h2><p>The original policy asks guests to arrive 10–15 minutes early for consultation. Contact us if you’re delayed. Arrivals more than 15 minutes late may need to be rescheduled. Use the riverbank entrance behind Mag &amp; Turbo.</p><h2>Changes and cancellations</h2><p>Please give at least 24 hours’ notice to cancel or reschedule. A late cancellation may incur a fee of up to 50% of the treatment price.</p><h2>Illness and conduct</h2><p>Contact the spa to reschedule if you have symptoms of a contagious illness. Tools and surfaces are sanitised and linens are changed between guests. Respect professional boundaries and draping during massage. Kireina may end or refuse service for inappropriate conduct.</p><Button to="/contact">Contact the Spa</Button></div></Section>
    case 'privacy': return <Section><div className="prose"><p className="eyebrow">Draft for owner approval</p><h2>Enquiries and external services</h2><p>{contactEnabled ? 'The enquiry form sends your name, contact details and message to Kireina so the team can respond.' : 'The enquiry form prepares a draft on your device. Any information you send through your email app is received by Kireina.'} Fresha handles appointment and voucher information, Shopify handles store purchases, and Google Maps loads as you approach the Find Us section. Those services provide their own privacy information.</p><h2>Privacy questions</h2><p>Email <a href={'mailto:' + site.email}>{site.email}</a> to ask about personal information you have provided. Please avoid including sensitive treatment details in a general enquiry.</p></div></Section>
    case 'terms': return <Section><div className="prose"><p className="eyebrow">Draft for owner approval</p><h2>Prices and appointments</h2><p>Displayed prices are in New Zealand dollars. The original catalogue may include services outside the current menu. Confirm current prices and terms with Fresha or the spa.</p><h2>Purchases and changes</h2><p>Review the conditions shown at Fresha or Shopify checkout before placing an order. See the <Link to="/cancellation-policy">appointment policy</Link> for cancellation information and contact Kireina for help with an existing booking or purchase.</p></div></Section>
    default: return <Section><Button to="/">Return Home</Button> <Button to="/treatments" secondary>Explore Treatments</Button></Section>
  }
}
