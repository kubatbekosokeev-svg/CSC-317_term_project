// Product data for now. TODO (Part 3): move this into the database.

const categories = [
  { slug: 'bars', name: 'Bars' },
  { slug: 'powders', name: 'Powders' }
];

const products = [
  {
    slug: 'salted-caramel-bar',
    name: 'Salted Caramel Bar',
    category: 'bars',
    price: 36,
    size: 'Box of 12',
    image: '/images/products/salted-caramel-bar.svg',
    description: 'Caramel protein bar with sea salt.',
    stats: [
      { value: '26g', label: 'Protein' },
      { value: '160', label: 'Calories' },
      { value: '1g', label: 'Sugar' }
    ]
  },
  {
    slug: 'dark-chocolate-bar',
    name: 'Dark Chocolate Bar',
    category: 'bars',
    price: 36,
    size: 'Box of 12',
    image: '/images/products/dark-chocolate-bar.svg',
    description: 'Dark chocolate protein bar, not too sweet.',
    stats: [
      { value: '26g', label: 'Protein' },
      { value: '160', label: 'Calories' },
      { value: '1g', label: 'Sugar' }
    ]
  },
  {
    slug: 'vanilla-whey-isolate',
    name: 'Vanilla Whey Isolate',
    category: 'powders',
    price: 54,
    size: '30 servings',
    image: '/images/products/vanilla-whey-isolate.svg',
    description: 'Whey isolate protein powder, vanilla flavor.',
    stats: [
      { value: '25g', label: 'Protein' },
      { value: '110', label: 'Calories' },
      { value: '30', label: 'Servings' }
    ]
  },
  {
    slug: 'creatine-monohydrate',
    name: 'Creatine Monohydrate',
    category: 'powders',
    price: 29,
    size: '60 servings',
    image: '/images/products/creatine-monohydrate.svg',
    description: 'Unflavored creatine, 5g per serving.',
    stats: [
      { value: '5g', label: 'Per serving' },
      { value: '60', label: 'Servings' }
    ]
  }
];

module.exports = { categories, products };
