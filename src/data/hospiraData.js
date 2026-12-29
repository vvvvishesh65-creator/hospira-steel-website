export const COMPANY = {
  name: 'Hospira Steel & Alloy',
  shortName: 'HSA',
  domain: 'sspipesvizag.in',
  established: '2006',
  founder: 'Dinesh Mohanlalji Rajguru',
  tagline: 'Stainless Steel Pipes & Tubes in Visakhapatnam',
  subTagline: 'EST. 2006 · TWO DECADES OF EXCELLENCE',
  email: 'hospira.steel@gmail.com',
  salesEmail: 'sales@hospirasteel.com',
  gstin: '37AAJFH5346K1ZZ',
  udyam: 'UDYAM-AP-10-0013555',
  socials: {
    facebook: 'https://www.facebook.com/107417841431873',
    instagram: 'https://www.instagram.com/hospirasteelandalloy/',
    linkedin: 'https://www.linkedin.com/in/hospira-steel-and-alloy-7753a0134/',
    youtube: 'https://www.youtube.com/@hospirasteelandalloy',
  },
  primaryPhone: '+91 7013361790',
  secondaryPhone: '+91 9885121388',
  whatsappUrl:
    'https://wa.me/917013361790?text=Hello%20Hospira%20Steel%20%26%20Alloy%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20stainless%20steel%20products.',
  headOffice:
    '8-6-45, Opp. Westside Showroom, Panthulugarimeda, NH-5, Old Gajuwaka, Visakhapatnam - 530026, Andhra Pradesh',
  branchOffice:
    '7-13-31, Opp. Varun Bajaj, Old Gajuwaka, Visakhapatnam, Andhra Pradesh',
  coordinates: { lat: '17.6868', lng: '83.2185' },
  hours: [
    { days: 'Monday – Friday', time: '09:00 AM – 06:00 PM' },
    { days: 'Saturday', time: '09:00 AM – 04:00 PM' },
    { days: 'Sunday', time: 'Facility Secured (Closed)' },
  ],
  stats: [
    { value: '20+', label: 'Years Experience' },
    { value: '500+', label: 'Precision Products' },
    { value: '10K+', label: 'Deliveries Completed' },
    { value: '150,000+ MT', label: 'Annual Shearing Capacity' },
  ],
  phoneDesks: [
    {
      desk: 'Head Office (Dinesh)',
      role: 'General Procurement & Pricing',
      phone: '+91 7013361790',
      tel: '+917013361790',
    },
    {
      desk: 'Direct Line 2',
      role: 'Bulk Quotes & Structural Alloys',
      phone: '+91 9885121388',
      tel: '+919885121388',
    },
    {
      desk: 'Direct Line 3',
      role: 'Logistics, Port & Delivery Planning',
      phone: '+91 9985477751',
      tel: '+919985477751',
    },
    {
      desk: 'Direct Line 4',
      role: 'Mill Testing & Certificates (MTC)',
      phone: '+91 9618821088',
      tel: '+919618821088',
    },
  ],
};

export const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: 'EST. 2006 · VISAKHAPATNAM, ANDHRA PRADESH',
    title: 'Welcome to Hospira Steel & Alloy',
    subtitle:
      'Authorized Stockist & Supplier of Stainless Steel Seamless & ERW Pipes, Tubes, Sheets, Flanges & Industrial Valves in Vizag.',
    image: '/images/hero-slide-1.jpg',
    ctaLabel: 'Get Started',
    ctaTo: '#categories',
  },
  {
    id: 2,
    eyebrow: 'ISO 9001:2015 · EN 10204 3.1 / 3.2 · 100% PMI TESTED',
    title: 'Precision Stainless Pipes & Custom Alloys',
    subtitle:
      '150,000+ MT annual shearing capacity, +/- 0.05 mm precision tolerance, and direct port dispatch 12.5 km from Visakhapatnam Seaport.',
    image: '/images/hero-slide-2.jpg',
    ctaLabel: 'Explore Catalog',
    ctaTo: '/products',
  },
  {
    id: 3,
    eyebrow: 'JINDAL STAINLESS (JSL) · READY STOCK IN GAJUWAKA',
    title: 'SS 304, 304L, 316, 316L, 309, 310 & 321',
    subtitle:
      'Pipes, sheets, plates, coils, angles, channels, flanges, valves, and fasteners for industrial, marine & architectural projects.',
    image: '/images/hero-slide-3.jpg',
    ctaLabel: 'View Products',
    ctaTo: '/products',
  },
  {
    id: 4,
    eyebrow: 'INDUSTRIAL & PROCESS PIPING SOLUTIONS',
    title: 'Seamless, ERW & Welded Stainless Pipes',
    subtitle:
      'Schedule 5S to XXS pipes, ASTM A312/A213 tubing, and custom cut-to-length supply with full Mill Test Certificates.',
    image: '/images/hero-slide-4.jpg',
    ctaLabel: 'View Catalog',
    ctaTo: '/products?category=Pipes',
  },
  {
    id: 5,
    eyebrow: 'SHEETS, PLATES, COILS & WIRE MESH',
    title: 'Precision Shearing, Slitting & PVD Finishes',
    subtitle:
      'Cold-rolled 2B, BA, No.4 Hairline, 8K Mirror sheets, structural plates, SS Wiremesh, Weldmesh, Perforated Sheets & SS Patti.',
    image: '/images/hero-slide-5.jpg',
    ctaLabel: 'Explore Sheets',
    ctaTo: '/products?category=Sheets',
  },
  {
    id: 6,
    eyebrow: 'PAN-INDIA & COASTAL ANDHRA PRADESH DISPATCH',
    title: 'Serving Vizag, AP & Across India Since 2006',
    subtitle:
      'Rapid dispatch to Gajuwaka, Parwada, Atchutapuram, Kakinada, Vijayawada, Telangana, Odisha & Chhattisgarh.',
    image: '/images/hero-slide-6.jpg',
    ctaLabel: 'Contact Us',
    ctaTo: '/contact',
  },
];

export const CATEGORIES = [
  {
    id: 'pipes',
    title: 'Stainless Steel Pipes',
    subtitle: 'Seamless, Welded, ERW, Jindal & Hollow Sections',
    image: '/images/cat-pipes.jpg',
    filterKey: 'Pipes',
    count: 'Sch 5S – XXS | 1/4" to 48" NB',
  },
  {
    id: 'jindal-pipes-tubes',
    title: 'Jindal Pipes and Tubes',
    subtitle: 'Authorized Jindal Stainless (JSL) Seamless & ERW Pipes',
    image: '/images/jindal-pipes.jpg',
    filterKey: 'Jindal Pipes & Tubes',
    count: 'SS 304 / 304L / 316 / 316L | Ready Stock',
  },
  {
    id: 'plates',
    title: 'Stainless Steel Plates',
    subtitle: 'Hot Rolled Structural Plates & Custom Cut-to-Size',
    image: '/images/cat-sheets.jpg',
    filterKey: 'Plates',
    count: '6 mm – 75 mm | ASTM A240 / SA240',
  },
  {
    id: 'flanges',
    title: 'Stainless Steel Flanges',
    subtitle: 'Weldneck, Slip-On, Blind, Socket Weld & RTJ',
    image: '/images/ss-flange.jpg',
    filterKey: 'Flanges',
    count: 'Class 150# – 2500# | 1/2" to 60" NB',
  },
  {
    id: 'fittings',
    title: 'Buttweld Fittings',
    subtitle: 'Elbows, Tees, Reducers, Stub Ends & Caps',
    image: '/images/ss-buttweld-fittings.jpg',
    filterKey: 'Buttweld Fittings',
    count: 'ASME B16.9 | 1/2" to 48" NB',
  },
  {
    id: 'valves',
    title: 'Industrial Valves',
    subtitle: 'Ball, Gate, Globe, Check, Butterfly Valves & Strainers',
    image: '/images/ss-valve.jpg',
    filterKey: 'Valves',
    count: 'API 609 / BS 5352 | 8 mm – 1200 mm',
  },
  {
    id: 'rod',
    title: 'SS Rod (Round & Square Rod)',
    subtitle: 'Bright, Black, Hex & Square Bars in SS 304 / 316 / 310',
    image: '/images/ss-rod.jpg',
    filterKey: 'Rods & Bars',
    count: '6 mm – 250 mm Dia | ASTM A276 / A479',
  },
  {
    id: 'patti',
    title: 'SS Patti (Flat Bar & Strips)',
    subtitle: 'Slit-Edge & Hot-Rolled SS Flat Bars & Strips',
    image: '/images/ss-patti.jpg',
    filterKey: 'Patti',
    count: '12 mm – 150 mm Width | 2 mm – 25 mm Thick',
  },
  {
    id: 'angle-channel',
    title: 'SS Angle & Channel',
    subtitle: 'Equal/Unequal Angles, U-Channels & Structural Beams',
    image: '/images/ss-angle-channel.jpg',
    filterKey: 'Angle & Channel',
    count: '20×20 mm – 150×150 mm | SS 304 / 316L',
  },
  {
    id: 'perforated-sheet',
    title: 'SS Perforated Sheet',
    subtitle: 'CNC-Punched Round, Square & Slotted Sheets',
    image: '/images/ss-perforated-sheet.jpg',
    filterKey: 'Perforated Sheet',
    count: '0.5 mm – 6 mm | SS 304 / 316 / 430',
  },
  {
    id: 'fasteners',
    title: 'SS Nuts, Bolts & Fasteners',
    subtitle: 'Hex Bolts, Stud Bolts, Washers, Anchors & Threaded Rods',
    image: '/images/ss-fasteners.jpg',
    filterKey: 'Fasteners',
    count: '1/8" to 4" | ASTM A193 / B18.2.1',
  },
  {
    id: 'wiremesh',
    title: 'SS Wiremesh',
    subtitle: 'Woven SS 304 / 316 Filtration & Screening Mesh',
    image: '/images/ss-wiremesh.jpg',
    filterKey: 'Wiremesh',
    count: '2 to 400 Mesh | Plain, Twill & Dutch Weave',
  },
  {
    id: 'electropolish',
    title: 'SS Electropolished Pipes & Tubes',
    subtitle: 'ASME BPE SF4 Mirror Sanitary & Pharma Tubing',
    image: '/images/ss-electropolished.jpg',
    filterKey: 'Electropolish Pipes',
    count: 'Ra < 0.38 µm | ASTM A270 / 3-A Sanitary',
  },
  {
    id: 'wire',
    title: 'SS Wire',
    subtitle: 'Spring, Binding, Cold Heading & Bright Coil Wire',
    image: '/images/ss-wire.jpg',
    filterKey: 'Wires',
    count: '0.1 mm – 12.0 mm | ASTM A580',
  },
  {
    id: 'ms-cs-pipes',
    title: 'MS & CS Pipes (ERW & Seamless)',
    subtitle: 'ASTM A106 Gr. B, API 5L, IS 1239 & Boiler Pipes',
    image: '/images/ms-cs-pipes.jpg',
    filterKey: 'MS & CS Pipes',
    count: '1/2" to 48" NB | Sch 10 – XXS',
  },
  {
    id: 'gi-pipes',
    title: 'GI Pipes & Tubes',
    subtitle: 'Galvanized Iron Class A, B & C Water & Structural Pipes',
    image: '/images/gi-pipes.jpg',
    filterKey: 'GI Pipes & Tubes',
    count: 'IS 1239 / IS 3589 | Light, Medium & Heavy',
  },
  {
    id: 'ss-railing',
    title: 'SS Railing, Grill, Gate & Glass Railing',
    subtitle: 'Balcony, Staircase, PVD Gold & Toughened Glass Railings',
    image: '/images/ss-railing.jpg',
    filterKey: 'SS Railing & Gate',
    count: 'SS 304 / 316 | Custom Fabrication & Fitout',
  },
  {
    id: 'weldmesh',
    title: 'SS Weldmesh',
    subtitle: 'Resistance-Welded SS Panels & Structural Rolls',
    image: '/images/ss-weldmesh.jpg',
    filterKey: 'Weldmesh',
    count: '1/4" to 4" Opening | SWG 6 – 20',
  },
  {
    id: 'nipples-sockets',
    title: 'Nipples, Sockets & Caps',
    subtitle: 'Barrel, Hex, TOE/TBE Nipples, Couplings & Plugs',
    image: '/images/ss-nipple-socket.jpg',
    filterKey: 'Nipples',
    count: 'ASTM A733 | 1/8" to 4" NPT/BSP',
  },
  {
    id: 'forged-fittings',
    title: 'Forged Fittings',
    subtitle: 'Socketweld & Threaded Elbows, Tees, Unions & Olets',
    image: '/images/ss-forged-fittings.jpg',
    filterKey: 'Threaded Forged Fittings',
    count: 'ASME B16.11 | Class 3000# – 9000#',
  },
  {
    id: 'coils',
    title: 'Stainless Steel Coils',
    subtitle: 'HR & CR Slit Coils, Foils & Precision Shearing',
    image: '/images/ss-coil.jpg',
    filterKey: 'Coils',
    count: '+/- 0.05 mm Slitting | 150,000+ MT Capacity',
  },
  {
    id: 'sheets',
    title: 'Stainless Steel Sheets',
    subtitle: 'Cold Rolled 2B, BA, No.4 Hairline, 8K Mirror & PVD',
    image: '/images/ss-sheet.jpg',
    filterKey: 'Sheets',
    count: '0.3 mm – 6 mm | 1000–2000 mm Width',
  },
  {
    id: 'dairy-fittings',
    title: 'Dairy Fittings (Sanitary)',
    subtitle: 'TC Clamps, Ferrules, SMS Unions, Sight Glass & Valves',
    image: '/images/ss-dairy-fittings.jpg',
    filterKey: 'Dairy Fittings',
    count: 'SS 304 / 316L | 3-A / DIN / SMS / IDF',
  },
  {
    id: 'gaskets',
    title: 'Industrial Gaskets',
    subtitle: 'Spiral Wound, PTFE, Graphite, Ring Joint (RTJ) & Rubber',
    image: '/images/ss-gasket.jpg',
    filterKey: 'Gaskets',
    count: 'ASME B16.20 / B16.21 | Class 150# – 2500#',
  },
];

