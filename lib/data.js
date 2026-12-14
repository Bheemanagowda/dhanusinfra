// ─────────────────────────────────────────────────────────────
//  All website content lives here. Edit this file to update text.
//  Items marked PLACEHOLDER must be replaced with real company data
//  before going live.
// ─────────────────────────────────────────────────────────────



export const site = {
  name: 'Dhanush Infra',
  url: 'https://www.dhanushinfra.com', // PLACEHOLDER – your real domain
  tagline: 'Construction · Facades · Interiors',
  description:
    'Dhanush Infra delivers commercial construction, pre-engineered buildings, facade & glazing, ACP and Fundermax cladding, aluminium & UPVC systems and commercial interiors — under one roof.',
  phone: '+91 9916171456 / 9742477988 / 9986466568 ',
  phoneHref: 'tel:+919916171456,9742477988,9986466568',
  whatsapp: '919986466568',
  email: 'dhanushenterprises@yahoo.com,janardhan.df@gmail.com',
  careersEmail: 'dhanushenterprises@yahoo.com,janardhan.df@gmail.com',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Bengaluru',
  mapEmbed: 'https://www.google.com/maps?q=Bengaluru&output=embed',
  address:
    '#7, B.H. Jayaram Layout, BEL Layout, 1st Stage, Anjana Nagar, Magadi Main Road, Bangalore – 560 091.',
  hours: 'Mon – Sat · 9:30 AM – 6:30 PM',
  socials: [
    { label: 'Facebook', icon: 'facebook', href: '#' },
    { label: 'Instagram', icon: 'instagram', href: '#' },
    { label: 'LinkedIn', icon: 'linkedin', href: '#' },
    { label: 'YouTube', icon: 'youtube', href: '#' },
  ],
  aboutImage: 'https://images.unsplash.com/photo-1694521787673-28cbd8830ea5?auto=format&fit=crop&w=1200&q=70',
};



export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  {
    label: 'Projects',
    href: '/projects',
    children: [
      { label: 'Completed Projects', href: '/projects/completed', text: 'Delivered and handed over' },
    
    ],
  },
  {
    label: 'Clients',
    href: '/clients',
   
  },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
];

// ─────────────────────────────────────────────────────────────
//  SERVICES — each one gets its own page at /services/<slug>
//  Photos: put them at /public/images/services/<slug>.jpg
// ─────────────────────────────────────────────────────────────
// Stock photos from Unsplash (free to use) as stand-ins.
// Replace with your own: put a file in /public/images/services/ and set e.g.
//   'acp-cladding': '/images/services/acp-cladding.jpg'
export const unsplash = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
const photos = {
  'commercial-construction': '/images/services/commercial-construction.webp',

  'pre-engineered-buildings': '/images/services/pre-engineering-building.webp',

  'facade-and-glazing': '/images/services/facade-and-glazing.webp',

  'commercial-interiors': '/images/services/commercial-interiors.webp',

  'acp-cladding': '/images/services/acp-cladding.webp',

  'structural-glazing': '/images/services/structural-glazing.webp',

  'fundermax-panelling': '/images/services/fundermax-paneling.webp',

  'upvc-and-turnkey-projects': '/images/services/upvc-and-turnkey-projects.webp',

  'aluminium-fabrication': '/images/services/aluminium-fabrication.webp',

  'semi-unitized-system': '/images/services/semi-unitized-system.webp',

  'skylights-and-patch-fittings':'/images/services/sky-lights-and-patch-fitting.webp',

  'shower-cubicles': '/images/services/shower-cubicle.webp',

  'railings': '/images/services/railings.webp',
  'lift-glazing-work': '/images/services/lift-glazing-work.webp',
  'glass-partition-patch-fitting': '/images/services/glass-partition-patch-fitting.webp',
};
const img = (slug) => photos[slug];

