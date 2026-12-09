import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { photo, site } from './config'
import { SpaPhoto } from './Photography'
import { Button } from './ui'

const slides = [
  { title: 'A little time, just for you.', image: 'hero-wellness', mobileImage: 'hero-wellness-mobile', width: 1920, position: '57% 43%', mobilePosition: '58% 47%', copy: 'Personalised beauty. Thoughtful care. A Japanese-inspired sense of calm.', links: [{ label: 'BOOK NOW', to: site.booking }] },
  { title: 'ADVANCED SKINCARE', image: 'hero-wellness', mobileImage: 'hero-wellness-mobile', width: 1920, position: '57% 43%', mobilePosition: '58% 47%', copy: 'Personalised treatments for beautiful, healthy-looking skin.', links: [{ label: 'EXPLORE TREATMENTS', to: '/advanced-skin' }, { label: 'BOOK NOW', to: site.booking }] },
  { title: 'PROFESSIONAL SKINCARE', image: 'hero-spa-skincare', mobileImage: 'hero-spa-skincare-mobile', width: 1920, position: '50% 50%', mobilePosition: '40% 50%', copy: 'Discover our carefully selected skincare collection.', links: [{ label: 'SHOP NOW', to: site.shop }] },
  { title: 'GIFT VOUCHERS', image: 'hero-spa-room', mobileImage: 'hero-spa-room-mobile', width: 1920, position: '50% 55%', mobilePosition: '57% 50%', copy: 'Give the gift of beauty and relaxation.', links: [{ label: 'PURCHASE VOUCHER', to: site.vouchers }] },
]

export function HomeHero() {
  const [index, setIndex] = useState(0)
  const [seen, setSeen] = useState(() => new Set([0]))
  useEffect(() => { setSeen(previous => new Set([...previous, index])) }, [index])
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [touching, setTouching] = useState(false)
  const [visible, setVisible] = useState(() => !document.hidden)
  const reducedMotion = useReducedMotion()
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  function step(direction: number) {
    setIndex(value => (value + direction + slides.length) % slides.length)
  }

  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  useEffect(() => {
    if (paused || hovered || focused || touching || reducedMotion || !visible) return
    const timer = window.setTimeout(() => setIndex((index + 1) % slides.length), 6000)
    return () => window.clearTimeout(timer)
  }, [index, paused, hovered, focused, touching, reducedMotion, visible])

  return <section className="home-slider" aria-label="Kireina highlights" aria-roledescription="carousel"
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true) }}
    onPointerLeave={event => { if (event.pointerType === 'mouse') setHovered(false) }}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
    onTouchStart={event => {
      if (event.touches.length !== 1) return
      const touch = event.touches[0]
      touchStart.current = { x: touch.clientX, y: touch.clientY }
      setTouching(true)
    }}
    onTouchEnd={event => {
      const start = touchStart.current
      const touch = event.changedTouches[0]
      touchStart.current = null
      setTouching(false)
      if (!start || !touch) return
      const dx = touch.clientX - start.x
      const dy = touch.clientY - start.y
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1)
    }}
    onTouchCancel={() => { touchStart.current = null; setTouching(false) }}>
    <div className="slider-media" aria-hidden="true">
      {slides.map((slide, slideIndex) => !seen.has(slideIndex) && slideIndex !== index ? null : slideIndex === 0 ? <div key={slide.title} className={index === 0 ? 'slider-image active authentic-hero' : 'slider-image authentic-hero'}><SpaPhoto name="kireina-relaxation-lounge" priority sizes="100vw"/></div> : <img key={slide.title}
        className={index === slideIndex ? 'slider-image active' : 'slider-image'}
        src={photo(slide.image)}
        srcSet={photo(slide.mobileImage) + ' 800w, ' + photo(slide.image) + ' ' + slide.width + 'w'}
        sizes="100vw"
        style={{ '--slide-position': slide.position, '--slide-mobile-position': slide.mobilePosition } as CSSProperties}
        alt="" fetchPriority={slideIndex === 0 ? 'high' : 'low'} decoding="async"/>)}
    </div>
    <h1 className="sr-only">Kireina Beauty &amp; Spa</h1><p className="hero-archive-note">From the Kireina photo archive · currently welcoming you at Reform Fitness</p>
    <div className="slider-stage">
      {slides.map((slide, slideIndex) => {
        const active = index === slideIndex
        return <div className={active ? 'slider-copy active' : 'slider-copy'} key={slide.title}
          role="group" aria-roledescription="slide" aria-label={(slideIndex + 1) + ' of ' + slides.length}
          aria-hidden={!active} inert={!active}>
          <h2>{slide.title}</h2>
          <p>{slide.copy}</p>
          <div className="actions">{slide.links.map(link => <Button key={link.label} to={link.to}>{link.label}</Button>)}</div>
        </div>
      })}
    </div>
    <div className="slider-controls" role="group" aria-label="Choose a slide" onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const offset = event.key === 'ArrowRight' ? 1 : -1
      const dots = Array.from(event.currentTarget.querySelectorAll('button'))
      const currentDot = dots.indexOf(document.activeElement as HTMLButtonElement)
      const next = (currentDot + offset + dots.length) % dots.length
      dots[next]?.focus()
      setIndex(next)
    }}>
      {slides.map((slide, slideIndex) => <button key={slide.title} type="button" className="slider-dot"
        aria-label={slide.title} aria-current={index === slideIndex ? 'true' : undefined} onClick={() => setIndex(slideIndex)}><span/></button>)}
    </div>
    {!reducedMotion && <button className="slider-pause" type="button" aria-label={paused ? 'Resume autoplay' : 'Pause autoplay'} onClick={() => setPaused(!paused)}>
      {paused ? <Play size={15}/> : <Pause size={15}/>}
    </button>}
  </section>
}
