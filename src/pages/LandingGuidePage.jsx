import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/hospiraData';
import GoogleMapSection from '../components/GoogleMapSection';

export const LANDING_CONFIGS = {
  'stainless-steel-pipe': {
    breadcrumb: 'Stainless Steel Pipe',
    title: 'Stainless Steel Pipe Suppliers in Visakhapatnam',
    seoTitle: 'Stainless Steel Pipe Suppliers in Visakhapatnam | SS 304 & 316 Pipes | Hospira Steel & Alloy',
    seoDesc:
      'Authorized Jindal Stainless pipe dealer in Old Gajuwaka, Visakhapatnam. Ready stock of Seamless & ERW SS 304, 304L, 316, 316L, 309, 310 & 321 pipes with MTC.',
    seoKeywords:
      'stainless steel pipe dealers in visakhapatnam, ss 304 pipe vizag, ss 316 pipe visakhapatnam, seamless ss pipe vizag, erw ss pipe dealers gajuwaka',
    subtitle:
      'Authorized Jindal Stainless (JSL) dealer stocking Seamless, ERW, Welded & Decorative SS Pipes in SS 304, 304L, 316, 316L, 309, 310 & 321.',
    image: '/images/jindal-pipes.jpg',
    highlights: [
      'Grades: SS 304, 304L, 316, 316L, 309/309S, 310/310S, 321/321H & Duplex',
      'Sizes: 1/2" NB to 24" NB (Seamless & ERW up to 48" NB)',
      'Schedules: SCH 5S, 10S, 40S, 60, 80S, 160, STD, XS, XXS | Class A, B, C',
      'Standards: ASTM A312 / A213 / A249 / A358 / IS 13734',
      'Documentation: EN 10204 3.1 / 3.2 Mill Test Certificates & 100% PMI Tested',
      'Also available: Mild Steel (MS), Galvanized Iron (GI) & Carbon Steel (CS) Pipes',
    ],
    body: [
      'Hospira Steel & Alloy is a premier dealer and stockist of stainless steel pipes in Old Gajuwaka, Visakhapatnam since September 2006. We maintain ready stock of Jindal Stainless seamless, ERW, square, round, rectangular, and electropolished pipes for industrial, chemical, marine, pharma, and structural applications.',
      'Custom cut-to-length sizing, threading, bevelling, and same-day dispatch are available across Gajuwaka, Parwada, Atchutapuram, Vizag Port, and Andhra Pradesh.',
    ],
    relatedFilter: 'Pipes',
  },
  'ss-pipe-supplier-in-vizag': {
    breadcrumb: 'SS Pipe Supplier in Vizag',
    title: 'Leading SS Pipe Supplier in Vizag & Andhra Pradesh',
    seoTitle: 'SS Pipe Supplier in Vizag & Andhra Pradesh | Hospira Steel & Alloy',
    seoDesc:
      'Trusted SS 304 & 316 pipe supplier in Visakhapatnam serving Gajuwaka, Parwada, Atchutapuram, Kakinada, Vijayawada & pan-India since 2006.',
    seoKeywords:
      'ss pipe supplier in vizag, ss 304 316 pipe suppliers visakhapatnam, stainless steel supplier parwada atchutapuram, vizag steel dealers',
    subtitle:
      'Serving Gajuwaka, Parwada, Atchutapuram, Vizianagaram, Srikakulam, Kakinada, Rajahmundry, Vijayawada, Nellore & pan-India since 2006.',
    image: '/images/cat-pipes.jpg',
    highlights: [
      'Head Office: 8-6-45, Opp. Westside Showroom, NH-5, Old Gajuwaka, Visakhapatnam',
      'NH-16 Highway Access (0.1 km) & Visakhapatnam Seaport (12.5 km)',
      'Ready stock of SS 304, 304L, 316, 316L, 310 & 321 pipes, tubes & hollow sections',
      'Wholesale pricing for EPC contractors, pharma plants, shipyards & fabricators',
      '24-hour dispatch across Andhra Pradesh, Telangana, Odisha & Chhattisgarh',
      'Full EN 10204 3.1 MTC, NABL ISO-17025 lab & third-party inspection support',
    ],
    body: [
      'Looking for reliable SS 304 and SS 316 pipe suppliers in Visakhapatnam? Hospira Steel & Alloy delivers certified stainless steel piping backed by two decades of metallurgical expertise and direct mill allocations from Jindal Stainless, Ratnamani, and Maharashtra Seamless.',
      'Whether you require small maintenance quantities or bulk project tonnage, our Old Gajuwaka procurement desk provides transparent quotations and rapid fleet logistics.',
    ],
    relatedFilter: 'Jindal Pipes & Tubes',
  },
  'jindal-pipes-and-tubes-vizag': {
    breadcrumb: 'Jindal Pipes & Tubes',
    title: 'Jindal Stainless Pipes & Tubes Dealer in Visakhapatnam',
    seoTitle: 'Jindal Stainless Pipes & Tubes Dealer in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'Authorized Jindal Stainless (JSL) pipes and tubes stockist in Old Gajuwaka, Visakhapatnam. Ready stock of SS 304, 304L, 316 & 316L seamless & ERW pipes.',
    seoKeywords:
      'jindal stainless steel pipe dealers vizag, jindal ss pipe visakhapatnam, jsl stainless steel pipes tubes gajuwaka, jindal ss 304 316 pipes',
    subtitle:
      'Genuine Jindal Stainless (JSL) seamless, ERW, industrial & decorative stainless steel pipes and tubes with original Mill Test Certificates.',
    image: '/images/jindal-pipes.jpg',
    highlights: [
      'Authorized stockist for Jindal Stainless (JSL) in Visakhapatnam',
      'Grades: SS 304, 304L, 316, 316L, 309, 310, 321 & 202',
      'Seamless, ERW, Round, Square & Rectangular Hollow Sections',
      'Sizes: 1/2" NB to 24" NB across Sch 10, 40, 80, 160 & XXS',
      'Original Jindal MTCs & 100% Positive Material Identification (PMI)',
      'Fast dispatch to Gajuwaka, Parwada, Atchutapuram, Kakinada & Vijayawada',
    ],
    body: [
      'Hospira Steel & Alloy is an authorized dealer of Jindal Stainless pipes and tubes in Visakhapatnam. Every lot is sourced with full traceability and heat-number verification.',
      'Contact our Old Gajuwaka stockyard for today’s Jindal SS 304 and SS 316 pipe price per kg and immediate availability.',
    ],
    relatedFilter: 'Jindal Pipes & Tubes',
  },
  'sheet-plate': {
    breadcrumb: 'Sheets, Plates & Coils',
    title: 'Stainless Steel Sheets, Plates & Coils in Visakhapatnam',
    seoTitle: 'Stainless Steel Sheets, Plates & Coils in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'SS 304 & 316 sheets, HR plates, slit coils, 2B, BA, No.4 Hairline, 8K Mirror & PVD finishes in Visakhapatnam.',
    seoKeywords:
      'ss sheet suppliers in vizag, ss 304 316 plate suppliers visakhapatnam, stainless steel sheet dealers gajuwaka, ss pvd sheet vizag',
    subtitle:
      'Cold Rolled 2B, Bright Annealed (BA), No.4 Hairline, 8K Mirror, PVD Gold/Rose Gold Sheets, HR Plates & Slit Coils.',
    image: '/images/ss-sheet.jpg',
    highlights: [
      'Grades: SS 304, 304L, 316, 316L, 309S, 310S, 321, 410, 430 & Duplex S32205',
      'Thickness: Sheets (0.3 mm – 6 mm) | Heavy Plates (6 mm – 75 mm)',
      'Standard Sizes: 1000 × 2000 mm, 1250 × 2500 mm, 1500 × 3000 mm & Custom Coils',
      'Finishes: 2B, No. 1 HRAP, BA, No. 4 Brushed, Hairline, 8K Mirror & PVD Profiles',
      'Precision +/- 0.05 mm laser-aligned shearing & slitting (150,000+ MT capacity)',
      'Also stocked: SS Perforated Sheets, SS Patti (Flat Bars), MS & GI Sheets',
    ],
    body: [
      'As trusted SS sheet suppliers in Vizag and SS 304/316 plate dealers in Visakhapatnam, Hospira Steel & Alloy stocks Jindal Stainless sheets, plates, and coils for chemical vessels, pharmaceutical cleanrooms, food processing equipment, and architectural glass railing / PVD partition work.',
      'Custom cut-to-size shearing and protective PVC film lamination are available for immediate dispatch.',
    ],
    relatedFilter: 'Sheets',
  },
  'ss-coils-suppliers-vizag': {
    breadcrumb: 'Stainless Steel Coils',
    title: 'Stainless Steel Coils & Slit Strips Supplier in Visakhapatnam',
    seoTitle: 'Stainless Steel Coils & Slit Strips Supplier in Vizag | Hospira Steel & Alloy',
    seoDesc:
      'HR & CR stainless steel coils, slit strips & foils in SS 304, 304L, 316, 316L, 202 & 430 with +/- 0.05 mm precision slitting in Visakhapatnam.',
    seoKeywords:
      'ss coils supplier visakhapatnam, stainless steel coil dealers vizag, slit stainless steel strips gajuwaka, jindal ss coil vizag',
    subtitle:
      'Hot-rolled & cold-rolled stainless steel coils in 2B, BA, No.4 Hairline & No.1 HRAP finishes with custom slitting.',
    image: '/images/ss-coil.jpg',
    highlights: [
      'Grades: SS 304, 304L, 316, 316L, 202, 430 & 310S',
      'Thickness: 0.3 mm to 12.0 mm | Widths: 1000 mm to 1500 mm & Custom Slit',
      '150,000+ MT annual shearing and slitting capacity (+/- 0.05 mm tolerance)',
      'Ideal for pipe mills, kitchenware, industrial tanks & automotive trim',
      'EN 10204 3.1 Mill Test Certificates & protective PVC interleaving',
    ],
    body: [
      'Hospira Steel & Alloy supplies mill-origin Jindal Stainless HR and CR coils across Visakhapatnam and coastal Andhra Pradesh with custom slit widths and cut-to-length sheet conversion.',
    ],
    relatedFilter: 'Coils',
  },
  'fittings-flange-fasteners': {
    breadcrumb: 'Flanges, Fittings & Fasteners',
    title: 'SS Flanges, Pipe Fittings, Valves & Fasteners in Vizag',
    seoTitle: 'SS Flanges, Pipe Fittings, Valves & Fasteners in Vizag | Hospira Steel & Alloy',
    seoDesc:
      'ASME B16.5 flanges, B16.9 buttweld & B16.11 forged fittings, nipples, valves & SS 304/316 fasteners in Visakhapatnam.',
    seoKeywords:
      'ss pipe fittings in vizag, ss flange suppliers in visakhapatnam, ss valve dealers vizag, stainless steel fasteners visakhapatnam',
    subtitle:
      'Complete range of ASME B16.5 Flanges, B16.9 Buttweld & B16.11 Forged Fittings, Nipples, Industrial Valves & SS 304/316 Fasteners.',
    image: '/images/ss-forged-fittings.jpg',
    highlights: [
      'Flanges: Weld Neck, Slip-On, Blind, Socket Weld, Threaded & RTJ (Class 150# – 2500#)',
      'Buttweld Fittings: 45°/90° Elbows, Tees, Reducers, Stub Ends & Caps (1/2" – 48" NB)',
      'Forged Fittings: Socket Weld & NPT/BSP Screwed Elbows, Unions, Couplings & Olets',
      'Nipples & Sockets: Barrel, Hex, TOE/TBE Nipples, Plugs & Bushes (ASTM A733)',
      'Valves: Ball, Gate, Globe, Butterfly, Check/NRV, Needle & Dairy Valves',
      'Fasteners: Hex Bolts, Stud Bolts, Nuts, Washers, Anchors & Threaded Rods',
    ],
    body: [
      'Hospira Steel & Alloy supplies precision-machined stainless steel flanges, fittings, valves, and fasteners across Visakhapatnam, Gajuwaka, Parwada, and Atchutapuram industrial corridors.',
      'All high-pressure forged fittings, flanges, and valves conform to ASME, ASTM, DIN, and NACE MR0175 standards with Material Test Certificates.',
    ],
    relatedFilter: 'Flanges',
  },
  'ss-flanges-suppliers-vizag': {
    breadcrumb: 'Stainless Steel Flanges',
    title: 'Stainless Steel Flanges Supplier in Visakhapatnam',
    seoTitle: 'Stainless Steel Flanges Supplier in Visakhapatnam | ASME B16.5 | Hospira Steel',
    seoDesc:
      'Buy SS 304 & 316 Weld Neck, Slip-On, Blind, Socket Weld & RTJ Flanges (Class 150# to 2500#) in Visakhapatnam from Hospira Steel & Alloy.',
    seoKeywords:
      'ss flange suppliers in visakhapatnam, stainless steel flanges vizag, weld neck flange 316l gajuwaka, slip on flange dealers vizag',
    subtitle:
      'ASME B16.5 / B16.47 / EN 1092-1 Stainless Steel Flanges in Class 150# to 2500# from 1/2" NB to 60" NB.',
    image: '/images/ss-flange.jpg',
    highlights: [
      'Types: Weld Neck, Slip-On, Blind, Socket Weld, Lap Joint, Spectacle & RTJ',
      'Grades: ASTM A182 F304/304L, F316/316L, F321, F51 Duplex & A105',
      'Pressure Classes: 150#, 300#, 600#, 900#, 1500#, 2500# | Table D, E, F, H',
      'Facing: Raised Face (RF), Flat Face (FF) & Ring Type Joint (RTJ)',
      '100% Ultrasonic, Die Penetrant & EN 10204 3.1 MTC Certified',
    ],
    body: [
      'Our Old Gajuwaka stockyard stocks forged stainless steel flanges ready for refinery, shipyard, pharma, and water-treatment pipeline projects across Visakhapatnam.',
    ],
    relatedFilter: 'Flanges',
  },
  'ss-buttweld-fittings-vizag': {
    breadcrumb: 'Buttweld Fittings',
    title: 'SS Buttweld Pipe Fittings Supplier in Visakhapatnam',
    seoTitle: 'SS Buttweld Pipe Fittings Supplier in Visakhapatnam | ASME B16.9 | Hospira Steel',
    seoDesc:
      'Seamless & welded SS 304/316L Elbows (45°/90°), Tees, Reducers, Stub Ends & End Caps per ASME B16.9 in Visakhapatnam.',
    seoKeywords:
      'ss buttweld fittings vizag, stainless steel elbow tee reducer visakhapatnam, asme b16.9 fittings gajuwaka',
    subtitle:
      'Seamless & welded 90°/45° elbows, equal & reducing tees, concentric/eccentric reducers, stub ends & caps.',
    image: '/images/ss-buttweld-fittings.jpg',
    highlights: [
      'Standards: ASME B16.9 / B16.28, MSS SP-43, ASTM A403',
      'Grades: WP304 / 304L, WP316 / 316L, WP321, WP347 & Carbon Steel WPB',
      'Sizes: 1/2" NB to 48" NB across Sch 5S, 10S, 40S, 80S, 160 & XXS',
      '100% Radiography (X-Ray) on welded seams & PMI verified',
    ],
    body: [
      'Hospira Steel & Alloy supplies heavy-duty buttweld stainless steel fittings for high-temperature and corrosive process piping in Visakhapatnam, Parwada, and Atchutapuram.',
    ],
    relatedFilter: 'Buttweld Fittings',
  },
  'ss-forged-fittings-vizag': {
    breadcrumb: 'Forged Fittings',
    title: 'SS Forged & Screwed Fittings Supplier in Visakhapatnam',
    seoTitle: 'SS Forged & Screwed Fittings Supplier in Vizag | ASME B16.11 | Hospira Steel',
    seoDesc:
      'Class 3000#, 6000# & 9000# Socket Weld & NPT/BSP Threaded SS Forged Fittings, Unions, Couplings & Olets in Visakhapatnam.',
    seoKeywords:
      'ss forged fittings visakhapatnam, socket weld fittings vizag, threaded ss fittings 3000# 6000# gajuwaka',
    subtitle:
      'High-pressure ASME B16.11 socket weld & threaded elbows, tees, unions, couplings, plugs & branch olets.',
    image: '/images/ss-forged-fittings.jpg',
    highlights: [
      'Standards: ASME B16.11, BS 3799, MSS SP-97, NACE MR0175',
      'Pressure Ratings: Class 3000#, 6000#, 9000# | 1/4" NB to 4" NB',
      'Grades: ASTM A182 F304/304L, F316/316L, F321, F11/F22 & Duplex',
      'Includes Weldolet, Sockolet, Threadolet & Latrolet branch connections',
    ],
    body: [
      'Precision-forged high-pressure fittings stocked in Visakhapatnam for instrumentation, hydraulic, steam, and petrochemical manifolds.',
    ],
    relatedFilter: 'Threaded Forged Fittings',
  },
  'ss-nipples-sockets-caps-vizag': {
    breadcrumb: 'Nipples, Sockets & Caps',
    title: 'SS Nipples, Sockets, Couplings & End Caps in Visakhapatnam',
    seoTitle: 'SS Nipples, Sockets & Caps Supplier in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'SS 304 & 316 Barrel Nipples, Hex Nipples, TOE/TBE Nipples, Full/Half Couplings, Sockets & Caps (NPT/BSP) in Visakhapatnam.',
    seoKeywords:
      'ss nipple suppliers visakhapatnam, ss socket coupling vizag, stainless steel hex nipple cap gajuwaka',
    subtitle:
      'Precision barrel, hex, reducing hex, close, TOE & TBE nipples, full/half sockets & threaded caps.',
    image: '/images/ss-nipple-socket.jpg',
    highlights: [
      'Standards: ASTM A733, ASME B1.20.1, RoHS Compliant',
      'Sizes: 1/8" to 4" NPT / BSP | Lengths: 1" to 12"',
      'Schedules: Sch 10S, Sch 40S, Sch 80S & XXS',
      'Thread gauge inspected & hydrostatic leak checked',
    ],
    body: [
      'Ready inventory of stainless steel nipples, sockets, bushes, and caps in SS 304 and SS 316 for quick plant maintenance and piping assembly in Vizag.',
    ],
    relatedFilter: 'Nipples',
  },
  'ss-valves-suppliers-vizag': {
    breadcrumb: 'Industrial Valves',
    title: 'Stainless Steel Industrial Valves Supplier in Visakhapatnam',
    seoTitle: 'Stainless Steel Industrial Valves Supplier in Vizag | Hospira Steel & Alloy',
    seoDesc:
      'SS 304 & 316 Ball, Gate, Globe, Check (NRV), Butterfly, Knife Gate, Diaphragm Valves, Steam Traps & Y-Strainers in Visakhapatnam.',
    seoKeywords:
      'ss valve suppliers in visakhapatnam, stainless steel ball valve vizag, gate globe butterfly valve gajuwaka',
    subtitle:
      'API 609, BS 5352 & ASME B16.34 Ball, Gate, Globe, Check, Butterfly, Knife Gate Valves & Y-Strainers.',
    image: '/images/ss-valve.jpg',
    highlights: [
      'Types: 1PC/2PC/3PC Ball, Gate, Globe, Check (NRV), Butterfly & Diaphragm Valves',
      'Grades: CF8 (SS 304), CF8M (SS 316), ASTM A105 & Cast Carbon Steel',
      'Sizes: 8 mm to 600 mm (Butterfly Valves up to 1200 mm) | 150# to 1500#',
      'API 598 Seat & Shell Hydrostatic Pressure Tested',
    ],
    body: [
      'Hospira Steel & Alloy supplies reliable industrial flow-control valves and strainers to chemical, pharma, marine, and power facilities across Visakhapatnam.',
    ],
    relatedFilter: 'Valves',
  },
  'ss-wiremesh-suppliers-vizag': {
    breadcrumb: 'SS Wiremesh',
    title: 'Stainless Steel Wiremesh Supplier in Visakhapatnam',
    seoTitle: 'SS Wiremesh Supplier in Visakhapatnam | SS 304 & 316 Mesh | Hospira Steel',
    seoDesc:
      'Woven SS 304 & 316 wire mesh rolls (2 to 400 Mesh) for industrial filtration, sieving, mosquito & safety screening in Visakhapatnam.',
    seoKeywords:
      'ss wiremesh visakhapatnam, stainless steel wire mesh vizag, ss 304 316 filter mesh gajuwaka',
    subtitle:
      'Woven SS 304, 316 & 316L wire mesh from 2 Mesh to 400 Mesh in plain, twill & Dutch weave.',
    image: '/images/ss-wiremesh.jpg',
    highlights: [
      'Grades: SS 304, 304L, 316, 316L & 310',
      'Mesh Range: 2 Mesh to 400 Mesh | Wire Dia: 0.025 mm to 2.5 mm',
      'Widths: 1000 mm, 1220 mm, 1500 mm & Custom Cut Rolls',
      'Ideal for chemical filtration, food sieving, mosquito & safety screens',
    ],
    body: [
      'We stock fine and heavy-duty stainless steel woven wiremesh in Visakhapatnam for pharma, chemical, mining, and architectural applications.',
    ],
    relatedFilter: 'Wiremesh',
  },
  'ss-weldmesh-suppliers-vizag': {
    breadcrumb: 'SS Weldmesh',
    title: 'Stainless Steel Weldmesh Supplier in Visakhapatnam',
    seoTitle: 'SS Weldmesh Supplier in Visakhapatnam | Welded Wire Mesh | Hospira Steel',
    seoDesc:
      'Resistance-welded SS 304 & 316 weldmesh panels and rolls (1/4" to 4" opening) for machine guards, partitions & reinforcement in Visakhapatnam.',
    seoKeywords:
      'ss weldmesh visakhapatnam, stainless steel welded mesh vizag, ss weld mesh panels gajuwaka',
    subtitle:
      'Precision resistance-welded SS 304 & 316 wire mesh panels and rolls for structural, safety & industrial use.',
    image: '/images/ss-weldmesh.jpg',
    highlights: [
      'Grades: SS 304, 304L, 316 & 316L',
      'Opening Sizes: 1/4" × 1/4" up to 4" × 4" (6 mm – 100 mm)',
      'Wire Gauge: SWG 6 to SWG 20 (0.9 mm – 5.0 mm)',
      'Available in flat panels and rolls with high weld shear strength',
    ],
    body: [
      'Hospira Steel & Alloy supplies corrosion-resistant SS weldmesh in Old Gajuwaka for machine guarding, fencing, enclosures, and coastal infrastructure.',
    ],
    relatedFilter: 'Weldmesh',
  },
  'ss-perforated-sheet-vizag': {
    breadcrumb: 'SS Perforated Sheet',
    title: 'SS Perforated Sheet Supplier in Visakhapatnam',
    seoTitle: 'SS Perforated Sheet Supplier in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'CNC-punched SS 304, 316 & 430 perforated sheets with round, square & slotted holes in Visakhapatnam.',
    seoKeywords:
      'ss perforated sheet visakhapatnam, stainless steel perforated sheet vizag, perforated metal sheet gajuwaka',
    subtitle:
      'CNC-punched stainless steel perforated sheets with round, square & slotted holes in 0.5 mm to 6 mm thickness.',
    image: '/images/ss-perforated-sheet.jpg',
    highlights: [
      'Grades: SS 304, 304L, 316, 316L & 430',
      'Thickness: 0.5 mm to 6.0 mm | Hole Patterns: Round, Square & Slotted',
      'Standard Sizes: 1000 × 2000 mm, 1250 × 2500 mm, 1500 × 3000 mm',
      'Finishes: 2B, No.4 Hairline, BA & Pickled',
    ],
    body: [
      'Stocked for filtration screens, acoustic panels, ventilation louvers, sugar/rice mills, and architectural facades across Visakhapatnam.',
    ],
    relatedFilter: 'Perforated Sheet',
  },
  'ss-patti-flat-bar-vizag': {
    breadcrumb: 'SS Patti (Flat Bar)',
    title: 'SS Patti (Flat Bar & Strips) Supplier in Visakhapatnam',
    seoTitle: 'SS Patti Flat Bar & Strips Supplier in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'SS 304, 316 & 202 patti (flat bars & slit strips) from 12 mm to 150 mm width in Visakhapatnam.',
    seoKeywords:
      'ss patti visakhapatnam, stainless steel flat bar vizag, ss strips dealers gajuwaka',
    subtitle:
      'Slit-edge & hot-rolled stainless steel patti (flat bars & strips) in SS 304, 316, 310 & 202.',
    image: '/images/ss-patti.jpg',
    highlights: [
      'Grades: SS 304, 304L, 316, 316L, 310 & 202',
      'Width: 12 mm to 150 mm | Thickness: 2 mm to 25 mm',
      'Lengths: 3m – 6m standard & custom cut-to-length',
      'Ideal for fabrication, brackets, earthing strips & architectural trim',
    ],
    body: [
      'Ready stock of stainless steel patti and flat bars in Old Gajuwaka for structural fabricators, electrical earthing, and railing contractors.',
    ],
    relatedFilter: 'Patti',
  },
  'ss-rod-round-square-bar-vizag': {
    breadcrumb: 'SS Rod (Round & Square)',
    title: 'SS Rod (Round, Square & Hex Bars) Supplier in Visakhapatnam',
    seoTitle: 'SS Rod Round & Square Bar Supplier in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'Bright drawn & hot-rolled SS 304, 316, 310 & 321 round rods, square bars & hex bars (6 mm – 250 mm) in Visakhapatnam.',
    seoKeywords:
      'ss rod suppliers visakhapatnam, ss round bar vizag, ss square rod gajuwaka, stainless steel bright bar vizag',
    subtitle:
      'Cold-drawn bright bars, hot-rolled round rods, square rods & hex bars from 6 mm to 250 mm diameter.',
    image: '/images/ss-rod.jpg',
    highlights: [
      'Standards: ASTM A276, ASTM A479, EN 10088-3',
      'Grades: SS 304, 304L, 316, 316L, 309, 310, 321 & 17-4 PH',
      'Profiles: Round Bar, Square Rod, Hex Bar & Precision Shafting',
      'Ultrasonic & EN 10204 3.1 MTC verified',
    ],
    body: [
      'Hospira Steel & Alloy supplies precision machining-grade stainless steel round and square rods across Visakhapatnam, Parwada, and Atchutapuram.',
    ],
    relatedFilter: 'Rods & Bars',
  },
  'ss-angle-channel-vizag': {
    breadcrumb: 'SS Angle & Channel',
    title: 'SS Angle & Channel Supplier in Visakhapatnam',
    seoTitle: 'SS Angle & Channel Supplier in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'SS 304 & 316L equal/unequal angles (20×20 to 150×150 mm) and U/C channels in Visakhapatnam.',
    seoKeywords:
      'ss angle channel visakhapatnam, stainless steel angle bar vizag, ss u channel dealers gajuwaka',
    subtitle:
      'Hot-rolled & laser-fused SS 304 & 316L equal/unequal angles, U-channels & structural beams.',
    image: '/images/ss-angle-channel.jpg',
    highlights: [
      'Angles: 20×20×3 mm up to 150×150×12 mm',
      'Channels: 40×20 mm up to 200×75 mm (U & C Profiles)',
      'Grades: SS 304, 304L, 316, 316L & 310 | 6m Standard Length',
      'Hot-Rolled Annealed & Pickled (HRAP) and polished finishes',
    ],
    body: [
      'Structural stainless steel angles and channels stocked in Visakhapatnam for heavy equipment frames, pipe racks, and marine platforms.',
    ],
    relatedFilter: 'Angle & Channel',
  },
  'ss-wire-suppliers-vizag': {
    breadcrumb: 'SS Wire',
    title: 'Stainless Steel Wire & Coils Supplier in Visakhapatnam',
    seoTitle: 'Stainless Steel Wire Supplier in Visakhapatnam | ASTM A580 | Hospira Steel',
    seoDesc:
      'SS 304, 316 & 310 spring wire, binding wire, cold-heading & bright coil wire (0.1 mm – 12.0 mm) in Visakhapatnam.',
    seoKeywords:
      'ss wire suppliers visakhapatnam, stainless steel binding wire vizag, ss spring wire gajuwaka',
    subtitle:
      'Spring wire, cold-heading wire, annealed lashing wire & bright coil wire from 0.1 mm to 12.0 mm.',
    image: '/images/ss-wire.jpg',
    highlights: [
      'Standards: ASTM A580, ASTM A313, RoHS Compliant',
      'Grades: SS 302, 304, 304L, 316, 316L, 310, 410 & 430',
      'Diameter: 0.1 mm to 12.0 mm | Soft Annealed to Spring Temper',
      'Supplied in spools up to 5000 m, coils & drums',
    ],
    body: [
      'High-tensile and soft-annealed stainless steel wire stocked in Old Gajuwaka for springs, fasteners, lashing, and industrial weaving.',
    ],
    relatedFilter: 'Wires',
  },
  'ss-nuts-bolts-fasteners-vizag': {
    breadcrumb: 'SS Nuts, Bolts & Fasteners',
    title: 'SS Nuts, Bolts & Fasteners Supplier in Visakhapatnam',
    seoTitle: 'SS Nuts, Bolts & Fasteners Supplier in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'SS 304 & 316 Hex Bolts, Stud Bolts, Nuts, Washers, Anchor Bolts & Threaded Rods (ASTM A193 B8/B8M) in Visakhapatnam.',
    seoKeywords:
      'stainless steel fasteners visakhapatnam, ss nut bolt vizag, stud bolt b8 b8m gajuwaka',
    subtitle:
      'Precision SS 304, 316, B8/B8M hex bolts, stud bolts, threaded rods, washers & anchor fasteners.',
    image: '/images/ss-fasteners.jpg',
    highlights: [
      'Standards: ASME B18.2.1, ASTM A193 / A194 (B8 / B8M)',
      'Grades: SS 304, 316, Inconel 625, Monel & Titanium',
      'Sizes: 1/8" to 4" | Metric (DIN/ISO) & Imperial Threads',
      'Proof load, tensile & IGC tested with MTC',
    ],
    body: [
      'Complete range of corrosion-resistant stainless steel fasteners ready in Visakhapatnam for flange bolting, heavy machinery, and coastal construction.',
    ],
    relatedFilter: 'Fasteners',
  },
  'ss-electropolished-pipes-vizag': {
    breadcrumb: 'SS Electropolished Pipes',
    title: 'SS Electropolished Pipes & Tubes Supplier in Visakhapatnam',
    seoTitle: 'SS Electropolished Pipes & Tubes Supplier in Vizag | ASME BPE | Hospira Steel',
    seoDesc:
      'ASME BPE SF4 mirror electropolished SS 316L sanitary tubing (Ra < 0.38 µm) for pharma, biotech & dairy in Visakhapatnam.',
    seoKeywords:
      'ss electropolished pipe visakhapatnam, asme bpe sanitary tube vizag, pharma ss 316l tubing parwada',
    subtitle:
      'ASME BPE SF4 mirror electropolished SS 316L sanitary tubing (Ra < 0.38 µm) for pharma & biotech.',
    image: '/images/ss-electropolished.jpg',
    highlights: [
      'Standards: ASTM A270, ASME BPE SF4, 3-A Sanitary Standards',
      'Grade: SS 316L Low-Sulfur | Size: 1/2" to 6" OD',
      'Internal Roughness: Ra < 0.38 µm (15 µin) Mirror Finish',
      'Capped & cleanroom bagged with borescope & profilometer reports',
    ],
    body: [
      'Serving Jawaharlal Nehru Pharma City (Parwada), Atchutapuram, and dairy/biotech facilities with certified ultra-pure electropolished stainless steel tubing.',
    ],
    relatedFilter: 'Electropolish Pipes',
  },
  'ms-cs-pipes-erw-seamless-vizag': {
    breadcrumb: 'MS & CS Pipes (ERW & Seamless)',
    title: 'MS & CS Pipes (ERW & Seamless) Supplier in Visakhapatnam',
    seoTitle: 'MS & CS Pipes ERW & Seamless Supplier in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'Mild Steel (MS) & Carbon Steel (CS) ERW & Seamless pipes (ASTM A106 Gr. B, A53, API 5L, IS 1239) in Visakhapatnam.',
    seoKeywords:
      'ms pipes visakhapatnam, cs seamless pipes vizag, astm a106 gr b pipe gajuwaka, mild steel erw pipe dealers vizag',
    subtitle:
      'Mild Steel & Carbon Steel ERW and Seamless pipes in ASTM A106 Gr. B, API 5L & IS 1239 across all schedules.',
    image: '/images/ms-cs-pipes.jpg',
    highlights: [
      'Standards: ASTM A106 Gr. B, A53 Gr. B, API 5L Gr. B – X70, IS 1239 / IS 3589',
      'Sizes: 1/2" NB to 48" NB | Sch 10 to XXS | Class A, B, C',
      'Round, Square & Rectangular Hollow Sections for structural & boiler service',
      'Supplied with EN 10204 3.1 MTC & IBR documentation where required',
    ],
    body: [
      'Hospira Steel & Alloy stocks heavy-duty MS and CS ERW/Seamless pipes in Old Gajuwaka for refineries, power plants, structural sheds, and industrial pipelines across Visakhapatnam.',
    ],
    relatedFilter: 'MS & CS Pipes',
  },
  'gi-pipes-tubes-vizag': {
    breadcrumb: 'GI Pipes & Tubes',
    title: 'GI Pipes & Tubes Supplier in Visakhapatnam',
    seoTitle: 'GI Pipes & Tubes Supplier in Visakhapatnam | Class A, B & C | Hospira Steel',
    seoDesc:
      'Hot-dip Galvanized Iron (GI) pipes & tubes (IS 1239 Class A, B & C) in Visakhapatnam from Hospira Steel & Alloy.',
    seoKeywords:
      'gi pipes visakhapatnam, galvanized iron pipe dealers vizag, gi square tube gajuwaka, is 1239 gi pipe vizag',
    subtitle:
      'Hot-dip Galvanized Iron pipes & tubes in Class A (Light), Class B (Medium), and Class C (Heavy).',
    image: '/images/gi-pipes.jpg',
    highlights: [
      'Standards: IS 1239 Part-1, IS 3589, BS 1387',
      'Classes: Light (Class A), Medium (Class B) & Heavy (Class C)',
      'Sizes: 15 mm (1/2") NB to 300 mm (12") NB',
      'Hot-dip zinc coating for water supply, firefighting, plumbing & earthing',
    ],
    body: [
      'Ready stock of GI pipes and hollow tubes in Visakhapatnam for MEP contractors, plumbing, firefighting lines, and coastal structural fencing.',
    ],
    relatedFilter: 'GI Pipes & Tubes',
  },
  'ss-railing-grill-gate-glass-railing-vizag': {
    breadcrumb: 'SS Railing, Grill & Gate',
    title: 'Stainless Steel Railing, Grill, Gate & Glass Railing in Vizag',
    seoTitle: 'SS Railing, Grill, Gate & Glass Railing in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'Custom SS 304/316 staircase & balcony railings, toughened glass railings, PVD partitions, CNC gates & grills in Visakhapatnam.',
    seoKeywords:
      'ss railing visakhapatnam, glass railing vizag, stainless steel gate grill gajuwaka, ss pvd partition vizag',
    subtitle:
      'Architectural SS 304 & 316 balcony/staircase railings, toughened glass railings, gates, grills & PVD partitions.',
    image: '/images/ss-railing.jpg',
    highlights: [
      'Grades: SS 304 (Interior) & SS 316 (Coastal Balcony & Outdoor)',
      'Products: Staircase Railings, Toughened Glass Railings, Main Gates & Grills',
      'Finishes: 8K Mirror, Satin Matt, Hairline, PVD Gold & Rose Gold',
      'Complete accessories: Spigots, balusters, glass clamps, base plates & caps',
    ],
    body: [
      'Hospira Steel & Alloy supplies architectural stainless steel pipes, sheets, and railing hardware in Visakhapatnam for residential villas, apartments, showrooms, and commercial towers.',
    ],
    relatedFilter: 'SS Railing & Gate',
  },
  'dairy-fittings-vizag': {
    breadcrumb: 'Dairy Fittings',
    title: 'SS Dairy Fittings (TC Clamps, Ferrules & SMS Unions) in Vizag',
    seoTitle: 'SS Dairy Fittings & Sanitary TC Clamps Supplier in Visakhapatnam | Hospira Steel',
    seoDesc:
      'Sanitary SS 304 & 316L Dairy Fittings: Tri-Clamp ferrules, SMS/IDF unions, sight glasses & butterfly valves in Visakhapatnam.',
    seoKeywords:
      'dairy fittings visakhapatnam, tc clamp ferrule vizag, sanitary ss 316l fittings gajuwaka, sms union vizag',
    subtitle:
      'Hygienic SS 304 & 316L Tri-Clamp ferrules, SMS/DIN unions, sight glasses & sanitary valves for dairy, food & pharma.',
    image: '/images/ss-dairy-fittings.jpg',
    highlights: [
      'Standards: 3-A Sanitary, DIN 11850, SMS, IDF & ASME BPE',
      'Products: TC Clamps, Ferrules, SMS Unions, Sight Glass, Spray Balls & Valves',
      'Grades: SS 304 & SS 316L | Mirror Polished Internal Finish',
      'Sizes: 1/2" to 6" OD (DN15 – DN150)',
    ],
    body: [
      'Ready stock of sanitary dairy fittings and Tri-Clamp hardware in Visakhapatnam for dairy plants, beverage bottling, pharma cleanrooms, and biotech lines.',
    ],
    relatedFilter: 'Dairy Fittings',
  },
  'industrial-gaskets-vizag': {
    breadcrumb: 'Industrial Gaskets',
    title: 'Industrial Flange Gaskets (Spiral Wound, PTFE, Graphite & RTJ) in Vizag',
    seoTitle: 'Industrial Flange Gaskets Supplier in Visakhapatnam | Hospira Steel & Alloy',
    seoDesc:
      'Spiral Wound, PTFE, Compressed Fiber, Flexible Graphite, Kammprofile, Metal Jacketed & RTJ gaskets in Visakhapatnam.',
    seoKeywords:
      'gasket suppliers visakhapatnam, spiral wound gasket vizag, ptfe flange gasket gajuwaka, rtj ring joint gasket vizag',
    subtitle:
      'ASME B16.20 & B16.21 Spiral Wound, PTFE, Graphite, Kammprofile, Metal Jacketed & RTJ flange gaskets.',
    image: '/images/ss-gasket.jpg',
    highlights: [
      'Types: Spiral Wound, PTFE, Compressed Fiber, Flexible Graphite, Kammprofile, Metal Jacketed, RTJ & Rubber',
      'Standards: ASME B16.20, ASME B16.21, API 6A',
      'Sizes: 1/2" NB to 60" NB | Class 150# to 2500#',
      'High-temperature & chemical-resistant flange sealing solutions',
    ],
    body: [
      'Complete range of industrial flange gaskets stocked in Old Gajuwaka, Visakhapatnam to pair with our ASME B16.5 and B16.47 stainless steel flanges.',
    ],
    relatedFilter: 'Gaskets',
  },
  'ss-sheets-suppliers-vizag': {
    breadcrumb: 'SS Sheets',
    title: 'Stainless Steel Sheets Supplier in Visakhapatnam',
    seoTitle: 'SS Sheets Supplier in Visakhapatnam | SS 304 & 316L 2B / 8K Mirror | Hospira Steel',
    seoDesc:
      'Cold Rolled 2B, Bright Annealed (BA), No.4 Hairline, 8K Mirror & PVD Gold SS 304 & 316L Sheets (0.3 mm – 6 mm) in Visakhapatnam.',
    seoKeywords:
      'ss sheet suppliers in vizag, stainless steel 304 sheet visakhapatnam, ss 316 sheet gajuwaka, 8k mirror ss sheet vizag',
    subtitle:
      'Cold Rolled 2B, BA, No.4 Hairline, 8K Mirror & PVD decorative stainless steel sheets in 0.3 mm to 6 mm.',
    image: '/images/ss-sheet.jpg',
    highlights: [
      'Grades: SS 304, 304L, 316, 316L, 309, 310S, 410 & 430',
      'Thickness: 0.3 mm to 6.0 mm | Widths: 1000 mm, 1219 mm, 1500 mm',
      'Finishes: 2B, BA, No.4 Hairline, 8K Mirror & PVD Gold / Rose Gold',
      'Custom cut-to-size shearing with PVC protective film',
    ],
    body: [
      'Ready stock of Jindal Stainless sheets in Old Gajuwaka for fabrication, kitchenware, pharmaceutical cleanrooms, and architectural interiors.',
    ],
    relatedFilter: 'Sheets',
  },
  'ss-plates-suppliers-vizag': {
    breadcrumb: 'SS Plates',
    title: 'Stainless Steel Plates Supplier in Visakhapatnam',
    seoTitle: 'SS Plates Supplier in Visakhapatnam | ASTM A240 HR Plates | Hospira Steel',
    seoDesc:
      'Hot Rolled Structural Stainless Steel Plates (6 mm – 75 mm) in SS 304, 304L, 316, 316L, 310S & Duplex in Visakhapatnam.',
    seoKeywords:
      'ss plate suppliers in vizag, ss 304 316 plate visakhapatnam, astm a240 stainless steel plate gajuwaka',
    subtitle:
      'Heavy-duty Hot Rolled Annealed & Pickled (HRAP) SS plates in 6 mm to 75 mm thickness.',
    image: '/images/cat-sheets.jpg',
    highlights: [
      'Standards: ASTM A240 / ASME SA240, EN 10088-2',
      'Grades: SS 304, 304L, 316, 316L, 309S, 310S, 321 & Duplex S32205',
      'Thickness: 6 mm to 75 mm | Custom Plasma & Laser Profile Cutting',
      'Ultrasonic (UT) & EN 10204 3.1 Mill Test Certificates',
    ],
    body: [
      'Hospira Steel & Alloy supplies heavy stainless steel plates across Visakhapatnam, Parwada, and Atchutapuram for pressure vessels, storage tanks, and marine structures.',
    ],
    relatedFilter: 'Plates',
  },
  'astm-duplex-pipes-tubes-vizag': {
    breadcrumb: 'ASTM & Duplex Pipes',
    title: 'ASTM & Duplex Stainless Steel Pipes & Tubes in Visakhapatnam',
    seoTitle: 'ASTM & Duplex S32205 / S32750 Pipes & Tubes in Visakhapatnam | Hospira Steel',
    seoDesc:
      'Duplex UNS S31803 / S32205 & Super Duplex S32750 seamless/welded pipes & heat exchanger U-tubes in Visakhapatnam.',
    seoKeywords:
      'duplex pipe visakhapatnam, super duplex s32750 pipe vizag, astm a790 duplex pipe gajuwaka',
    subtitle:
      'Duplex S32205, Super Duplex S32750 & ASTM A790/A789 seamless pipes and heat exchanger U-tubes.',
    image: '/images/cat-pipes.jpg',
    highlights: [
      'Standards: ASTM A790, A789, A312, A213, A269',
      'Grades: Duplex S31803 / S32205, Super Duplex S32750, SS 316Ti & 904L',
      'Size Range: 1/8" to 12" | SCH 10S, 40S, 80S',
      'Eddy current, pitting corrosion & ferrite tested',
    ],
    body: [
      'Engineered for seawater cooling, offshore oil & gas, and high-chloride chemical corridors around Visakhapatnam Port and coastal Andhra Pradesh.',
    ],
    relatedFilter: 'ASTM Pipes & Tubes',
  },
  'precision-ss-tubes-vizag': {
    breadcrumb: 'Precision SS Tubes',
    title: 'Precision & Instrumentation Stainless Steel Tubes in Vizag',
    seoTitle: 'Precision & Hydraulic SS Tubes Supplier in Visakhapatnam | ASTM A269 | Hospira Steel',
    seoDesc:
      'Seamless SS hydraulic, bright annealed instrumentation & capillary tubing (ASTM A213 / A269) in Visakhapatnam.',
    seoKeywords:
      'ss instrumentation tube visakhapatnam, astm a269 ss tube vizag, seamless hydraulic ss tube gajuwaka',
    subtitle:
      'Seamless hydraulic, bright annealed ASTM A269 instrumentation & capillary SS tubing.',
    image: '/images/cat-pipes.jpg',
    highlights: [
      'Standards: ASTM A213, ASTM A269, EN 10216-5',
      'Sizes: 6.0 mm to 76.2 mm OD | Wall: 0.5 mm – 6.0 mm',
      'Available in 6000 mm straight lengths & coiled instrumentation tubes',
      '100% Eddy current, flaring, flattening & hardness tested',
    ],
    body: [
      'Stocked in Old Gajuwaka for refinery impulse lines, heat exchangers, instrumentation manifolds, and hydraulic control circuits.',
    ],
    relatedFilter: 'Tubes',
  },
};