export const services = [
  {
    slug: 'commercial-construction',
    title: 'Commercial Construction',
    icon: 'building',
    tone: 'from-[#22262a] to-[#5b6670]',
    short: 'Offices, showrooms, hospitals and mixed-use buildings — built turnkey.',
    points: ['RCC & steel structures', 'MEP coordination', 'Turnkey delivery'],
    intro: [
      'From the first excavation to the final handover, we deliver commercial buildings engineered to last and designed to work hard. Our in-house team covers structural design, RCC and steel construction, MEP coordination and finishing — so you deal with one accountable partner.',
      'Every project runs on a fixed schedule with stage-wise quality checks, transparent billing and a dedicated site engineer, keeping your investment on time and on budget.',
    ],
    features: [
      'RCC & composite steel structures',
      'Structural design & approval support',
      'MEP coordination — electrical, plumbing, HVAC',
      'Fire & life-safety compliance',
      'Stage-wise quality audits',
      'Turnkey delivery, single-point accountability',
    ],
    applications: ['Corporate offices & IT parks', 'Retail showrooms & malls', 'Hospitals & clinics', 'Schools & institutions', 'Hotels & restaurants', 'Mixed-use buildings'],
  },
  {
    slug: 'pre-engineered-buildings',
    title: 'Pre-Engineered Buildings',
    icon: 'warehouse',
    tone: 'from-[#2b2d2a] to-[#6d725f]',
    short: 'Fast, cost-effective steel buildings for warehouses, factories and sheds.',
    points: ['Large clear spans', 'Faster build', 'Easy to expand'],
    intro: [
      'Pre-engineered buildings (PEB) are designed and fabricated in a factory, then bolted together on site — cutting construction time dramatically while keeping costs predictable. We handle design, fabrication, erection and roofing as one package.',
      'PEB structures give you large column-free spans, easy future expansion and low maintenance, making them ideal for industrial and logistics spaces.',
    ],
    features: [
      'Custom structural design for spans & loads',
      'Primary & secondary steel framing',
      'Roof & wall sheeting with insulation options',
      'Mezzanine floors, canopies & crane girders',
      'Turbo ventilators, skylights & gutters',
      'Quick on-site erection with minimal wastage',
    ],
    applications: ['Warehouses & logistics hubs', 'Factories & manufacturing units', 'Industrial sheds & workshops', 'Cold storage', 'Commercial sheds & showrooms', 'Sports halls & auditoriums'],
  },
  {
    slug: 'facade-and-glazing',
    title: 'Facade & Glazing',
    icon: 'facade',
    tone: 'from-[#1f2a33] to-[#6a8796]',
    short: 'High-performance facades that combine design, daylight and energy efficiency.',
    points: ['Curtain walls', 'Performance glass', 'Design support'],
    intro: [
      "A building's facade is its first impression and its first line of defence. We design, engineer and install complete facade systems — glass, aluminium, ACP and HPL — that look striking and perform reliably against rain, heat and noise.",
      'We work with architects from concept to installation, handling shop drawings, material selection, fabrication and on-site installation.',
    ],
    features: [
      'Facade design & shop drawings',
      'Curtain wall & window wall systems',
      'Performance glass — DGU, low-E, reflective',
      'Weather sealing & water-tightness checks',
      'Aluminium framing & bracket systems',
      'Maintenance & re-sealing services',
    ],
    applications: ['Commercial towers & IT parks', 'Showrooms & malls', 'Hospitals & hotels', 'Educational campuses', 'Facade renovation & re-cladding'],
  },
  {
    slug: 'commercial-interiors',
    title: 'Commercial Interiors',
    icon: 'sofa',
    tone: 'from-[#4a3b2e] to-[#a3876a]',
    short: 'Office, retail and hospitality interiors designed around how you work.',
    points: ['3D design', 'Glass partitions', 'Turnkey fit-out'],
    intro: [
      'We create workspaces and commercial interiors that are functional, durable and on-brand — delivered turnkey from design to handover. Partitions, ceilings, flooring, furniture, lighting and services are all coordinated by one team.',
      'With 3D design previews and a clear bill of quantities, you see exactly what you are getting before work begins.',
    ],
    features: [
      'Space planning & 3D design',
      'Glass & gypsum partitions',
      'False ceilings & acoustic treatment',
      'Flooring, wall finishes & joinery',
      'Workstations, cabins & furniture',
      'Electrical, lighting, data & HVAC coordination',
    ],
    applications: ['Corporate offices & co-working', 'Retail stores & showrooms', 'Restaurants & cafés', 'Clinics & hospitals', 'Banks & institutions'],
  },
  {
    slug: 'acp-cladding',
    title: 'ACP Cladding',
    icon: 'panels',
    tone: 'from-[#2c2a27] to-[#8a5a3c]',
    short: 'Aluminium composite panel cladding for clean, modern, weather-proof elevations.',
    points: ['FR core options', 'Many finishes', 'Low maintenance'],
    intro: [
      'Aluminium Composite Panels (ACP) give buildings a sleek, contemporary finish that is lightweight, durable and easy to maintain. We supply and install ACP cladding on new buildings and renovations, with precise routing and folding for crisp joints.',
      'Choose from solid, metallic, wood and stone finishes, with fire-retardant (FR) core options for safety compliance.',
    ],
    features: [
      'Wide range of colours & finishes',
      'Fire-retardant (FR) core options',
      'Aluminium sub-frame & bracket systems',
      'CNC routing for precise joints',
      'Weather-sealed joints',
      'Signage & facade branding integration',
    ],
    applications: ['Commercial building elevations', 'Showroom & store fronts', 'Fuel stations & canopies', 'Hospitals & institutions', 'Renovation of old facades'],
  },
  {
    slug: 'structural-glazing',
    title: 'Structural Glazing',
    icon: 'glass',
    tone: 'from-[#1d2b35] to-[#7d9aa8]',
    short: 'Seamless all-glass facades bonded with structural silicone — no visible frames.',
    points: ['Frameless look', 'DGU & low-E glass', 'Wind-load design'],
    intro: [
      'Structural glazing creates the striking frameless glass look of modern commercial buildings. Glass is bonded to an aluminium frame with high-strength structural silicone, so the facade reads as one continuous glass surface.',
      'We engineer each system for wind load, thermal movement and water-tightness, using quality glass and certified sealants.',
    ],
    features: [
      'Structural silicone glazing (SSG)',
      'Toughened, laminated & double-glazed units',
      'Reflective & low-E glass options',
      'Wind-load design calculations',
      'Openable vents & top-hung windows',
      'Periodic inspection & maintenance',
    ],
    applications: ['Office towers & IT parks', 'Showrooms & malls', 'Hotels & hospitals', 'Corporate headquarters', 'Atriums & lobbies'],
  },
  {
    slug: 'fundermax-panelling',
    title: 'Fundermax Panelling',
    icon: 'layers',
    tone: 'from-[#3a2c22] to-[#9c6b47]',
    short: 'Premium HPL facade and wall panels in wood, stone and solid finishes.',
    points: ['Ventilated facade', 'Wood & stone looks', 'Weather-proof'],
    intro: [
      'Fundermax compact HPL (high-pressure laminate) panels are a premium choice for exterior and interior cladding — strong, weather-resistant and available in natural wood, stone and solid decors. We design and install ventilated facade systems using these panels.',
      'A ventilated rainscreen improves thermal performance and protects the building envelope, while giving a warm, architectural look.',
    ],
    features: [
      'Ventilated rainscreen facade systems',
      'Wood, stone & solid colour decors',
      'Visible & concealed fixing options',
      'UV- and weather-resistant panels',
      'Aluminium sub-structure',
      'Interior wall panelling',
    ],
    applications: ['Building facades & elevations', 'Balconies & soffits', 'Villas & premium residences', 'Commercial lobbies & interiors', 'Educational & public buildings'],
  },
  {
    slug: 'upvc-and-turnkey-projects',
    title: 'UPVC & Turnkey Projects',
    icon: 'window',
    tone: 'from-[#2a2925] to-[#77705f]',
    short: 'Energy-efficient UPVC windows & doors, plus complete turnkey execution.',
    points: ['Sound insulation', 'Low maintenance', 'One contract'],
    intro: [
      'UPVC windows and doors are durable, low-maintenance and excellent at keeping out noise, dust and heat. We supply and install sliding, casement, tilt-and-turn and combination systems in a choice of colours.',
      'For clients who want one partner from start to finish, our turnkey service covers design, civil work, fabrication, glazing and finishing — on a single contract.',
    ],
    features: [
      'Sliding, casement & tilt-and-turn systems',
      'Noise & dust insulation',
      'Lead-free, UV-stabilised profiles',
      'Single & double glazing options',
      'Mosquito mesh & grill integration',
      'Turnkey design-to-handover execution',
    ],
    applications: ['Apartments & villas', 'Offices & commercial buildings', 'Hospitals & schools', 'Hotels & resorts', 'Window replacement & renovation'],
  },
  {
    slug: 'aluminium-fabrication',
    title: 'Aluminium Fabrication',
    icon: 'beam',
    tone: 'from-[#262829] to-[#8a9096]',
    short: 'Custom aluminium windows, doors, partitions and architectural elements.',
    points: ['Made to measure', 'Powder-coated', 'In-house unit'],
    intro: [
      'Our aluminium fabrication unit produces windows, doors, partitions, louvres and custom architectural elements to exact site measurements, using quality extrusions, hardware and finishes.',
      'From a single office partition to a full building of windows, we manage measurement, fabrication and installation in-house.',
    ],
    features: [
      'Sliding & casement windows and doors',
      'Office partitions & cabin systems',
      'Louvres, fins & sun-shading',
      'Powder-coated & anodised finishes',
      'Quality hardware & gaskets',
      'In-house fabrication & installation',
    ],
    applications: ['Commercial buildings & offices', 'Residential projects', 'Showrooms & retail', 'Factories & warehouses', 'Hospitals & institutions'],
  },
  {
    slug: 'semi-unitized-system',
    title: 'Semi-Unitized System',
    icon: 'grid',
    tone: 'from-[#1b2630] to-[#5d7686]',
    short: 'Curtain walls with factory-built glass units fixed onto site-installed mullions.',
    points: ['Factory quality', 'Faster install', 'Cost-effective'],
    intro: [
      'A semi-unitized curtain wall combines the speed and quality of factory assembly with the flexibility of site installation. Mullions are fixed on site, then pre-assembled glass panels are installed onto them.',
      'It gives better quality control than a fully site-built (stick) system at a lower cost than a fully unitized one — ideal for mid- and high-rise commercial buildings.',
    ],
    features: [
      'Factory pre-assembled glass panels',
      'Site-fixed vertical mullions',
      'Faster installation than stick systems',
      'Controlled quality & sealant curing',
      'Thermal & water-tightness performance',
      'Works with SSG and capped finishes',
    ],
    applications: ['Mid- and high-rise offices', 'IT parks & tech campuses', 'Hotels & hospitals', 'Commercial complexes', 'Corporate headquarters'],
  },
  {
    slug: 'skylights-and-patch-fittings',
    title: 'Skylights & Patch Fittings',
    icon: 'skylight',
    tone: 'from-[#2d3236] to-[#a0b3bb]',
    short: 'Daylight from above, and elegant frameless glass doors with patch fittings.',
    points: ['Natural daylight', 'Frameless doors', 'Leak-proof'],
    intro: [
      'Skylights bring natural light deep into a building, cutting lighting costs and creating bright, welcoming spaces. We design and install glass and polycarbonate skylights, domes and walk-on glass with proper drainage and sealing.',
      'Patch-fitting glass doors hold toughened glass with minimal hardware, giving entrances and cabins a clean, frameless look.',
    ],
    features: [
      'Glass & polycarbonate skylights',
      'Pyramid, dome & ridge designs',
      'Leak-proof sealing & drainage',
      'Frameless toughened glass doors',
      'Floor springs, patch locks & handles',
      'Glass partitions with patch fittings',
    ],
    applications: ['Atriums, lobbies & corridors', 'Staircase & duct openings', 'Showroom & office entrances', 'Cabins & meeting rooms', 'Villas & residences'],
  },
  {
    slug: 'shower-cubicles',
    title: 'Shower Cubicles',
    icon: 'shower',
    tone: 'from-[#27323a] to-[#8fa7b0]',
    short: 'Toughened glass shower enclosures made to fit any bathroom.',
    points: ['Toughened glass', 'Made to fit', 'SS hardware'],
    intro: [
      'A glass shower cubicle keeps the bathroom dry and makes the space feel larger and more premium. We measure, fabricate and install made-to-fit enclosures in sliding, hinged and fixed designs.',
      'We use toughened safety glass with quality stainless-steel hardware and seals for a clean, long-lasting installation.',
    ],
    features: [
      'Sliding, hinged & fixed-panel designs',
      'Toughened safety glass',
      'Clear, frosted & tinted glass',
      'Stainless-steel hinges, handles & profiles',
      'Leak-proof seals & sweeps',
      'Custom sizes for any bathroom',
    ],
    applications: ['Homes & apartments', 'Villas & premium residences', 'Hotels & resorts', 'Hospitals & gyms', 'Commercial washrooms'],
  },
  {
    slug: 'railings',
    title: 'Railings',
    icon: 'railing',
    tone: 'from-[#2a2a28] to-[#7f7a70]',
    short: 'Glass, stainless-steel and aluminium railings for stairs, balconies and terraces.',
    points: ['Glass & SS', 'Safe & strong', 'Custom designs'],
    intro: [
      'Railings combine safety and style. We design and install glass, stainless-steel and aluminium railing systems for staircases, balconies, terraces and building facades.',
      'Every railing is engineered for the right height and load, with corrosion-resistant materials and neat, secure fixings.',
    ],
    features: [
      'Frameless & semi-frameless glass railings',
      'Stainless-steel railings (SS 304 / 316)',
      'Aluminium & powder-coated systems',
      'Stair, balcony & terrace railings',
      'Base-shoe & spigot fixing systems',
      'Wooden & SS handrail options',
    ],
    applications: ['Staircases', 'Balconies & terraces', 'Commercial lobbies & atriums', 'Pool decks', 'Mall & office mezzanines'],
  },
  {
  slug: 'lift-glazing-work',
  title: 'Lift Glazing Work',
  icon: 'panels-top-left',
  tone: 'from-[#22262a] to-[#5b6670]',
  short: 'Premium glass installations for lift shafts, rooftop lift enclosures and modern building interiors.',
  points: [
    'Lift shaft glass glazing',
    'Tempered & laminated glass',
    'Aluminium framing systems',
  ],
  intro: [
    'We provide professional lift glazing solutions that combine safety, durability and modern architectural appeal. From glass lift enclosures to glazed lift shafts and rooftop lift structures, our team delivers precision installation with quality glass and reliable framing systems.',
    'Every installation is carefully planned with attention to structural support, glass specifications, alignment and finishing to achieve a clean appearance and dependable performance.',
  ],
  features: [
    'Glass lift shaft enclosures',
    'Tempered & laminated safety glass',
    'Aluminium framing and support systems',
    'Structural glass installation',
    'Precision measurement and alignment',
    'Professional installation and finishing',
  ],
  applications: [
    'Residential lift enclosures',
    'Commercial building lifts',
    'Glass panoramic elevators',
    'Rooftop lift glazing',
    'Office buildings & IT parks',
    'Hotels, hospitals & shopping malls',
  ],
},
{
  slug: 'glass-partition-patch-fitting',
  title: 'Glass Partition & Patch Fitting Works',
  icon: 'panels-top-left',
  tone: 'from-[#22262a] to-[#5b6670]',
  short: 'Modern frameless glass partitions and patch fitting installations for elegant, functional spaces.',
  points: [
    'Frameless glass partitions',
    'Stainless steel patch fittings',
    'Toughened safety glass',
  ],
  intro: [
    'We provide professional glass partition and patch fitting solutions for commercial and residential spaces. Our frameless glass systems create clean, open interiors while maintaining privacy, natural light and a modern architectural appearance.',
    'From precise measurements to glass installation and hardware fitting, every project is completed with attention to alignment, secure fixing, smooth operation and quality finishing.',
  ],
  features: [
    'Frameless glass partition installation',
    'Toughened and laminated safety glass',
    'Stainless steel patch fittings',
    'Glass door patch fittings and floor springs',
    'Glass connectors, clamps and handles',
    'Precision installation and finishing',
  ],
  applications: [
    'Corporate offices and workstations',
    'Commercial showrooms',
    'Office cabins and meeting rooms',
    'Reception areas and lobbies',
    'Retail stores and shopping spaces',
    'Residential interiors',
  ],
},
].map((s) => ({ ...s, image: img(s.slug), href: `/services/${s.slug}` }));

