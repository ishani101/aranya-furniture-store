// Product catalogue. Every photo lives in frontend/public/media and is served as /media/...
// Prices are in Indian rupees. Edit this file to change products, prices or text.
// To add more photos of a product, put the files in frontend/public/media/products and
// list them in `images` (the first one is the main photo; the second shows on hover).

const pic = (slug) => `/media/products/${slug}.webp`;

export const CATEGORIES = [
  { id: 'living', name: 'Sofas & chairs', blurb: 'Curves, bouclé and soft pastels', cover: pic('crescent-sofa') },
  { id: 'bedroom', name: 'Beds & bedside', blurb: 'Glowing headboards, calm nights', cover: pic('moonlit-cloud-bed') },
  { id: 'dining', name: 'Dining', blurb: 'Tables for every gathering', cover: pic('lumiere-dining-set') },
  { id: 'storage', name: 'Wardrobes & shelves', blurb: 'Lit shelves and sliding doors', cover: pic('wave-bookcase') },
  { id: 'tv', name: 'TV units', blurb: 'Feature walls with warm light', cover: pic('eclipse-tv-unit') },
  { id: 'dressing', name: 'Dressing tables', blurb: 'Mirrors that glow', cover: pic('pebble-mirror-vanity') },
  { id: 'office', name: 'Home office', blurb: 'Navy, walnut and focus', cover: pic('navy-study-suite') },
  { id: 'decor', name: 'Mandir & decor', blurb: 'Plant stands, vases, mandirs', cover: pic('tree-of-life-mandir') },
  { id: 'kitchen', name: 'Modular kitchens', blurb: 'Deep blues and stone tops', cover: pic('midnight-blue-kitchen') }
];

const P = ({ slug, ...o }) => ({ slug, images: [pic(slug)], isNew: false, featured: false, stock: 12, ...o });

