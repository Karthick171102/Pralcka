export const resourceTypes = ['All', 'Brochure', 'Handbook', 'Technical guide', 'Video', 'Article', 'FAQ']

export const resources = [
  {
    slug: 'track-series-brochure',
    type: 'Brochure',
    title: 'Track Series range brochure',
    description:
      'Track Jaw Prime, Track Cone Prime and Track VSI Prime — configurations, applications and indicative capacities.',
    meta: 'PDF · 8 pages [attach current revision]',
    audience: 'Quarry owners and contractors',
    action: 'Request brochure',
  },
  {
    slug: 'wheeled-series-brochure',
    type: 'Brochure',
    title: 'Wheeled Series range brochure',
    description:
      'Portable electric-drive jaw, cone and VSI plants, including transport and setup considerations.',
    meta: 'PDF · 8 pages [attach current revision]',
    audience: 'Producers moving between leases',
    action: 'Request brochure',
  },
  {
    slug: 'crusher-range-brochure',
    type: 'Brochure',
    title: 'Stationary crusher range',
    description:
      'Jaw crushers, HT and GT cone crushers, and VSI — selection guidance for primary, secondary and tertiary duty.',
    meta: 'PDF · 12 pages [attach current revision]',
    audience: 'Plant managers and consultants',
    action: 'Request brochure',
  },
  {
    slug: 'washing-range-brochure',
    type: 'Brochure',
    title: 'Washing and classification range',
    description:
      'Finewash and Sandrop — washing, fines recovery, classification and dewatering configurations.',
    meta: 'PDF · 6 pages [attach current revision]',
    audience: 'M-Sand producers',
    action: 'Request brochure',
  },
  {
    slug: 'plant-handbook',
    type: 'Handbook',
    title: 'Crushing and screening plant handbook',
    description:
      'A practical reference for plant layout, stage selection, screen sizing and the questions to settle before ordering equipment.',
    meta: 'PDF · 24 pages [in preparation]',
    audience: 'Project engineers',
    action: 'Request advance copy',
  },
  {
    slug: 'primary-selection-guide',
    type: 'Technical guide',
    title: 'Selecting a primary crusher for Indian quarry conditions',
    description:
      'How blast profile, lump size, fines content and haul distance should drive the choice between stationary, wheeled and tracked primary units.',
    meta: 'PDF · 10 pages [in preparation]',
    audience: 'Quarry owners and consultants',
    action: 'Request guide',
  },
  {
    slug: 'm-sand-grading-guide',
    type: 'Technical guide',
    title: 'M-Sand grading and fines control',
    description:
      'A practical walkthrough of VSI feed preparation, screen cuts, classification settings and the water circuit.',
    meta: 'PDF · 12 pages [in preparation]',
    audience: 'M-Sand producers',
    action: 'Request guide',
  },
  {
    slug: 'plant-walkthrough',
    type: 'Video',
    title: 'Inside a Pralcka crushing plant',
    description:
      'A walkthrough of a three-stage plant, from grizzly feed to screened stockpiles, with commentary from the engineering team.',
    meta: 'Video · 6–8 min [to be filmed]',
    audience: 'All buyers',
    action: 'Notify me when published',
  },
  {
    slug: 'factory-tour',
    type: 'Video',
    title: 'Factory tour: fabrication to dispatch',
    description:
      'Fabrication, CNC machining, assembly and inspection — how a Pralcka crusher is built and checked.',
    meta: 'Video · 4–6 min [to be filmed]',
    audience: 'Procurement and quality teams',
    action: 'Notify me when published',
  },
  {
    slug: 'throughput-vs-capacity',
    type: 'Article',
    title: 'Nameplate capacity is not plant throughput',
    description:
      'Why the number on a brochure rarely matches the number on the weighbridge, and which variables you can actually control.',
    meta: 'Field note · 4 min read',
    audience: 'Owners and plant managers',
    action: 'Read field note',
    body: [
      'A crusher\'s published capacity is a test condition, not a promise about your site. It assumes a feed gradation, a bulk density, a moisture content and a continuous, well-distributed feed. Change any one of those and the achievable output changes with it.',
      'The first variable to check is what actually arrives at the chamber. If the grizzly is bypassing too little, already-sized material is being crushed again. If the feed is segregated, one side of the chamber does more work than the other. If the hopper is charged in surges, the crusher alternates between starvation and overload.',
      'The second is the downstream circuit. A crusher can only produce what the screen and conveyors can take away. In many plants the crusher is blamed for a bottleneck that sits on the screen deck or at a transfer point.',
      'The practical approach is to measure, not assume: belt scale or weighbridge output, crusher power draw, chamber level, screen efficiency and product grading. Then change one variable at a time. That is also the basis on which Pralcka reviews a plant after commissioning.',
    ],
  },
  {
    slug: 'tracked-or-wheeled',
    type: 'Article',
    title: 'Tracked or wheeled? Start with the site plan',
    description:
      'Mobility is a logistics decision before it is an equipment decision. A framework for comparing the two.',
    meta: 'Field note · 5 min read',
    audience: 'Contractors and producers',
    action: 'Read field note',
    body: [
      'A tracked plant carries its own power and undercarriage. A wheeled plant usually runs on grid power and needs a hardstand. Neither is universally better; they solve different problems.',
      'Start with the number of relocations and the distance between them. A tracked unit earns its capital when the plant moves frequently and stays close to the material. A wheeled plant earns its keep when it moves a few times a year, stays long enough to justify a power connection, and benefits from lower energy cost per tonne.',
      'Then check the route. Transport permits, axle loads, bridge restrictions and site access can erase the theoretical advantage of either format. A plant that takes two days to permit and one day to set up is not mobile in any useful sense.',
      'Finally, look at the downstream circuit. A mobile primary without a mobile secondary and screen is only partly mobile. Decide how much of the plant needs to move before choosing the mobility class of any single unit.',
    ],
  },
  {
    slug: 'crusher-faqs',
    type: 'FAQ',
    title: 'Equipment and plant FAQs',
    description:
      'Common questions on capacity, feed size, power, spares, installation and service — answered without brochure language.',
    meta: 'Reference · updated quarterly',
    audience: 'All buyers',
    action: 'Read FAQs',
  },
]

