// Seed data: db/database.js copies these into the SQLite database
// the first time the server starts (or when you run `npm run reset-db`).
// After that, the website reads products from the database, not from this file.

const categories = [
  { slug: 'bars', name: 'Bars' },
  { slug: 'powders', name: 'Powders' },
  { slug: 'drinks', name: 'Drinks' },
  { slug: 'essentials', name: 'Essentials' }
];

// stats: the numbers shown in the table on each product page
const products = [
  // ----- Bars -----
  {
    slug: 'salted-caramel-bar', name: 'Salted Caramel Bar', category: 'bars', price: 36, size: 'Box of 12',
    description: 'Caramel protein bar with a pinch of sea salt.',
    stats: [['Protein', '26g'], ['Calories', '160'], ['Sugar', '1g']]
  },
  {
    slug: 'dark-chocolate-bar', name: 'Dark Chocolate Bar', category: 'bars', price: 36, size: 'Box of 12',
    description: 'Dark chocolate protein bar, not too sweet.',
    stats: [['Protein', '26g'], ['Calories', '160'], ['Sugar', '1g']]
  },
  {
    slug: 'peanut-butter-bar', name: 'Peanut Butter Bar', category: 'bars', price: 36, size: 'Box of 12',
    description: 'Roasted peanut butter protein bar, a little salty.',
    stats: [['Protein', '25g'], ['Calories', '170'], ['Sugar', '1g']]
  },
  {
    slug: 'cookies-and-cream-bar', name: 'Cookies & Cream Bar', category: 'bars', price: 36, size: 'Box of 12',
    description: 'Vanilla cream protein bar with cookie pieces.',
    stats: [['Protein', '25g'], ['Calories', '170'], ['Sugar', '2g']]
  },
  {
    slug: 'birthday-cake-bar', name: 'Birthday Cake Bar', category: 'bars', price: 36, size: 'Box of 12',
    description: 'Cake batter flavor with sprinkles.',
    stats: [['Protein', '24g'], ['Calories', '170'], ['Sugar', '2g']]
  },
  {
    slug: 'blueberry-crumble-bar', name: 'Blueberry Crumble Bar', category: 'bars', price: 36, size: 'Box of 12',
    description: 'Blueberry protein bar with an oat crumble.',
    stats: [['Protein', '24g'], ['Calories', '180'], ['Sugar', '2g']]
  },

  // ----- Powders -----
  {
    slug: 'vanilla-whey-isolate', name: 'Vanilla Whey Isolate', category: 'powders', price: 54, size: '30 servings',
    description: 'Whey isolate protein powder, vanilla flavor. Mixes with water.',
    stats: [['Protein', '25g'], ['Calories', '110'], ['Servings', '30']]
  },
  {
    slug: 'chocolate-whey-isolate', name: 'Chocolate Whey Isolate', category: 'powders', price: 54, size: '30 servings',
    description: 'Whey isolate with real cocoa. Tastes like chocolate milk.',
    stats: [['Protein', '25g'], ['Calories', '120'], ['Servings', '30']]
  },
  {
    slug: 'strawberry-whey-isolate', name: 'Strawberry Whey Isolate', category: 'powders', price: 54, size: '30 servings',
    description: 'Whey isolate with a light strawberry flavor.',
    stats: [['Protein', '25g'], ['Calories', '110'], ['Servings', '30']]
  },
  {
    slug: 'plant-protein-chocolate', name: 'Plant Protein Chocolate', category: 'powders', price: 49, size: '30 servings',
    description: 'Pea and rice protein blend. Dairy free.',
    stats: [['Protein', '22g'], ['Calories', '130'], ['Servings', '30']]
  },
  {
    slug: 'casein-vanilla', name: 'Casein Vanilla', category: 'powders', price: 52, size: '30 servings',
    description: 'Slow-digesting casein protein. Good before bed.',
    stats: [['Protein', '24g'], ['Calories', '120'], ['Servings', '30']]
  },

  // ----- Drinks -----
  {
    slug: 'chocolate-protein-shake', name: 'Chocolate Protein Shake', category: 'drinks', price: 42, size: '12 bottles',
    description: 'Ready-to-drink chocolate shake. Keep it cold.',
    stats: [['Protein', '30g'], ['Calories', '160'], ['Sugar', '1g']]
  },
  {
    slug: 'vanilla-protein-shake', name: 'Vanilla Protein Shake', category: 'drinks', price: 42, size: '12 bottles',
    description: 'Ready-to-drink vanilla shake.',
    stats: [['Protein', '30g'], ['Calories', '150'], ['Sugar', '1g']]
  },
  {
    slug: 'cold-brew-protein-shake', name: 'Cold Brew Protein Shake', category: 'drinks', price: 45, size: '12 bottles',
    description: 'Cold brew coffee and protein in one bottle.',
    stats: [['Protein', '30g'], ['Calories', '150'], ['Caffeine', '150mg']]
  },
  {
    slug: 'strawberry-protein-shake', name: 'Strawberry Protein Shake', category: 'drinks', price: 42, size: '12 bottles',
    description: 'Ready-to-drink strawberry shake.',
    stats: [['Protein', '30g'], ['Calories', '160'], ['Sugar', '1g']]
  },

  // ----- Essentials -----
  {
    slug: 'creatine-monohydrate', name: 'Creatine Monohydrate', category: 'essentials', price: 29, size: '60 servings',
    description: 'Unflavored creatine, 5g per serving.',
    stats: [['Per serving', '5g'], ['Servings', '60']]
  },
  {
    slug: 'electrolyte-mix', name: 'Electrolyte Mix Lemon Lime', category: 'essentials', price: 25, size: '30 sticks',
    description: 'Sodium, potassium and magnesium for long workouts.',
    stats: [['Sodium', '500mg'], ['Sugar', '0g'], ['Servings', '30']]
  },
  {
    slug: 'pre-workout-citrus', name: 'Pre-Workout Citrus', category: 'essentials', price: 39, size: '30 servings',
    description: 'Caffeine and beta-alanine for training days.',
    stats: [['Caffeine', '200mg'], ['Servings', '30']]
  },
  {
    slug: 'omega-3-fish-oil', name: 'Omega-3 Fish Oil', category: 'essentials', price: 24, size: '90 softgels',
    description: 'EPA and DHA from wild fish.',
    stats: [['Omega-3', '1000mg'], ['Servings', '90']]
  },
  {
    slug: 'daily-multivitamin', name: 'Daily Multivitamin', category: 'essentials', price: 22, size: '60 tablets',
    description: 'One tablet a day with food.',
    stats: [['Tablets', '60'], ['Per day', '1']]
  }
];

// every product's image is named after its slug
products.forEach((p) => {
  p.image = `/images/products/${p.slug}.svg`;
});

module.exports = { categories, products };