export const getService = (slug) => services.find((s) => s.slug === slug);

// Shared delivery process shown on every service page
export const serviceSteps = [
  { title: 'Site survey', text: 'We visit, measure and understand your requirement and site conditions.' },
  { title: 'Design & quote', text: 'Drawings, material options and a clear, itemised quotation.' },
  { title: 'Fabrication & installation', text: 'Quality-checked fabrication and safe, supervised installation.' },
  { title: 'Handover & support', text: 'Final inspection, handover documents and after-sales support.' },
];

export const process = [
  { step: '01', title: 'Consultation & site visit', text: 'We meet you, understand your goals and inspect the site — soil, access, setbacks and local rules.', time: 'Week 1' },
  { step: '02', title: 'Design & planning', text: 'Architectural layouts, 3D elevations and structural design, refined with you until it feels right.', time: 'Weeks 2–4' },
  { step: '03', title: 'Approvals & estimate', text: 'A line-item estimate and a fixed schedule, plus plan-sanction paperwork handled for you.', time: 'Weeks 4–6' },
  { step: '04', title: 'Construction', text: 'A dedicated site engineer, a planned material flow and photo updates so you always know where things stand.', time: 'Build phase' },
  { step: '05', title: 'Quality checks', text: 'Stage-wise inspections at foundation, slab, plastering and finishing — documented and shared.', time: 'Every stage' },
  { step: '06', title: 'Handover & support', text: 'Snag-free handover with drawings, warranties and after-sales support once you move in.', time: 'Handover' },
];