export const PRODUCTS = [
  {
    slug: 'pipes',
    name: 'Stainless Steel Pipes',
    category: 'Pipes',
    shape: 'Pipes & Tubes',
    featured: true,
    image: '/images/cat-pipes.jpg',
    summary:
      'Seamless, Welded, ERW, Jindal Pipe & MS/CS Jindal Pipe in Round, Square, and Rectangular profiles for industrial & structural service.',
    badgeSpec: 'SS 304 / 316L • Sch 5S–XXS',
    specs: {
      Standards: 'ASME B36.10M / B36.10 / B36.19 / B36.19M, ASTM A312 / A358',
      Grades: 'SS 304, 304L, 304H, 310, 316, 316L, 316Ti, 321, 347, 904L, Duplex',
      SizeRange: '1/4" NB to 48" NB',
      Schedules: 'Sch 5S, 10S, 40S, 60, 80S, 120, 160, STD, XS, XXS',
      Length: '6m Standard, Single/Double Random & Custom Cut-to-Length',
      Testing: 'EN 10204 3.1/3.2 MTC, 100% PMI & Hydrostatic Tested',
    },
  },
  {
    slug: 'sheets',
    name: 'Stainless Steel Sheets',
    category: 'Sheets',
    shape: 'Sheets',
    featured: true,
    image: '/images/ss-sheet.jpg',
    summary:
      'Jindal Sheet, Cold Rolled 2B, Bright Annealed (BA), No.4 Hairline, 8K Mirror Finish, and SS PVD Coating Architectural Sheets.',
    badgeSpec: '0.3mm – 6mm • 2B / 8K Mirror',
    specs: {
      Standards: 'ASTM A240 / ASME SA240, EN 10088-2',
      Grades: 'SS 304, 304L, 316, 316L, 309, 310S, 410, 430, Duplex S32205',
      Thickness: '0.3 mm to 75 mm (Hot Rolled Plates up to 1200 mm custom)',
      Width: '1000 mm, 1219 mm, 1500 mm, 2000 mm & Slit Coils',
      Finishes: '2B, BA, No.4 Hairline, 8K Mirror, PVD Gold/Rose Gold & Glass Railing',
      Tolerance: '+/- 0.05 mm Precision Laser-Aligned Shearing',
    },
  },
  {
    slug: 'buttweld-fittings',
    name: 'Stainless Steel Buttweld Fittings',
    category: 'Buttweld Fittings',
    shape: 'Pipes & Tubes',
    featured: true,
    image: '/images/ss-buttweld-fittings.jpg',
    summary:
      'Seamless & welded 90°/45° elbows, equal & reducing tees, concentric/eccentric reducers, return bends, stub-ends, caps, collars, and crosses.',
    badgeSpec: 'ASME B16.9 • 1/2" to 48" NB',
    specs: {
      Standards: 'ASME B16.9 / B16.28, MSS SP-43, ASTM A403',
      Grades: 'WP304 / 304L, WP316 / 316L, WP321, WP347, Alloy & Carbon Steel',
      SizeRange: '1/2" NB to 48" NB (Seamless up to 24", Welded up to 48")',
      WallThickness: 'Sch 5S, 10S, 20, STD, 40S, 80S, 160, XXS',
      Types: 'Elbows (LR/SR), Tees, Reducers, Stub Ends, Caps, Crosses',
      Testing: '100% Radiography (X-Ray) on Welded Seams, PMI & MTC 3.1',
    },
  },
  {
    slug: 'threaded-forged-fittings',
    name: 'Screwed & Forged Fittings',
    category: 'Threaded Forged Fittings',
    shape: 'Rods & Bars',
    featured: true,
    image: '/images/ss-forged-fittings.jpg',
    summary:
      'High-pressure socketweld & threaded elbows, tees, unions, couplings, plugs, swages, hex nuts, and branch olets (Weldolet, Sockolet, Threadolet).',
    badgeSpec: 'Class 3000# – 9000# • ASME B16.11',
    specs: {
      Standards: 'ASME B16.11, BS 3799, MSS SP-97, NACE MR0175',
      Grades: 'ASTM A182 F304/304L, F316/316L, F321, F11/F22, A105, Duplex',
      SizeRange: '1/4" NB to 4" NB (DN8 – DN100)',
      PressureClass: '3000#, 6000#, 9000#',
      Connections: 'NPT / BSP Threaded & Socket Weld',
      Testing: 'Hydrostatic & NACE Sour Service Compliance',
    },
  },
  {
    slug: 'socket-weld-fittings',
    name: 'SS Fasteners (Nuts, Bolts & Studs)',
    category: 'Fasteners',
    shape: 'Rods & Bars',
    featured: true,
    image: '/images/ss-fasteners.jpg',
    summary:
      'Precision SS hex bolts, stud bolts, threaded rods, washers, eye bolts, titanium & nickel alloy fasteners, and high-pressure socket weld fittings.',
    badgeSpec: 'ASTM A193 / B18.2.1 • 3000–9000 psi',
    specs: {
      Standards: 'ASME B18.2.1, ASTM A193 / A194, ASME B16.11 (Socket Weld)',
      Grades: 'SS 304, 316, B8 / B8M, Inconel 625, Monel, Titanium',
      SizeRange: '1/8" to 4" Nominal Diameter (SW 1/2" to 4")',
      PressureTemp: '3000 / 6000 / 9000 psi | 425°C – 860°C',
      Threads: 'Metric (DIN/ISO) & Imperial (UNC/UNF/BSW)',
      Testing: 'Proof Load, Tensile & Intergranular Corrosion (IGC) Tested',
    },
  },
  {
    slug: 'flanges',
    name: 'Stainless Steel Flanges',
    category: 'Flanges',
    shape: 'Plates',
    featured: true,
    image: '/images/ss-flange.jpg',
    summary:
      'Weldneck, Slip-On, Blind, Socket Weld, Lap Joint, Spectacle Blind, Ring Joint (RTJ), Orifice, and Long Weldneck flanges for high-pressure lines.',
    badgeSpec: '150# – 2500# • 1/2" to 60" NB',
    specs: {
      Standards: 'ASME B16.5, B16.47 Series A/B, EN 1092-1, Table D/E/F/H',
      Grades: 'ASTM A182 F304/304L, F316/316L, F321, F51/F53, A105, A350 LF2',
      SizeRange: '1/2" NB to 60" NB (DN15 – DN1500)',
      PressureClass: 'Class 150#, 300#, 600#, 900#, 1500#, 2500#',
      Facing: 'Raised Face (RF), Flat Face (FF), Ring Type Joint (RTJ)',
      Testing: 'Ultrasonic (UT), Die Penetrant (DP) & EN 10204 3.1',
    },
  },
  {
    slug: 'astm-pipes-tubes',
    name: 'ASTM & Duplex Pipes & Tubes',
    category: 'ASTM Pipes & Tubes',
    shape: 'Pipes & Tubes',
    featured: true,
    image: '/images/cat-pipes.jpg',
    summary:
      'Duplex & Super Duplex seamless/welded pipes, heat exchanger U-tubes, and precision instrumentation tubing for offshore & chemical plants.',
    badgeSpec: 'Duplex S32205 / S32750 • 1/8"–12"',
    specs: {
      Standards: 'ASTM A790, A789, A312, A213, A269',
      Grades: 'Duplex UNS S31803 / S32205, Super Duplex S32750, SS 316Ti, 904L',
      SizeRange: '1/8" to 12" Nominal Size',
      Schedules: 'SCH 10S, SCH 40S, SCH 80S',
      Length: '6000 mm to 12000 mm (U-Bends on request)',
      Testing: 'Eddy Current, Air Under Water, Pitting & Ferrite Testing',
    },
  },
  {
    slug: 'valves',
    name: 'Industrial Valves & Strainers',
    category: 'Valves',
    shape: 'Pipes & Tubes',
    featured: true,
    image: '/images/ss-valve.jpg',
    summary:
      'Forged & cast Globe, Gate, Check (NRV), Butterfly, 1PC/2PC/3PC Ball Valves, Knife Gate, Diaphragm, Safety Valves, Steam Traps & Y-Strainers.',
    badgeSpec: 'API 609 / BS 5352 • 8mm–1200mm',
    specs: {
      Standards: 'BS 5352, BS 6755, BS 1873, API 609, ASME B16.34, DIN 3356',
      Grades: 'CF8 (SS 304), CF8M (SS 316), ASTM A105, Cast Carbon Steel',
      SizeRange: '8 mm to 600 mm (Butterfly Valves up to 1200 mm)',
      PressureClass: '150# to 1500# / PN10, PN16, PN40, PN64',
      Types: 'Ball, Gate, Globe, Check, Butterfly, Knife Gate, Strainers, Traps',
      Testing: 'API 598 Seat & Shell Hydrostatic Pressure Certification',
    },
  },
  {
    slug: 'electropolish-pipes',
    name: 'Stainless Steel Electropolished Pipes & Tubes',
    category: 'Electropolish Pipes',
    shape: 'Pipes & Tubes',
    featured: false,
    image: '/images/ss-electropolished.jpg',
    summary:
      'ASME BPE sanitary tubing and SF4 mirror electropolished seamless tubing (Ra < 0.38 microns) for pharma, biotech, dairy & ultra-pure gas lines.',
    badgeSpec: 'ASME BPE SF4 • Ra < 0.38 µm',
    specs: {
      Standards: 'ASTM A270, ASME BPE SF4, 3-A Sanitary Standards',
      Grades: 'SS 316L Low-Sulfur (0.005–0.017% S)',
      SizeRange: '1/2" to 6" OD | Wall: 1.0 mm – 3.0 mm',
      SurfaceFinish: 'Internal Electropolished SF4 (Ra < 0.38 µm / 15 µin)',
      Length: '6 Meters / 20 Feet Capped & Bagged in Cleanroom Packaging',
      Testing: 'Borescope Inspection, Profilometer & Ferrite Check',
    },
  },
  {
    slug: 'tubes',
    name: 'Precision Stainless Steel Tubes',
    category: 'Tubes',
    shape: 'Pipes & Tubes',
    featured: false,
    image: '/images/cat-pipes.jpg',
    summary:
      'Seamless SS hydraulic tubing, ASTM A269 bright annealed instrumentation tubes, capillary tubing, and high-pressure gas conduits.',
    badgeSpec: 'ASTM A213 / A269 • 6–76.2mm OD',
    specs: {
      Standards: 'ASTM A213, ASTM A269, EN 10216-5',
      Grades: 'SS 304, 304L, 316, 316L, 316Ti, 321, Inconel 625/825',
      SizeRange: '6.0 mm to 76.2 mm OD | Wall: 0.5 mm – 6.0 mm',
      DeliveryForm: '6000 mm Straight Lengths & Coiled Instrumentation Tubes',
      Finish: 'Bright Annealed (BA) & Pickled / Passivated',
      Testing: 'Flaring, Flattening, Hardness & 100% Eddy Current Test',
    },
  },
  {
    slug: 'wires',
    name: 'Stainless Steel Wires',
    category: 'Wires',
    shape: 'Coils & Foils',
    featured: false,
    image: '/images/ss-wire.jpg',
    summary:
      'SS spring wire, cold heading wire, annealed lashing wire, fine weaving mesh wire, and bright coil wire on spools up to 5000m.',
    badgeSpec: 'ASTM A580 • 0.1mm – 12.0mm',
    specs: {
      Standards: 'ASTM A580, ASTM A313, RoHS Compliant',
      Grades: 'SS 302, 304, 304L, 316, 316L, 310, 410, 430',
      DiameterRange: '0.1 mm to 12.0 mm',
      Packaging: 'Spools up to 5000 m, Coils & Catch-Weight Drums',
      Condition: 'Soft Annealed, Quarter Hard, Half Hard & Spring Temper',
      Testing: 'Tensile Strength, Torsion & Wrap Adhesion Testing',
    },
  },
  {
    slug: 'nipple',
    name: 'Stainless Steel Nipples, Sockets & Caps',
    category: 'Nipples',
    shape: 'Rods & Bars',
    featured: false,
    image: '/images/ss-nipple-socket.jpg',
    summary:
      'Precision barrel, hex, reducing hex, welding, close, TOE (Thread One End), and TBE (Thread Both Ends) nipples in NPT and BSP threads.',
    badgeSpec: 'ASTM A733 • 1/8" to 4" NPT/BSP',
    specs: {
      Standards: 'ASTM A733, ASME B1.20.1, RoHS Compliant',
      Grades: 'SS 304, 304L, 316, 316L, Carbon Steel A106',
      SizeRange: '1/8" to 4" NPT / BSP | Lengths: 1" to 12"',
      Schedules: 'Sch 10S, Sch 40S, Sch 80S, XXS',
      Configurations: 'Close, Barrel, Hex, Reducing Hex, TOE, TBE, Welding',
      Testing: 'Thread Gauge Inspection & Hydrostatic Leak Check',
    },
  },
  {
    slug: 'ss-wiremesh',
    name: 'SS Wiremesh',
    category: 'Wiremesh',
    shape: 'Coils & Foils',
    featured: false,
    image: '/images/ss-wiremesh.jpg',
    summary:
      'Woven stainless steel wire mesh in SS 304, 316 & 316L for industrial filtration, sieving, mosquito/safety screening, and chemical separation.',
    badgeSpec: 'SS 304 / 316 • 2 to 400 Mesh',
    specs: {
      Standards: 'ASTM E2016, ISO 9044',
      Grades: 'SS 304, 304L, 316, 316L, 310',
      MeshRange: '2 Mesh to 400 Mesh (Plain, Twill & Dutch Weave)',
      Width: '1000 mm, 1220 mm, 1500 mm & Custom Cut Rolls',
      WireDiameter: '0.025 mm to 2.5 mm',
      Testing: 'Aperture Accuracy & EN 10204 3.1 MTC',
    },
  },
  {
    slug: 'ss-weldmesh',
    name: 'SS Weldmesh',
    category: 'Weldmesh',
    shape: 'Sheets',
    featured: false,
    image: '/images/ss-weldmesh.jpg',
    summary:
      'Precision resistance-welded stainless steel wire mesh panels & rolls for structural reinforcement, machine guards, cages, and architectural partitions.',
    badgeSpec: 'SS 304 / 316 • 1/4" to 4" Opening',
    specs: {
      Standards: 'ASTM A185 / A497, BS 4483',
      Grades: 'SS 304, 304L, 316, 316L',
      OpeningSize: '1/4" × 1/4" up to 4" × 4" (6 mm – 100 mm)',
      WireGauge: 'SWG 6 to SWG 20 (0.9 mm – 5.0 mm)',
      Form: 'Flat Panels & Rolls (Custom Cut-to-Size)',
      Testing: 'Weld Shear Strength & PMI Verified',
    },
  },
  {
    slug: 'ss-perforated-sheet',
    name: 'SS Perforated Sheet',
    category: 'Perforated Sheet',
    shape: 'Sheets',
    featured: false,
    image: '/images/ss-perforated-sheet.jpg',
    summary:
      'CNC-punched stainless steel perforated sheets with round, square, and slotted holes for acoustic panels, filtration, ventilation, and facades.',
    badgeSpec: 'SS 304 / 316 • 0.5mm – 6mm',
    specs: {
      Standards: 'ASTM A240, DIN 24041',
      Grades: 'SS 304, 304L, 316, 316L, 430',
      Thickness: '0.5 mm to 6.0 mm',
      HolePatterns: 'Round (1 mm – 25 mm), Square, Slotted & Decorative',
      SheetSize: '1000 × 2000 mm, 1250 × 2500 mm, 1500 × 3000 mm',
      Finish: '2B, No.4 Hairline, BA & Pickled',
    },
  },
  {
    slug: 'ss-patti',
    name: 'SS Patti (Flat Bar & Strips)',
    category: 'Patti',
    shape: 'Rods & Bars',
    featured: false,
    image: '/images/ss-patti.jpg',
    summary:
      'Slit-edge and hot-rolled stainless steel patti (flat bars & strips) in SS 304, 316 & 202 for fabrication, brackets, earthing, and architectural trim.',
    badgeSpec: 'SS 304 / 316 • 12mm – 150mm Width',
    specs: {
      Standards: 'ASTM A276 / A484, ASTM A240 (Slit Strips)',
      Grades: 'SS 304, 304L, 316, 316L, 310, 202',
      Width: '12 mm to 150 mm',
      Thickness: '2 mm to 25 mm',
      Length: '3m – 6m Standard & Custom Cut-to-Length',
      Testing: 'EN 10204 3.1 MTC & PMI Tested',
    },
  },
  {
    slug: 'ss-rod-bars',
    name: 'SS Rod (Round & Square Rod)',
    category: 'Rods & Bars',
    shape: 'Rods & Bars',
    featured: false,
    image: '/images/ss-rod.jpg',
    summary:
      'Precision cold-drawn bright bars, hot-rolled round rods, square rods, and hex bars in SS 304, 316, 310 & 321 for machining, shafts, and structural use.',
    badgeSpec: 'SS 304 / 316 • 6mm – 250mm Dia',
    specs: {
      Standards: 'ASTM A276, ASTM A479, EN 10088-3',
      Grades: 'SS 304, 304L, 316, 316L, 309, 310, 321, 17-4 PH',
      SizeRange: '6 mm to 250 mm Diameter (Round, Square & Hex)',
      Length: '3m – 6m Random & Custom Cut-to-Length',
      Finish: 'Bright Drawn, Peeled, Ground & Black Hot-Rolled',
      Testing: 'Ultrasonic, Hardness & EN 10204 3.1 MTC',
    },
  },
  {
    slug: 'ss-angle-channel',
    name: 'SS Angle & Channel',
    category: 'Angle & Channel',
    shape: 'Rods & Bars',
    featured: false,
    image: '/images/ss-angle-channel.jpg',
    summary:
      'Hot-rolled and laser-fused stainless steel equal/unequal angles, U-channels, and C-channels for industrial frames, supports, and coastal structures.',
    badgeSpec: 'SS 304 / 316L • 20×20 to 150×150mm',
    specs: {
      Standards: 'ASTM A276 / A484, EN 10056',
      Grades: 'SS 304, 304L, 316, 316L, 310',
      AngleSizes: '20×20×3 mm up to 150×150×12 mm',
      ChannelSizes: '40×20 mm up to 200×75 mm (U & C Profiles)',
      Length: '6 Meters Standard & Custom Cut Lengths',
      Finish: 'Hot-Rolled Annealed & Pickled (HRAP) / Polished',
    },
  },
  {
    slug: 'jindal-pipes-tubes',
    name: 'Jindal Pipes and Tubes',
    category: 'Jindal Pipes & Tubes',
    shape: 'Pipes & Tubes',
    featured: false,
    image: '/images/jindal-pipes.jpg',
    summary:
      'Authorized Jindal Stainless (JSL) seamless, ERW, and welded stainless steel pipes and tubes in SS 304, 304L, 316, 316L, 310 & 321.',
    badgeSpec: 'JSL Authorized • 1/2" to 24" NB',
    specs: {
      Standards: 'ASTM A312, A213, A249, IS 13734',
      Grades: 'SS 304, 304L, 316, 316L, 309, 310, 321',
      SizeRange: '1/2" NB to 24" NB (Sch 10, 40, 80, 160, XXS)',
      Length: '6m Standard & Cut-to-Length',
      Documentation: 'Original JSL Mill Test Certificates (MTC)',
      Testing: '100% PMI, Hydrostatic & Eddy Current Tested',
    },
  },
  {
    slug: 'plates',
    name: 'Stainless Steel Plates',
    category: 'Plates',
    shape: 'Plates',
    featured: false,
    image: '/images/cat-sheets.jpg',
    summary:
      'Hot-rolled structural stainless steel plates and heavy industrial slabs in SS 304, 304L, 316, 316L, 310S & Duplex with custom plasma/laser cutting.',
    badgeSpec: '6mm – 75mm • ASTM A240 / SA240',
    specs: {
      Standards: 'ASTM A240 / ASME SA240, EN 10088-2',
      Grades: 'SS 304, 304L, 316, 316L, 309S, 310S, 321, Duplex S32205',
      Thickness: '6 mm to 75 mm (Custom Heavy Plates Available)',
      Width: '1250 mm, 1500 mm, 2000 mm, 2500 mm',
      Finish: 'No.1 Hot Rolled Annealed & Pickled (HRAP)',
      Testing: 'Ultrasonic (UT) & EN 10204 3.1 MTC',
    },
  },
  {
    slug: 'coils',
    name: 'Stainless Steel Coils',
    category: 'Coils',
    shape: 'Coils & Foils',
    featured: false,
    image: '/images/ss-coil.jpg',
    summary:
      'Hot-rolled & cold-rolled stainless steel coils, slit strips, and precision foils in 2B, BA, and No.4 finishes with +/- 0.05 mm slitting tolerance.',
    badgeSpec: '0.3mm – 12mm • Custom Slitting',
    specs: {
      Standards: 'ASTM A240, ASTM A480',
      Grades: 'SS 304, 304L, 316, 316L, 202, 430, 310',
      Thickness: '0.3 mm to 12.0 mm',
      Width: '1000 mm, 1219 mm, 1250 mm, 1500 mm & Custom Slit',
      Finish: '2B, BA, No.4 Hairline, HR No.1',
      Capacity: '150,000+ MT Annual Slitting & Shearing',
    },
  },
  {
    slug: 'ms-cs-pipes',
    name: 'MS & CS Pipes (ERW & Seamless)',
    category: 'MS & CS Pipes',
    shape: 'Pipes & Tubes',
    featured: false,
    image: '/images/ms-cs-pipes.jpg',
    summary:
      'Mild Steel (MS) and Carbon Steel (CS) ERW & Seamless pipes in ASTM A106 Gr. B, A53 Gr. B, API 5L, and IS 1239 for structural, boiler & fluid lines.',
    badgeSpec: 'ASTM A106 / API 5L • Sch 10–XXS',
    specs: {
      Standards: 'ASTM A106 Gr. B, A53 Gr. B, API 5L Gr. B – X70, IS 1239 / IS 3589',
      Grades: 'Mild Steel (MS), Carbon Steel A106, A333 Gr. 6, IBR Boiler Quality',
      SizeRange: '1/2" NB to 48" NB (Round, Square & Rectangular Hollow)',
      Schedules: 'Sch 10, 20, 40, STD, 80, XS, 160, XXS | Class A, B, C',
      Length: '6m / 12m Single & Double Random',
      Testing: 'Hydrostatic, Ultrasonic & EN 10204 3.1 MTC',
    },
  },
  {
    slug: 'gi-pipes-tubes',
    name: 'GI Pipes & Tubes',
    category: 'GI Pipes & Tubes',
    shape: 'Pipes & Tubes',
    featured: false,
    image: '/images/gi-pipes.jpg',
    summary:
      'Hot-dip Galvanized Iron (GI) pipes & square/rectangular tubes in Light (Class A), Medium (Class B), and Heavy (Class C) for water, plumbing & structures.',
    badgeSpec: 'IS 1239 / Class A, B & C • Hot-Dip GI',
    specs: {
      Standards: 'IS 1239 Part-1, IS 3589, BS 1387, ASTM A53 Galvanized',
      Classes: 'Class A (Light), Class B (Medium), Class C (Heavy)',
      SizeRange: '15 mm (1/2") NB to 300 mm (12") NB',
      Coating: 'Hot-Dip Zinc Galvanized (Min. 360–550 GSM)',
      Ends: 'Plain End, Beveled & Screwed/Socketed',
      Testing: 'Zinc Coating Uniformity, Bend & Hydrostatic Test',
    },
  },
  {
    slug: 'ss-railing-glass-gate',
    name: 'SS Railing, Grill, Gate & Glass Railing',
    category: 'SS Railing & Gate',
    shape: 'Pipes & Tubes',
    featured: false,
    image: '/images/ss-railing.jpg',
    summary:
      'Custom stainless steel staircase & balcony railings, toughened glass railings, PVD gold/rose-gold partitions, CNC laser-cut gates & safety grills.',
    badgeSpec: 'SS 304 / 316 • Mirror, Matt & PVD',
    specs: {
      Grades: 'SS 304 (Interior/Commercial) & SS 316 (Coastal/Balcony)',
      Applications: 'Staircase Railings, Balcony Glass Railings, Main Gates, Safety Grills & PVD Partitions',
      GlassCompatibility: '10 mm – 12 mm Toughened / Laminated Safety Glass',
      Finishes: '8K Mirror, Satin Matt, Hairline, PVD Gold, Rose Gold & Black',
      Hardware: 'Spigots, Balusters, Base Plates, End Caps & Glass Clamps',
      Service: 'Material Supply + Custom Fabrication Support in Vizag & AP',
    },
  },
  {
    slug: 'dairy-fittings',
    name: 'SS Dairy Fittings (Sanitary TC & SMS)',
    category: 'Dairy Fittings',
    shape: 'Pipes & Tubes',
    featured: false,
    image: '/images/ss-dairy-fittings.jpg',
    summary:
      'Hygienic stainless steel Tri-Clamp (TC) ferrules, SMS/IDF/DIN unions, sight glasses, spray balls, sanitary butterfly valves & bends for dairy & pharma.',
    badgeSpec: 'SS 304 / 316L • 3-A / DIN / SMS',
    specs: {
      Standards: '3-A Sanitary, DIN 11850, SMS, IDF, ASME BPE',
      Grades: 'SS 304, SS 316L',
      SizeRange: '1/2" to 6" OD (DN15 – DN150)',
      Products: 'TC Clamps, Ferrules, SMS Unions, Sight Glass, Butterfly Valves & Elbows',
      Finish: 'Mirror Polished Internal (Ra < 0.4 µm)',
      Applications: 'Dairy, Food & Beverage, Pharma & Biotech',
    },
  },
  {
    slug: 'industrial-gaskets',
    name: 'Industrial Flange Gaskets',
    category: 'Gaskets',
    shape: 'Plates',
    featured: false,
    image: '/images/ss-gasket.jpg',
    summary:
      'Spiral Wound, PTFE, Compressed Fiber, Flexible Graphite, Kammprofile, Metal Jacketed, Rubber & Ring Type Joint (RTJ) gaskets for all flange classes.',
    badgeSpec: 'ASME B16.20 / B16.21 • 150#–2500#',
    specs: {
      Standards: 'ASME B16.20, ASME B16.21, API 6A (RTJ)',
      Types: 'Spiral Wound (SS 304/316 + Graphite/PTFE), PTFE, Flexible Graphite, Kammprofile, Metal Jacketed, RTJ & Rubber',
      SizeRange: '1/2" NB to 60" NB',
      PressureClass: 'Class 150#, 300#, 600#, 900#, 1500#, 2500#',
      Temperature: '-200°C to +850°C (Material Dependent)',
      Applications: 'Flange Sealing in Refineries, Steam, Chemical & Marine Lines',
    },
  },
];

