export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortSummary: string;
  description: string;
  scope: string;
  image?: string;
  imageAlt?: string;
  iconName:
    | 'wrench'
    | 'bath'
    | 'droplets'
    | 'pipette'
    | 'faucet'
    | 'waves'
    | 'gauge'
    | 'siren';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Bathroom' | 'Kitchen' | 'Pipe Fitting' | 'Leakage & Drainage';
  caption: string;
  image: string;
  alt: string;
}

export interface ServiceAreaItem {
  name: string;
  zone: string;
  isPrimary?: boolean;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export interface BuildingProjectType {
  id: string;
  number: string;
  title: string;
  description: string;
  defaultMode: 'New Construction' | 'Renovation';
}

export interface FaqItem {
  id: string;
  category: 'Pricing' | 'Response & Emergency' | 'Building Contracts' | 'General';
  question: string;
  answer: string;
}

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

/**
 * Editable Impact Counters
 * Update these figures to match your exact project milestones anytime.
 */
export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'residential-jobs',
    value: 850,
    suffix: '+',
    label: 'Residential Repairs & Fit-Outs',
    context: 'Leakage repairs, bathroom & kitchen fittings across Ambernath homes',
  },
  {
    id: 'commercial-works',
    value: 120,
    suffix: '+',
    label: 'Commercial & Society Projects',
    context: 'Offices, retail units, clinics, and housing society pipeline maintenance',
  },
  {
    id: 'building-contracts',
    value: 35,
    suffix: '+',
    label: 'Building Plumbing Contracts',
    context: 'Foundation-to-finish multi-floor supply and drainage installations',
  },
  {
    id: 'service-availability',
    value: 24,
    suffix: '/7',
    label: 'Hours Emergency Coverage',
    context: 'Round-the-clock dispatch from Mahalaxmi Nagar, Ambernath',
  },
];

/**
 * Editable Business Configuration
 * Update phone number, address, working hours, services, or service areas here.
 */
