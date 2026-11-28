export const crusherProducts = [
  {
    slug: 'jaw-crusher',
    name: 'Jaw Crusher',
    familyKey: 'crushers',
    family: 'Crushers',
    category: 'Stationary primary jaw crusher',
    mobility: 'Stationary',
    stages: ['Primary'],
    art: 'jaw',
    tagline: 'The primary stage your plant is built around.',
    summary:
      'Heavy-duty single-toggle jaw crushers for stationary primary duty, sized to accept run-of-mine feed and deliver a consistent primary product.',
    description:
      'Pralcka jaw crushers form the primary stage of stationary and turnkey plants. The crusher frame, swing jaw and toggle assembly are designed for continuous duty with hard rock, and the feed opening is matched to the mining method so that primary rock can be accepted without excessive secondary breaking. Jaw plates are reversible, and the discharge setting is adjustable to balance throughput against the downstream reduction ratio.',
    bestFor: [
      'Stationary quarry primary stations',
      'Turnkey aggregate and M-Sand plants',
      'Mining and mineral primary reduction',
      'C&D recycling primary processing',
    ],
    highlights: [
      { value: 'Up to 900', label: 'Feed opening (mm)*' },
      { value: '60–350', label: 'Capacity (TPH)*' },
      { value: '75–200', label: 'Motor range (kW)*' },
    ],
    features: [
      {
        title: 'Heavy-duty fabricated frame',
        body: 'A rigid frame and swing-jaw assembly are built for continuous primary duty rather than intermittent operation.',
      },
      {
        title: 'Reversible jaw plates',
        body: 'Manganese jaw plates can be rotated to extend service life before replacement.',
      },
      {
        title: 'Adjustable discharge setting',
        body: 'Setting changes let the plant balance primary throughput with the reduction required downstream.',
      },
      {
        title: 'Oversized bearings',
        body: 'Bearing selection is matched to the load profile, with lubrication points arranged for routine inspection.',
      },
      {
        title: 'Integrable with feeders',
        body: 'The crusher is configured with the grizzly or vibro feeder and discharge conveyor as part of the plant design.',
      },
      {
        title: 'Wear-part availability',
        body: 'Jaw plates, cheek plates and toggle components are supported from Pralcka spares stock. [verify stock policy]',
      },
    ],
    specs: [
      { label: 'Crusher type', value: 'Single-toggle jaw crusher' },
      { label: 'Model range', value: 'JC series, multiple feed openings*' },
      { label: 'Feed opening', value: '600 × 400 to 900 × 600 mm*' },
      { label: 'Maximum feed size', value: 'Up to 750 mm*' },
      { label: 'Capacity range', value: '60–350 TPH*' },
      { label: 'Motor range', value: '75–200 kW*' },
      { label: 'Jaw plates', value: 'Reversible manganese steel*' },
      { label: 'Setting adjustment', value: 'Mechanical / hydraulic option*' },
      { label: 'Mounting', value: 'Stationary steel or concrete foundation' },
      { label: 'Lubrication', value: 'Grease or oil lubrication, model dependent*' },
    ],
    maintenance: [
      'Inspect jaw plate wear and rotate before the backing plate is exposed.',
      'Check toggle plate, seats and tension rod for wear or cracking.',
      'Grease or oil according to the duty cycle and ambient conditions.',
      'Inspect foundation bolts and rubber dampers for looseness.',
    ],
    spares: [
      'Jaw plates and cheek plates',
      'Toggle plate, seats and tension rod',
      'Flywheel and bearing assemblies',
      'Lubrication components',
      'Foundation and damping elements',
    ],
    related: ['ht-cone-crusher', 'grizzly-vibro-feeder', 'vibrating-screen'],
    brochure: { label: 'Jaw Crusher technical brochure', note: 'PDF · current revision [attach before publishing]' },
    faqs: [
      {
        q: 'How do I select the right jaw crusher size?',
        a: 'Selection depends on maximum feed lump size, required throughput, rock competence and the target primary product. The feed opening should comfortably accept the expected oversize without bridging.',
      },
      {
        q: 'Can the jaw crusher handle wet, sticky feed?',
        a: 'Sticky feed can blind the chamber and reduce throughput. A grizzly feeder with adequate scalping and, where necessary, a different feeder arrangement is usually required. Discuss the material condition during plant design.',
      },
      {
        q: 'What is the typical reduction ratio?',
        a: 'A jaw crusher typically achieves a reduction ratio in the range of 4:1 to 6:1, depending on the setting and rock. The exact figure should be confirmed for your feed and target product.',
      },
      {
        q: 'Are spares available for older units?',
        a: 'Pralcka supports its installed base with wear parts and service. For older or non-standard units, provide the machine serial number and photographs so the correct parts can be identified. [verify support policy]',
      },
    ],
    finder: {
      stages: ['primary'],
      mobility: 'stationary',
      materials: ['hard-rock', 'limestone', 'iron-ore', 'c-and-d'],
      outputs: ['aggregate', 'road', 'ballast'],
    },
    seo: {
      title: 'Jaw Crusher — Stationary Primary Crushing Equipment | Pralcka',
      description:
        'Heavy-duty single-toggle jaw crushers for stationary primary crushing. Feed openings up to 900 × 600 mm and capacities of 60–350 TPH. Made in India by Pralcka.',
    },
  },
  {
    slug: 'ht-cone-crusher',
    name: 'HT Cone Crusher',
    familyKey: 'crushers',
    family: 'Crushers',
    category: 'Stationary secondary cone crusher',
    mobility: 'Stationary',
    stages: ['Secondary'],
    art: 'cone',
    tagline: 'High-tonnage secondary reduction with controlled grading.',
    summary:
      'A heavy-duty cone crusher for the secondary stage of stationary plants, with hydraulic setting and cavity options for abrasive hard rock.',
    description:
      'The HT Cone Crusher is the secondary reduction workhorse in a Pralcka stationary plant. It accepts screened primary product and reduces it to a controlled feed for tertiary crushing or direct screening. Hydraulic closed-side setting allows grading adjustments during production, and the cavity is selected to match the feed gradation and target reduction. The design prioritises liner life and service access in abrasive conditions.',
    bestFor: [
      'High-tonnage stationary aggregate plants',
      'Hard-rock secondary reduction',
      'M-Sand plants needing a stable tertiary feed',
      'Mining and mineral processing circuits',
    ],
    highlights: [
      { value: '120–350', label: 'Capacity (TPH)*' },
      { value: '250 kW', label: 'Installed power*' },
      { value: '3', label: 'Cavity options*' },
    ],
    features: [
      {
        title: 'Hydraulic setting adjustment',
        body: 'Change the closed-side setting under control, without shimming the bowl.',
      },
      {
        title: 'Cavity matched to duty',
        body: 'Coarse, medium and fine cavities allow the crusher to be tuned to the feed and product target.',
      },
      {
        title: 'Tramp-metal release',
        body: 'Hydraulic release helps protect the chamber from occasional uncrushable material.',
      },
      {
        title: 'Liner-life focus',
        body: 'Chamber geometry and liner material are selected for abrasive Indian rock conditions.',
      },
      {
        title: 'Load-based control',
        body: 'Feed can be regulated against power draw to maintain stable chamber loading.',
      },
      {
        title: 'Service access',
        body: 'Inspection and liner-change points are arranged for planned maintenance rather than reactive work.',
      },
    ],
    specs: [
      { label: 'Crusher type', value: 'Hydraulic cone crusher' },
      { label: 'Application stage', value: 'Secondary*' },
      { label: 'Maximum feed size', value: 'Up to 250 mm* (cavity dependent)' },
      { label: 'Capacity range', value: '120–350 TPH*' },
      { label: 'Installed power', value: '250 kW*' },
      { label: 'Cavity options', value: 'Coarse / medium / fine*' },
      { label: 'Setting adjustment', value: 'Hydraulic' },
      { label: 'Lubrication', value: 'Forced lubrication with oil cooler*' },
      { label: 'Mounting', value: 'Stationary steel or concrete foundation' },
      { label: 'Control', value: 'PLC with load monitoring' },
    ],
    maintenance: [
      'Inspect mantle and bowl liner wear at defined tonnage intervals.',
      'Monitor lubrication oil pressure, temperature and filter restriction.',
      'Check accumulator pre-charge and hydraulic system for leaks.',
      'Verify drive belt tension and sheave alignment.',
    ],
    spares: [
      'Mantle and bowl liner sets',
      'Cavity wear components',
      'Lubrication filters, pumps and seals',
      'Accumulator and hydraulic service kits',
      'Drive belts and sheaves',
    ],
    related: ['jaw-crusher', 'gt-cone-crusher', 'vibrating-screen'],
    brochure: { label: 'HT Cone Crusher technical brochure', note: 'PDF · current revision [attach before publishing]' },
    faqs: [
      {
        q: 'What does HT stand for?',
        a: 'HT is Pralcka\'s product designation for this cone crusher range. The technical selection should be based on the published duty, feed size and capacity rather than the name alone. [confirm internal designation]',
      },
      {
        q: 'Can it be used as a tertiary crusher?',
        a: 'It can be configured for finer duty within its limits, but the GT Cone Crusher is positioned for tertiary reduction. The right split depends on your reduction ratios and product sizes.',
      },
      {
        q: 'How often do liners need changing?',
        a: 'Liner life varies with rock abrasiveness, feed gradation, setting and throughput. Track tonnage and inspect at defined intervals rather than relying on a fixed calendar schedule.',
      },
      {
        q: 'Is a surge bin required before the crusher?',
        a: 'A surge bin with controlled feeding is recommended for stable chamber loading. Feeding directly from a primary discharge without buffering usually causes throughput swings and extra wear.',
      },
    ],
    finder: {
      stages: ['secondary'],
      mobility: 'stationary',
      materials: ['hard-rock', 'iron-ore', 'limestone'],
      outputs: ['aggregate', 'm-sand'],
    },
    seo: {
      title: 'HT Cone Crusher — Stationary Secondary Cone Crusher | Pralcka',
      description:
        'Heavy-duty secondary cone crusher with hydraulic setting and 120–350 TPH capacity for stationary aggregate and mining plants. Engineered by Pralcka.',
    },
  },
  {
    slug: 'gt-cone-crusher',
    name: 'GT Cone Crusher',
    familyKey: 'crushers',
    family: 'Crushers',
    category: 'Stationary tertiary cone crusher',
    mobility: 'Stationary',
    stages: ['Tertiary'],
    art: 'cone',
    tagline: 'Fine reduction with a stable, saleable shape.',
    summary:
      'A tertiary cone crusher for fine aggregate production and M-Sand feed preparation, with hydraulic setting and fine-cavity configurations.',
    description:
      'The GT Cone Crusher takes screened secondary product and reduces it to fine aggregate or a controlled feed for a VSI. It is used where the plant needs a tighter grading envelope and a more stable product than a secondary crusher alone can deliver. Hydraulic setting control and fine-cavity options let the operator respond to changing feed conditions without stopping the plant for mechanical adjustment.',
    bestFor: [
      'Fine aggregate production (20 mm and below)',
      'M-Sand feed preparation',
      'Closed-circuit tertiary crushing',
      'Plants upgrading product consistency',
    ],
    highlights: [
      { value: '80–250', label: 'Capacity (TPH)*' },
      { value: '160 kW', label: 'Installed power*' },
      { value: 'Fine', label: 'Cavity configuration*' },
    ],
    features: [
      {
        title: 'Fine-cavity design',
        body: 'Chamber geometry is selected for finer reduction and a more consistent grading curve.',
      },
      {
        title: 'Hydraulic setting',
        body: 'Adjust the setting during operation to hold product grading as feed conditions change.',
      },
      {
        title: 'Closed-circuit ready',
        body: 'Designed to work with a screen and recirculation conveyor for oversize return.',
      },
      {
        title: 'Stable chamber loading',
        body: 'Feed control against crusher load reduces the starvation and overload cycles that hurt liner life.',
      },
      {
        title: 'Wear-part economy',
        body: 'Liner selection can be matched to abrasive rock to balance cost per tonne and product shape.',
      },
      {
        title: 'Plant integration',
        body: 'Configured with the screen, conveyors and dust-control points as a single plant design.',
      },
    ],
    specs: [
      { label: 'Crusher type', value: 'Hydraulic cone crusher' },
      { label: 'Application stage', value: 'Tertiary*' },
      { label: 'Maximum feed size', value: 'Up to 120 mm* (cavity dependent)' },
      { label: 'Capacity range', value: '80–250 TPH*' },
      { label: 'Installed power', value: '160 kW*' },
      { label: 'Cavity options', value: 'Medium / fine / extra-fine*' },
      { label: 'Setting adjustment', value: 'Hydraulic' },
      { label: 'Lubrication', value: 'Forced lubrication with oil cooler*' },
      { label: 'Mounting', value: 'Stationary steel or concrete foundation' },
      { label: 'Control', value: 'PLC with load monitoring' },
    ],
    maintenance: [
      'Inspect liner wear and product grading together; a worn liner changes the grading curve.',
      'Check lubrication oil cleanliness and replace filters on schedule.',
      'Inspect the feed distribution around the chamber for segregation.',
      'Verify the recirculation conveyor and screen are not overloading the crusher.',
    ],
    spares: [
      'Fine-cavity mantle and bowl liners',
      'Lubrication filters and seals',
      'Hydraulic components',
      'Feed cone and distributor wear parts',
      'Drive belts and sheaves',
    ],
    related: ['ht-cone-crusher', 'vsi', 'vibrating-screen'],
    brochure: { label: 'GT Cone Crusher technical brochure', note: 'PDF · current revision [attach before publishing]' },
    faqs: [
      {
        q: 'Cone or VSI for tertiary crushing?',
        a: 'A cone gives good reduction with lower fines generation; a VSI gives better particle shape and is the usual choice for M-Sand. Many plants use both: cone for reduction, VSI for shaping.',
      },
      {
        q: 'Can it run in closed circuit?',
        a: 'Yes, with a screen and recirculation conveyor. Closed circuit improves product consistency but increases circulating load, so the screen and conveyors must be sized for it.',
      },
      {
        q: 'What feed size is suitable?',
        a: 'Feed should be screened to the cavity limit, nominally up to 120 mm. Consistent, graded feed is more important than a single maximum-size number.',
      },
      {
        q: 'How do I control excessive fines?',
        a: 'Check feed gradation, setting and circulating load. Excess fines often come from feeding material that is already below the target size, or from an over-tight setting. Screen before the crusher where possible.',
      },
    ],
    finder: {
      stages: ['tertiary'],
      mobility: 'stationary',
      materials: ['hard-rock', 'iron-ore'],
      outputs: ['aggregate', 'm-sand'],
    },
    seo: {
      title: 'GT Cone Crusher — Stationary Tertiary Cone Crusher | Pralcka',
      description:
        'Tertiary cone crusher for fine aggregate and M-Sand feed preparation. Hydraulic setting, fine cavities and 80–250 TPH capacity. Built by Pralcka, India.',
    },
  },
  {
    slug: 'vsi',
    name: 'VSI',
    familyKey: 'crushers',
    family: 'Crushers',
    category: 'Stationary vertical shaft impactor',
    mobility: 'Stationary',
    stages: ['Tertiary'],
    art: 'vsi',
    tagline: 'Cubical aggregate and manufactured sand, at plant scale.',
    summary:
      'A stationary vertical shaft impactor for high-volume shaping and M-Sand production, with configurable rotor speed, cascade feed and chamber type.',
    description:
      'The Pralcka VSI is the shaping and sand-making stage of a stationary plant. It is fed with screened crushed stone and uses high-speed rotor impact to produce cubical aggregate and manufactured sand. Rotor speed, cascade split and chamber configuration are set during commissioning and can be adjusted within limits to meet grading targets. The unit is integrated with the plant screen, dust suppression and fines handling system.',
    bestFor: [
      'High-volume M-Sand production',
      'Aggregate shape correction for premium markets',
      'Tertiary reduction in stationary plants',
      'Reprocessing surplus stockpiles into saleable sand',
    ],
    highlights: [
      { value: '50–300', label: 'Capacity (TPH)*' },
      { value: '250 kW', label: 'Installed power*' },
      { value: '2', label: 'Chamber configurations*' },
    ],
    features: [
      {
        title: 'Rock-on-rock or rock-on-anvil',
        body: 'Choose the chamber type that balances wear cost against shape correction for your rock.',
      },
      {
        title: 'Variable speed drive',
        body: 'Rotor speed is a practical control for fineness and throughput within the machine\'s limits.',
      },
      {
        title: 'Cascade feed',
        body: 'Adjustable bypass feed helps raise capacity and modify the product curve.',
      },
      {
        title: 'Heavy-duty rotor',
        body: 'Rotor and bearing assembly designed for continuous plant duty, with accessible wear parts.',
      },
      {
        title: 'Condition monitoring',
        body: 'Vibration and temperature monitoring support predictive maintenance.',
      },
      {
        title: 'Plant-level integration',
        body: 'Coordinated with screens, classifiers, dust control and fines handling as a single system.',
      },
    ],
    specs: [
      { label: 'Crusher type', value: 'Vertical shaft impactor' },
      { label: 'Application stage', value: 'Tertiary*' },
      { label: 'Maximum feed size', value: 'Up to 50 mm*' },
      { label: 'Capacity range', value: '50–300 TPH*' },
      { label: 'Installed power', value: 'Up to 250 kW*' },
      { label: 'Crushing configuration', value: 'Rock-on-rock / rock-on-anvil*' },
      { label: 'Rotor speed', value: 'Variable frequency controlled*' },
      { label: 'Feed arrangement', value: 'Cascade feed with adjustable split*' },
      { label: 'Mounting', value: 'Stationary steel or concrete foundation' },
      { label: 'Control', value: 'PLC with vibration and temperature monitoring' },
    ],
    maintenance: [
      'Inspect rotor tips and distributor plate at defined tonnage intervals.',
      'Check anvil inserts or rock shelf and maintain the recommended profile.',
      'Monitor vibration and bearing temperature after any rotor work.',
      'Keep the feed tube clear and verify even material distribution.',
    ],
    spares: [
      'Rotor tips and wear plates',
      'Distributor plate and feed tube',
      'Anvil inserts',
      'Bearings and seals',
      'Vibration and temperature sensors',
    ],
    related: ['gt-cone-crusher', 'sandrop', 'vibrating-screen'],
    brochure: { label: 'VSI technical brochure', note: 'PDF · current revision [attach before publishing]' },
    faqs: [
      {
        q: 'What capacity can I expect for M-Sand?',
        a: 'Published capacity is 50–300 TPH, but sand output is lower than total crusher throughput because a portion becomes fines and some feed may bypass the rotor. The screen and classifier configuration determines the saleable split.',
      },
      {
        q: 'How do I improve particle shape?',
        a: 'Shape is influenced by rotor speed, feed gradation, cascade ratio and chamber type. Overfeeding or feeding flaky material reduces the shaping effect. Test and adjust during commissioning.',
      },
      {
        q: 'Does VSI sand need washing?',
        a: 'In most markets, yes: washing or classification removes excess fines and controls the silt and clay content. A VSI plus a Sandrop or Finewash system is a common M-Sand configuration.',
      },
      {
        q: 'What is the wear cost per tonne?',
        a: 'Wear cost depends on rock abrasiveness, chamber configuration, rotor speed and product target. It should be measured over a full wear cycle rather than estimated from part price alone. [verify with application data]',
      },
    ],
    finder: {
      stages: ['tertiary'],
      mobility: 'stationary',
      materials: ['hard-rock', 'gravel', 'limestone'],
      outputs: ['m-sand', 'aggregate'],
    },
    seo: {
      title: 'VSI — Stationary Sand Making and Shaping Machine | Pralcka',
      description:
        'Stationary vertical shaft impactor for M-Sand production and aggregate shaping. Rock-on-rock or rock-on-anvil, 50–300 TPH. Engineered by Pralcka, Madurai.',
    },
  },
]
