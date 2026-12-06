export const site = {
  name: 'Kireina Beauty & Spa',
  canonical: 'https://www.kireinaspa.co.nz',
  temporary: true,
  venue: 'Upstairs at Reform Fitness Petone',
  address: '37A Victoria Street, Petone, Lower Hutt 5012, New Zealand',
  email: 'info@kireinaspa.co.nz',
  phone: '+64 4 210 0667',
  mobile: '+64 21 468 234',
  fresha: 'https://www.fresha.com/a/kireina-beauty-spa-lower-hutt-37a-victoria-street-h2e2cmrx',
  booking: 'https://www.fresha.com/book-now/kireina-spa-u8r1idff/all-offer?pId=2849841&share=true',
  vouchers: 'https://www.fresha.com/en-GB/a/kireina-beauty-spa-lower-hutt-37a-victoria-street-h2e2cmrx/gift-cards?share=true&pId=2849841&menu=true',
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
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(site.address)
export const googleListing = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(site.name + ' Petone')
export const photo = (name: string) => import.meta.env.BASE_URL + 'images/' + name + '.webp'
export const phoneLink = (number: string) => 'tel:' + number.replaceAll(' ', '')