export const PRODUCT_PRICES = {
  pipes: '₹245 – ₹320 / kg (Indicative)',
  'jindal-pipes-tubes': '₹251 / kg onwards (Indicative)',
  sheets: '₹235 – ₹295 / kg (Indicative)',
  plates: '₹235 – ₹310 / kg (Indicative)',
  coils: '₹230 – ₹285 / kg (Indicative)',
  'buttweld-fittings': '₹85 – ₹1,850 / pc (Indicative)',
  'threaded-forged-fittings': '₹110 – ₹2,400 / pc (Indicative)',
  'socket-weld-fittings': '₹260 – ₹420 / kg (Indicative)',
  flanges: '₹180 – ₹4,500 / pc (Indicative)',
  'astm-pipes-tubes': '₹380 – ₹690 / kg (Indicative)',
  valves: '₹450 – ₹18,500 / pc (Indicative)',
  'electropolish-pipes': '₹420 – ₹680 / kg (Indicative)',
  tubes: '₹280 – ₹440 / kg (Indicative)',
  wires: '₹240 – ₹340 / kg (Indicative)',
  nipple: '₹45 – ₹650 / pc (Indicative)',
  'ss-wiremesh': '₹35 – ₹220 / sq.ft (Indicative)',
  'ss-weldmesh': '₹45 – ₹260 / sq.ft (Indicative)',
  'ss-perforated-sheet': '₹265 – ₹340 / kg (Indicative)',
  'ss-patti': '₹229 – ₹275 / kg (Indicative)',
  'ss-rod-bars': '₹229 – ₹290 / kg (Indicative)',
  'ss-angle-channel': '₹229 – ₹285 / kg (Indicative)',
  'ms-cs-pipes': '₹68 – ₹115 / kg (Indicative)',
  'gi-pipes-tubes': '₹78 – ₹125 / kg (Indicative)',
  'ss-railing-glass-gate': '₹650 – ₹2,200 / rft (Indicative)',
  'dairy-fittings': '₹140 – ₹3,200 / pc (Indicative)',
  'industrial-gaskets': '₹35 – ₹1,650 / pc (Indicative)',
};