export const projectFilters = ['All', 'Commercial', 'PEB', 'Facade & Glazing', 'Interiors'];

export const projectStatus = {
  completed: { label: 'Completed Projects', short: 'Completed' },
  ongoing: { label: 'Ongoing Projects', short: 'Ongoing' },
};

const completed = [
  {
  title: 'Commercial Showroom Facade — JP Nagar',
  category: 'Facade & Cladding',

  location: 'Timberlane, JP Nagar, Bengaluru',
  meta: 'Wood-finish cladding · Decorative facade panels · Architectural lighting',
  image: '/images/completed-projects/timberlane-jp-nagar.webp',
},
  {
  title: 'Commercial Building Glass Facade — Bommanahalli',
  category: 'Facade & Glazing',
  
  location: 'Marathi Chamber, Bommanahalli, Bengaluru',
  meta: 'Reflective glass facade · ACP cladding · Aluminium framing',
  image: '/images/completed-projects/marathi-chamber-bommanahalli.webp',
},
  {
  title: 'Commercial Building Glass Facade — HSR Layout',
  category: 'Facade & Glazing',

  location: 'HSR Layout, Bengaluru',
  meta: 'Structural glazing · Reflective glass facade · Aluminium framing',
  image: '/images/completed-projects/hsr-layout.webp',
},
  {
  title: 'Commercial Building Facade — Nagarabhavi',
  category: 'Facade & Cladding',

  location: 'Near Annapoorneshwari Temple, BDA Complex, Nagarabhavi, Bengaluru',
  meta: 'Decorative ACP cladding · Geometric facade panels · Glass glazing',
  image: '/images/completed-projects/annapoorneeshwari-temple-bda-complex-nagarabhavi.webp',
},

  {
  title: 'Commercial Building Facade — Bharath Nagar',
  category: 'Commercial Constrution',
  
  location: 'Bharath Nagar, Magadi Main Road, Bengaluru',
  meta: 'Decorative wall cladding · ACP panels · Architectural facade design',
  image: '/images/completed-projects/bharath-nagar-magadi-main-road.webp',
},
  {
  title: 'Commercial Retail Building Facade — Yelahanka',
  category: 'Facade & Glazing',
 
  location: 'Vishal Mart, Singanayakanahalli, Yelahanka',
  meta: 'Glass facade · Aluminium framing · ACP cladding',
  image: '/images/completed-projects/vishal-mart-singanayakanahalli-yelahanka.webp',
},
  {
  title: 'Commercial Building Facade — Magadi',
  category: 'Facade & Cladding',

  location: 'Yalacha Guppe, Magadi Main Road',
  meta: 'Wood-finish cladding · Exterior facade panels · Glass glazing',
  image: '/images/completed-projects/yalacha-guppe-magadi-main-road.webp',
},
  {
  title: 'Commercial Building Glass Facade — Vijayanagar',
  category: 'Facade & Glazing',

  location: 'Club Road, Vijayanagar, Bengaluru',
  meta: 'Reflective glass facade · Aluminium framing · Exterior cladding',
  image: '/images/completed-projects/club-road-vijayanagar.webp',
},
  {
  title: 'Hospital Building Facade — Indiranagar',
  category: 'Facade & Glazing',

  location: 'CV Raman Hospital, Indiranagar, Bengaluru',
  meta: 'Glass facade · Metal cladding · Decorative exterior panels',
  image: '/images/completed-projects/cv-raman-hospital-indiranagar.webp',
},
  {
  title: 'Hospital Building Facade — Banashankari',
  category: 'Facade & Cladding',
 
  location: 'BBMP UPHC Hospital, Srinagar / Banashankari, Bengaluru',
  meta: 'Wood-finish cladding · ACP panels · Decorative facade panels',
  image: '/images/completed-projects/bbmp-uphc-hospital-banashankari.webp',
},
  {
  title: 'Commercial Building Facade — Magadi',
  category: 'Commercial Construction',
 
  location: 'Santhepete, Magadi',
  meta: 'ACP cladding · Reflective glass glazing · Aluminium facade',
  image: '/images/completed-projects/santhepete-magadi.webp',
},
  {
  title: 'Commercial Building Glass Facade — Nelamangala',
  category: 'Facade & Glazing',
 
  location: 'Mallapura Gate, Nelamangala',
  meta: 'Reflective glass facade · Structural glazing · Aluminium framing',
  image: '/images/completed-projects/mallapura-gate-nelamangala.webp',
},
  {
  title: 'Commercial Building Facade — Shivanagara',
  category: 'Facade & Cladding',

  location: 'Shivanagara, Near West of Chord Road',
  meta: 'Exterior facade panels · Aluminium cladding · Glass glazing',
  image: '/images/completed-projects/shivanagara-west-of-chord-road.webp',
},
{
  title: 'Commercial Building Glass Facade — Sira',
  category: 'Facade & Glazing',

  location: 'KEB Office, Sira',
  meta: 'Structural glazing · Reflective glass facade · Aluminium framing',
  image: '/images/completed-projects/keb-Office-sira.webp',
},
 {
  title: 'Commercial Building Facade — Sunkadakatte',
  category: 'PEB & Facade',
 
  location: 'Laveena Engineering, Sunkadakatte',
  meta: 'ACP cladding · Aluminium facade · Glass glazing',
  image: '/images/completed-projects/laveena-engineering-sunkada-katte.webp',
},
 {
  title: 'School Building Facade — Pattegar Palya',
  category: 'Facade & Cladding',
  
  location: "St. Paul's School, Pattegar Palya",
  meta: 'ACP cladding · Aluminium facade · Institutional exterior',
  image: '/images/completed-projects/st-paul-s-school-pattegar-palya.webp',
},
 {
  title: 'Commercial Building Facade — Magadi Main Road',
  category: 'PEB & Commercial Construction',
  
  location: 'Mahadeshwara Nagara, Magadi Main Road',
  meta: 'ACP cladding · Aluminium facade · Commercial exterior',
  image: '/images/completed-projects/mahadeshwara-nagara-magadi-main-road.webp',
},
   {
    title: 'Glass Facade — Basavanagudi',
    category: 'Facade & Glazing',
   
    location: 'Basavanagudi (behind Indian Bank), Bengaluru',
    meta: 'Aluminium & glass facade · glazing',
    image: '/images/projects/basavanagudi.webp',
  },
  {
    title: 'ACP & Glazing — Byadarahalli',
    category: 'Facade & Glazing',
  
    location: 'Income Tax Layout, Byadarahalli, Magadi Main Road, Bengaluru',
    meta: 'ACP cladding · structural glazing',
    image: '/images/projects/byadarahalli.webp',
  },
  {
    title: 'ACP & Glazing — Vijayanagar',
    category: 'Facade & Glazing',
 
    location: 'Near Bangalore One, Vijayanagar, Bengaluru',
    meta: 'ACP cladding · glazing · UPVC windows',
    image: '/images/projects/vijayanagar.webp',
  },
  {
  title: 'Commercial Facade & Glazing — BIEC, Madhavara',
  category: 'Commercial Facade & Glazing',
  location: 'BIEC, Madhavara',
  meta: 'Aluminium glass facade · entrance glazing · canopy',
  image: '/images/completed-projects/beiec-madhavara.webp',
},
{
  title: 'ACP Cladding & Glazing — Balaji Complex',
  category: 'Commercial Facade & Glazing',
  location: 'Balaji Complex,Modi Road',
  meta: 'ACP cladding · structural glazing · aluminium windows',
  image: '/images/completed-projects/balaji-complex-enhanced.webp',
},
{
  title: 'Glass Glazing — Donbasco College Canteen',
  category: 'Commercial Glass & Glazing',
  location: 'Kumbalagudu',
  meta: 'frameless glass partition · stainless steel fittings · interior glazing',
  image: '/images/completed-projects/donbasco-college-canteen.webp',
},
{
  title: 'Facade & Glazing — Rohan-Ashima Club House',
  category: 'Residential Facade & Glazing',
  location: 'Kundalahalli, Whitefield',
  meta: 'aluminium windows · glass balcony railings · building facade glazing',
  image: '/images/completed-projects/rohan-ashima-club-house.webp',
},
{
  title: 'False Ceiling Work — Hindustan Infracon Office',
  category: 'Commercial Interior & False Ceiling',
  location: 'Kushalnagar',
  meta: 'false ceiling installation · office interiors · workspace finishing',
  image: '/images/completed-projects/hindustan-infracon-office.webp',
},
{
  title: 'Building Facade & Glazing — KBITS',
  category: 'Commercial Building Facade',
  location: 'Electronic City, Phase I, Bengaluru',
  meta: 'exterior facade finishing · aluminium windows · commercial building glazing',
  image: '/images/completed-projects/kbits-electronic-city.webp',
},
{
  title: 'ACP Cladding & Glazing — Poornashashi Sankirna',
  category: 'Commercial Facade & Glazing',
  location: 'Modi Hospital Road',
  meta: 'ACP cladding · structural glazing · aluminium facade · glass storefront',
  image: '/images/completed-projects/poornashashi-sankirna.webp',
},

{
  title: 'Structural Glazing — Dollars Colony',
  category: 'Commercial Facade & Glazing',
  location: 'J.P. Nagar, 4th Phase',
  meta: 'structural glazing · glass curtain wall · aluminium facade · exterior cladding',
  image: '/images/completed-projects/dollars-colony-jp-nagar.webp',
},
{
  title: 'Facade & Glazing — Sri Krishna Mineral',
  category: 'Commercial Facade & Glazing',
  location: 'M.P. Prakash Nagar, Hospet',
  meta: 'structural glazing · aluminium windows · exterior cladding · commercial facade',
  image: '/images/completed-projects/sri-krishna-mineral-hospet.webp',
},
{
  title: 'ACP Cladding & Glazing — Shivakrupa Complex',
  category: 'Commercial Facade & Glazing',
  location: 'Anjan Nagar, Magadi Main Road',
  meta: 'ACP cladding · structural glazing · aluminium facade · commercial storefront',
  image: '/images/completed-projects/shivakrupa-complex.webp',
},
{
  title: 'ACP Cladding & Structural Glazing — Rajajinagar',
  category: 'Commercial Facade & Glazing',
  location: 'Rajajinagar Industrial Area, Bengaluru',
  meta: 'ACP cladding · structural glazing · aluminium framing · exterior facade',
  image: '/images/completed-projects/rajajinagar-industrial-area.webp',
},
{
  title: 'Commercial Facade & Glazing — Saroj Square',
  category: 'Commercial Facade & Glazing',
  location: 'Marathahalli Ring Road, Whitefield Road',
  meta: 'Structural glazing · blue reflective glass · ACP cladding · aluminium framing',
  image: '/images/completed-projects/saroj-square.webp',
},
{
  title: 'Commercial Facade & Glazing — Gangagen Bio-Tech',
  category: 'Commercial Facade & Glazing',
  location: 'Goraguntepalya, Bengaluru',
  meta: 'ACP cladding · blue reflective glazing · aluminium windows · commercial facade',
  image: '/images/completed-projects/gangagen-biotech.webp',
},
{
  title: 'Commercial Facade & Glazing — KFC Restaurant',
  category: 'Commercial Facade & Glazing',
  location: 'New BEL Road, Bengaluru',
  meta: 'ACP cladding · structural glazing · commercial entrance facade',
  image: '/images/completed-projects/kfc-new-bel-road.webp',
},
{
  title: 'Commercial Facade & Glazing — AL Barka',
  category: 'Commercial Facade & Glazing',
  location: 'J.P. Nagar, Bengaluru',
  meta: 'Structural glazing · blue reflective glass · ACP cladding · aluminium facade',
  image: '/images/completed-projects/al-barka-jp-nagar.webp',
},
{
  title: 'Commercial Facade & Glazing — Sambram Engineering College',
  category: 'Institutional Facade & Glazing',
  location: 'M.S. Palya, Bengaluru',
  meta: 'Commercial glazing · aluminium windows · exterior facade finishing · architectural cladding',
  image: '/images/completed-projects/sambram-engineering-college.webp',
},
{
  title: 'Commercial Facade & Glazing — Sri Sai',
  category: 'Commercial Facade & Glazing',
  location: '80 Feet Road, Koramangala, Bengaluru',
  meta: 'Structural glazing · blue reflective glass · aluminium framing · exterior cladding',
  image: '/images/completed-projects/sri-sai-koramangala.webp',
},
{
  title: 'Commercial Facade & Cladding — Nimishambha Square',
  category: 'Commercial Facade & Cladding',
  location: 'Byadrayanapura, Yelahanka, Bengaluru',
  meta: 'ACP cladding · aluminium windows · commercial facade · exterior finishing',
  image: '/images/completed-projects/nimishambha-square.webp',
},
{
  title: 'Commercial Glass Facade — Krishnaiah Palya',
  category: 'Commercial Facade & Glazing',
  location: 'Near NGF, Krishnaiah Palya',
  meta: 'Structural glazing · reflective glass facade · aluminium framing · exterior cladding',
  image: '/images/completed-projects/krishnaiah-palya.webp',
},
{
  title: 'Commercial Facade — BDA',
  category: 'Commercial Facade & Glazing',
  location: 'B.D.A, Bangalore',
  meta: 'ACP cladding · glass facade · aluminium framing · exterior signage',
  image: '/images/completed-projects/bda-bangalore.webp',
},
{
  title: 'Sri Lajanja Arcade',
  category: 'Commercial Facade & Glazing',
  location: '2nd Phase, J.P. Nagar',
  meta: 'ACP cladding · structural glazing · aluminium framing · exterior facade',
  image: '/images/completed-projects/sri-lajanja-arcade.webp',
},
{
  title: 'S.S. Power Tech Industries',
  category: 'Industrial Facade & Glazing',
  location: 'Machohalli Industrial Area, Magadi Main Road',
  meta: 'Structural glazing · ACP cladding · aluminium framing · exterior facade',
  image: '/images/completed-projects/ss-power-tech-industries.webp',
},
{
  title: 'Sri Rama Complex',
  category: 'Commercial Facade & Glazing',
  location: 'Janju Savari Dinne, 7th Phase, J.P. Nagar',
  meta: 'Structural glazing · ACP cladding · aluminium framing · commercial exterior facade',
  image: '/images/completed-projects/sri-rama-complex.webp',
},
{
  title: 'Axis Bank Head Office',
  category: 'Commercial Facade & Glazing',
  location: "Jayanagar, 4th 'T' Block",
  meta: 'Structural glazing · ACP cladding · aluminium framing · commercial exterior facade',
  image: '/images/completed-projects/axis-bank-head-office.webp',
},
{
  title: 'Clivesysnet',
  category: 'Commercial Facade & Glazing',
  location: 'Shastri Nagar, K.R. Road',
  meta: 'ACP cladding · reflective glass glazing · aluminium framing · exterior facade',
  image: '/images/completed-projects/clivesysnet.webp',
},
{
  title: 'Sri Sai Padma Arcade',
  category: 'Commercial Facade & Glazing',
  location: 'Ramagondanahalli, Whitefield Road',
  meta: 'Structural glazing · aluminium framing · exterior cladding · commercial facade',
  image: '/images/completed-projects/sri-sai-padma-arcade.webp',
},
{
  title: 'State Bank of Mysore Building',
  category: 'Commercial Building',
  location: 'Opposite Urvasi Theatre',
  meta: 'Structural glazing · ACP cladding · aluminium framing · commercial facade',
  image: '/images/completed-projects/state-bank-of-mysore.webp',
},
{
  title: 'Venkateshwara Complex',
  category: 'Commercial Building',
  location: 'Bhoopasandra',
  meta: 'Structural glazing · Aluminium framing · ACP cladding · Commercial facade',
  image: '/images/completed-projects/venkateshwara-complex.webp',
},
{
  title: 'OPUS',
  category: 'Commercial Building',
  location: 'Jyothi Nivas College Road, Koramangala',
  meta: 'Structural glazing · Aluminium framing · Glass facade · Commercial building',
  image: '/images/completed-projects/opus.webp',
},
].map((p) => ({ ...p, status: 'completed' }));