const LANDING_PRICES = {
  'stainless-steel-pipe': '₹245 – ₹320 / kg (Indicative)',
  'ss-pipe-supplier-in-vizag': '₹245 – ₹320 / kg (Indicative)',
  'jindal-pipes-and-tubes-vizag': '₹251 / kg onwards (Indicative)',
  'sheet-plate': '₹235 – ₹310 / kg (Indicative)',
  'ss-coils-suppliers-vizag': '₹230 – ₹285 / kg (Indicative)',
  'fittings-flange-fasteners': '₹85 – ₹4,500 / pc (Indicative)',
  'ss-flanges-suppliers-vizag': '₹180 – ₹4,500 / pc (Indicative)',
  'ss-buttweld-fittings-vizag': '₹85 – ₹1,850 / pc (Indicative)',
  'ss-forged-fittings-vizag': '₹110 – ₹2,400 / pc (Indicative)',
  'ss-nipples-sockets-caps-vizag': '₹45 – ₹650 / pc (Indicative)',
  'ss-valves-suppliers-vizag': '₹450 – ₹18,500 / pc (Indicative)',
  'ss-wiremesh-suppliers-vizag': '₹35 – ₹220 / sq.ft (Indicative)',
  'ss-weldmesh-suppliers-vizag': '₹45 – ₹260 / sq.ft (Indicative)',
  'ss-perforated-sheet-vizag': '₹265 – ₹340 / kg (Indicative)',
  'ss-patti-flat-bar-vizag': '₹229 – ₹275 / kg (Indicative)',
  'ss-rod-round-square-bar-vizag': '₹229 – ₹290 / kg (Indicative)',
  'ss-angle-channel-vizag': '₹229 – ₹285 / kg (Indicative)',
  'ss-wire-suppliers-vizag': '₹240 – ₹340 / kg (Indicative)',
  'ss-nuts-bolts-fasteners-vizag': '₹260 – ₹420 / kg (Indicative)',
  'ss-electropolished-pipes-vizag': '₹420 – ₹680 / kg (Indicative)',
  'ms-cs-pipes-erw-seamless-vizag': '₹68 – ₹115 / kg (Indicative)',
  'gi-pipes-tubes-vizag': '₹78 – ₹125 / kg (Indicative)',
  'ss-railing-grill-gate-glass-railing-vizag': '₹650 – ₹2,200 / rft (Indicative)',
  'dairy-fittings-vizag': '₹140 – ₹3,200 / pc (Indicative)',
  'industrial-gaskets-vizag': '₹35 – ₹1,650 / pc (Indicative)',
  'ss-sheets-suppliers-vizag': '₹235 – ₹295 / kg (Indicative)',
  'ss-plates-suppliers-vizag': '₹235 – ₹310 / kg (Indicative)',
  'astm-duplex-pipes-tubes-vizag': '₹380 – ₹690 / kg (Indicative)',
  'precision-ss-tubes-vizag': '₹280 – ₹440 / kg (Indicative)',
};

