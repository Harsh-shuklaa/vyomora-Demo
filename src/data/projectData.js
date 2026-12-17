export const PROJECT_CONFIG = {
  brandName: 'VYOMORA',
  tagline: 'A Better Way to Live.',
  subtitle: 'Premium Residences in Hinjawadi, Pune.',
  heroDescription: 'Discover thoughtfully designed 2 & 3 BHK residences.',
  developer: 'Shapoorji Pallonji / Joyville',
  location: 'Hinjawadi, Pune',
  targetAudienceNote: 'Curated Advisory for Delhi NCR & Pan-India Homebuyers',
  reraNumber: 'PR1260002600999',
  reraWebsite: 'https://maharera.maharashtra.gov.in/',
  metaPixelId: 'YOUR_META_PIXEL_ID',
  // Paste your deployed Google Apps Script Web App URL here to sync leads to Google Sheets
  googleSheetWebhookUrl: 'https://script.google.com/macros/s/AKfycbwfzIIumnfT3-HTvF-_an7PVS6vN71CR1-U1c3ti9wV0BedM0Yqfaq3r3SHT0_8A31U/exec',
  ncrTargetCities: [
    'Delhi',
    'Gurugram',
    'Noida / Greater Noida',
    'Faridabad',
    'Ghaziabad',
    'Pune / Other',
  ],
  contact: {
    // Configurable placeholder contact details for agency demo
    phoneDisplay: '+91 98110 00000',
    phoneHref: 'tel:+919811000000',
    whatsappNumber: '919811000000',
    whatsappPrefill:
      'Hello, I am interested in Vyomora by Shapoorji Pallonji / Joyville at Hinjawadi, Pune. Please share the brochure and floor plans.',
    email: 'advisory@vyomora-demo.in',
    officeAddress: 'Experience Lounge, Hinjawadi, Pune, Maharashtra (Demo Placeholder)',
  },
};

export const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Residences', href: '#residences' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Location', href: '#location' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#enquire' },
];

export const OVERVIEW_HIGHLIGHTS = [
  {
    label: 'Developer Legacy',
    value: 'Shapoorji Pallonji / Joyville',
    note: 'Trusted engineering & residential craftsmanship',
  },
  {
    label: 'Micro-Market',
    value: 'Hinjawadi, Pune',
    note: 'Established IT & residential growth corridor',
  },
  {
    label: 'Residences',
    value: '2 BHK & 3 BHK',
    note: 'Thoughtfully planned layouts for modern families',
  },
  {
    label: 'MahaRERA Reg.',
    value: 'PR1260002600999',
    note: 'Registered under Maharashtra RERA',
  },
];

export const RESIDENCES = [
  {
    id: '2bhk',
    name: '2 BHK Residences',
    badge: 'Smart Luxury',
    image: '/images/residence-2bhk.jpg',
    configuration: '2 Bedrooms • Living & Dining • Balcony',
    areaPlaceholder: 'Area: On Request (Placeholder — e.g. Carpet Area)',
    pricePlaceholder: 'Starting Price: On Request (Demo Placeholder)',
    summary:
      'Designed for contemporary urban living with efficient spatial planning, abundant natural light, and serene views. Ideal for young families and Delhi NCR investors seeking steady Pune rental demand.',
    highlights: [
      'Well-proportioned living & dining space',
      'Private sit-out balcony (indicative)',
      'Cross-ventilated layout orientation',
      'Dedicated utility & storage zones',
    ],
  },
  {
    id: '3bhk',
    name: '3 BHK Residences',
    badge: 'Signature Corner',
    image: '/images/residence-3bhk.jpg',
    configuration: '3 Bedrooms • Expansive Living • Deck',
    areaPlaceholder: 'Area: On Request (Placeholder — e.g. Carpet Area)',
    pricePlaceholder: 'Starting Price: On Request (Demo Placeholder)',
    summary:
      'Generous family residences crafted for elevated comfort, privacy, and hosting. Tailored for discerning end-users and long-term wealth builders looking at Hinjawadi’s premier residential address.',
    highlights: [
      'Spacious master suite with dressing zone',
      'Expansive living-dining for entertaining',
      'Wide deck overlooking landscaped greens',
      'Thoughtful separation of private & social zones',
    ],
  },
];

