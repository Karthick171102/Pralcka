/**
 * Reference installation profiles.
 * Customer names, quotations and measured outcomes are published only with
 * written approval. Until approval is recorded, profiles are marked accordingly
 * and figures remain placeholders. Replace the `status` and `outcomes` values
 * once evidence is signed off. See docs/08-content-verification-register.md.
 */
export const projects = [
  {
    id: 'hard-rock-primary',
    title: 'Tracked primary follows a moving granite bench',
    art: 'trackJaw',
    machine: 'Track Jaw Prime',
    location: 'Tamil Nadu',
    application: 'Hard-rock quarry — primary crushing',
    configuration: 'Track Jaw Prime → vibrating screen → stockpile',
    scope: 'Primary crushing close to the working face, with screened fines bypassing the chamber.',
    outcomes: [
      { label: 'Target throughput', value: '200 TPH [verify]' },
      { label: 'Haul distance', value: 'Reduced versus fixed primary [verify]' },
      { label: 'Configuration', value: 'Single tracked primary unit' },
    ],
    status: 'Customer approval pending',
    note: 'Site name, photographs and measured output to be added after written approval.',
  },
  {
    id: 'msand-circuit',
    title: 'M-Sand circuit for a granite quarry',
    art: 'vsi',
    machine: 'VSI + Sandrop',
    location: 'South India',
    application: 'Manufactured sand production',
    configuration: 'Cone crusher → VSI → vibrating screen → Sandrop → dewatered sand',
    scope: 'Tertiary shaping and classification to produce a consistent M-Sand product from granite.',
    outcomes: [
      { label: 'Target sand output', value: '90 TPH [verify]' },
      { label: 'Product', value: 'M-Sand with controlled fines [verify]' },
      { label: 'Water circuit', value: 'Recirculation with make-up [verify]' },
    ],
    status: 'Customer approval pending',
    note: 'Grading reports and product test certificates to be attached when released.',
  },
  {
    id: 'turnkey-plant',
    title: 'Three-stage turnkey aggregate plant',
    art: 'jaw',
    machine: 'Jaw + HT Cone + VSI',
    location: 'India',
    application: 'Aggregate production',
    configuration: 'Grizzly feeder → jaw → HT cone → screen → VSI → product screens',
    scope: 'Complete plant engineering, equipment supply, installation and commissioning.',
    outcomes: [
      { label: 'Design capacity', value: '300 TPH [verify]' },
      { label: 'Product mix', value: '40 / 20 / 12 / 6 mm [verify]' },
      { label: 'Scope', value: 'Design to commissioning' },
    ],
    status: 'Customer approval pending',
    note: 'Plant layout, commissioning report and customer reference to be added after approval.',
  },
  {
    id: 'c-and-d',
    title: 'Mobile jaw for demolition waste recycling',
    art: 'wheelJaw',
    machine: 'Wheeled Jaw Smart',
    location: 'Metro project, India',
    application: 'Construction and demolition waste',
    configuration: 'Wheeled jaw → magnet → screen → recycled aggregate',
    scope: 'Recycling concrete rubble into reusable aggregate close to the demolition area.',
    outcomes: [
      { label: 'Target throughput', value: '120 TPH [verify]' },
      { label: 'Metal removal', value: 'Overband magnet option' },
      { label: 'Mobility', value: 'Relocated between project phases' },
    ],
    status: 'Customer approval pending',
    note: 'Dust and noise monitoring data to be added if approved for publication.',
  },
  {
    id: 'wheeled-multi-site',
    title: 'Wheeled plant serving two leases',
    art: 'wheelCone',
    machine: 'Wheeled Jaw Smart + Wheeled Cone Smart',
    location: 'Karnataka',
    application: 'Aggregate production across two sites',
    configuration: 'Wheeled jaw → wheeled cone → vibrating screen',
    scope: 'Portable electric-drive plant that moves between two quarry leases.',
    outcomes: [
      { label: 'Design capacity', value: '150 TPH [verify]' },
      { label: 'Setup', value: 'Landing legs on compacted hardstand' },
      { label: 'Relocations', value: 'Frequency to be confirmed' },
    ],
    status: 'Customer approval pending',
    note: 'Relocation timeline and power-consumption data to be supplied.',
  },
  {
    id: 'screening-upgrade',
    title: 'Screening upgrade removes a plant bottleneck',
    art: 'screen',
    machine: 'Vibrating Screen',
    location: 'Tamil Nadu',
    application: 'Aggregate grading',
    configuration: 'Existing crushing line → new multi-deck screen',
    scope: 'Replace an undersized screen and reconfigure product cuts to match market demand.',
    outcomes: [
      { label: 'Screen configuration', value: 'Four-deck [verify]' },
      { label: 'Effect', value: 'Reduced recirculating load [verify]' },
      { label: 'Product mix', value: 'Reconfigured to market demand [verify]' },
    ],
    status: 'Customer approval pending',
    note: 'Before-and-after throughput data to be verified before publication.',
  },
]

export const getProject = (id) => projects.find((p) => p.id === id)