export const PRODUCTS = [
  // Sofas & chairs
  P({ slug: 'crescent-sofa', name: 'Crescent Curved Sofa', category: 'living', price: 64990, mrp: 79990, color: 'Ivory bouclé', material: 'Bouclé, solid wood frame', size: '210 × 95 × 78 cm', featured: true, isNew: true,
    description: 'A soft, curved three-seater in ivory bouclé that wraps around a coffee table. Cushions shown for styling.' }),
  P({ slug: 'cloudline-sofa', name: 'Cloudline 3-Seater Sofa', category: 'living', price: 58990, mrp: 72990, color: 'Taupe', material: 'Soft-touch fabric, hidden legs', size: '220 × 95 × 75 cm',
    description: 'Low, rounded arms and plump seat cushions in a warm taupe. Calm, simple and very comfortable.' }),
  P({ slug: 'petal-sofa', name: 'Petal Curved Sofa', category: 'living', price: 61990, mrp: 74990, color: 'Champagne', material: 'Velvet, curved frame', size: '200 × 90 × 80 cm', isNew: true,
    description: 'A wavy, scalloped back and champagne velvet for a soft, romantic living room.' }),
  P({ slug: 'halo-lounge-sofa', name: 'Halo Lounge Sofa', category: 'living', price: 69990, mrp: 84990, color: 'Cream', material: 'Bouclé, curved frame', size: '240 × 100 × 75 cm', featured: true,
    description: 'A long, crescent-shaped lounge sofa that fills a corner and invites conversation.' }),
  P({ slug: 'blossom-chair', name: 'Blossom Bouclé Chair', category: 'living', price: 21990, mrp: 26990, color: 'White & pink', material: 'Bouclé', size: '90 × 85 × 70 cm', isNew: true,
    description: 'A playful flower-shaped lounge chair in white bouclé with a pink centre cushion.' }),
  P({ slug: 'seashell-chair', name: 'Seashell Lounge Chair', category: 'living', price: 19990, mrp: 24990, color: 'Sky blue', material: 'Velvet, channel-tufted back', size: '80 × 78 × 85 cm', featured: true,
    description: 'A shell-shaped back with deep channels in a soft sky-blue velvet.' }),
  P({ slug: 'rose-shell-chair', name: 'Rose Shell Chair', category: 'living', price: 19990, mrp: 24990, color: 'Blush pink', material: 'Velvet, gold metal legs', size: '78 × 75 × 82 cm',
    description: 'Blush velvet and slim gold legs: a statement chair for a bedroom or reading corner.' }),
  P({ slug: 'luna-accent-chair', name: 'Luna Accent Chair', category: 'living', price: 16990, mrp: 20990, color: 'Ivory bouclé', material: 'Bouclé, gold legs', size: '72 × 70 × 76 cm',
    description: 'A compact tub chair in ivory bouclé on gold legs. Floor lamp shown for styling.' }),
  P({ slug: 'fleur-wingback-chair', name: 'Fleur Wingback Chair', category: 'living', price: 17990, mrp: 21990, color: 'Rose', material: 'Velvet, wooden legs', size: '76 × 74 × 90 cm',
    description: 'A rounded, channel-tufted wingback in dusty rose. Cosy enough for long reading sessions.' }),
  P({ slug: 'nordic-armchair', name: 'Nordic Armchair', category: 'living', price: 13990, mrp: 16990, color: 'Off-white', material: 'Fabric, tapered wooden legs', size: '72 × 72 × 80 cm',
    description: 'Clean, simple lines and tapered wooden legs. Fits almost any room.' }),

  // Beds & bedside
  P({ slug: 'moonlit-cloud-bed', name: 'Moonlit Cloud Bed', category: 'bedroom', price: 79990, mrp: 95990, color: 'Cream', material: 'Upholstered frame, LED base', size: 'Queen · 180 × 220 × 110 cm', featured: true, isNew: true,
    description: 'A soft, rounded bed with a glowing LED base and an arched headboard for a dreamy, hotel-like bedroom.' }),
  P({ slug: 'aurora-bed', name: 'Aurora Upholstered Bed', category: 'bedroom', price: 54990, mrp: 66990, color: 'Beige', material: 'Channel-tufted headboard, upholstered frame', size: 'Queen · 172 × 218 × 120 cm',
    description: 'A tall channel-tufted headboard and an upholstered frame in warm beige.' }),
  P({ slug: 'solace-bed', name: 'Solace Bed with Panel Wall', category: 'bedroom', price: 89990, mrp: 109990, color: 'Beige & gold', material: 'Upholstered bed, wall panelling with LED', size: 'King · 195 × 220 × 115 cm', featured: true,
    description: 'A complete bed wall: upholstered king bed, matching bedside tables and a lit back panel.' }),
  P({ slug: 'noir-bedside-table', name: 'Noir Bedside Table', category: 'bedroom', price: 11990, mrp: 14990, color: 'Black & gold', material: 'Lacquered wood, gold handles', size: '55 × 40 × 55 cm',
    description: 'Two drawers in black with slim gold pulls and legs. Pairs well with dark headboards.' }),
  P({ slug: 'float-nightstand', name: 'Float Wall Nightstand', category: 'bedroom', price: 8990, mrp: 10990, color: 'White', material: 'Wall-mounted, LED strip underneath', size: '60 × 35 × 25 cm', isNew: true,
    description: 'A wall-mounted drawer with a soft LED glow underneath. Saves floor space.' }),
  P({ slug: 'curve-nightstand', name: 'Curve Walnut Nightstand', category: 'bedroom', price: 9990, mrp: 12490, color: 'Walnut & cream', material: 'Walnut veneer, cream top', size: '50 × 40 × 55 cm',
    description: 'Rounded walnut sides, an open shelf and a drawer. Soft and warm.' }),
  P({ slug: 'ivory-gold-nightstand', name: 'Ivory Gold Nightstand', category: 'bedroom', price: 10990, mrp: 13490, color: 'Ivory & gold', material: 'Lacquered wood, gold legs', size: '50 × 40 × 58 cm',
    description: 'Two ivory drawers, an under-shelf light and gold legs.' }),

  // Dining
  P({ slug: 'lumiere-dining-set', name: 'Lumière 8-Seater Dining Set', category: 'dining', price: 124990, mrp: 149990, color: 'White marble & beige', material: 'Marble top, upholstered chairs', size: '240 × 105 × 76 cm', featured: true,
    description: 'A long marble table with eight upholstered chairs for big family dinners.' }),
  P({ slug: 'heritage-dining-set', name: 'Heritage 6-Seater Dining Set', category: 'dining', price: 74990, mrp: 89990, color: 'Sheesham wood', material: 'Solid wood, cushioned seats', size: '180 × 90 × 76 cm', isNew: true,
    description: 'Rich two-tone solid wood with a sculpted pedestal base and six cushioned chairs.' }),
  P({ slug: 'heritage-round-dining-set', name: 'Heritage Round Dining Set', category: 'dining', price: 69990, mrp: 84990, color: 'Sheesham wood', material: 'Solid wood, lazy Susan, cushioned chairs', size: 'Ø 140 × 76 cm',
    description: 'A round table with a built-in lazy Susan and four wingback chairs with brass feet.' }),
  P({ slug: 'bridge-dining-set', name: 'Bridge Dining Set', category: 'dining', price: 96990, mrp: 114990, color: 'Black top, walnut base, navy chairs', material: 'Stone-look top, wooden base, velvet chairs', size: '220 × 100 × 76 cm',
    description: 'A sculpted crossed wooden base, a dark top and navy velvet chairs.' }),
  P({ slug: 'sora-dining-set', name: 'Sora Dining Set', category: 'dining', price: 82990, mrp: 98990, color: 'Oak & beige', material: 'Solid oak, upholstered chairs', size: '200 × 95 × 76 cm',
    description: 'A light oak table and soft beige chairs for a calm, minimal dining room.' }),
  P({ slug: 'nook-breakfast-corner', name: 'Nook Breakfast Corner', category: 'dining', price: 54990, mrp: 64990, color: 'Natural wood & cream', material: 'Built-in bench, wooden table and chairs', size: 'Custom fit',
    description: 'A built-in bench, a wooden table and chairs with floating shelves above.' }),

  // Wardrobes & shelves
  P({ slug: 'wave-bookcase', name: 'Wave Bookcase with Lights', category: 'storage', price: 45990, mrp: 54990, color: 'White & oak', material: 'Engineered wood, LED shelf lights', size: '120 × 35 × 220 cm', featured: true, isNew: true,
    description: 'A wavy, lit bookcase with cabinets below: a feature wall and storage in one.' }),
  P({ slug: 'atelier-wardrobe', name: 'Atelier Wardrobe with Dresser', category: 'storage', price: 129990, mrp: 154990, color: 'Grey & walnut', material: 'Glass doors, LED lighting, built-in dresser', size: '300 × 60 × 260 cm', featured: true,
    description: 'A full wall of storage with glass display doors, interior lights and a built-in dresser.' }),
  P({ slug: 'ripple-wardrobe', name: 'Ripple Wardrobe', category: 'storage', price: 119990, mrp: 139990, color: 'Cream & walnut', material: 'Lacquer and walnut, open side shelves', size: '280 × 60 × 250 cm',
    description: 'Wavy cream doors over walnut, with lit open shelves on both sides.' }),
  P({ slug: 'glide-sliding-wardrobe', name: 'Glide Sliding Wardrobe', category: 'storage', price: 99990, mrp: 119990, color: 'Taupe & glass', material: 'Sliding doors, glass section, drawers', size: '240 × 65 × 250 cm',
    description: 'Space-saving sliding doors, a glass-fronted section and inside drawers.' }),
  P({ slug: 'contour-wall-unit', name: 'Contour Wall Unit', category: 'storage', price: 59990, mrp: 72990, color: 'Taupe', material: 'Engineered wood, open display niche', size: '240 × 40 × 200 cm',
    description: 'A sculpted wall unit with a large open display niche and closed storage.' }),
  P({ slug: 'linen-sideboard', name: 'Linen Sideboard', category: 'storage', price: 32990, mrp: 39990, color: 'White & walnut', material: 'Lacquered fronts, walnut frame', size: '160 × 45 × 85 cm',
    description: 'Two doors, three drawers and a walnut frame for a dining or living room.' }),
  P({ slug: 'orbit-round-bookshelf', name: 'Orbit Round Bookshelf', category: 'storage', price: 14990, mrp: 17990, color: 'Black', material: 'Metal and wood, wall-mounted', size: 'Ø 100 × 25 cm',
    description: 'A round, wall-mounted bookshelf that turns a book collection into art.' }),
  P({ slug: 'grid-floating-shelf', name: 'Grid Floating Shelf', category: 'storage', price: 12990, mrp: 15990, color: 'Charcoal', material: 'Engineered wood, wall-mounted', size: '100 × 25 × 150 cm',
    description: 'An asymmetric grid of floating shelves for books and decor.' }),
  P({ slug: 'moon-book-nook', name: 'Moon Book Nook', category: 'storage', price: 149990, mrp: 179990, color: 'Warm wood', material: 'Custom built-in, LED and cushions', size: 'Custom fit',
    description: 'A round reading nook built into a wall of books, with soft cushions and warm light.' }),

  // TV units
  P({ slug: 'eclipse-tv-unit', name: 'Eclipse TV Wall Unit', category: 'tv', price: 89990, mrp: 104990, color: 'Taupe & walnut', material: 'Panelled wall, LED ring, low cabinet', size: '300 × 45 × 260 cm', featured: true,
    description: 'A full feature wall with a glowing ring behind the TV, display shelves and a low cabinet.' }),
  P({ slug: 'marble-glow-tv-wall', name: 'Marble Glow TV Wall', category: 'tv', price: 109990, mrp: 129990, color: 'Grey marble & gold', material: 'Marble-look panels, lit shelves', size: '360 × 45 × 270 cm', isNew: true,
    description: 'Marble-look panels framed by lit shelves for a dramatic living room.' }),
  P({ slug: 'arc-tv-unit', name: 'Arc TV Wall Unit', category: 'tv', price: 84990, mrp: 99990, color: 'Beige & gold', material: 'Panelled wall, arched lit niches', size: '280 × 40 × 260 cm',
    description: 'Arched, lit niches and a soft beige panel wall around the TV.' }),
  P({ slug: 'gold-line-tv-unit', name: 'Gold Line TV Unit', category: 'tv', price: 74990, mrp: 89990, color: 'Greige & gold', material: 'Panels with gold trims, open shelves', size: '260 × 40 × 250 cm',
    description: 'Clean panels with fine gold lines and open shelves for a modern look.' }),

  // Dressing tables
  P({ slug: 'pebble-mirror-vanity', name: 'Pebble Mirror Vanity', category: 'dressing', price: 49990, mrp: 59990, color: 'Cream', material: 'Backlit pebble mirror, drawers, pouf', size: '160 × 45 × 220 cm', featured: true, isNew: true,
    description: 'A backlit, pebble-shaped mirror with lit shelves, drawers and a matching pouf.' }),
  P({ slug: 'octa-dressing-station', name: 'Octa Dressing Station', category: 'dressing', price: 56990, mrp: 67990, color: 'Grey & gold', material: 'Octagonal lit mirror, glass display', size: '150 × 45 × 210 cm',
    description: 'An octagonal lit mirror, four drawers and a glass display cabinet.' }),
  P({ slug: 'glow-vanity', name: 'Glow Vanity with Pouf', category: 'dressing', price: 52990, mrp: 62990, color: 'Taupe', material: 'Lit mirror, open shelves, drawers', size: '170 × 45 × 230 cm',
    description: 'A lit, rounded mirror between two lit shelving towers, with drawers and a soft pouf.' }),
  P({ slug: 'vintage-walnut-vanity', name: 'Vintage Walnut Vanity', category: 'dressing', price: 22990, mrp: 27990, color: 'Walnut', material: 'Solid wood, shaped mirror, stool', size: '100 × 45 × 160 cm',
    description: 'A classic walnut dressing table with a shaped mirror and a cushioned stool.' }),

  // Home office
  P({ slug: 'navy-study-suite', name: 'Navy Study Suite', category: 'office', price: 139990, mrp: 164990, color: 'Navy & white', material: 'Built-in shelving, desk and chairs', size: 'Custom fit', featured: true,
    description: 'A complete navy study: built-in lit shelves, a desk and two upholstered chairs.' }),
  P({ slug: 'blue-line-desk', name: 'Blue Line Executive Desk', category: 'office', price: 64990, mrp: 76990, color: 'White & blue', material: 'Engineered wood', size: '200 × 90 × 76 cm', isNew: true,
    description: 'A modern executive desk with a blue body and a white wrap-around top.' }),
  P({ slug: 'navy-pedestal-desk', name: 'Classic Navy Pedestal Desk', category: 'office', price: 49990, mrp: 58990, color: 'Navy & wood', material: 'Solid wood top, painted pedestals', size: '160 × 75 × 76 cm',
    description: 'A traditional double-pedestal desk with a warm wood top.' }),
  P({ slug: 'meet-conference-set', name: 'Meet Conference Set', category: 'office', price: 159990, mrp: 189990, color: 'Dark wood & navy', material: 'Conference table, ergonomic chairs', size: '300 × 120 × 76 cm',
    description: 'A large conference table with ergonomic navy chairs for meetings.' }),

  // Mandir & decor
  P({ slug: 'tree-of-life-mandir', name: 'Tree of Life Mandir', category: 'decor', price: 89990, mrp: 104990, color: 'Gold & white', material: 'Lit panels, backlit tree motif, storage below', size: '180 × 50 × 240 cm', featured: true,
    description: 'A glowing mandir wall with a golden tree-of-life backdrop, lit side shelves and drawers.' }),
  P({ slug: 'carved-wooden-mandir', name: 'Carved Wooden Mandir', category: 'decor', price: 34990, mrp: 41990, color: 'Teak', material: 'Carved wood, drawer and cabinet', size: '70 × 45 × 190 cm',
    description: 'A hand-carved wooden mandir with a drawer and cabinet below.' }),
  P({ slug: 'marble-arch-mandir', name: 'Marble Arch Mandir Unit', category: 'decor', price: 64990, mrp: 76990, color: 'White marble & wood', material: 'Marble-look back, carved jaali, drawers', size: '150 × 45 × 230 cm', isNew: true,
    description: 'A marble-look arch with carved wooden jaali panels, lights and drawers.' }),
  P({ slug: 'crescent-plant-stand', name: 'Crescent Plant Stand', category: 'decor', price: 8990, mrp: 10990, color: 'Ivory', material: 'Lacquered wood', size: '60 × 40 × 160 cm',
    description: 'A sculpted crescent stand for four plants. Plants and pots not included.' }),
  P({ slug: 'arch-plant-shelf', name: 'Arch Plant Shelf', category: 'decor', price: 7490, mrp: 8990, color: 'Natural wood', material: 'Solid wood, LED arch', size: '70 × 25 × 120 cm',
    description: 'An arched wooden shelf with a soft light along the top. Plants not included.' }),
  P({ slug: 'wave-plant-stand', name: 'Wave Wooden Plant Stand', category: 'decor', price: 6990, mrp: 8490, color: 'Walnut', material: 'Bent solid wood', size: '45 × 35 × 110 cm',
    description: 'A flowing, wave-shaped stand in walnut. Plants not included.' }),
  P({ slug: 'gold-tier-plant-stand', name: 'Gold Tier Plant Stand', category: 'decor', price: 9990, mrp: 11990, color: 'Gold', material: 'Metal, marble base', size: '50 × 50 × 150 cm',
    description: 'Four tiers in gold metal on a marble base. Flowers not included.' }),
  P({ slug: 'fluted-floor-vase', name: 'Tall Fluted Floor Vase', category: 'decor', price: 5990, mrp: 7490, color: 'Walnut', material: 'Wood', size: 'Ø 25 × 90 cm',
    description: 'A tall, fluted floor vase for dried or fresh flowers.' }),

  // Modular kitchens
  P({ slug: 'midnight-blue-kitchen', name: 'Midnight Blue Modular Kitchen', category: 'kitchen', price: 249990, mrp: 289990, color: 'Glossy midnight blue', material: 'High-gloss shutters, stone-look top', size: 'Starting price, custom fit',
    description: 'Glossy blue L-shaped kitchen with tall units and a stone-look counter. Price is a starting estimate; final price depends on your layout.' }),
  P({ slug: 'navy-breakfast-bar-kitchen', name: 'Navy Breakfast Bar Kitchen', category: 'kitchen', price: 219990, mrp: 259990, color: 'Navy & white', material: 'Matte shutters, breakfast counter', size: 'Starting price, custom fit',
    description: 'A compact navy kitchen with a breakfast bar and open shelves. Price is a starting estimate.' }),
  P({ slug: 'slate-l-kitchen', name: 'Slate L-Shape Kitchen', category: 'kitchen', price: 234990, mrp: 274990, color: 'Slate grey & stone', material: 'Matte shutters, glass top cabinets', size: 'Starting price, custom fit',
    description: 'A slate-grey L-shaped kitchen with glass-fronted upper cabinets and warm under-cabinet light. Price is a starting estimate.' })
];

export const COUPONS = {
  ARANYA10: { percent: 10, label: '10% off your order' }
};