const ongoing = [
  { title: 'IT Park Curtain Wall', category: 'Facade & Glazing', service: 'facade-and-glazing', location: 'Whitefield, Bengaluru', meta: 'G+12 · semi-unitized glazing', progress: 65 },
  { title: 'Cold Storage PEB', category: 'PEB', service: 'pre-engineered-buildings', location: 'Nelamangala, Bengaluru', meta: '38,000 sq ft PEB', progress: 40 },
  { title: 'Hospital Block', category: 'Commercial', service: 'commercial-construction', location: 'Yelahanka, Bengaluru', meta: '52,000 sq ft · G+5', progress: 55 },
  { title: 'Corporate HQ Interiors', category: 'Interiors', service: 'commercial-interiors', location: 'Bellandur, Bengaluru', meta: '30,000 sq ft fit-out', progress: 30 },
].map((p) => ({ ...p, status: 'ongoing' }));

// PLACEHOLDER – replace with your real projects. `image` defaults to the
// service photo; set image: '/images/projects/your-photo.jpg' to override.
export const projects = [...ongoing, ...completed].map((p) => {
  const svc = getService(p.service);
  return { image: svc?.image, tone: svc?.tone, ...p };
});

// GALLERY — photos live in /public/images/completed-projects/<folder>/
// Each folder becomes a tab on the Gallery page.
// Photos named 1.webp, 2.webp … — set `count` to how many are in the folder.
// When you add photos to a folder, just raise its `count`.
const gallerySets = [
  { slug: 'facade-glazing', label: 'Facade & Glazing', folder: 'facade-glazing', count: 75 },
  { slug: 'commercial-construction', label: 'Commercial Construction', folder: 'commercial-construction', count: 62 },
  { slug: 'railings', label: 'Railings', folder: 'railings', count: 54 },
  { slug: 'acp-cladding', label: 'ACP Cladding', folder: 'acp-cladding', count: 25 },
  { slug: 'commercial-interior', label: 'Commercial Interiors', folder: 'commercial-interior', count: 16 },
  { slug: 'structural-glazing', label: 'Structural Glazing', folder: 'structural-glazing', count: 11 },
  { slug: 'peb', label: 'PEB', folder: 'peb', count: 11 },
  { slug: 'fundermax-panelling', label: 'Fundermax Panelling', folder: 'fundermax-panelling', count: 9 },
  { slug: 'aluminium-fabrication', label: 'Aluminium Fabrication', folder: 'aluminium-fabrication', count: 8 },
  { slug: 'glass-partition', label: 'Glass Partition', folder: 'glass-partition', count: 6 },
  { slug: 'skylight-patch-fittings', label: 'Skylight & Patch Fittings', folder: 'skyligjt-patch-fittings', count: 4 },
  { slug: 'lifts', label: 'Lift Glazing', folder: 'lifts', files: ['g9.webp', 'g30.webp'] },
  { slug: 'semi-unitized-system', label: 'Semi-Unitized System', folder: 'semi-untized-system', count: 1 },
  { slug: 'upvc', label: 'UPVC', folder: 'upvc', count: 1 },
];

