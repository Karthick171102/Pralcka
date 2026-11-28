export const solutions = [
  {
    slug: 'primary-crushing',
    name: 'Primary crushing',
    art: 'trackJaw',
    summary:
      'Take run-of-mine rock from the face to a conveyable product with a primary stage sized around your feed, not around a catalogue page.',
    challenge:
      'Primary stages fail for predictable reasons: the feed opening is too small for the blast profile, fines are crushed twice because nothing scalps them, or the unit cannot follow the face and haul distance quietly eats the margin. The primary is also where unplanned stops are most expensive, because everything downstream stops with it.',
    approach:
      'Pralcka starts with the blast profile, lump size, fines content and how the bench will advance. From there we select the feed opening, scalping arrangement and mobility class. A stationary jaw suits a fixed pit with a stable haul plan; a track or wheeled unit suits a moving face or a contract with a defined end date.',
    equipment: [
      { slug: 'track-jaw-prime', role: 'Track-mounted primary for a moving face' },
      { slug: 'jaw-crusher', role: 'Stationary primary for fixed, high-tonnage pits' },
      { slug: 'wheeled-jaw-smart', role: 'Portable primary with electric drive' },
      { slug: 'grizzly-vibro-feeder', role: 'Scalping and controlled feed' },
    ],
    flow: [
      { title: 'Feed', detail: 'Run-of-mine rock is dumped into the hopper by truck or loader.' },
      { title: 'Scalp', detail: 'The grizzly section removes undersize before the chamber.' },
      { title: 'Crush', detail: 'The jaw reduces oversize to a conveyable primary product.' },
      { title: 'Discharge', detail: 'A folding conveyor stockpiles or transfers to the next stage.' },
    ],
    outcomes: [
      'Fewer fines crushed twice',
      'Shorter haul distance where the face moves',
      'A primary product sized for the secondary stage',
      'Predictable wear-part consumption',
    ],
    considerations: [
      'Maximum lump size and slab shape from the blast, not the average',
      'Fines and clay content, especially in the wet season',
      'Whether the face moves and how often the plant would need to relocate',
      'Transport permits and axle loads if the unit is mobile',
      'Power availability if choosing an electric-drive plant',
    ],
    caseStudy: 'hard-rock-primary',
    related: ['track-jaw-prime', 'jaw-crusher', 'grizzly-vibro-feeder'],
    seo: {
      title: 'Primary Crushing Solutions — Jaw Crushers and Plants | Pralcka',
      description:
        'Primary crushing solutions for quarries and mines: stationary jaw crushers, track-mounted and wheeled primary plants with grizzly scalping. Engineered by Pralcka.',
    },
  },
  {
    slug: 'secondary-tertiary-crushing',
    name: 'Secondary and tertiary crushing',
    art: 'cone',
    summary:
      'Turn primary rock into saleable aggregate with a reduction and shaping circuit that holds its grading shift after shift.',
    challenge:
      'Secondary and tertiary circuits are where product quality is decided. A cone that is starved then overloaded produces inconsistent shape and short liner life. A tertiary stage that is asked to do too much reduction generates excess fines. And a plant that cannot adjust its setting without stopping loses hours every time the feed changes.',
    approach:
      'We size the secondary stage for a realistic reduction ratio, then decide whether the tertiary duty needs a cone, a VSI or both. Screening between stages is treated as part of the crusher selection, not an afterthought. Hydraulic setting control and load-based feeding keep the chamber stable through normal feed variation.',
    equipment: [
      { slug: 'ht-cone-crusher', role: 'Secondary reduction in stationary plants' },
      { slug: 'gt-cone-crusher', role: 'Tertiary fine reduction' },
      { slug: 'vsi', role: 'Shaping and sand production' },
      { slug: 'track-cone-prime', role: 'Mobile secondary reduction' },
      { slug: 'vibrating-screen', role: 'Inter-stage screening and closed circuit' },
    ],
    flow: [
      { title: 'Screen', detail: 'Primary product is screened; undersize bypasses the secondary.' },
      { title: 'Secondary', detail: 'A cone reduces oversize to a controlled intermediate product.' },
      { title: 'Screen', detail: 'Intermediate product is split into saleable sizes and oversize.' },
      { title: 'Tertiary', detail: 'A cone or VSI reduces oversize and improves shape.' },
      { title: 'Recirculate', detail: 'Oversize returns to the tertiary crusher in closed circuit.' },
    ],
    outcomes: [
      'More consistent grading across the shift',
      'Better cubical shape where the market pays for it',
      'Lower circulating load through correct screen sizing',
      'Setting changes without extended downtime',
    ],
    considerations: [
      'Reduction ratio per stage and the resulting circulating load',
      'Whether shape or reduction is the primary goal',
      'Screen area and deck configuration between stages',
      'Surge capacity to keep the chamber evenly fed',
      'Wear-cost per tonne over a full liner cycle',
    ],
    caseStudy: 'screening-upgrade',
    related: ['ht-cone-crusher', 'gt-cone-crusher', 'vsi', 'vibrating-screen'],
    seo: {
      title: 'Secondary and Tertiary Crushing Solutions | Pralcka',
      description:
        'Cone and VSI circuits for secondary and tertiary crushing. Stable grading, better shape and controlled circulating load. Engineered by Pralcka, Madurai.',
    },
  },
  {
    slug: 'aggregate-production',
    name: 'Aggregate production',
    art: 'screen',
    summary:
      'A complete aggregate plant configured around the sizes your market buys, from primary feed to stockpile.',
    challenge:
      'Aggregate producers often inherit a plant built for a different product mix. A new buyer wants 20 mm, the road contractor wants 40 mm, and the concrete market wants a tight 12 mm with good shape. Changing demand exposes bottlenecks that were always there: undersized screens, conveyors running above design, or a tertiary crusher with no room to adjust.',
    approach:
      'We design backwards from the product mix. The required fractions set the screen decks and apertures; the reduction ratios set the crusher stages; the stockpile plan sets conveyor heights and yard layout. The result is a plant that can flex between product mixes without running every crusher at its limit.',
    equipment: [
      { slug: 'jaw-crusher', role: 'Primary reduction' },
      { slug: 'ht-cone-crusher', role: 'Secondary reduction' },
      { slug: 'vsi', role: 'Shape correction' },
      { slug: 'vibrating-screen', role: 'Product splitting' },
      { slug: 'vibro-feeder', role: 'Controlled inter-stage feed' },
    ],
    flow: [
      { title: 'Primary', detail: 'Jaw crushing to a conveyable feed size.' },
      { title: 'Secondary', detail: 'Cone reduction to the target intermediate size.' },
      { title: 'Screen', detail: 'Splitting into 40 / 20 / 12 / 6 mm and oversize.' },
      { title: 'Shape', detail: 'VSI shaping where cubicity is a market requirement.' },
      { title: 'Stockpile', detail: 'Conveyors deliver to separated product bays.' },
    ],
    outcomes: [
      'A product mix that matches demand',
      'Reduced rehandling and contamination between products',
      'Screen and conveyor capacity that matches the crushers',
      'Room to adjust when the market changes',
    ],
    considerations: [
      'Target fractions and their permitted tolerances',
      'Flakiness and elongation limits in your market',
      'Stockpile capacity and separation',
      'Dust control and water availability',
      'Whether the plant will be expanded later',
    ],
    caseStudy: 'turnkey-plant',
    related: ['jaw-crusher', 'ht-cone-crusher', 'vibrating-screen', 'vsi'],
    seo: {
      title: 'Aggregate Production Plants — Crushing and Screening | Pralcka',
      description:
        'Complete aggregate production plants configured around your product mix, from primary crushing to screened stockpiles. Turnkey design by Pralcka, India.',
    },
  },
  {
    slug: 'manufactured-sand',
    name: 'Manufactured sand (M-Sand)',
    art: 'vsi',
    summary:
      'A sand circuit built around grading, shape and fines control — not just a VSI added to the end of an aggregate plant.',
    challenge:
      'M-Sand is a specification product, not a by-product. Producers run into trouble when the VSI feed is inconsistent, when the screen cuts do not match the target grading, or when excess ultrafines are left in the product. Water availability and fines disposal can then become the constraint that decides whether the plant is profitable.',
    approach:
      'We start with the raw material and the target specification, then set the crushing and classification stages together. A cone prepares a controlled feed, a VSI shapes it, screens make the cuts, and a Sandrop or Finewash system manages fines and dewatering. The water circuit is designed at the same time, because it determines product consistency and operating cost.',
    equipment: [
      { slug: 'vsi', role: 'Sand shaping and production' },
      { slug: 'gt-cone-crusher', role: 'Feed preparation' },
      { slug: 'sandrop', role: 'Classification and dewatering' },
      { slug: 'finewash', role: 'Washing and fines recovery' },
      { slug: 'vibrating-screen', role: 'Grading into sand cuts' },
    ],
    flow: [
      { title: 'Prepare', detail: 'Cone-crushed 0–10 mm feed is screened to the VSI feed size.' },
      { title: 'Shape', detail: 'The VSI reduces and shapes the feed into sand.' },
      { title: 'Classify', detail: 'Sandrop or Finewash removes excess fines and controls grading.' },
      { title: 'Dewater', detail: 'Dewatering produces a stackable, transportable sand.' },
      { title: 'Test', detail: 'Final grading and fines are checked against the target specification.' },
    ],
    outcomes: [
      'A sand product with controlled fines and grading',
      'Better yield from the same raw material',
      'Lower pond-cleaning load where fines are recovered',
      'A circuit that can be tuned as the feed changes',
    ],
    considerations: [
      'Target grading and fines limits for your market',
      'Raw-material consistency and clay content',
      'Water availability and recirculation strategy',
      'Fines or filter-cake disposal plan',
      'Whether the product needs washing for silt removal',
    ],
    caseStudy: 'msand-circuit',
    related: ['vsi', 'sandrop', 'finewash', 'vibrating-screen'],
    seo: {
      title: 'M-Sand Plant Solutions — VSI, Classification and Washing | Pralcka',
      description:
        'Manufactured sand plants combining VSI shaping, screening, classification and dewatering. Build a consistent M-Sand product with Pralcka, Madurai.',
    },
  },
  {
    slug: 'sand-washing-fines-recovery',
    name: 'Sand washing and fines recovery',
    art: 'finewash',
    summary:
      'Meet silt and grading limits while keeping the useful fines you paid to crush.',
    challenge:
      'Washing is often treated as a cost centre until product quality or pond capacity becomes a problem. Sending fine sand to the pond wastes saleable material and creates a growing maintenance liability. Under-washing leaves silt in the product; over-washing removes fines that help grading and yield.',
    approach:
      'We match the wash and classification circuit to the feed gradation and the target specification. Fines recovery is included where the economics justify it, and the water circuit is designed for the site — recirculation pond, thickener or a combination. The aim is a stable product, not simply clearer water.',
    equipment: [
      { slug: 'finewash', role: 'Washing, classification and fines recovery' },
      { slug: 'sandrop', role: 'Compact classification and dewatering' },
      { slug: 'vibrating-screen', role: 'Feed preparation and dewatering support' },
      { slug: 'vsi', role: 'Upstream sand production' },
    ],
    flow: [
      { title: 'Feed', detail: 'Raw sand or VSI product is fed as a slurry.' },
      { title: 'Wash', detail: 'Silt and clay are separated from the sand.' },
      { title: 'Recover', detail: 'A fines recovery stage captures usable material.' },
      { title: 'Dewater', detail: 'Dewatering produces a handleable product.' },
      { title: 'Recirculate', detail: 'Process water returns to the pond or thickener.' },
    ],
    outcomes: [
      'Sand that meets the target silt limit',
      'Higher saleable yield from the same feed',
      'Less frequent pond desilting',
      'More consistent product moisture',
    ],
    considerations: [
      'Feed gradation and clay content',
      'Target silt and fines limits',
      'Water source, recirculation and make-up demand',
      'Disposal or sale route for recovered fines',
      'Space available for ponds or a thickener',
    ],
    caseStudy: 'msand-circuit',
    related: ['finewash', 'sandrop', 'vibrating-screen'],
    seo: {
      title: 'Sand Washing and Fines Recovery Plants | Pralcka',
      description:
        'Sand washing, classification and fines recovery systems for M-Sand and natural sand. Controlled silt, higher yield and lower pond load. By Pralcka.',
    },
  },
  {
    slug: 'screening-classification',
    name: 'Screening and classification',
    art: 'screen',
    summary:
      'Get the split right. Screen area, media and deck configuration decide whether the rest of the plant performs.',
    challenge:
      'A screen is often the cheapest item to undersize and the most expensive to get wrong. Too little area and the plant recirculates more than it should; the wrong media and product goes off-spec; poor feed distribution and one side of the deck wears out first. Operators then compensate by tightening crushers, which generates more fines and makes the problem worse.',
    approach:
      'We size screens against the actual circulating load and required cuts, then select media and deck arrangement for the wear environment. Feed distribution, chute design and dust control are part of the same layout. Where a plant is being upgraded, we assess the existing structure before recommending a larger screen.',
    equipment: [
      { slug: 'vibrating-screen', role: 'Aggregate and sand classification' },
      { slug: 'vibro-feeder', role: 'Even feed distribution' },
      { slug: 'sandrop', role: 'Wet classification of sand' },
      { slug: 'finewash', role: 'Washing and dewatering' },
    ],
    flow: [
      { title: 'Feed', detail: 'Material is distributed across the full deck width.' },
      { title: 'Stratify', detail: 'Circular motion stratifies the bed by size.' },
      { title: 'Split', detail: 'Each deck makes a product cut.' },
      { title: 'Collect', detail: 'Chutes direct fractions to conveyors and stockpiles.' },
    ],
    outcomes: [
      'Products that stay within specification',
      'Lower circulating load through the crushers',
      'More even media wear across the deck',
      'Capacity that matches the rest of the plant',
    ],
    considerations: [
      'Required cuts and tolerances',
      'Bulk density and moisture of the feed',
      'Circulating load in closed circuit',
      'Media type and wear cost',
      'Structure and headroom for a retrofit',
    ],
    caseStudy: 'screening-upgrade',
    related: ['vibrating-screen', 'vibro-feeder', 'sandrop'],
    seo: {
      title: 'Screening and Classification Solutions | Pralcka',
      description:
        'Vibrating screen solutions for aggregate and sand classification, sized around product cuts and circulating load. Screens and feeders by Pralcka, India.',
    },
  },
  {
    slug: 'mobile-crushing-plants',
    name: 'Mobile crushing plants',
    art: 'trackCone',
    summary:
      'Track and wheeled plants for contracts, moving faces and sites where a foundation is not an option.',
    challenge:
      'Mobility is not free. Tracked plants carry their own power and undercarriage, which adds capital and maintenance; wheeled plants need a hardstand and a power supply. Moving a plant repeatedly exposes transport permits, setup time and reconnection costs that are easy to underestimate when comparing against a stationary installation.',
    approach:
      'We help you choose the mobility class against the real site plan: how many locations, how often, how far, and what power is available. The plant configuration is then built around the primary, secondary and screening duties you need to repeat. For contract work, we favour configurations that can be relocated without a crane and commissioned quickly.',
    equipment: [
      { slug: 'track-jaw-prime', role: 'Mobile primary crushing' },
      { slug: 'track-cone-prime', role: 'Mobile secondary crushing' },
      { slug: 'track-vsi-prime', role: 'Mobile shaping and sand' },
      { slug: 'wheeled-jaw-smart', role: 'Towable primary with electric drive' },
      { slug: 'wheeled-cone-smart', role: 'Towable secondary crushing' },
    ],
    flow: [
      { title: 'Assess', detail: 'Map the sites, haul distances, power and permits.' },
      { title: 'Configure', detail: 'Select track or wheeled units for each stage.' },
      { title: 'Transport', detail: 'Plan low-bed movements and site access.' },
      { title: 'Set up', detail: 'Position, level, connect and commission.' },
      { title: 'Produce', detail: 'Run the circuit and adjust to the feed.' },
    ],
    outcomes: [
      'Crushing close to the face or demolition area',
      'Reduced material haulage',
      'A plant that can be redeployed as contracts change',
      'Lower site civil works than a stationary plant',
    ],
    considerations: [
      'Number and frequency of relocations',
      'Transport permits and route restrictions',
      'Power availability versus diesel operation',
      'Hardstand and drainage for wheeled units',
      'Local support and spare-parts access',
    ],
    caseStudy: 'wheeled-multi-site',
    related: ['track-jaw-prime', 'track-cone-prime', 'wheeled-jaw-smart', 'wheeled-cone-smart'],
    seo: {
      title: 'Mobile Crushing Plants — Track and Wheeled | Pralcka',
      description:
        'Track-mounted and wheeled crushing plants for quarries, contracts and demolition sites. Primary, secondary and shaping configurations by Pralcka.',
    },
  },
  {
    slug: 'turnkey-crushing-plants',
    name: 'Turnkey crushing and screening plants',
    art: 'jaw',
    summary:
      'One engineering team for layout, equipment, structures, installation and commissioning.',
    challenge:
      'A plant assembled from separately purchased machines rarely performs as designed. Interfaces are where capacity disappears: a conveyor that cannot take the peak rate, a screen with too little area, a crusher with no surge capacity. When something underperforms, the buyer is left coordinating between vendors who each point at the other.',
    approach:
      'Pralcka engineers the plant as a system. We start with the feed, product mix and site constraints, then size each stage and the interconnecting equipment together. Structures, chutes, conveyors and dust control are coordinated with the machines. Installation and commissioning are handled by the same team, so performance is proven against the design intent rather than assumed.',
    equipment: [
      { slug: 'jaw-crusher', role: 'Primary stage' },
      { slug: 'ht-cone-crusher', role: 'Secondary stage' },
      { slug: 'vsi', role: 'Tertiary shaping' },
      { slug: 'vibrating-screen', role: 'Screening and product splitting' },
      { slug: 'grizzly-vibro-feeder', role: 'Primary feed and scalping' },
    ],
    flow: [
      { title: 'Brief', detail: 'Material, capacity, product mix and site constraints.' },
      { title: 'Engineer', detail: 'Mass balance, equipment selection and layout.' },
      { title: 'Fabricate', detail: 'In-house manufacturing and inspection.' },
      { title: 'Install', detail: 'Erection, alignment and utility connections.' },
      { title: 'Commission', detail: 'Load testing, tuning and operator handover.' },
    ],
    outcomes: [
      'A single point of accountability for plant performance',
      'Equipment sized as a system, not in isolation',
      'Layouts that account for maintenance access and stockpiles',
      'Commissioning against agreed operating targets',
    ],
    considerations: [
      'Quality of the feed data used for design',
      'Site power, water and access',
      'Phasing if the plant will be built in stages',
      'Operator training and handover',
      'Spares and service plan after commissioning',
    ],
    caseStudy: 'turnkey-plant',
    related: ['jaw-crusher', 'ht-cone-crusher', 'vibrating-screen', 'grizzly-vibro-feeder'],
    seo: {
      title: 'Turnkey Crushing and Screening Plants | Pralcka',
      description:
        'Turnkey crushing and screening plant design, manufacturing, installation and commissioning from a single engineering team. Pralcka, Madurai, India.',
    },
  },
  {
    slug: 'c-and-d-recycling',
    name: 'Construction and demolition waste recycling',
    art: 'trackJaw',
    summary:
      'Turn demolition rubble into reusable aggregate with a plant built for rebar, dust and variable feed.',
    challenge:
      'C&D feed is unpredictable. Concrete lumps arrive with rebar, brick, tile, soil and timber. A plant designed for clean quarry rock will suffer: blocked chambers, damaged conveyors and dust that exceeds what a residential or urban site can tolerate. Feed variability also makes capacity guarantees difficult.',
    approach:
      'We configure the plant around the realities of demolition feed: a robust primary with metal separation, generous scalping, and conveyors and chutes that can handle irregular shapes. Dust suppression and noise are treated as design requirements, especially for urban sites. Where the output is a specification product, screening and light-material separation are included.',
    equipment: [
      { slug: 'track-jaw-prime', role: 'Mobile primary reduction with magnet option' },
      { slug: 'jaw-crusher', role: 'Stationary primary for fixed recycling yards' },
      { slug: 'vibrating-screen', role: 'Screening recycled aggregate' },
      { slug: 'grizzly-vibro-feeder', role: 'Scalping and feed control' },
    ],
    flow: [
      { title: 'Receive', detail: 'Demolition waste is sorted to remove gross contamination.' },
      { title: 'Scalp', detail: 'Fines and soil are removed before crushing.' },
      { title: 'Crush', detail: 'A jaw reduces concrete and masonry rubble.' },
      { title: 'Separate', detail: 'A magnet removes rebar; screens split the product.' },
      { title: 'Stockpile', detail: 'Recycled aggregate is stockpiled by size.' },
    ],
    outcomes: [
      'Reuse of demolition material on site or in new work',
      'Reduced landfill and transport cost',
      'A plant that tolerates variable feed',
      'Dust and noise managed for urban locations',
    ],
    considerations: [
      'Feed composition and contamination level',
      'Rebar and tramp-metal removal',
      'Dust and noise limits for the site',
      'Output specification for recycled aggregate',
      'Space for sorting and stockpiles',
    ],
    caseStudy: 'c-and-d',
    related: ['track-jaw-prime', 'jaw-crusher', 'vibrating-screen'],
    seo: {
      title: 'C&D Waste Recycling Crushing Plants | Pralcka',
      description:
        'Construction and demolition waste recycling plants with metal separation, scalping and dust control. Track and stationary configurations by Pralcka.',
    },
  },
]

export const getSolution = (slug) => solutions.find((s) => s.slug === slug)
