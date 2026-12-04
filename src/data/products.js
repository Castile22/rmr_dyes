/**
 * The catalogue is built only from cloth_images/cloth_details.txt and details.txt.
 * Prices, sizes and names are used verbatim. Colourways and descriptions are
 * derived from the supplied photographs — no specification was invented.
 */

export const brand = {
  name: 'Rmr Dyes',
  wordmark: 'RMR DYES',
  owner: 'Romar Caasi',
  email: 'rmrdyes@gmail.com',
  phone: '09158816423',
  phoneDisplay: '0915 881 6423',
  instagramHandle: '@rmr_dyes',
  instagramUrl: 'https://www.instagram.com/rmr_dyes/',
  facebookLabel: 'Rmr Dyes',
  facebookUrl: 'https://www.facebook.com/search/top/?q=Rmr%20Dyes',
}

export const care =
  'Hand wash cold, on its own, for the first few washes. Dry in shade. Hand-dyed colour softens slowly with sun and heat.'

export const products = [
  {
    id: 'rd-01',
    slug: 'switchback-cyclone-spiral',
    name: 'Switchback Cyclone Spiral',
    price: 200,
    size: 'L',
    sizes: ['L'],
    collection: 'Switchback',
    type: 'Short Sleeve',
    accent: '#cf1f72',
    colourway: 'Magenta / Acid / Emerald',
    swatches: [
      { name: 'Magenta', hex: '#cf1f72' },
      { name: 'Acid yellow', hex: '#dbe23c' },
      { name: 'Emerald', hex: '#1f7a4c' },
      { name: 'Black', hex: '#131313' },
    ],
    short: 'A tight spiral of magenta, acid yellow and emerald across a black tee.',
    description: [
      'A black short-sleeve tee bound into a tight spiral, then dyed through with hot magenta, acid yellow and emerald. The rings pull close at the centre of the chest and break into dashed runs across both sleeves and the hem.',
      'The spiral is the anchor of the Switchback series. Pulled one way it stays a cyclone; pulled another it opens into dots — this is the tightest of the four.',
    ],
    details: [
      ['Garment', 'Short-sleeve tee'],
      ['Fit', 'Boxy, dropped shoulder'],
      ['Size', 'L — one piece'],
      ['Base', 'Black'],
      ['Method', 'Hand-dyed, one of one'],
    ],
    order: 1,
    stock: 1,
    isNew: true,
    imageAlt:
      'Black short-sleeve tee hand-dyed with a tight magenta, acid-yellow and emerald spiral, photographed flat on black-and-white gingham.',
  },
  {
    id: 'rd-02',
    slug: 'switchback-cyclone-dotted',
    name: 'Switchback Cyclone Dotted',
    price: 200,
    size: 'L',
    sizes: ['L'],
    collection: 'Switchback',
    type: 'Short Sleeve',
    accent: '#7a2b8e',
    colourway: 'Violet / Chartreuse / Camel',
    swatches: [
      { name: 'Violet', hex: '#7a2b8e' },
      { name: 'Chartreuse', hex: '#c4d93f' },
      { name: 'Camel', hex: '#e0a579' },
      { name: 'Orange', hex: '#e07b2a' },
      { name: 'Black', hex: '#131313' },
    ],
    short: 'The same bind, pulled tighter — rings of hollow dots over black.',
    description: [
      'The switchback bind pulled tighter. The spiral opens into close-packed rings of hollow dots — violet, chartreuse, camel and orange — so the pattern reads as texture across a room and resolves into detail at arm’s length.',
      'The centre hole stays pale and unfixed, a small record of where the bind was held.',
    ],
    details: [
      ['Garment', 'Short-sleeve tee'],
      ['Fit', 'Boxy, dropped shoulder'],
      ['Size', 'L — one piece'],
      ['Base', 'Black'],
      ['Method', 'Hand-dyed, one of one'],
    ],
    order: 2,
    stock: 1,
    isNew: true,
    imageAlt:
      'Black short-sleeve tee dyed in rings of hollow violet, chartreuse, camel and orange dots around a pale spiral centre, on gingham.',
  },
  {
    id: 'rd-03',
    slug: 'reverse-cyclone-dotted',
    name: 'Reverse Cyclone Dotted',
    price: 180,
    size: 'L',
    sizes: ['L'],
    collection: 'Reverse',
    type: 'Short Sleeve',
    accent: '#c07a3e',
    colourway: 'Camel / Black',
    swatches: [
      { name: 'Camel', hex: '#d89a5c' },
      { name: 'Tan', hex: '#e6c39b' },
      { name: 'Black', hex: '#131313' },
    ],
    short: 'A quiet cyclone: small camel eyelets worn through a black field.',
    description: [
      'A quieter cyclone, dyed from the reverse. A black field is punctured with small camel-orange eyelets that gather into a spiral at the chest and thin out toward the hem and sleeves.',
      'The most restrained piece in the release — one colour, one ground, and a pattern that only declares itself as you get closer.',
    ],
    details: [
      ['Garment', 'Short-sleeve tee'],
      ['Fit', 'Boxy, dropped shoulder'],
      ['Size', 'L — one piece'],
      ['Base', 'Black'],
      ['Method', 'Hand-dyed, one of one'],
    ],
    order: 3,
    stock: 1,
    isNew: true,
    imageAlt:
      'Black short-sleeve tee dyed with small camel-orange eyelets gathering into a spiral at the chest, photographed on gingham.',
  },
  {
    id: 'rd-04',
    slug: 'switchback-rainbow-longsleeve',
    name: 'Switchback Rainbow Longsleeve',
    price: 200,
    size: '2XL',
    sizes: ['2XL'],
    collection: 'Switchback',
    type: 'Long Sleeve',
    accent: '#1f9b96',
    colourway: 'Spectrum / Magenta',
    swatches: [
      { name: 'Magenta', hex: '#cf1f72' },
      { name: 'Tangerine', hex: '#ee7a28' },
      { name: 'Yellow', hex: '#efd933' },
      { name: 'Emerald', hex: '#2e9e6b' },
      { name: 'Cyan', hex: '#3bc3bc' },
      { name: 'Black', hex: '#131313' },
    ],
    short: 'A full-spectrum spiral on a black long sleeve, cut boxy and oversized.',
    description: [
      'A black long sleeve run through the full spectrum — magenta, tangerine, yellow, emerald and cyan — with the spiral set just off-centre and the colour breaking loose across both sleeves.',
      'Dyed as one of one, in 2XL. The largest cut in the release, and the loudest.',
    ],
    details: [
      ['Garment', 'Long-sleeve top'],
      ['Fit', 'Boxy, oversized'],
      ['Size', '2XL — one piece'],
      ['Base', 'Black'],
      ['Method', 'Hand-dyed, one of one'],
    ],
    order: 4,
    stock: 1,
    isNew: true,
    imageAlt:
      'Black long-sleeve top hand-dyed with a full-spectrum magenta, orange, yellow, green and cyan spiral, photographed on gingham.',
  },
]

export const collections = ['Switchback', 'Reverse']
export const types = ['Short Sleeve', 'Long Sleeve']
export const sizes = ['L', '2XL']

export const priceFrom = Math.min(...products.map((product) => product.price))
export const priceTo = Math.max(...products.map((product) => product.price))

export function imageSet(slug, size) {
  return {
    webp: `/images/${slug}-${size}.webp`,
    jpg: `/images/${slug}-${size}.jpg`,
  }
}

export function detailSet(slug) {
  return {
    webp: `/images/${slug}-detail.webp`,
    jpg: `/images/${slug}-detail.jpg`,
  }
}

export function getProduct(slug) {
  return products.find((product) => product.slug === slug)
}

export function relatedProducts(slug, limit = 3) {
  const current = getProduct(slug)
  if (!current) return products.slice(0, limit)
  return products
    .filter((product) => product.slug !== slug)
    .sort((a, b) => {
      const score = (product) =>
        (product.collection === current.collection ? 0 : 2) + (product.type === current.type ? 0 : 1)
      return score(a) - score(b) || a.order - b.order
    })
    .slice(0, limit)
}
