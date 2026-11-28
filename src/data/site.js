/**
 * Site-wide configuration.
 * Contact details, numbers and certifications marked [verify] must be confirmed
 * by Pralcka before publication. See docs/08-content-verification-register.md.
 */

export const site = {
  name: 'Pralcka',
  legalName: 'Pralcka Machinery Manufacturing Pvt. Ltd.',
  tagline: 'Engineered Crushing Solutions for Reliable Productivity',
  established: 2009,
  heritage: 1985,
  origin: 'https://www.pralcka.com',
  address: {
    line1: 'Works & Head Office, Melamathur',
    line2: 'Madurai, Tamil Nadu',
    country: 'India',
    full: 'Melamathur, Madurai, Tamil Nadu, India',
    pin: '[PIN verify]',
  },
  phone: {
    display: '+91 452 000 0000',
    href: 'tel:+914520000000',
    sales: '+91 452 000 0001',
    service: '+91 452 000 0002',
    spares: '+91 452 000 0003',
    note: '[verify all numbers before publishing]',
  },
  whatsapp: {
    href: 'https://wa.me/914520000000?text=Hello%20Pralcka%2C%20I%20would%20like%20to%20discuss%20a%20crushing%20requirement.',
    display: '+91 452 000 0000',
  },
  email: {
    sales: 'sales@pralcka.com',
    service: 'service@pralcka.com',
    spares: 'spares@pralcka.com',
    careers: 'careers@pralcka.com',
    general: 'info@pralcka.com',
  },
  hours: 'Monday to Saturday, 09:00–18:00 IST',
  hoursNote: '[confirm business hours]',
  responseExpectation: 'Enquiries are acknowledged within one working day.',
  responseNote: '[confirm response commitment before publishing]',
  mapEmbed:
    'https://www.google.com/maps?q=Melamathur,+Madurai,+Tamil+Nadu,+India&output=embed',
  social: {
    linkedin: '#',
    youtube: '#',
  },
}

export const trustPoints = [
  { value: '1985', label: 'Manufacturing heritage', detail: 'Engineering roots in Madurai' },
  { value: '100%', label: 'In-house manufacturing', detail: 'Fabrication, machining and assembly' },
  { value: 'CNC', label: 'Precision machining', detail: 'With in-process inspection' },
  { value: '3', label: 'Mobility classes', detail: 'Track, wheeled and stationary' },
  { value: 'Turnkey', label: 'Plant capability', detail: 'Layout, supply and commissioning' },
  { value: 'Parts', label: 'Spares and support', detail: 'Service and maintenance teams' },
]

export const contactRoutes = [
  {
    id: 'sales',
    label: 'Sales enquiry',
    description: 'New equipment, plant configuration and pricing.',
    email: 'sales@pralcka.com',
    phone: '+91 452 000 0001',
    icon: 'quote',
  },
  {
    id: 'service',
    label: 'Service request',
    description: 'Breakdown support, commissioning and maintenance.',
    email: 'service@pralcka.com',
    phone: '+91 452 000 0002',
    icon: 'wrench',
  },
  {
    id: 'spares',
    label: 'Spare-parts enquiry',
    description: 'Part identification, availability and dispatch.',
    email: 'spares@pralcka.com',
    phone: '+91 452 000 0003',
    icon: 'package',
  },
  {
    id: 'dealer',
    label: 'Dealer / partnership',
    description: 'Territory representation and international partnerships.',
    email: 'sales@pralcka.com',
    phone: '+91 452 000 0001',
    icon: 'handshake',
  },
  {
    id: 'careers',
    label: 'Careers',
    description: 'Engineering, manufacturing and field-service roles.',
    email: 'careers@pralcka.com',
    phone: '+91 452 000 0000',
    icon: 'users',
  },
]

export const materialOptions = [
  { value: 'hard-rock', label: 'Hard rock (granite, basalt, dolerite)' },
  { value: 'limestone', label: 'Limestone' },
  { value: 'iron-ore', label: 'Iron ore and minerals' },
  { value: 'gravel', label: 'River gravel and natural sand' },
  { value: 'c-and-d', label: 'Construction and demolition waste' },
  { value: 'other', label: 'Other (describe in message)' },
]

export const outputOptions = [
  { value: 'aggregate', label: 'Aggregates (20 / 12 / 6 mm)' },
  { value: 'm-sand', label: 'Manufactured sand (M-Sand)' },
  { value: 'road', label: 'Road base and sub-base material' },
  { value: 'ballast', label: 'Railway ballast' },
  { value: 'other', label: 'Other / mixed output' },
]

export const stageOptions = [
  { value: 'primary', label: 'Primary crushing' },
  { value: 'secondary', label: 'Secondary crushing' },
  { value: 'tertiary', label: 'Tertiary crushing / shaping' },
  { value: 'screening', label: 'Screening and classification' },
  { value: 'washing', label: 'Washing and fines recovery' },
]

export const mobilityOptions = [
  { value: 'stationary', label: 'Stationary plant' },
  { value: 'wheeled', label: 'Wheeled / portable' },
  { value: 'track', label: 'Track-mounted' },
]