export const PRODUCT_CATEGORIES_FILTER = [
  'All',
  'Pipes',
  'Jindal Pipes & Tubes',
  'MS & CS Pipes',
  'GI Pipes & Tubes',
  'SS Railing & Gate',
  'Dairy Fittings',
  'Gaskets',
  'Sheets',
  'Plates',
  'Coils',
  'Buttweld Fittings',
  'Threaded Forged Fittings',
  'Fasteners',
  'Flanges',
  'ASTM Pipes & Tubes',
  'Electropolish Pipes',
  'Wires',
  'Wiremesh',
  'Weldmesh',
  'Perforated Sheet',
  'Patti',
  'Rods & Bars',
  'Angle & Channel',
  'Valves',
  'Tubes',
  'Nipples',
];

export const SHAPE_FORMATS = [
  'All Shapes',
  'Pipes & Tubes',
  'Sheets',
  'Plates',
  'Rods & Bars',
  'Coils & Foils',
];

export const FAQS = [
  {
    id: 1,
    q: '1. What is the legacy and specialization of Hospira Steel & Alloy in Visakhapatnam?',
    a: 'Established in September 2006 by Founder & CEO Dinesh Mohanlalji Rajguru, Hospira Steel & Alloy (sspipesvizag.in) is a leading dealer, stockist, and supplier in Old Gajuwaka, Visakhapatnam. We specialize in Stainless Steel Seamless & ERW Pipes, Tubes, Sheets, Plates, Coils, Flanges, Forged Fittings, Industrial Valves, and SS PVD architectural fabrication — backed by 150,000+ MT annual shearing capacity and 10,000+ completed deliveries.',
  },
  {
    id: 2,
    q: '2. Which steel grades, non-ferrous alloys, and mill brands do you keep ready in stock?',
    a: 'We stock Austenitic Stainless Steel (SS 304, 304L, 304H, 309, 310, 316, 316L, 316Ti, 317L, 321, 347, 904L, 17-4 PH), Duplex & Super Duplex (S31803 / S32205 / S32750), Carbon & Alloy Steel (ASTM A106 Gr. B, API 5L, A335 P11/P22/P91), and Nickel Alloys (Inconel, Monel, Hastelloy, Titanium) sourced from Jindal Stainless (JSL), Ratnamani, Apex, Rinku, Maharashtra Seamless, and SAIL.',
  },
  {
    id: 3,
    q: '3. Are materials supplied with Mill Test Certificates (MTC) and third-party inspection?',
    a: 'Yes. Every dispatch includes EN 10204 3.1 / 3.2 Mill Test Certificates, 100% Positive Material Identification (PMI) verification, and NABL ISO-17025 lab test validation. We hold ISO 9001:2015 certification, BHEL approval, TUV/NABCB/UKAS accreditations, and support NACE MR0175 and 3-A Sanitary inspections.',
  },
  {
    id: 4,
    q: '4. Do you offer custom cut-to-length sizing, shearing, and port logistics from Vizag?',
    a: 'Yes. Located just 0.1 km from NH-16 and 12.5 km from Visakhapatnam Seaport, our facility provides +/- 0.05 mm precision laser-aligned slitting and shearing, cut-to-length pipe supply, SS PVD coating partition & glass railing fabrication, and direct fleet dispatch across Andhra Pradesh (Gajuwaka, Vijayawada, Guntur, Rajahmundry, Nellore, Tirupati) and nationwide depots.',
  },
];

