export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: 'building' | 'droplets' | 'wrench' | 'paint' | 'shield' | 'compass';
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
}

export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ProjectComparison {
  id: string;
  category: 'Waterproofing' | 'Painting' | 'Restoration';
  title: string;
  location: string;
  scope: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export const COMPANY = {
  brandShort: 'InSite Build',
  name: 'InSite Build, Engineers & Contractors',
  tagline: 'ENGINEERS & CONTRACTORS',
  owner: 'Rahul Mahto, Civil Engineer',
  location: 'Dahisar East, Mumbai',
  phoneDisplay: '93218 54419',
  phoneHref: 'tel:+919321854419',
  whatsappNumber: '919321854419',
  whatsappDirectHref: 'https://wa.me/919321854419',
  logoSrc: '/assets/aistudio/insite_icon_only_HQ_black_330841c2.png',
} as const;

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'civil-work',
    number: '01',
    title: 'Civil Work',
    description: 'RCC slabs, masonry, plastering, flooring, and structural alterations built to IS codes.',
    iconName: 'building',
  },
  {
    id: 'waterproofing',
    number: '02',
    title: 'Waterproofing',
    description: 'Terrace, external wall, and sunken slab polymer membranes built for Mumbai monsoons.',
    iconName: 'droplets',
  },
  {
    id: 'plumbing',
    number: '03',
    title: 'Plumbing',
    description: 'Concealed CPVC/UPVC piping, pressure testing, drainage lines, and fixture installation.',
    iconName: 'wrench',
  },
  {
    id: 'painting',
    number: '04',
    title: 'Painting',
    description: 'Weatherproof exterior coatings, putty leveling, and washable interior architectural finishes.',
    iconName: 'paint',
  },
  {
    id: 'restoration',
    number: '05',
    title: 'Restoration',
    description: 'Spalled concrete rehabilitation, rebar anti-corrosion treatment, and structural strengthening.',
    iconName: 'shield',
  },
  {
    id: 'autocad-drafting',
    number: '06',
    title: 'AutoCAD Drafting',
    description: 'Accurate floor plans, working drawings, BOQ takeoffs, and municipal submission layouts.',
    iconName: 'compass',
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'Site Visit',
    summary: 'On-site engineering inspection in Dahisar East and Mumbai to measure moisture, levels, and structural condition.',
  },
  {
    number: '02',
    title: 'Estimate',
    summary: 'Transparent itemized Bill of Quantities with material grades, curing timelines, and zero hidden costs.',
  },
  {
    number: '03',
    title: 'Execution',
    summary: 'Skilled trade crews supervised directly by Rahul Mahto with daily progress checks and safety discipline.',
  },
  {
    number: '04',
    title: 'Handover',
    summary: 'Ponding, pressure, and finish verification walk-through before final site clearance and documentation.',
  },
] as const;

export const STATS: readonly StatMetric[] = [
  {
    id: 'projects-done',
    value: 140,
    suffix: '+',
    label: 'Projects Completed',
    detail: 'Residential societies, bungalows & commercial sites across Mumbai',
  },
  {
    id: 'years-experience',
    value: 9,
    suffix: '+',
    label: 'Years Field Experience',
    detail: 'Hands-on civil execution, waterproofing & structural rehab',
  },
  {
    id: 'happy-clients',
    value: 115,
    suffix: '+',
    label: 'Happy Clients',
    detail: 'Homeowners, CHS managing committees & facility managers',
  },
] as const;

export const PROJECTS: readonly ProjectComparison[] = [
  {
    id: 'terrace-waterproofing',
    category: 'Waterproofing',
    title: 'Terrace Elastomeric Membrane',
    location: 'Dahisar East, Mumbai',
    scope: 'Crack routing, brick-bat coba repair & UV-resistant polymer coating',
    beforeImage: '/src/assets/images/project_waterproofing_before_1796817989874.jpg',
    afterImage: '/src/assets/images/project_waterproofing_after_1796817989920.jpg',
    beforeAlt: 'Cracked and damp residential terrace slab before waterproofing in Dahisar East',
    afterAlt: 'Seamless elastomeric waterproofed terrace slab with angled parapet fillet joints',
  },
  {
    id: 'facade-painting',
    category: 'Painting',
    title: 'Exterior Facade Weatherproofing',
    location: 'Borivali – Dahisar Belt',
    scope: 'Crack filling, elastomeric primer & dual-coat weatherproof finish',
    beforeImage: '/src/assets/images/project_painting_before_1796817989967.jpg',
    afterImage: '/src/assets/images/project_painting_after_1796817990305.jpg',
    beforeAlt: 'Weathered apartment building exterior with peeling paint and monsoon stains',
    afterAlt: 'Freshly painted modern residential exterior wall with sharp charcoal and white finish',
  },
  {
    id: 'structural-restoration',
    category: 'Restoration',
    title: 'RCC Beam & Column Rehabilitation',
    location: 'Dahisar East, Mumbai',
    scope: 'Rust conversion, zinc-rich rebar primer & polymer-modified jacketing',
    beforeImage: '/src/assets/images/project_restoration_before_1796817990858.jpg',
    afterImage: '/src/assets/images/project_restoration_after_1796817991254.jpg',
    beforeAlt: 'Spalled reinforced concrete column and beam with exposed corroded rebar',
    afterAlt: 'Restored reinforced concrete column and beam with clean polymer mortar jacketing',
  },
] as const;

export const SERVICE_TITLES = SERVICES.map((s) => s.title);
