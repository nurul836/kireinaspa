import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { photo, site } from './config'
import { Button } from './ui'

const slides = [
  { title: 'Beauty & Wellness', image: 'hero-wellness', mobileImage: 'hero-wellness-mobile', width: 1920, position: '57% 43%', mobilePosition: '58% 47%', copy: 'Take a moment for yourself with restorative massage and personalised beauty treatments in Petone.', links: [{ label: 'Book Now', to: site.booking }] },
  { title: 'Advanced Skin Treatments', image: 'hero', mobileImage: 'hero-mobile', width: 1800, position: '58% 39%', mobilePosition: '49% 42%', copy: 'Explore professional facials and advanced skincare selected around your skin goals.', links: [{ label: 'Explore Treatments', to: '/advanced-skin' }, { label: 'Book Now', to: site.booking }] },
  { title: 'Professional Skincare', image: 'hero-skincare', mobileImage: 'hero-skincare-mobile', width: 1600, position: '56% 51%', mobilePosition: '63% 49%', copy: 'Discover professional skincare and everyday essentials from the Kireina online store.', links: [{ label: 'Shop Now', to: site.shop }] },
  { title: 'Gift Vouchers', image: 'hero-gift', mobileImage: 'hero-gift-mobile', width: 1500, position: '70% 46%', mobilePosition: '60% 48%', copy: 'Give someone time to unwind with a Kireina Beauty & Spa gift voucher.', links: [{ label: 'Purchase Gift Voucher', to: site.vouchers }] },
]

export function HomeHero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [touching, setTouching] = useState(false)
  const [visible, setVisible] = useState(() => !document.hidden)
  const reducedMotion = useReducedMotion()
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const current = slides[index]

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

  return <section className="hero home-slider" aria-label="Kireina highlights" aria-roledescription="carousel"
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
      {slides.map((slide, slideIndex) => <img key={slide.title}
        className={index === slideIndex ? 'slider-image active' : 'slider-image'}
        src={photo(slide.image)}
        srcSet={photo(slide.mobileImage) + ' 800w, ' + photo(slide.image) + ' ' + slide.width + 'w'}
        sizes="100vw"
        style={{ '--slide-position': slide.position, '--slide-mobile-position': slide.mobilePosition } as CSSProperties}
        alt="" fetchPriority={slideIndex === 0 ? 'high' : 'low'} decoding="async"/>)}
    </div>
    <h1 className="sr-only">Kireina Beauty &amp; Spa</h1>
    <div className="wrap hero-content slider-copy" key={current.title} role="group" aria-roledescription="slide" aria-label={(index + 1) + ' of ' + slides.length}>
      <p className="eyebrow">Kireina Beauty &amp; Spa · Petone</p>
      <h2>{current.title}</h2>
      <p>{current.copy}</p>
      <div className="actions">{current.links.map((link, i) => <Button key={link.label} to={link.to} secondary={i > 0}>{link.label}</Button>)}</div>
    </div>
    <div className="slider-controls" role="group" aria-label="Choose a slide">
      <button type="button" aria-label="Previous slide" onClick={() => step(-1)}><ChevronLeft size={19}/></button>
      {slides.map((slide, slideIndex) => <button key={slide.title} type="button" className="slider-dot"
        aria-label={slide.title} aria-current={index === slideIndex ? 'true' : undefined} onClick={() => setIndex(slideIndex)}><span/></button>)}
      <button type="button" aria-label="Next slide" onClick={() => step(1)}><ChevronRight size={19}/></button>
      {!reducedMotion && <button type="button" aria-label={paused ? 'Resume autoplay' : 'Pause autoplay'} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={16}/> : <Pause size={16}/>}
      </button>}
    </div>
    <span className="hero-caption">Illustrative photography</span>
  </section>
}