export const getResource = (slug) => resources.find((r) => r.slug === slug)

export const homepageFaqs = [
  {
    q: 'How do I choose between a track-mounted, wheeled and stationary plant?',
    a: 'Start with how often the plant will move and what power is available. Track-mounted units suit a moving face or frequent relocation; wheeled units suit sites where the plant moves occasionally and grid power is reliable; stationary plants suit long-life pits with a stable layout. Capacity and product mix then determine the equipment within that class.',
  },
  {
    q: 'Can Pralcka configure a complete plant, not just supply a crusher?',
    a: 'Yes. Pralcka engineers complete crushing, screening and washing plants — process design, equipment selection, layout, installation and commissioning — with the machines and the interfaces between them treated as one system.',
  },
  {
    q: 'What information should I send with an enquiry?',
    a: 'Material type, maximum feed size, required output in TPH, target product sizes, site location, mobility preference and expected start date. A feed sample report, site layout or existing plant flow sheet is useful if available. The more specific the input, the more useful the first response.',
  },
  {
    q: 'Are spare parts available for existing Pralcka machines?',
    a: 'Pralcka supports its installed base with wear parts and critical spares. Share the machine model, serial number and photographs so the correct part can be identified before dispatch. [verify stock and lead-time policy]',
  },
  {
    q: 'Does Pralcka provide installation and commissioning?',
    a: 'Yes, installation and commissioning support is part of the turnkey scope, including alignment checks, load testing, tuning and operator handover. The exact scope is agreed with the order.',
  },
]