export const GALLERY_PHOTOS = [
  {
    title: 'Old Gajuwaka Storefront & Head Office',
    caption: 'D.No. 8-6-45, Opp. Westside Showroom, NH-5, Visakhapatnam',
    image: '/images/head-office.png',
  },
  {
    title: 'SS Pipes, Angles, Channels & Rods Rack',
    caption: 'Ready-stock inventory at our Gajuwaka warehouse',
    image: '/images/warehouse-rack.jpg',
  },
  {
    title: 'Jindal Stainless (JSL) Pipes & Sheets',
    caption: 'Authorized stockist for SS 304, 304L, 316 & 316L',
    image: '/images/jindal-vizag.jpg',
  },
  {
    title: 'SS Flanges, Buttweld Fittings & Valves',
    caption: 'ASME B16.5 / B16.9 / B16.11 industrial fittings',
    image: '/images/ss-flange.jpg',
  },
  {
    title: 'Stainless Steel Sheets, Plates & Coils',
    caption: '2B, No.4 Hairline, BA & Mirror finish sheets',
    image: '/images/ss-sheet.jpg',
  },
  {
    title: 'SS Fasteners, Nuts, Bolts & Studs',
    caption: 'SS 304 & 316 precision industrial fasteners',
    image: '/images/ss-fasteners.jpg',
  },
];