// tabs for the Gallery page
export const galleryCategories = gallerySets.map(({ slug, label }) => ({ slug, label }));

export const gallery = gallerySets.flatMap((set) => {
  const files = set.files || Array.from({ length: set.count }, (_, i) => `${i + 1}.webp`);
  return files.map((file, i) => ({
    number: i + 1,
    category: set.slug,
    categoryLabel: set.label,
    title: `${set.label} — photo ${i + 1}`,
    src: `/images/completed-projects/${set.folder}/${file}`,
  }));
});

// PLACEHOLDER – your real openings
export const careers = [
  { title: 'Site Engineer – Civil', dept: 'Projects', location: 'Bengaluru', type: 'Full-time', exp: '2–5 years', text: 'Supervise site execution, quality and daily progress on commercial projects.' },
  { title: 'Facade Design Engineer', dept: 'Design', location: 'Bengaluru', type: 'Full-time', exp: '3–6 years', text: 'Prepare shop drawings and calculations for glazing and cladding systems.' },
  { title: 'Project Manager', dept: 'Projects', location: 'Bengaluru', type: 'Full-time', exp: '8+ years', text: 'Lead end-to-end delivery of commercial and facade projects — clients, teams and budgets.' },
  { title: 'Aluminium Fabricator', dept: 'Fabrication', location: 'Bengaluru', type: 'Full-time', exp: '2+ years', text: 'Fabricate windows, doors, partitions and facade frames in our workshop.' },
  { title: 'Glazing Installer', dept: 'Installation', location: 'Bengaluru', type: 'Full-time', exp: '1–4 years', text: 'Install curtain walls, structural glazing, ACP and glass fittings safely on site.' },
  { title: 'Business Development Executive', dept: 'Sales', location: 'Bengaluru', type: 'Full-time', exp: '1–3 years', text: 'Build relationships with builders, architects and corporate clients.' },
];