export const AMENITIES = [
  {
    id: 'pool',
    title: 'Swimming Pool',
    category: 'Leisure & Wellness',
    description:
      'Resort-inspired leisure pool with sun-lounger deck and shaded cabanas for weekend relaxation.',
    image: '/images/amenity-pool.jpg',
    iconName: 'Waves',
    isPlaceholder: true,
  },
  {
    id: 'fitness',
    title: 'Fitness Centre',
    category: 'Health & Vitality',
    description:
      'Well-equipped indoor gymnasium overlooking landscaped podium greens for daily strength and cardio.',
    image: '/images/amenity-fitness.jpg',
    iconName: 'Dumbbell',
    isPlaceholder: true,
  },
  {
    id: 'clubhouse',
    title: 'Clubhouse',
    category: 'Community & Social',
    description:
      'Elegant residents’ clubhouse with lounge seating, co-working nooks, and multi-purpose gathering spaces.',
    image: '/images/amenity-clubhouse.jpg',
    iconName: 'Building2',
    isPlaceholder: true,
  },
  {
    id: 'gardens',
    title: 'Landscaped Gardens',
    category: 'Nature & Serenity',
    description:
      'Thoughtfully curated green podiums, walking pathways, and tranquil seating alcoves away from vehicular movement.',
    image: '/images/amenity-garden.jpg',
    iconName: 'Trees',
    isPlaceholder: true,
  },
  {
    id: 'kids',
    title: "Children's Play Area",
    category: 'Family Living',
    description:
      'Dedicated outdoor play zone designed with safe surfacing and engaging activity areas for young residents.',
    image: '/images/amenity-garden.jpg',
    iconName: 'Smile',
    isPlaceholder: true,
  },
  {
    id: 'indoor-games',
    title: 'Indoor Games',
    category: 'Recreation',
    description:
      'Climate-controlled indoor recreation room for table tennis, board games, and relaxed evening socials.',
    image: '/images/amenity-clubhouse.jpg',
    iconName: 'Gamepad2',
    isPlaceholder: true,
  },
  {
    id: 'security',
    title: '24×7 Security',
    category: 'Peace of Mind',
    description:
      'Controlled access entry, perimeter monitoring, and trained security personnel for round-the-clock assurance.',
    image: '/images/hero-tower.jpg',
    iconName: 'ShieldCheck',
    isPlaceholder: true,
  },
];

export const LOCATION_ADVANTAGES = [
  {
    title: 'IT & Employment Hub',
    category: 'Workforce Proximity',
    description:
      'Situated in Hinjawadi, one of Pune’s premier technology and corporate corridors, driving sustained end-user and tenant demand.',
  },
  {
    title: 'Expressway & Arterial Access',
    category: 'Regional Connectivity',
    description:
      'Positioned with convenient access toward the Mumbai–Pune Expressway corridor and key western Pune arterial roads.',
  },
  {
    title: 'Social & Retail Ecosystem',
    category: 'Everyday Convenience',
    description:
      'Surrounded by established schools, healthcare centres, hospitality venues, and lifestyle retail destinations across West Pune.',
  },
  {
    title: 'Delhi NCR Investor Appeal',
    category: 'Portfolio Diversification',
    description:
      'A high-conviction Pune residential market backed by Shapoorji Pallonji / Joyville’s execution pedigree and transparent MahaRERA governance.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Architectural Elevation',
    category: 'Exterior',
    caption: 'Contemporary high-rise facade with warm stone and bronze accents (Indicative Render)',
    image: '/images/hero-tower.jpg',
  },
  {
    id: 'gal-2',
    title: '2 BHK Living & Dining',
    category: 'Interiors',
    caption: 'Sunlit living room opening onto a private balcony (Indicative)',
    image: '/images/residence-2bhk.jpg',
  },
  {
    id: 'gal-3',
    title: '3 BHK Signature Living',
    category: 'Living Room',
    caption: 'Expansive corner living space with panoramic views (Indicative)',
    image: '/images/residence-3bhk.jpg',
  },
  {
    id: 'gal-4',
    title: 'Master Bedroom Suite',
    category: 'Bedroom',
    caption: 'Calm neutral palette designed for restful mornings (Indicative)',
    image: '/images/gallery-bedroom.jpg',
  },
  {
    id: 'gal-5',
    title: 'Landscaped Podium Greens',
    category: 'Landscaped Spaces',
    caption: 'Pedestrian-friendly gardens and water features (Demo Placeholder)',
    image: '/images/amenity-garden.jpg',
  },
  {
    id: 'gal-6',
    title: 'Poolside & Clubhouse Lifestyle',
    category: 'Lifestyle',
    caption: 'Resort-style leisure deck and residents’ lounge (Demo Placeholder)',
    image: '/images/amenity-pool.jpg',
  },
];