export default function LandingGuidePage({ pageKey, onOpenQuote }) {
  const data = LANDING_CONFIGS[pageKey] || LANDING_CONFIGS['stainless-steel-pipe'];
  const priceLabel = LANDING_PRICES[pageKey] || '₹235 / kg onwards (Indicative)';

  return (
    <div>
      <section className="subpage-banner-blue">
        <div className="container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / {data.breadcrumb}
          </div>
          <h1 className="subpage-title">{data.title}</h1>
          <p style={{ margin: 0, maxWidth: 720, color: 'rgba(255,255,255,0.9)' }}>
            {data.subtitle}
          </p>
        </div>
      </section>

      <section className="section-white">
        <div className="container">
          <div className="about-grid">
            <div
              style={{
                background: '#ffffff',
                border: '1.5px solid #e5e8f0',
                borderRadius: 18,
                padding: 16,
                boxShadow: '0 10px 28px rgba(13,15,84,0.08)',
              }}
            >
              <img
                src={data.image}
                alt={data.title}
                style={{
                  width: '100%',
                  height: 320,
                  objectFit: 'contain',
                  borderRadius: 12,
                }}
              />
            </div>

            <div>
              <h2 className="gradient-title section-heading-left">{data.breadcrumb}</h2>
              <div
                style={{
                  display: 'inline-block',
                  background: '#e9f7f4',
                  color: '#0d6e5e',
                  fontWeight: 700,
                  fontSize: '0.94rem',
                  padding: '6px 14px',
                  borderRadius: 8,
                  marginBottom: 14,
                }}
              >
                Indicative Price: {priceLabel} · Ex-Gajuwaka, Vizag
              </div>
              {data.body.map((para, i) => (
                <p key={i} style={{ color: '#5a607a', fontSize: '1.02rem', marginBottom: 14 }}>
                  {para}
                </p>
              ))}

              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '18px 0 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {data.highlights.map((h) => (
                  <li
                    key={h}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 9,
                      color: '#0d0f54',
                      fontWeight: 600,
                      fontSize: '0.94rem',
                    }}
                  >
                    <CheckCircle2
                      size={18}
                      color="#c48d24"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => onOpenQuote(data.title)}
                >
                  Request Quote <ArrowRight size={17} />
                </button>
                <Link
                  to={`/products?category=${encodeURIComponent(data.relatedFilter)}`}
                  className="btn-outline-gold"
                >
                  View Matching Products
                </Link>
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-gold"
                  style={{ borderColor: '#25d366', color: '#1b8a44' }}
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
                <a href="tel:+917013361790" className="btn-outline-gold">
                  <Phone size={16} />
                  {COMPANY.primaryPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoogleMapSection />
    </div>
  );
}