export const perks = [
  { icon: 'helmet', title: 'Live projects from day one', text: 'Work on real commercial, facade and PEB sites, not just paperwork.' },
  { icon: 'shield', title: 'Safety-first sites', text: 'Proper PPE, training and safe working practices on every project.' },
  { icon: 'chart', title: 'Learn and grow', text: 'Hands-on learning with senior engineers and clear growth paths.' },
  { icon: 'check', title: 'A team that has your back', text: 'Supportive leads, fair policies and respect for good work.' },
];

// PLACEHOLDER – replace with your real numbers.
export const stats = [
  { value: 20, suffix: '+', label: 'Years of experience', icon: 'clock' },
  { value: 200, suffix: '+', label: 'Happy clients', icon: 'users' },
  { value: 100, suffix: '%', label: 'Quality commitment', icon: 'shield' },
  { value: 200, suffix: '+', label: ' Project completed', icon: 'building', plain: true },
];

export const commitments = [
  { icon: 'rupee', title: 'Transparent pricing', text: 'Line-item estimates with no hidden costs. What we quote is what you pay.' },
  { icon: 'clock', title: 'Committed timelines', text: 'A stage-wise schedule agreed upfront and tracked every week.' },
  { icon: 'shield', title: 'Quality materials', text: 'Branded cement, steel and fittings — specified in your contract.' },
  { icon: 'helmet', title: 'Dedicated site engineer', text: 'One qualified engineer owns your site from start to finish.' },
  { icon: 'chart', title: 'Live progress updates', text: 'Photos and progress reports on WhatsApp, so you never have to chase us.' },
  { icon: 'check', title: 'Structural warranty', text: 'Written warranty on structure and waterproofing after handover.' },
];

// Indicative construction rates per sq ft (₹). PLACEHOLDER – set your own.
export const packages = [
  { id: 'basic', name: 'Essential', rate: 1850, note: 'Quality standard materials, clean finishes' },
  { id: 'standard', name: 'Signature', rate: 2200, note: 'Premium brands, better fittings & flooring' },
  { id: 'premium', name: 'Luxury', rate: 2750, note: 'Top-end specs, designer finishes, smart-ready' },
];

