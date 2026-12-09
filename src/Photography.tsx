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
  const image = photograph(name)
  return <figcaption>{image ? (image.type === 'client' ? 'Photographed at Kireina · individual experiences vary' : 'From the Kireina photo archive · not a reopening announcement') : 'Concept photography'}</figcaption>
}