export const BUSINESS_INFO = {
  name: 'Royal Plumbing Services',
  category: 'Professional Plumbing Services & Building Contractors',
  positioningTagline:
    'Your Trusted Plumbing Partner for Homes, Buildings & Commercial Projects.',
  address: 'Veer Savarkar Chowk, Mahalaxmi Nagar, Ambernath, Maharashtra 421501, India',
  shortAddress: 'Veer Savarkar Chowk, Mahalaxmi Nagar, Ambernath 421501',
  phoneDisplay: '+91 84689 04198',
  phoneHref: 'tel:+918468904198',
  whatsappNumber: '918468904198',
  workingHours: 'Open 24 Hours',
  googleMapsProfileUrl: 'https://www.google.com/maps/place/Royal+Plumbing+Services/',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Veer+Savarkar+Chowk,+Mahalaxmi+Nagar,+Ambernath,+Maharashtra+421501&output=embed',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello Royal Plumbing Services, I would like to enquire about a plumbing service in Ambernath.';
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    customMessage ?? defaultMsg
  )}`;
}

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_plumbing_craft_1795699377789.jpg',
  alt: 'Precision copper and stainless steel water distribution manifold and modern architectural bathroom plumbing installation by Royal Plumbing Services',
};

export const BUILDING_CONTRACT_MEDIA = {
  image: '/src/assets/images/building_plumbing_contract_1795699789244.jpg',
  alt: 'Multi-floor CPVC water supply riser pipelines, drainage stacks, and overhead tank header assembly inside a building construction shaft',
};

export const BUSINESS_DIVISIONS = [
  {
    code: 'Category A',
    title: 'Individual Plumbing Services',
    description:
      'Repairs, leakage solutions, bathroom plumbing, kitchen plumbing, pipe fitting, drainage and maintenance.',
    ctaLabel: 'Explore Individual Services',
    href: '#services',
  },
  {
    code: 'Category B',
    title: 'Complete Plumbing Contracting',
    description:
      'Full plumbing installation and pipeline work for residential buildings, commercial buildings, apartments and new construction projects.',
    ctaLabel: 'Explore Building Contracts',
    href: '#building-contracts',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'plumbing-repair-installation',
    number: '01',
    title: 'Plumbing Repair & Installation',
    shortSummary: 'Complete fixture, tank, and pipeline repairs for homes and commercial sites.',
    description:
      'Dependable troubleshooting, new sanitaryware installation, and routine mechanical upkeep carried out with durable fittings and clean finishing.',
    scope: 'Residential & Commercial',
    image: '/src/assets/images/service_plumbing_repair_1795700101695.jpg',
    imageAlt:
      'Plumbing repair toolkit with brass fittings, chrome angle valves, PTFE thread tape, and wrench beside a residential washbasin line',
    iconName: 'wrench',
  },
  {
    id: 'bathroom-kitchen-plumbing',
    number: '02',
    title: 'Bathroom & Kitchen Plumbing',
    shortSummary: 'Concealed mixers, showers, sinks, geyser lines, and RO supply hookups.',
    description:
      'End-to-end bathroom remodeling lines, wall-hung WC cisterns, kitchen sink traps, water purifier connections, and balanced hot-cold supply lines.',
    scope: 'New Fit-Outs & Upgrades',
    image: '/src/assets/images/gallery_bathroom_plumbing_1795699378460.jpg',
    imageAlt:
      'Modern bathroom vanity, concealed chrome mixer, and rain shower installation showcasing residential bathroom plumbing services',
    iconName: 'bath',
  },
  {
    id: 'water-leakage-repair',
    number: '03',
    title: 'Water Leakage Repair',
    shortSummary: 'Targeted detection and permanent sealing for concealed and open leaks.',
    description:
      'Stop damp walls, ceiling seepage, dripping joints, and overhead tank overflows quickly without unnecessary breaking or guesswork.',
    scope: 'Dampness & Seepage Control',
    image: '/src/assets/images/gallery_leakage_repair_clean_1795699396518.jpg',
    imageAlt:
      'Plumbing technician sealing a heavy-duty brass pipe union and checking line pressure during water leakage repair',
    iconName: 'droplets',
  },
  {
    id: 'pipe-fitting-replacement',
    number: '04',
    title: 'Pipe Fitting & Replacement',
    shortSummary: 'CPVC, UPVC, GI, and PPR piping layouts built for high pressure.',
    description:
      'Safe replacement of corroded or cracked lines and neat installation of main risers, manifold headers, and isolation valves.',
    scope: 'CPVC · UPVC · Brass Valves',
    image: '/src/assets/images/gallery_pipe_fitting_1795699379936.jpg',
    imageAlt:
      'Precision CPVC water supply manifold with brass gate valves and pressure gauge mounted cleanly on utility wall',
    iconName: 'pipette',
  },
  {
    id: 'tap-faucet-installation',
    number: '05',
    title: 'Tap & Faucet Installation',
    shortSummary: 'Leak-free mounting for pillar cocks, angle valves, and kitchen mixers.',
    description:
      'Precision alignment and cartridge servicing for bathroom taps, pull-down kitchen faucets, health faucets, and flush valves.',
    scope: 'Fixtures & Cartridge Service',
    image: '/src/assets/images/gallery_kitchen_faucet_1795699378873.jpg',
    imageAlt:
      'Modern brushed stainless steel pull-down kitchen faucet and neat under-sink water filtration plumbing',
    iconName: 'faucet',
  },
  {
    id: 'drainage-blockage-solutions',
    number: '06',
    title: 'Drainage & Blockage Solutions',
    shortSummary: 'Fast clearing of choked sinks, floor traps, and main sewer lines.',
    description:
      'Thorough descaling and unblocking for kitchen grease traps, bathroom floor drains, balcony outlets, and inspection chambers.',
    scope: 'Floor Traps & Drain Lines',
    image: '/src/assets/images/gallery_pipeline_maintenance_1795699397647.jpg',
    imageAlt:
      'Stainless steel linear floor drain channel, concealed flush plate, and precision chrome angle valves',
    iconName: 'waves',
  },
  {
    id: 'water-pipeline-maintenance',
    number: '07',
    title: 'Water Pipeline Maintenance',
    shortSummary: 'Preventive inspection for societies, shops, and residential tanks.',
    description:
      'Scheduled checks of booster pumps, non-return valves, overhead tank float valves, and pressure gauges to avoid sudden water disruptions.',
    scope: 'Societies & Commercial Buildings',
    image: '/src/assets/images/service_pipeline_maintenance_1795700099294.jpg',
    imageAlt:
      'Rooftop residential building water supply booster pump system with stainless pressure tank, brass check valves, and CPVC distribution lines',
    iconName: 'gauge',
  },
  {
    id: 'emergency-plumbing-services',
    number: '08',
    title: 'Emergency Plumbing Services',
    shortSummary: 'Rapid 24/7 dispatch across Ambernath for burst pipes and urgent leaks.',
    description:
      'Day or night response for sudden pipe bursts, main valve failures, severe drain backups, and urgent water line shut-offs.',
    scope: '24/7 Rapid Dispatch',
    iconName: 'siren',
  },
];

export const BUILDING_CONTRACT_SERVICES: string[] = [
  'Complete Building Plumbing Contracts',
  'New Residential Building Plumbing',
  'Commercial Building Plumbing',
  'Underground Water Pipeline Installation',
  'Overhead Water Tank Pipeline Connections',
  'Bathroom and Toilet Plumbing Systems',
  'Kitchen Plumbing Systems',
  'Drainage and Sewage Pipeline Installation',
  'Internal and External Plumbing Work',
  'Water Supply Pipeline Networks',
  'Plumbing Installation for Multiple Floors',
  'Plumbing Maintenance and Repair',
];

export const BUILDING_PROJECT_TYPES: BuildingProjectType[] = [
  {
    id: 'residential-buildings',
    number: '01',
    title: 'Residential Buildings',
    description:
      'Complete fresh-water supply lines, concealed bathroom & kitchen piping, and drainage stacks for independent homes and residential blocks.',
    defaultMode: 'New Construction',
  },
  {
    id: 'commercial-buildings',
    number: '02',
    title: 'Commercial Buildings',
    description:
      'High-capacity restroom networks, utility water lines, main shut-off headers, and commercial drainage pipelines for offices and retail complexes.',
    defaultMode: 'New Construction',
  },
  {
    id: 'apartment-buildings',
    number: '03',
    title: 'Apartment Buildings',
    description:
      'Structured multi-unit shaft piping, individual flat isolation valves, overhead tank risers, and common chamber drainage layouts.',
    defaultMode: 'New Construction',
  },
  {
    id: 'multi-storey-buildings',
    number: '04',
    title: 'Multi-Storey Buildings',
    description:
      'Multi-floor vertical water supply risers, pressure-balanced distribution lines, and soil-and-waste drainage stacks built for multi-level flow.',
    defaultMode: 'New Construction',
  },
  {
    id: 'new-construction-projects',
    number: '05',
    title: 'New Construction Projects',
    description:
      'Foundation-to-finish plumbing execution coordinated alongside civil work—from underground lines and core sleeves to final fixture installation.',
    defaultMode: 'New Construction',
  },
  {
    id: 'renovation-redevelopment-projects',
    number: '06',
    title: 'Renovation and Redevelopment Projects',
    description:
      'Full pipeline replacement, old GI-to-CPVC conversions, external riser upgrades, and complete bathroom & drainage modernization.',
    defaultMode: 'Renovation',
  },
];

export const BUILDING_CONTRACT_SELLING_POINTS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Complete Plumbing Contract Solutions',
    description:
      'Single-team responsibility covering underground intake lines, vertical shafts, bathroom/kitchen fit-outs, and final testing.',
  },
  {
    number: '02',
    title: 'Best Quality Workmanship',
    description:
      'Clean jointing, accurate pipe gradients, and neat wall chasing executed carefully at every construction stage.',
  },
  {
    number: '03',
    title: 'Competitive and Affordable Pricing',
    description:
      'Clear contract rates tailored for builders, contractors, and property owners without inflated material or labor markups.',
  },
  {
    number: '04',
    title: 'Professional Project Execution',
    description:
      'Coordinated scheduling with masonry, tiling, and waterproofing teams so construction timelines stay on track.',
  },
  {
    number: '05',
    title: 'Quality Materials and Proper Installation',
    description:
      'Proper pipe sizing, brass isolation valves, and pressure-tested fittings selected for dependable long-term building performance.',
  },
  {
    number: '06',
    title: 'Timely Project Completion',
    description:
      'Milestone-based execution from rough-in pipe laying to final sanitaryware fitting aligned with your handover schedule.',
  },
  {
    number: '07',
    title: 'Reliable After-Service Support',
    description:
      'Responsive local support in Ambernath even after handover for valve checks, adjustments, or ongoing building maintenance.',
  },
  {
    number: '08',
    title: 'Residential and Commercial Expertise',
    description:
      'Practical field capability across private bungalows, apartment wings, shops, clinics, and commercial premises.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Quality Workmanship',
  'Reliable Service',
  'Fair Pricing',
  'Customer Satisfaction',
  '24/7 Availability',
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Available 24/7',
    description:
      'Plumbing emergencies rarely wait for business hours. Our team is reachable day and night across Ambernath.',
  },
  {
    number: '02',
    title: 'Professional Plumbing Solutions',
    description:
      'Systematic fault diagnosis, durable CPVC and brass fittings, and neat pipework designed to last.',
  },
  {
    number: '03',
    title: 'Quality Work',
    description:
      'Every joint is pressure-checked and finished cleanly so your walls, tiles, and cabinets stay dry and protected.',
  },
  {
    number: '04',
    title: 'Affordable and Fair Pricing',
    description:
      'Clear estimates explained upfront before work starts, with honest parts recommendations and zero hidden charges.',
  },
  {
    number: '05',
    title: 'Residential & Commercial Services',
    description:
      'Equipped to handle apartments, independent bungalows, housing societies, clinics, offices, and retail spaces.',
  },
  {
    number: '06',
    title: 'Customer-Focused Approach',
    description:
      'Punctual arrival, respectful care for your home, and thorough post-repair cleanup on every visit.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-bathroom',
    title: 'Concealed Bathroom & Vanity Fit-Out',
    category: 'Bathroom',
    caption: 'Wall-mounted mixer alignment, porcelain basin drain seal, and concealed shower valve work.',
    image: '/src/assets/images/gallery_bathroom_plumbing_1795699378460.jpg',
    alt: 'Bathroom plumbing installation showing wall-mounted chrome faucet, concealed shower mixer, and floating vanity',
  },
  {
    id: 'gal-kitchen',
    title: 'Kitchen Sink & Under-Counter Filtration',
    category: 'Kitchen',
    caption: 'High-arc stainless faucet fitting paired with neat under-sink trap and RO supply piping.',
    image: '/src/assets/images/gallery_kitchen_faucet_1795699378873.jpg',
    alt: 'Kitchen plumbing setup with brushed steel faucet, clean P-trap drainage, and under-counter water filtration lines',
  },
  {
    id: 'gal-pipe-fitting',
    title: 'CPVC Manifold & Brass Valve Assembly',
    category: 'Pipe Fitting',
    caption: 'Heavy-duty water supply manifold with individual isolation gate valves and pressure gauge.',
    image: '/src/assets/images/gallery_pipe_fitting_1795699379936.jpg',
    alt: 'CPVC pipe fitting assembly with brass shut-off gate valves and water pressure gauge',
  },
  {
    id: 'gal-leakage',
    title: 'Pressure Testing & Brass Union Repair',
    category: 'Leakage & Drainage',
    caption: 'Precision wrench tightening and line pressure verification to eliminate joint seepage.',
    image: '/src/assets/images/gallery_leakage_repair_clean_1795699396518.jpg',
    alt: 'Plumber tightening a brass pipe union next to a pressure test gauge during leakage repair',
  },
  {
    id: 'gal-drainage',
    title: 'Linear Floor Drain & Concealed Cistern',
    category: 'Leakage & Drainage',
    caption: 'Flush-mounted stainless steel drainage channel and dual-valve angle cock installation.',
    image: '/src/assets/images/gallery_pipeline_maintenance_1795699397647.jpg',
    alt: 'Stainless steel floor drain channel, concealed cistern flush plate, and twin chrome angle valves',
  },
];

/**
 * Editable Service Areas List
 * Add or remove neighborhoods and nearby towns here at any time.
 */
export const SERVICE_AREAS: ServiceAreaItem[] = [
  { name: 'Mahalaxmi Nagar', zone: 'Primary Hub · Ambernath', isPrimary: true },
  { name: 'Veer Savarkar Chowk', zone: 'Primary Hub · Ambernath', isPrimary: true },
  { name: 'Ambernath East', zone: 'Ambernath Municipal Area' },
  { name: 'Ambernath West', zone: 'Ambernath Municipal Area' },
  { name: 'Shivaji Nagar', zone: 'Ambernath' },
  { name: 'Morivali & MIDC', zone: 'Ambernath Residential & Industrial' },
  { name: 'Kansai Section', zone: 'Ambernath East' },
  { name: 'Bhendipada', zone: 'Ambernath' },
  { name: 'Navre Nagar', zone: 'Ambernath East' },
  { name: 'Palegaon', zone: 'Ambernath Corridor' },
  { name: 'Badlapur East & West', zone: 'Nearby Service Zone' },
  { name: 'Ulhasnagar', zone: 'Nearby Service Zone' },
  { name: 'Kalyan East & West', zone: 'Nearby Service Zone' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-pricing',
    category: 'Pricing',
    question: 'How is pricing calculated, and will I get an estimate before work begins?',
    answer:
      'We inspect the issue or site requirements first and provide a clear, upfront estimate covering labor and any required fittings before starting work. If additional parts are needed after opening a concealed line, we explain the options and costs clearly before proceeding.',
  },
  {
    id: 'faq-response-time',
    category: 'Response & Emergency',
    question: 'How quickly can a plumber reach my location in Ambernath?',
    answer:
      'Because our team operates directly from Mahalaxmi Nagar in Ambernath, local calls in Ambernath East and West are prioritized for rapid dispatch. Exact arrival time depends on traffic and ongoing calls, which we confirm immediately over phone or WhatsApp when you book.',
  },
  {
    id: 'faq-emergency-procedure',
    category: 'Response & Emergency',
    question: 'What happens when I call for a 24/7 plumbing emergency?',
    answer:
      'Call +91 84689 04198 anytime day or night. Our technician will first guide you on shutting off the nearest isolation valve or main tank valve to prevent water damage, confirm your location, and dispatch to repair burst pipes, active leaks, or severe drain blockages.',
  },
  {
    id: 'faq-building-contracts',
    category: 'Building Contracts',
    question: 'Do you take complete plumbing contracts for new buildings and multi-storey projects?',
    answer:
      'Yes. Beyond individual home repairs, we execute complete foundation-to-finish plumbing contracts for residential buildings, apartment wings, commercial complexes, multi-storey structures, and redevelopment projects—including underground lines, risers, overhead tank headers, bathrooms, kitchens, and drainage networks.',
  },
  {
    id: 'faq-contract-quotation',
    category: 'Building Contracts',
    question: 'How can builders, architects, or property owners request a building plumbing quotation?',
    answer:
      'Use the dedicated Building Contract Enquiry form on this page (or call/WhatsApp us with your floor count and project location). We arrange a site inspection or review your plumbing drawings to prepare a clear, competitive quotation tailored to your construction schedule.',
  },
  {
    id: 'faq-materials',
    category: 'General',
    question: 'Do I need to buy pipes and fittings myself, or do you supply materials?',
    answer:
      'We work flexibly according to your preference. For home repairs, we can bring standard CPVC, UPVC, brass valves, and replacement cartridges, or install fittings you have already purchased. For building contracts, we provide transparent material-plus-labor or labor-only contracting options.',
  },
];
