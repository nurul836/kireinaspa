import location from './location.json'

const pin = location.latitude + ',' + location.longitude
export const site = {
  name: 'Kireina Beauty & Spa',
  ...location,
  address: [location.street, location.suburb, location.city + ' ' + location.postcode, location.country].join(', '),
  email: 'info@kireinaspa.co.nz',
  phone: '+64 4 210 0667',
  mobile: '+64 21 468 234',
  fresha: 'https://www.fresha.com/a/kireina-beauty-spa-lower-hutt-4-market-grove-uxem9ayp',
  booking: 'https://www.fresha.com/book-now/kireina-spa-u8r1idff/all-offer?pId=2849841&share=true',
  vouchers: 'https://www.fresha.com/en-GB/a/kireina-beauty-spa-lower-hutt-4-market-grove-uxem9ayp/gift-cards?share=true&pId=2849841&menu=true',
  shop: 'https://store.kireinaspa.co.nz/',
  instagram: 'https://www.instagram.com/kireina.spa/',
  googleRating: '4.9',
  googleReviewCount: 166,
  hours: [
    ['Monday', '10:00 am – 5:00 pm'], ['Tuesday', '10:00 am – 5:00 pm'],
    ['Wednesday', '10:00 am – 8:00 pm'], ['Thursday', '10:00 am – 8:00 pm'],
    ['Friday', '9:00 am – 8:00 pm'], ['Saturday', '10:00 am – 5:00 pm'],
    ['Sunday', '10:00 am – 5:00 pm'],
  ],
  founderPortrait: '',
  fundraiser: '',
}
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + pin
export const mapEmbed = 'https://www.google.com/maps?q=' + pin + '&z=18&output=embed'
export const mapSearch = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([site.plusCode, site.city, site.country].join(', '))
export const googleListing = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(site.name + ', ' + site.address)
export const photo = (name: string) => import.meta.env.BASE_URL + 'images/' + name + '.webp'
export const phoneLink = (number: string) => 'tel:' + number.replaceAll(' ', '')
