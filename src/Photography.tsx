import photographs from './photographs.json'
import concepts from './concept-photographs.json'
import { photo } from './config'

export type PhotographName = keyof typeof photographs
const aliases: Record<string, PhotographName> = {
  'facial-care': 'kireina-hydrojelly-facial',
  'brow-care': 'kireina-lash-brow-detail',
  sauna: 'kireina-infrared-sauna',
  'spa-ritual': 'kireina-treatment-room',
}
export function photograph(name: string) {
  const key = aliases[name] || name
  return Object.hasOwn(photographs, key) ? {name:key, ...photographs[key as PhotographName]} : undefined
}
export function SpaPhoto({name, priority = false, sizes = '(max-width: 650px) 100vw, 50vw'}: {name:string; priority?:boolean; sizes?:string}) {
  const treatments: Record<string, {alt:string; width:number; height:number; position:string}> = {
    'massage-oil': {alt:'Therapist pouring massage oil into a hand above a client’s back',width:1068,height:1600,position:'50% 65%'},
    'massage-back': {alt:'Close-up of hands massaging a client’s upper back',width:1000,height:1250,position:'50% 55%'},
    'massage-hot-stone': {alt:'Warm stones arranged along a client’s back during massage',width:1199,height:1486,position:'50% 60%'},
    'massage-room': {alt:'Decorative spa room with towels, candles and plants; not Kireina premises',width:1024,height:1536,position:'50% 65%'},
    'dermapen-microneedling': {alt:'Dermapen device and Dp Dermaceuticals skincare products against a white background',width:1600,height:1283,position:'50% 50%'},
    'jelly-mask-treatment': {alt:'Therapist applying a jelly mask to a client’s face',width:1068,height:1600,position:'50% 65%'},
    'led-light-therapy': {alt:'Client wearing protective eyewear beneath a red LED light therapy device',width:1200,height:1200,position:'50% 45%'},
  }
  const treatment = treatments[name]
  if (treatment) return <img src={photo(name)} alt={treatment.alt} width={treatment.width} height={treatment.height} style={{objectPosition:treatment.position}} loading={priority ? 'eager' : 'lazy'} decoding="async"/>
  if (name === 'advanced-skin-treatment' || name === 'biorepeel-treatment') {
    const advanced = name === 'advanced-skin-treatment'
    return <img src={photo(name)} alt={advanced ? 'Gloved hand holding a BioRePeel bottle above a client’s face during treatment' : 'Treatment solution being applied to a client’s forehead with a gloved hand'} width={advanced ? 692 : 1154} height={advanced ? 930 : 1000} className={name} style={{objectFit: advanced ? 'contain' : 'cover', objectPosition: advanced ? '50% 50%' : '50% 58%'}} loading={priority ? 'eager' : 'lazy'} decoding="async"/>
  }
  if (name === 'waxing-treatment') return <img src={photo(name)} alt="Pink wax on a wooden spatula above a pot of pink wax" width={1152} height={818} loading={priority ? 'eager' : 'lazy'} decoding="async"/>
  const image = photograph(name)
  if (!image) {
    const concept = concepts[name as keyof typeof concepts]
    const srcSet = concept ? [...concept.widths.map(width => `${import.meta.env.BASE_URL}images/responsive/${name}-${width}.webp ${width}w`), `${photo(name)} ${concept.width}w`].join(', ') : undefined
    return <img src={photo(name)} srcSet={srcSet} sizes={sizes} alt="" loading={priority ? 'eager' : 'lazy'} decoding="async" width={concept?.width} height={concept?.height}/>
  }
  const url = (width:number) => import.meta.env.BASE_URL + `images/authentic/${image.name}-${width}.webp`
  return <img src={url(image.width)} srcSet={image.widths.map(width => `${url(width)} ${width}w`).join(', ')} sizes={sizes}
    alt={image.alt} width={image.width} height={image.height} loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : 'auto'} decoding="async" className={'authentic-photo ' + image.name}/>
}
export function PhotoCaption({name}: {name:string}) {
  if (name.startsWith('massage-')) return <figcaption>{name === 'massage-room' ? 'Decorative spa imagery — not Kireina premises' : 'Massage treatment imagery'}</figcaption>
  if (['dermapen-microneedling','jelly-mask-treatment','led-light-therapy'].includes(name)) return <figcaption>{name === 'dermapen-microneedling' ? 'Dermapen and companion skincare' : name === 'jelly-mask-treatment' ? 'Jelly mask application' : 'LED light therapy'}</figcaption>
  if (name === 'advanced-skin-treatment' || name === 'biorepeel-treatment') return <figcaption>BioRePeel treatment</figcaption>
  if (name === 'waxing-treatment') return <figcaption>Pink wax and wooden spatula</figcaption>
  const image = photograph(name)
  return <figcaption>{image ? (image.type === 'client' ? 'Photographed at Kireina · individual experiences vary' : 'From the Kireina photo archive · not a reopening announcement') : 'Concept photography'}</figcaption>
}