export const addons = [
  { id: 'interiors', label: 'Interiors (kitchen, wardrobes, ceiling)', perSqft: 850 },
  { id: 'green', label: 'Solar + rainwater harvesting', flat: 150000 },
];

// Hero slider — the 5 main services shown on the home page banner
export const heroSlides = [
  
  {
    slug: 'commercial-construction',
    headline: 'ENGINEERING EXCELLENCE SINCE 2005',
    text: 'Delivering innovative construction, premium facades and exceptional interiors since 2005.',
  },
  {
    slug: 'pre-engineered-buildings',
    headline: 'Big spans. Fast builds.',
    text: 'Factory-made steel structures for warehouses, factories and industrial sheds — erected on site in a fraction of the time.',
  },
  {
    slug: 'facade-and-glazing',
    headline: 'Facades that make a statement.',
    text: 'Curtain walls, structural glazing and performance glass that bring in daylight and keep out heat, rain and noise.',
  },
  {
    slug: 'acp-cladding',
    headline: 'Sleek, modern elevations.',
    text: 'Aluminium composite panel cladding in solid, metallic, wood and stone finishes — with fire-retardant core options.',
  },
  {
    slug: 'commercial-interiors',
    headline: 'Workspaces people love.',
    text: 'Office, retail and hospitality interiors — planned in 3D and delivered turnkey, from partitions to lighting.',
  },
].map((h) => ({ ...h, service: h.service || getService(h.slug) }));

// PLACEHOLDER – replace with your real clients.
// Add logo files to /public/images/clients/ and set `logo: '/images/clients/name.png'`.
// Without a logo, the client name is shown as a text wordmark.
export const clients = [
  { logo: '/images/clients/1.webp' },
  { logo: '/images/clients/2.webp' },
  { logo: '/images/clients/3.webp' },
  { logo: '/images/clients/4.webp' },
  { logo: '/images/clients/5.webp' },
  { logo: '/images/clients/6.webp' },
  { logo: '/images/clients/7.webp' },
  { logo: '/images/clients/8.webp' },
  { logo: '/images/clients/9.webp' },
  { logo: '/images/clients/10.webp' },
  { logo: '/images/clients/11.webp' },
  { logo: '/images/clients/12.webp' },
  { logo: '/images/clients/13.webp' },
  { logo: '/images/clients/14.webp' },
  { logo: '/images/clients/15.webp' },
  { logo: '/images/clients/16.webp' },
  { logo: '/images/clients/17.webp' },
  { logo: '/images/clients/18.webp' },
  { logo: '/images/clients/19.webp' },
  { logo: '/images/clients/20.webp' },
  { logo: '/images/clients/21.webp' },
  { logo: '/images/clients/22.webp' },
  { logo: '/images/clients/23.webp' },
  { logo: '/images/clients/24.webp' },
  { logo: '/images/clients/25.webp' },
  { logo: '/images/clients/26.webp' },
  { logo: '/images/clients/27.webp' },
  { logo: '/images/clients/28.webp' },
  { logo: '/images/clients/29.webp' },
  { logo: '/images/clients/30.webp' },
  { logo: '/images/clients/31.webp' },
  { logo: '/images/clients/32.webp' },
  { logo: '/images/clients/33.webp' },
  { logo: '/images/clients/34.webp' },
  { logo: '/images/clients/35.webp' },
  { logo: '/images/clients/36.webp' },
  { logo: '/images/clients/37.webp' },
  { logo: '/images/clients/38.webp' },
  { logo: '/images/clients/39.webp' },
  { logo: '/images/clients/40.webp' },
  { logo: '/images/clients/41.webp' },
  { logo: '/images/clients/42.webp' },
  { logo: '/images/clients/43.webp' },
  { logo: '/images/clients/44.webp' },
  { logo: '/images/clients/45.webp' },
  { logo: '/images/clients/46.webp' },
  { logo: '/images/clients/47.webp' },
  { logo: '/images/clients/48.webp' },
  { logo: '/images/clients/49.webp' },
  { logo: '/images/clients/50.webp' },
];
export const brands = [
  { logo: '/images/brands/1.webp' },
  { logo: '/images/brands/2.webp' },
  { logo: '/images/brands/3.webp' },
  { logo: '/images/brands/4.webp' },
  { logo: '/images/brands/5.webp' },
  { logo: '/images/brands/6.webp' },
  { logo: '/images/brands/7.webp' },
  { logo: '/images/brands/8.webp' },
  { logo: '/images/brands/9.webp' },
  { logo: '/images/brands/10.webp' },
  { logo: '/images/brands/11.webp' },
  { logo: '/images/brands/12.webp' },
  { logo: '/images/brands/13.webp' },
  { logo: '/images/brands/14.webp' },
  { logo: '/images/brands/15.webp' },
  { logo: '/images/brands/16.webp' },
];
// TESTIMONIALS — PLACEHOLDER. Replace each `quote`, `name` and `role` with a REAL
// review from a real client (with their permission). Don't publish made-up reviews.
export const testimonials = [
  { service: 'Commercial Construction', name: 'Client name', role: 'Designation, Company', quote: 'Client review about the commercial construction work goes here — replace this text with their own words.' },
  { service: 'Pre-Engineered Buildings', name: 'Client name', role: 'Designation, Company', quote: 'Client review about the PEB / warehouse project goes here — replace this text with their own words.' },
  { service: 'Structural Glazing', name: 'Client name', role: 'Designation, Company', quote: 'Client review about the structural glazing work goes here — replace this text with their own words.' },
  { service: 'ACP Cladding', name: 'Client name', role: 'Designation, Company', quote: 'Client review about the ACP cladding work goes here — replace this text with their own words.' },
  { service: 'Commercial Interiors', name: 'Client name', role: 'Designation, Company', quote: 'Client review about the office interiors goes here — replace this text with their own words.' },
  { service: 'Semi-Unitized System', name: 'Client name', role: 'Designation, Company', quote: 'Client review about the curtain wall project goes here — replace this text with their own words.' },
  { service: 'Railings', name: 'Client name', role: 'Designation, Company', quote: 'Client review about the glass railings goes here — replace this text with their own words.' },
  { service: 'UPVC & Turnkey Projects', name: 'Client name', role: 'Designation, Company', quote: 'Client review about the UPVC / turnkey work goes here — replace this text with their own words.' },
];