export const BLOGS = [
  {
    id: 'astm-a403-buttweld-vs-astm-a182-forged-fittings-vizag',
    title: 'ASTM A403 Buttweld Fittings vs ASTM A182 Forged Fittings: Pressure & Selection Guide',
    seoTitle: 'ASTM A403 Buttweld vs ASTM A182 Forged Fittings | Hospira Steel Vizag',
    metaDescription:
      'Compare ASME B16.9 ASTM A403 buttweld fittings vs ASME B16.11 ASTM A182 forged fittings (3000#–9000#) for Visakhapatnam industrial piping.',
    keywords:
      'Industrial Pipe Fittings Supplier in Vizag, ASME B16.9 pipe fittings, ASTM A403 stainless steel fittings, ASTM A182 forged fittings, steel suppliers in Gajuwaka, pipe suppliers in Atchutapuram',
    date: '29 Dec 2026 · Flanges & Pipe Fittings',
    image: '/images/ss-buttweld-fittings.jpg',
    imageAlt:
      'Stainless steel ASME B16.9 buttweld elbows, tees, reducers, and caps supplied by Hospira Steel & Alloy in Visakhapatnam',
    excerpt:
      'Technical comparison of ASTM A403 WP304/316L buttweld fittings and ASTM A182 F304/316L socket weld & threaded forged fittings for chemical, pharma, and marine plants.',
    intro:
      'Choosing between buttweld pipe fittings and forged socket-weld or threaded fittings is a core engineering decision on every industrial Bill of Materials (BOM). Across chemical units in Atchutapuram, pharmaceutical plants in Parwada, and marine yards near Visakhapatnam Port, using the wrong fitting standard or pressure class can cause weld-joint leaks, mismatched wall schedules, or failed hydrotests. This guide explains the exact differences between ASTM A403 (ASME B16.9) buttweld fittings and ASTM A182 (ASME B16.11) forged fittings.',
    sections: [
      {
        heading: 'ASTM A403 (ASME B16.9) Buttweld Fittings Explained',
        paragraphs: [
          'ASTM A403 covers wrought austenitic stainless steel fittings manufactured from seamless or welded pipe/plate—including 45° and 90° elbows (Long Radius and Short Radius), equal and reducing tees, concentric and eccentric reducers, stub ends, and end caps. Dimensional tolerances follow ASME B16.9.',
          'Because buttweld fittings are bevel-ended and butt-welded directly to matching pipe schedules (Sch 10S, 40S, 80S, 160, or XXS), they provide continuous metal-to-metal strength, smooth internal flow with minimal turbulence, and superior resistance to thermal cycling on pipe sizes from 1/2" NB up to 48" NB.',
        ],
      },
      {
        heading: 'ASTM A182 (ASME B16.11) Forged Fittings Explained',
        paragraphs: [
          'ASTM A182 specifies forged or rolled stainless steel pipe flanges and high-pressure forged fittings (grades F304, F304L, F316, F316L, F321, and Duplex F51). Unlike schedule-based buttweld fittings, ASME B16.11 forged fittings are rated by Pressure Class—specifically Class 3000#, Class 6000#, and Class 9000#—and are supplied with either Socket Weld (SW) or NPT/BSP Threaded ends.',
          'Forged fittings are primarily used on small-bore piping (1/4" NB to 4" NB) such as instrumentation manifolds, steam traps, drain/vent lines, hydraulic circuits, and high-pressure chemical injection skids where compact, thick-walled connections are essential.',
        ],
      },
      {
        heading: 'Side-by-Side Comparison: Buttweld vs Forged Fittings',
        paragraphs: [
          'The table below summarizes key technical differences for procurement managers and piping engineers sourcing from an Industrial Pipe Fittings Supplier in Vizag:',
        ],
        table: {
          headers: ['Parameter', 'Buttweld Fittings (ASTM A403)', 'Forged Fittings (ASTM A182)'],
          rows: [
            ['Dimensional Standard', 'ASME B16.9 / B16.28 / MSS SP-43', 'ASME B16.11 / BS 3799'],
            ['Typical Size Range', '1/2" NB to 48" NB', '1/4" NB to 4" NB'],
            ['Rating System', 'Pipe Schedule (Sch 5S to XXS)', 'Pressure Class (3000#, 6000#, 9000#)'],
            ['Connection Type', 'Beveled End (Butt Weld)', 'Socket Weld (SW) or NPT / BSP Threaded'],
            ['Common Grades', 'WP304, WP304L, WP316, WP316L, WP321', 'F304, F304L, F316, F316L, F321, F51'],
            ['Best Applications', 'Main process lines, headers, refinery & marine piping', 'Small-bore lines, instrumentation, steam & high-pressure skids'],
          ],
        },
      },
      {
        heading: 'Avoiding Common BOM & Grade Specification Errors',
        paragraphs: [
          'Never mix pipe material grades (ASTM A312 TP316L) with fitting designations (ASTM A403 WP316L for buttweld or ASTM A182 F316L for forged) on purchase orders. Furthermore, when ordering SS 304L or SS 316L fittings for welded coastal pipelines in Visakhapatnam, always specify low-carbon "L" grades (0.03% max carbon) to prevent weld-decay corrosion.',
        ],
        bullets: [
          'Class 3000# Socket Weld / Threaded fittings generally align with Sch 80 / XS pipe wall thickness.',
          'Class 6000# Socket Weld / Threaded fittings generally align with Sch 160 pipe wall thickness.',
          'Class 9000# Socket Weld fittings align with XXS pipe wall thickness for extreme-pressure service.',
        ],
      },
      {
        heading: 'Sourcing Certified SS Fittings & Flanges in Visakhapatnam',
        paragraphs: [
          'Hospira Steel & Alloy (Old Gajuwaka, Visakhapatnam) stocks complete lines of ASTM A403 buttweld fittings, ASTM A182 forged fittings, ASME B16.5 flanges, nipples, sockets, industrial valves, and SS fasteners with EN 10204 3.1 Mill Test Certificates and PMI verification for rapid dispatch across Gajuwaka, Parwada, Atchutapuram, Kakinada, and Vijayawada.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which fittings are suitable for high-pressure small-bore industrial piping?',
        a: 'ASME B16.11 forged fittings manufactured to ASTM A182 (in Class 3000#, 6000#, or 9000#) are specifically engineered for high-pressure small-bore piping from 1/4" NB to 4" NB.',
      },
      {
        q: 'Can I use SS 316L buttweld fittings with ASTM A312 TP316L pipes?',
        a: 'Yes. ASTM A403 WP316L buttweld fittings are chemically and mechanically matched to ASTM A312 TP316L seamless and welded pipes when ordered in the same pipe schedule.',
      },
      {
        q: 'Does Hospira Steel & Alloy supply both buttweld and forged fittings in Vizag?',
        a: 'Yes. Both ASME B16.9 buttweld fittings and ASME B16.11 socket weld/threaded forged fittings are stocked at our Old Gajuwaka facility in Visakhapatnam.',
      },
    ],
    internalLinks: [
      { label: 'Flanges & Fittings', to: '/fittings-flange-fasteners' },
      { label: 'SS Buttweld Fittings', to: '/ss-buttweld-fittings-vizag' },
      { label: 'SS Forged Fittings', to: '/ss-forged-fittings-vizag' },
      { label: 'SS Flanges Vizag', to: '/ss-flanges-suppliers-vizag' },
      { label: 'Contact Old Gajuwaka Desk', to: '/contact' },
    ],
  },
  {
    id: 'stainless-steel-pipe-schedule-chart-weight-guide-vizag',
    title: 'Stainless Steel Pipe Schedule Chart & Weight Calculation Guide (ASME B36.19 / B36.10)',
    seoTitle: 'Stainless Steel Pipe Schedule Chart & Weight Guide | Hospira Steel Vizag',
    metaDescription:
      'Complete ASME B36.19 & B36.10 stainless steel pipe schedule chart (Sch 5S–XXS), OD, wall thickness & kg/m weight formula for Vizag industrial buyers.',
    keywords:
      'Stainless Steel Pipe Supplier in Visakhapatnam, stainless steel pipe schedule chart, stainless steel pipe weight calculation, ASTM A312 stainless steel pipe, SS 304 vs SS 316, steel suppliers in Gajuwaka, pipe suppliers in Atchutapuram',
    date: '29 Dec 2026 · Pipe Schedules & Standards',
    image: '/images/cat-pipes.jpg',
    imageAlt:
      'Stainless steel seamless and ERW pipes stocked at Hospira Steel & Alloy in Old Gajuwaka, Visakhapatnam',
    excerpt:
      'Engineering reference for ASME B36.19M (5S, 10S, 40S, 80S) and B36.10M pipe schedules, wall thicknesses, ASTM A312 TP304/316L weight calculations, and procurement in Visakhapatnam.',
    intro:
      'Selecting the correct pipe schedule is one of the most consequential decisions in industrial piping design. Under-specifying wall thickness risks premature failure under operating pressure and corrosion allowance, while over-specifying inflates material and welding costs. For procurement managers, piping engineers, and contractors across Old Gajuwaka, Parwada, Atchutapuram, and Kakinada, this engineering guide breaks down ASME B36.19M and B36.10M stainless steel pipe schedules, the exact kg/m weight calculation formula, and how to verify genuine ASTM A312 material.',
    sections: [
      {
        heading: 'What Does Pipe Schedule (SCH) Mean in Stainless Steel Piping?',
        paragraphs: [
          'In ASME piping standards, Nominal Pipe Size (NPS, or Nominal Bore NB in inches) defines the approximate internal flow size, while the Schedule number indicates the wall thickness for a fixed Outside Diameter (OD). Keeping the OD constant for a given NPS ensures that pipes of different wall thicknesses remain compatible with standard ASME B16.5 flanges, ASME B16.9 buttweld fittings, and pipe clamps.',
          'Stainless steel pipes follow ASME B36.19M (which uses the "S" suffix: Sch 5S, 10S, 40S, and 80S) and ASME B36.10M (which covers thicker walls such as Sch 40, Sch 80, Sch 160, and XXS). While Sch 40 and 40S share identical wall thicknesses from 1/8" through 10" NPS, they diverge at 12" NPS and larger — an important detail when ordering large-diameter headers from a Stainless Steel Pipe Supplier in Visakhapatnam.',
        ],
      },
      {
        heading: 'Stainless Steel Pipe Schedule Chart (1/2" NB to 8" NB)',
        paragraphs: [
          'The table below lists standard Outside Diameters (mm) and Wall Thicknesses (mm) per ASME B36.19M / B36.10M for the most widely ordered industrial pipe sizes in Visakhapatnam and Andhra Pradesh:',
        ],
        table: {
          headers: ['NPS (NB)', 'OD (mm)', 'Sch 10S (mm)', 'Sch 40S (mm)', 'Sch 80S (mm)', 'Sch 160 (mm)'],
          rows: [
            ['1/2" (DN 15)', '21.3', '2.11', '2.77', '3.73', '4.78'],
            ['3/4" (DN 20)', '26.7', '2.11', '2.87', '3.91', '5.56'],
            ['1" (DN 25)', '33.4', '2.77', '3.38', '4.55', '6.35'],
            ['1-1/2" (DN 40)', '48.3', '2.77', '3.68', '5.08', '7.14'],
            ['2" (DN 50)', '60.3', '2.77', '3.91', '5.54', '8.74'],
            ['3" (DN 80)', '88.9', '3.05', '5.49', '7.62', '11.13'],
            ['4" (DN 100)', '114.3', '3.05', '6.02', '8.56', '13.49'],
            ['6" (DN 150)', '168.3', '3.40', '7.11', '10.97', '18.26'],
            ['8" (DN 200)', '219.1', '3.76', '8.18', '12.70', '23.01'],
          ],
        },
      },
      {
        heading: 'How to Calculate Stainless Steel Pipe Weight (kg/m)',
        paragraphs: [
          'Procurement teams frequently convert meterage into kilograms to verify mill test weights, freight capacity, and project budgets. The theoretical weight of a round stainless steel pipe per meter is calculated using:',
          'Weight (kg/m) = (OD − Wall Thickness) × Wall Thickness × π × Density ÷ 1000',
          'For austenitic grades such as SS 304 and SS 304L, standard density is 7.93 g/cm³ (giving the common engineering factor 0.02491). For molybdenum-bearing SS 316 and SS 316L, density is 7.98 g/cm³ (factor 0.02507). You can also run instant calculations for any NPS size using the interactive Pipe Weight Calculator on the Hospira Steel & Alloy homepage.',
        ],
      },
      {
        heading: 'ASTM A312 Pipes vs ASTM A403 Fittings — Avoiding Common Spec Mistakes',
        paragraphs: [
          'A frequent procurement error is mixing up pipe and fitting standards on Bills of Materials (BOMs). ASTM A312 covers seamless and straight-seam welded austenitic stainless steel pipes (e.g., TP304, TP304L, TP316, TP316L) intended for high-temperature and general corrosive service. By contrast, wrought austenitic stainless steel buttweld fittings (elbows, tees, reducers, caps) are specified under ASTM A403 (grades WP304, WP316L) and manufactured to ASME B16.9 dimensions.',
          'Similarly, remember that low-carbon "L" grades (SS 304L and SS 316L, max 0.03% carbon) are preferred over standard 304/316 whenever heavy welding is involved, as they prevent intergranular carbide precipitation in the heat-affected zone — especially vital in coastal Visakhapatnam chemical and pharmaceutical plants.',
        ],
        bullets: [
          'Sch 5S & 10S: Low-pressure utility lines, chilled water, food & beverage, and structural fabrication.',
          'Sch 40S: Standard process piping across pharma (Parwada), chemical (Atchutapuram), and general industrial lines.',
          'Sch 80S & 160: High-pressure steam, refinery headers, boiler feed lines, and severe corrosion-allowance service.',
        ],
      },
      {
        heading: 'Sourcing Certified ASTM A312 Pipes in Visakhapatnam & Andhra Pradesh',
        paragraphs: [
          'Whether your project requires seamless ASTM A312 TP316L pipes for a coastal marine manifold or Jindal Stainless ERW Sch 40S pipes for a commercial utility line, always verify heat-number stenciling against EN 10204 3.1 Mill Test Certificates (MTC) and Positive Material Identification (PMI) reports.',
          'Established in September 2006 in Old Gajuwaka, Visakhapatnam (0.1 km from NH-16 and 12.5 km from Visakhapatnam Seaport), Hospira Steel & Alloy stocks SS 304, 304L, 316, 316L, 309, 310, and 321 pipes alongside matching ASME B16.5 flanges, B16.9 buttweld fittings, B16.11 forged fittings, industrial valves, and fasteners.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the difference between Sch 40 and Sch 40S in stainless steel pipes?',
        a: 'From 1/8" NB to 10" NB, Sch 40 (ASME B36.10M) and Sch 40S (ASME B36.19M) have identical wall thicknesses. At 12" NB and larger, Sch 40S remains 9.53 mm thick while Sch 40 increases with pipe diameter.',
      },
      {
        q: 'Which schedule is most commonly stocked in Visakhapatnam for SS 304 and SS 316L?',
        a: 'Sch 10S, Sch 40S, and Sch 80S in 1/2" NB to 12" NB are the most commonly stocked schedules at Hospira Steel & Alloy in Old Gajuwaka, Visakhapatnam, with heavier schedules available on order.',
      },
      {
        q: 'Does Hospira Steel & Alloy provide Mill Test Certificates (MTC) for ASTM A312 pipes?',
        a: 'Yes. Every dispatch can be supplied with EN 10204 3.1 Mill Test Certificates and Positive Material Identification (PMI) verification matching the heat numbers stenciled on the pipes.',
      },
    ],
    internalLinks: [
      { label: 'Stainless Steel Pipes', to: '/stainless-steel-pipe' },
      { label: 'SS Pipe Supplier Vizag', to: '/ss-pipe-supplier-in-vizag' },
      { label: 'Flanges & Fittings', to: '/fittings-flange-fasteners' },
      { label: 'Pipe Weight Calculator', to: '/' },
      { label: 'Contact Old Gajuwaka Desk', to: '/contact' },
    ],
  },
  {
    id: 'ss-flanges-asme-b16-5-guide-vizag',
    title: 'ASME B16.5 Stainless Steel Flanges (150# to 2500#) Buying Guide in Visakhapatnam',
    date: '29 Dec 2026 · Stainless Steel Flanges',
    image: '/images/ss-flange.jpg',
    excerpt:
      'Compare Weld Neck, Slip-On, Blind, Socket Weld & RTJ SS 304/316L flanges stocked in Old Gajuwaka, Visakhapatnam with EN 10204 3.1 MTC.',
    content:
      'Selecting the right flange pressure class (Class 150#, 300#, 600# up to 2500#) and facing (RF, FF, RTJ) is critical for refinery, marine, and chemical pipelines across Visakhapatnam, Parwada, and Atchutapuram. At Hospira Steel & Alloy (Old Gajuwaka), we stock ASTM A182 F304, F304L, F316, F316L, and Duplex flanges from 1/2" NB to 60" NB with 100% ultrasonic and PMI verification. Indicative rates start from ₹180 per piece depending on size and schedule.',
  },
  {
    id: 'ss-flange-gasket-selection-vizag',
    title: 'How to Pair SS Flanges with Spiral Wound & PTFE Gaskets for Leak-Free Piping in Vizag',
    date: '29 Dec 2026 · Flanges & Gaskets',
    image: '/images/ss-gasket.jpg',
    excerpt:
      'Prevent flange leaks in high-temperature steam and coastal chemical lines by matching ASME B16.5 flange facings with Spiral Wound, PTFE, or RTJ gaskets.',
    content:
      'Even a precision-machined SS 316L weld-neck flange requires the right gasket compression to seal under thermal cycling. Raised Face (RF) flanges pair best with SS 316 Spiral Wound Graphite or PTFE gaskets for corrosive chemical service in Parwada and Vizag Port, while Ring Type Joint (RTJ) flanges use solid metal ring gaskets for high-pressure 900#–2500# lines. Hospira Steel & Alloy supplies matched flanges, stud bolts (ASTM A193 B8/B8M), and gaskets under one roof.',
  },
  {
    id: 'dairy-fittings-tc-clamps-pharma-vizag',
    title: 'SS 316L Dairy Fittings, Tri-Clamp Ferrules & SMS Unions for Pharma & Dairy Plants in Vizag',
    date: '29 Dec 2026 · Dairy Fittings',
    image: '/images/ss-dairy-fittings.jpg',
    excerpt:
      'Hygienic 3-A Sanitary and DIN 11850 SS 304/316L Tri-Clamp ferrules, sight glasses, and butterfly valves for dairy, food & pharma cleanrooms.',
    content:
      'Dairy, beverage, and pharmaceutical formulation facilities in Jawaharlal Nehru Pharma City (Parwada), Atchutapuram, and coastal Andhra Pradesh rely on crevice-free sanitary connections. Hospira Steel & Alloy stocks mirror-polished SS 304 and SS 316L Tri-Clamp (TC) ferrules, SMS/IDF/DIN unions, sight glasses, spray balls, and sanitary butterfly valves from 1/2" to 6" OD (indicative ₹140–₹3,200/pc) with full material traceability.',
  },
  {
    id: 'ss-wiremesh-grades-mesh-count-vizag',
    title: 'SS 304 vs SS 316 Wiremesh: Choosing the Right Mesh Count & Weave in Visakhapatnam',
    date: '29 Dec 2026 · SS Wiremesh',
    image: '/images/ss-wiremesh.jpg',
    excerpt:
      'Complete guide to 2–400 mesh stainless steel woven wiremesh (plain, twill & Dutch weave) for chemical filtration, sieving, and safety screens.',
    content:
      'From coarse 2-mesh safety guards to ultra-fine 400-mesh chemical and pharma sieves, choosing between SS 304 and molybdenum-alloyed SS 316 wiremesh determines service life in Visakhapatnam’s coastal humidity. Hospira Steel & Alloy supplies woven SS wiremesh in 1000 mm, 1220 mm, and 1500 mm widths (indicative ₹35–₹220/sq.ft) alongside resistance-welded SS weldmesh panels across Gajuwaka and Andhra Pradesh.',
  },
  {
    id: 'ready-stock-jindal-pipes-vizag',
    title: 'Ready Stock: Jindal Stainless Steel Pipes & Tubes in Visakhapatnam',
    date: '5 Dec 2026 · Pipe Dealers in Visakhapatnam',
    image: '/images/blog-pipes.jpg',
    excerpt:
      'Fresh stock of genuine Jindal Stainless seamless, ERW, and welded pipes in grades SS 304, 304L, 316, and 316L at our Gajuwaka facility with MTCs.',
    content:
      'Hospira Steel & Alloy maintains ready stock of genuine Jindal Stainless seamless, ERW, and welded pipes in grades SS 304, SS 304L, SS 316, and SS 316L at our Old Gajuwaka facility. Standard & heavy schedules are available for immediate dispatch with Material Test Certificates (MTC) on request and fast delivery across Gajuwaka, Parwada, Atchutapuram, and Visakhapatnam.',
  },
  {
    id: 'top-quality-ss-pipes-sheets-fittings-vizag',
    title: 'Top-Quality Stainless Steel Pipes, Sheets, Plates, Fittings & Valves in Vizag',
    date: '10 Oct 2026 · Industrial Supply',
    image: '/images/blog-products.png',
    excerpt:
      'Complete ASTM, ASME, and DIN stainless steel portfolio in SS 304, 304L, 316, 316L, 321 & 904L — wholesale pricing as authorized Jindal Stainless dealers.',
    content:
      'As trusted suppliers, dealers & distributors in Visakhapatnam & Gajuwaka, we supply seamless & welded SS pipes & tubes, HR & CR sheets & plates, industrial pipe fittings (elbows, tees, reducers, stub ends, couplings), flanges (slip-on, blind, weld-neck), fasteners, and industrial valves (gate, globe, ball, check, butterfly) with 100% original MTCs and cut-to-size custom solutions.',
  },
  {
    id: 'jindal-sheets-coils-pipes-vizag',
    title: 'Jindal Stainless Steel Sheets, Coils & Pipes Supplier in Vizag (Since 2006)',
    date: '25 Aug 2026 · Jindal Steel',
    image: '/images/jindal-vizag.jpg',
    excerpt:
      'Serving Gajuwaka, Parwada, Atchutapuram, Vizianagaram, Srikakulam, Kakinada, Rajahmundry, and Vijayawada with HR/CR coils, plates, and pipes.',
    content:
      'Since 2006 — Strength, Quality, Trust. Hospira Steel & Alloy supplies Jindal Stainless sheets, HR & CR coils, plates, seamless & ERW pipes, round bars, angles, flanges, fittings, valves, and wire mesh across coastal Andhra Pradesh from our NH-5, Old Gajuwaka, Visakhapatnam stockyard.',
  },
  {
    id: 'ss-304-vs-316l-coastal-vizag',
    title: 'SS 304 vs SS 316L: Choosing the Right Grade for Coastal & Marine Plants in Vizag',
    date: '8 Aug 2026 · Metallurgy Guide',
    image: '/images/cat-pipes.jpg',
    excerpt:
      'High salinity around Visakhapatnam ports and chemical corridors accelerates chloride pitting. Learn why molybdenum-alloyed SS 316L outperforms 304 in marine pipelines.',
    content:
      'Coastal Visakhapatnam facilities — spanning shipyards, desalination units, and petrochemical terminals — expose stainless steel piping to continuous chloride-rich humidity. While SS 304 (18% Cr, 8% Ni) excels in architectural, food, and inland structural service, SS 316L adds 2–3% molybdenum and low carbon (<0.03%) to resist crevice corrosion and weld sensitization. For severe seawater cooling or offshore manifolds, Hospira Steel & Alloy stocks Duplex UNS S32205 and Super Duplex S32750 with full EN 10204 3.1 MTC and 100% PMI traceability.',
  },
  {
    id: 'top-ss-sheet-suppliers-vizag',
    title: 'Top SS Sheet Suppliers in Visakhapatnam | SS 304 & 316 Finishes Guide',
    date: '8 Aug 2026 · Sheets & Plates',
    image: '/images/ss-sheet.jpg',
    excerpt:
      'Comparing 0.3mm–6mm SS 304/316/316L sheets across No. 1, 2B, BA, No. 4, hairline, brushed, and mirror finishes for pharma, food, and architectural use.',
    content:
      'Selecting the right stainless steel sheet finish is critical for both corrosion resistance and hygiene. 2B cold-rolled mill finish is standard for process vessels and industrial fabrication, BA (Bright Annealed) and 8K Mirror serve architectural and PVD decorative dividers, while No. 4 Hairline is preferred for cleanrooms, elevators, and commercial kitchens.',
  },
  {
    id: 'en-10204-pmi-quality-assurance',
    title: 'Why 100% PMI Testing & EN 10204 3.1/3.2 MTCs Matter in Critical EPC Procurement',
    date: 'Quality Assurance · Compliance',
    image: '/images/cat-fittings.jpg',
    excerpt:
      'How NABL ISO-17025 chemical verification, ultrasonic testing, and mill heat-number stamping prevent alloy mix-ups on BHEL, defense, and pharma sites.',
    content:
      'Grade mix-ups between SS 304 and SS 316 or carbon-alloy substitutions can cause catastrophic failure in power plants and pharmaceutical cleanrooms. At Hospira Steel & Alloy, every pipe, flange, forged fitting, and sanitary ASME BPE tube undergoes Positive Material Identification (PMI) via XRF spectroscopy and maps directly to heat-numbered EN 10204 3.1 or 3.2 Mill Test Certificates.',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Raghavendra Rao',
    company: 'EPC Piping Contractor · Visakhapatnam',
    quote:
      'Consistently reliable stock of Jindal SS 316L seamless pipes and ASME B16.5 flanges in Old Gajuwaka. Every batch arrives on schedule with stamped EN 10204 3.1 MTCs and zero PMI discrepancies.',
  },
  {
    id: 2,
    name: 'Suresh Nair',
    company: 'Marine & Shipyard Maintenance · Vizag Port',
    quote:
      'For urgent seawater line replacements near Visakhapatnam Port, Hospira Steel & Alloy delivered Duplex S32205 pipes, butt-weld elbows, and forged valves within 24 hours.',
  },
  {
    id: 3,
    name: 'Dr. Kavitha Reddy',
    company: 'Pharma Formulation Facility · Jawaharlal Nehru Pharma City',
    quote:
      'Their ASME BPE SF4 electropolished tubing and sanitary fittings met our validation audit cleanly with full ferrite and Ra surface roughness reports.',
  },
  {
    id: 4,
    name: 'Arvind Deshmukh',
    company: 'Infrastructure & Facade Engineering · Vijayawada',
    quote:
      'Precision +/- 0.05 mm sheared 304 sheets and PVD gold architectural railing profiles made our commercial project execution seamless across coastal Andhra Pradesh.',
  },
];

export const TRUSTED_GIANTS = [
  'Tata Steel',
  'L&T Build',
  'Reliance',
  'Godrej',
  'BHEL',
  'Jindal Steel',
  'SAIL',
  'Hindalco',
];

export const MILL_PARTNERS = [
  'Jindal Stainless (JSL)',
  'Ratnamani Metals',
  'APEX Alloys',
  'RINKU Steel',
  'ADDBSTEEL',
  'Maharashtra Seamless',
  'Neutech Pipe Fittings',
  'Venus Pipes',
  'Suraj Limited',
  'MBM Tubes',
  'SAIL',
];

export const BRANCHES = [
  {
    zone: 'Andhra Pradesh',
    name: 'Hospira Steel & Alloy — Head Office (Vizag)',
    role: 'Primary Stockyard, Shearing Core & Port Dispatch',
    city: '8-6-45, Opp. Westside Showroom, Panthulugarimeda, NH-5, Old Gajuwaka, Visakhapatnam - 530026',
    highlight: '0.1 km from NH-16 · 12.5 km from Vizag Seaport',
  },
  {
    zone: 'Andhra Pradesh',
    name: 'Hospira Steel & Alloy — Old Gajuwaka Branch',
    role: 'Retail, Architectural PVD & Express Counter',
    city: '7-13-31, Opp. Varun Bajaj, Old Gajuwaka, Visakhapatnam',
    highlight: 'Same-day local pickup & cut-to-length service',
  },
  {
    zone: 'Andhra Pradesh',
    name: 'Andhra Pradesh Distribution Hub (Vijayawada)',
    role: 'Regional Logistics Node (16.5062° N)',
    city: 'Serving Vijayawada, Guntur, Rajahmundry, Nellore & Tirupati',
    highlight: '48-hour coastal & Rayalaseema fleet dispatch',
  },
  {
    zone: 'West',
    name: 'Apex Brass Alloy Pvt Ltd',
    role: 'Manufacturer · Western India Hub',
    city: 'Mumbai, Maharashtra',
    highlight: 'Precision brass, nickel & stainless machined alloys',
  },
  {
    zone: 'West',
    name: 'Apollo Steel and Alloy',
    role: 'Western Distribution Center',
    city: 'Mumbai, Maharashtra',
    highlight: 'Heavy plate, coil & seamless pipe buffer depot',
  },
  {
    zone: 'West',
    name: 'Rinku Steel Corporation',
    role: 'Manufacturer · Northwest Manufacturing Facility',
    city: 'Sanchore, Rajasthan',
    highlight: 'Stainless pipe & tube manufacturing partner',
  },
  {
    zone: 'West',
    name: 'Neutech Pipe Fittings LLP',
    role: 'Western Logistics Center',
    city: 'Ahmedabad, Gujarat',
    highlight: 'Buttweld, forged fittings & flange manufacturing unit',
  },
  {
    zone: 'North',
    name: 'Reliance Steel House',
    role: 'Northern Industrial Repair & Supply',
    city: 'Baddi, Himachal Pradesh',
    highlight: 'Pharmaceutical & sanitary BPE tubing hub',
  },
  {
    zone: 'North',
    name: 'Raghukul Steel House',
    role: 'Northern Zone Supply',
    city: 'Haridwar, Uttarakhand',
    highlight: 'Industrial & FMCG piping stockist outpost',
  },
  {
    zone: 'Central',
    name: 'Aditya Industries',
    role: 'Central India Hub',
    city: 'Pithampur, Madhya Pradesh',
    highlight: 'Automotive & structural engineering alloy supply',
  },
  {
    zone: 'Central',
    name: 'Rajat Group Industries',
    role: 'Central-East Coil & Sheet Depot',
    city: 'Raipur, Chhattisgarh',
    highlight: 'Slit coils, HR/CR plates & boiler piping depot',
  },
  {
    zone: 'East',
    name: 'Reliance Steel Corporation',
    role: 'Eastern & Northeast Coupling Depot',
    city: 'Guwahati, Assam',
    highlight: 'Refinery, tea & hydropower pipeline support',
  },
];

export const CERTIFICATIONS = [
  {
    code: 'ISO 9001:2015',
    title: 'Quality Management System',
    detail:
      'End-to-end procurement, warehousing, shearing, and dispatch traceability governed by ISO 9001:2015 & BS EN ISO 9001 standards.',
  },
  {
    code: 'EN 10204 3.1 / 3.2',
    title: 'Complete Mill Test Certificates',
    detail:
      'Every pipe, plate, flange, and valve ships with heat-number traceable chemical and mechanical test certificates.',
  },
  {
    code: '100% PMI TESTED',
    title: 'Positive Material Identification',
    detail:
      'Portable XRF alloy analyzers verify exact Cr, Ni, Mo, and Ti composition prior to warehouse release.',
  },
  {
    code: 'NABL ISO-17025',
    title: 'Accredited In-House & Third-Party Labs',
    detail:
      'Intergranular corrosion (IGC), tensile, hardness, hydrostatic, and ultrasonic verification certified to NABL ISO-17025.',
  },
  {
    code: 'BHEL & GOVT APPROVED',
    title: 'PSU, Defense & Aerospace Depot',
    detail:
      'Accredited supplier to BHEL, shipyards, thermal power stations, public sector undertakings, and defense fabricators.',
  },
  {
    code: 'TUV · NACE · 3-A · RoHS',
    title: 'Sector-Specific Compliance',
    detail:
      'TUV / NABCB / UKAS third-party inspection support, NACE MR0175 sour-service forged fittings, 3-A Sanitary BPE, and RoHS wires.',
  },
];
