import raw from './menu.txt?raw'
import categoryData from './categories.json'
import { site } from './config'

export const categories = categoryData.map(([id, title, image, description]) => ({id, title, image, description}))
export const slug = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export interface Treatment {
  id: string
  name: string
  category: string
  description: string
  benefits: string
  minutes: number | null
  price: number | null
  freshaPrice: number | null
  freshaMinutes: number | null
  availability: 'listed' | 'check'
  image: string
  preparation: string
  aftercare: string
  booking: string
}
const advanced = ['advanced-skin', 'biorepeel', 'dermapen', 'skin-packages']
let category = ''
export const treatments = raw.trim().split(/\r?\n/).flatMap((line): Treatment[] => {
  if (line.startsWith('[')) {
    category = line.slice(1, -1)
    return []
  }
  const [name, price, minutes, description, availability, freshaPrice, freshaMinutes] = line.split('|')
  const group = categories.find(item => item.id === category)!
  const tanning = category === 'spray-tanning'
  const intensive = advanced.includes(category)
  const sauna = category === 'infrared-sauna'
  return [{
    id: category + '-' + slug(name), name, category,
    description: description || group.description,
    benefits: description || (intensive ? 'Your therapist can explain what this option may do for your skin goals and what to expect afterwards.' : group.description),
    minutes: minutes ? Number(minutes) : null,
    price: price ? Number(price) : null,
    freshaPrice: freshaPrice ? Number(freshaPrice) : null,
    freshaMinutes: freshaMinutes ? Number(freshaMinutes) : null,
    availability: availability === 'listed' ? 'listed' : 'check',
    image: category === 'massage' ? (name.startsWith('Hot Stone') ? 'massage-hot-stone' : name.includes('Scalp') ? 'massage-oil' : 'massage-back') : name.startsWith('Dermapen') ? 'dermapen-microneedling' : name.startsWith('Esthemax Custom Jelly Mask') ? 'jelly-mask-treatment' : group.image,
    preparation: tanning ? 'Exfoliate the day before. Arrive with clean skin, free of makeup, deodorant and moisturiser.' : sauna ? 'Hydrate before your visit and bring lightweight clothing or swimwear if you prefer.' : intensive ? 'Discuss your current skincare, recent procedures and skin concerns with your therapist before treatment.' : 'Contact the spa before your visit if you need preparation guidance or have particular requirements.',
    aftercare: tanning ? 'Wear loose clothing and follow the rinse timing your therapist provides.' : sauna ? 'Allow time to cool down and drink water after your session.' : category === 'biorepeel' ? 'Ask your therapist about makeup and skincare timing. Some clients experience short-lived tightness, dryness or flaking.' : intensive ? 'Follow your therapist’s written aftercare and ask when to resume your usual skincare routine.' : 'Ask your therapist for any aftercare specific to your visit.',
    booking: site.booking,
  }]
})
export const treatmentPath = (item: Treatment) => '/treatment/' + item.id
export const priceLabel = (price: number | null) => price === null ? 'Confirm price' : 'NZ$' + price
export const timeLabel = (minutes: number | null) => minutes === null ? 'Confirm duration' : minutes + ' min'
