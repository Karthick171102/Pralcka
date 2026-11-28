export const processingProducts = [
  {
    slug: 'finewash',
    name: 'Finewash',
    familyKey: 'washing',
    family: 'Washing',
    category: 'Sand washing and fines recovery plant',
    mobility: 'Stationary',
    stages: ['Washing'],
    art: 'finewash',
    tagline: 'Wash sand to spec, and recover the fines you would otherwise lose.',
    summary:
      'A modular sand washing system that combines washing, classification and dewatering to produce clean, saleable sand with controlled fines loss.',
    description:
      'Finewash is a modular washing plant for crushed or natural sand. Feed is washed and classified so that silt and clay are removed and the sand is dewatered to a handleable, saleable condition. A fines recovery stage can capture useful material that would otherwise report to the settling pond, improving yield and reducing pond cleaning frequency. The plant is configured around the feed gradation, target specification and water availability of the site.',
    bestFor: [
      'M-Sand plants needing controlled silt and fines',
      'Natural sand washing for construction markets',
      'Operations facing high pond-cleaning costs',
      'Producers upgrading sand yield from crushed stone',
    ],
    highlights: [
      { value: '40–120', label: 'Feed capacity (TPH)*' },
      { value: '2–3', label: 'Product fractions*' },
      { value: 'Recovery', label: 'Fines recovery stage*' },
    ],
    features: [
      {
        title: 'Wash, classify, dewater',
        body: 'A single configured system takes raw sand through washing and classification to a dewatered product.',
      },
      {
        title: 'Fines recovery',
        body: 'Captures usable fines before they reach the pond, improving yield and reducing water-management load.',
      },
      {
        title: 'Controlled silt removal',
        body: 'Wash water and classification settings are adjusted to meet the target silt and clay limits for the market.',
      },
      {
        title: 'Modular layout',
        body: 'Units are arranged to suit the site footprint and can be integrated with an existing screen and conveyor layout.',
      },
      {
        title: 'Water management',
        body: 'Process water can be recirculated through a settling or thickener circuit, reducing fresh-water draw. [verify configuration]',
      },
      {
        title: 'Wear-lined contact points',
        body: 'High-wear areas are lined or replaceable to reduce maintenance in abrasive sand service.',
      },
    ],
    specs: [
      { label: 'Plant type', value: 'Modular sand washing and classification' },
      { label: 'Feed capacity', value: '40–120 TPH*' },
      { label: 'Feed size', value: '0–5 mm typically*' },
      { label: 'Product fractions', value: '2–3 fractions, configuration dependent*' },
      { label: 'Water demand', value: '120–300 m³/h*' },
      { label: 'Fines recovery', value: 'Hydrocyclone-based recovery stage*' },
      { label: 'Dewatering', value: 'Dewatering screen*' },
      { label: 'Silt removal', value: 'Adjustable via wash water and classification' },
      { label: 'Structure', value: 'Modular steel, site-assembled' },
      { label: 'Control', value: 'Local control panel' },
    ],
    maintenance: [
      'Inspect screen media, cyclone liners and pump wear at defined intervals.',
      'Flush the system after shutdown to prevent sand set in lines and sumps.',
      'Check pump performance against the design curve; falling pressure often indicates wear.',
      'Monitor product silt content and adjust wash water before quality drifts out of spec.',
    ],
    spares: [
      'Cyclone liners and apexes',
      'Dewatering screen media',
      'Slurry pump wear parts',
      'Pipework and valves',
      'Wear liners and seals',
    ],
    related: ['sandrop', 'vibrating-screen', 'vsi'],
    brochure: { label: 'Finewash technical brochure', note: 'PDF · current revision [attach before publishing]' },
    faqs: [
      {
        q: 'What is the difference between Finewash and Sandrop?',
        a: 'Finewash is positioned as a complete washing and fines-recovery system for higher feed rates. Sandrop is a compact classification and dewatering unit for M-Sand. The right choice depends on feed volume, product fractions and how much fines recovery you need. [confirm positioning]',
      },
      {
        q: 'How much water does it use?',
        a: 'Nominal demand is in the 120–300 m³/h range depending on feed and configuration. With a recirculation circuit, fresh-water make-up is much lower, but the actual figure depends on silt load and pond or thickener performance.',
      },
      {
        q: 'Can it remove clay as well as silt?',
        a: 'Washing and classification can remove dispersed clay and silt. Plastic clay or agglomerated material may need pre-soaking or a scrubbing stage, which should be assessed from a feed sample.',
      },
      {
        q: 'Can I add fines recovery later?',
        a: 'The plant is modular, so a recovery stage can be considered as a later addition if the layout and water circuit allow. Confirm the provision during the initial design rather than after installation. [verify]',
      },
    ],
    finder: {
      stages: ['washing'],
      mobility: 'stationary',
      materials: ['gravel', 'hard-rock'],
      outputs: ['m-sand'],
    },
    seo: {
      title: 'Finewash — Sand Washing and Fines Recovery Plant | Pralcka',
      description:
        'Modular sand washing plant combining washing, classification, fines recovery and dewatering. 40–120 TPH feed capacity. Engineered by Pralcka, Madurai.',
    },
  },
  {
    slug: 'sandrop',
    name: 'Sandrop',
    familyKey: 'washing',
    family: 'Washing',
    category: 'Compact sand classification and dewatering unit',
    mobility: 'Stationary',
    stages: ['Washing'],
    art: 'sandrop',
    tagline: 'Compact classification that turns crushed fines into saleable sand.',
    summary:
      'A compact sand classification and dewatering unit for M-Sand producers who need consistent grading and a drip-free product without a large plant footprint.',
    description:
      'Sandrop classifies crushed sand and dewaters it into a stackable product. Feed slurry is separated by size in a hydrocyclone arrangement, with the fine fraction controlled by the classification settings and the dewatered product discharged over a screen. It is typically placed after a VSI and a screen in an M-Sand circuit, where it removes excess ultrafines and delivers sand that can be stockpiled and transported without excessive water.',
    bestFor: [
      'M-Sand producers with limited plant space',
      'Removing excess ultrafines from VSI sand',
      'Producing a consistent, stackable sand product',
      'Retrofitting classification to an existing sand line',
    ],
    highlights: [
      { value: '50–150', label: 'Feed capacity (TPH)*' },
      { value: '75 µm', label: 'Nominal cut point*' },
      { value: 'Compact', label: 'Skid-mounted layout*' },
    ],
    features: [
      {
        title: 'Hydrocyclone classification',
        body: 'Separates the sand from excess fines, with the cut influenced by feed conditions and unit settings.',
      },
      {
        title: 'Dewatering screen',
        body: 'Delivers a handleable product that can be conveyed and stockpiled with less water carry-over.',
      },
      {
        title: 'Small footprint',
        body: 'A compact, skid-based arrangement suits constrained quarry yards and retrofit projects.',
      },
      {
        title: 'Adjustable fines control',
        body: 'Settings can be tuned to meet the target fines content for concrete or plaster sand markets.',
      },
      {
        title: 'Low wear-part count',
        body: 'A simple process train keeps the number of pumps, liners and moving parts manageable.',
      },
      {
        title: 'Integration-ready',
        body: 'Configured to receive screen undersize and discharge onto the existing stockpile conveyor.',
      },
    ],
    specs: [
      { label: 'Plant type', value: 'Sand classification and dewatering unit' },
      { label: 'Feed capacity', value: '50–150 TPH*' },
      { label: 'Feed size', value: '0–4.75 mm typically*' },
      { label: 'Nominal cut point', value: 'Approx. 75 µm*' },
      { label: 'Classification', value: 'Hydrocyclone-based*' },
      { label: 'Dewatering', value: 'Dewatering screen*' },
      { label: 'Water demand', value: '80–200 m³/h*' },
      { label: 'Product moisture', value: 'Reduced for handling and stockpiling*' },
      { label: 'Structure', value: 'Compact skid-mounted arrangement*' },
      { label: 'Control', value: 'Local control panel' },
    ],
    maintenance: [
      'Inspect cyclone apex and liners for wear; a worn apex changes the classification cut.',
      'Check dewatering screen media for blinding and tension.',
      'Flush slurry lines after shutdown to prevent sand set.',
      'Monitor product fines content and adjust before it drifts outside the sale specification.',
    ],
    spares: [
      'Cyclone liners and apexes',
      'Dewatering screen panels',
      'Slurry pump wear parts',
      'Hoses, pipes and valves',
      'Seals and gaskets',
    ],
    related: ['finewash', 'vsi', 'vibrating-screen'],
    brochure: { label: 'Sandrop technical brochure', note: 'PDF · current revision [attach before publishing]' },
    faqs: [
      {
        q: 'What does Sandrop do that a screen cannot?',
        a: 'A screen separates by size in dry or damp conditions. Sandrop uses water-based classification to remove ultrafines and then dewaters the product, which is difficult to achieve with a screen alone.',
      },
      {
        q: 'Can it make M-Sand compliant with IS 383?',
        a: 'It can help control fines and grading, but compliance depends on the full circuit: VSI feed, screen cuts, classification settings and raw-material consistency. Test the final product against the standard for your market.',
      },
      {
        q: 'How much water is required?',
        a: 'Nominal demand is 80–200 m³/h depending on feed and configuration. A recirculation pond or thickener reduces fresh-water make-up; the actual balance must be designed for the site.',
      },
      {
        q: 'Can it be installed on an existing plant?',
        a: 'It is designed as a compact, integration-ready unit, but retrofits need space, slurry routing and water capacity checked first. Share a layout drawing for a feasibility review.',
      },
    ],
    finder: {
      stages: ['washing'],
      mobility: 'stationary',
      materials: ['hard-rock', 'gravel'],
      outputs: ['m-sand'],
    },
    seo: {
      title: 'Sandrop — Compact M-Sand Classification and Dewatering | Pralcka',
      description:
        'Compact sand classification and dewatering unit for M-Sand production. Hydrocyclone classification, dewatering screen and 50–150 TPH capacity. By Pralcka.',
    },
  },
  {
    slug: 'vibrating-screen',
    name: 'Vibrating Screen',
    familyKey: 'screening',
    family: 'Screening',
    category: 'Circular-motion vibrating screen',
    mobility: 'Stationary',
    stages: ['Screening'],
    art: 'screen',
    tagline: 'The split that decides your product mix.',
    summary:
      'Two-, three- and four-deck vibrating screens for aggregate and sand classification, configured around your required product cuts and plant throughput.',
    description:
      'The Pralcka vibrating screen separates crushed material into saleable fractions. Deck count, screen media and aperture are selected around the product mix and the circulating load of the plant. The screen is the point where product quality is won or lost: an undersized screen or the wrong media will overload the crusher circuit and push fines into the wrong product. Pralcka configures the screen with the plant rather than as an isolated item.',
    bestFor: [
      'Aggregate grading into 40 / 20 / 12 / 6 mm fractions',
      'M-Sand screening ahead of classification',
      'Closed-circuit oversize return',
      'Retrofitting or expanding an existing plant',
    ],
    highlights: [
      { value: '2–4', label: 'Deck configurations*' },
      { value: '30–300', label: 'Capacity (TPH)*' },
      { value: 'Up to 2.4 × 6.0', label: 'Deck size (m)*' },
    ],
    features: [
      {
        title: 'Deck count matched to product mix',
        body: 'Two-, three- and four-deck configurations let the plant produce the fractions the market actually buys.',
      },
      {
        title: 'Screen media choice',
        body: 'Woven mesh, punch plate or polyurethane media can be selected for the duty and wear environment.',
      },
      {
        title: 'Stable circular motion',
        body: 'A balanced drive and spring system support consistent stratification and screening efficiency.',
      },
      {
        title: 'Access for media changes',
        body: 'Deck access is arranged so worn media can be replaced without dismantling the whole screen.',
      },
      {
        title: 'Dust and chute integration',
        body: 'Chutes, dust covers and spray points are coordinated with the plant layout.',
      },
      {
        title: 'Plant-level sizing',
        body: 'Screened area is selected against circulating load, not just nominal plant capacity.',
      },
    ],
    specs: [
      { label: 'Screen type', value: 'Circular-motion inclined vibrating screen' },
      { label: 'Deck options', value: '2 / 3 / 4 decks*' },
      { label: 'Deck size range', value: '1.2 × 3.0 to 2.4 × 6.0 m*' },
      { label: 'Capacity range', value: '30–300 TPH*' },
      { label: 'Screen media', value: 'Woven mesh / punch plate / polyurethane*' },
      { label: 'Drive', value: 'Motor-driven eccentric shaft*' },
      { label: 'Mounting', value: 'Spring-mounted on steel structure' },
      { label: 'Inclination', value: 'Application dependent*' },
      { label: 'Dust control', value: 'Covers and spray points optional' },
      { label: 'Structure', value: 'Fabricated steel support, site-assembled' },
    ],
    maintenance: [
      'Inspect screen media for holes, blinding and loose tension at defined intervals.',
      'Check spring condition, drive belts and bearing temperature.',
      'Verify that feed is distributed across the full deck width, not concentrated at one side.',
      'Inspect chutes and liners for build-up that can restrict flow.',
    ],
    spares: [
      'Screen mesh and panels',
      'Springs and damping elements',
      'Bearings and drive components',
      'Clamp bars and tension bolts',
      'Chute and hopper liners',
    ],
    related: ['jaw-crusher', 'ht-cone-crusher', 'finewash'],
    brochure: { label: 'Vibrating Screen technical brochure', note: 'PDF · current revision [attach before publishing]' },
    faqs: [
      {
        q: 'How many decks do I need?',
        a: 'One deck per product cut, plus provision for oversize or recirculation. A four-deck screen is common in aggregate plants producing multiple sizes, but the right number depends on your product mix and circulating load.',
      },
      {
        q: 'Why is my screen producing off-spec material?',
        a: 'Common causes are worn or damaged media, feed segregation, overloading, insufficient deck area, or wet and sticky feed. Inspect media and feed distribution before changing the aperture.',
      },
      {
        q: 'Can the screen handle wet material?',
        a: 'Wet or sticky feed reduces efficiency and can blind the media. Spray bars, different media and a larger screening area may help; in severe cases the material needs washing or drying before screening.',
      },
      {
        q: 'Is a vibrating screen available in a mobile version?',
        a: 'Screens are integrated into the track and wheeled plants in the Pralcka range, and standalone stationary screens are configured for fixed plants. Discuss the layout you need. [verify mobile screen availability]',
      },
    ],
    finder: {
      stages: ['screening'],
      mobility: 'stationary',
      materials: ['hard-rock', 'limestone', 'gravel', 'c-and-d'],
      outputs: ['aggregate', 'm-sand', 'road'],
    },
    seo: {
      title: 'Vibrating Screen — Aggregate and Sand Screening | Pralcka',
      description:
        'Two-, three- and four-deck vibrating screens for aggregate and sand classification. 30–300 TPH, deck sizes up to 2.4 × 6.0 m. Built by Pralcka, India.',
    },
  },
  {
    slug: 'grizzly-vibro-feeder',
    name: 'Grizzly Vibro Feeder',
    familyKey: 'feeders',
    family: 'Feeders',
    category: 'Primary grizzly vibrating feeder',
    mobility: 'Stationary',
    stages: ['Feeding'],
    art: 'grizzly',
    tagline: 'Scalp the fines. Protect the primary.',
    summary:
      'A heavy-duty grizzly feeder that controls run-of-mine feed into the primary crusher while removing fines ahead of the chamber.',
    description:
      'The Grizzly Vibro Feeder receives direct truck or loader feed and meters it into the primary crusher. The grizzly section removes undersize material before the chamber, which improves effective crusher throughput and reduces wear. Bar spacing, feeder width and drive are selected around the feed size and plant capacity. The feeder also absorbs impact and provides a controlled, continuous feed instead of surge loading.',
    bestFor: [
      'Quarry primary stations receiving direct truck feed',
      'Plants with high fines content in run-of-mine rock',
      'C&D recycling primary lines',
      'Turnkey plant feed sections',
    ],
    highlights: [
      { value: '200–700', label: 'Capacity (TPH)*' },
      { value: 'Up to 1.5', label: 'Feed width (m)*' },
      { value: '2-stage', label: 'Grizzly section*' },
    ],
    features: [
      {
        title: 'Fines removal before crushing',
        body: 'Adjustable grizzly bar spacing lets undersize bypass the primary crusher, raising effective capacity.',
      },
      {
        title: 'Impact absorption',
        body: 'A robust pan and frame take direct truck or loader impact without transmitting it to the crusher.',
      },
      {
        title: 'Variable feed rate',
        body: 'Drive and control allow the feed rate to be matched to crusher load.',
      },
      {
        title: 'Replaceable wear liners',
        body: 'Pan liners and grizzly bars are replaceable, keeping maintenance predictable.',
      },
      {
        title: 'Custom bar spacing',
        body: 'Grizzly spacing is set around the primary product and the amount of fines you want to bypass.',
      },
      {
        title: 'Dust and chute integration',
        body: 'The feeder is coordinated with the hopper, dust suppression and discharge chutes in the plant layout.',
      },
    ],
    specs: [
      { label: 'Feeder type', value: 'Motor-driven vibrating grizzly feeder' },
      { label: 'Capacity range', value: '200–700 TPH*' },
      { label: 'Feed width', value: 'Up to 1.5 m*' },
      { label: 'Grizzly section', value: 'Two-stage adjustable bar spacing*' },
      { label: 'Drive', value: 'Electric motor with VFD option*' },
      { label: 'Pan liners', value: 'Replaceable wear plate*' },
      { label: 'Mounting', value: 'Spring-mounted on steel structure' },
      { label: 'Hopper', value: 'Custom dump hopper, site-specific' },
      { label: 'Control', value: 'Local panel, load-linked option' },
      { label: 'Structure', value: 'Fabricated steel, site-assembled' },
    ],
    maintenance: [
      'Inspect grizzly bars for bending, wear and spacing drift.',
      'Check pan liners and replace before the base plate is exposed.',
      'Verify spring condition and drive alignment.',
      'Keep the grizzly section clear of stuck material, especially in wet conditions.',
    ],
    spares: [
      'Grizzly bars',
      'Pan wear liners',
      'Springs and damping elements',
      'Drive motor and coupling components',
      'Bearing assemblies',
    ],
    related: ['jaw-crusher', 'vibrating-screen', 'vibro-feeder'],
    brochure: { label: 'Grizzly Vibro Feeder technical brochure', note: 'PDF · current revision [attach before publishing]' },
    faqs: [
      {
        q: 'What bar spacing should I use?',
        a: 'Spacing is set around the primary product size and how much fines you want to bypass. Too wide and useful material bypasses the crusher; too narrow and the feeder blinds in wet conditions.',
      },
      {
        q: 'Can it handle wet, sticky feed?',
        a: 'Sticky feed can bridge over the bars. Wider spacing, heated or lined pans, and a different feeder arrangement may be needed. Share the material condition and moisture range during design.',
      },
      {
        q: 'Does the feeder control the crusher feed rate?',
        a: 'Yes, within the drive capability. A VFD or load-linked control can match feed to crusher power draw, which helps stabilise chamber loading.',
      },
      {
        q: 'Can it be retrofitted to an existing hopper?',
        a: 'Often, but the hopper interface, support structure and discharge height must be checked. Provide a layout drawing and the existing feeder details for a retrofit assessment.',
      },
    ],
    finder: {
      stages: ['feeding'],
      mobility: 'stationary',
      materials: ['hard-rock', 'limestone', 'c-and-d'],
      outputs: ['aggregate', 'road'],
    },
    seo: {
      title: 'Grizzly Vibro Feeder — Primary Feeding and Scalping | Pralcka',
      description:
        'Heavy-duty grizzly vibrating feeder for primary crusher feed, with adjustable bar spacing and 200–700 TPH capacity. Manufactured by Pralcka, Madurai.',
    },
  },
  {
    slug: 'vibro-feeder',
    name: 'Vibro Feeder',
    familyKey: 'feeders',
    family: 'Feeders',
    category: 'Vibrating pan feeder',
    mobility: 'Stationary',
    stages: ['Feeding'],
    art: 'vibro',
    tagline: 'A steady feed is a stable plant.',
    summary:
      'A motor-driven vibrating pan feeder for controlled transfer of crushed material between stages, bins and conveyors.',
    description:
      'The Vibro Feeder provides a controlled, continuous feed where a belt or direct chute would surge. It is used under surge bins, ahead of secondary crushers, and at transfer points where metering matters. The pan is lined for wear, and the drive can be fitted with variable speed control to match downstream load. It is a simple component, but it is often the difference between a plant that runs steadily and one that cycles between starvation and overload.',
    bestFor: [
      'Surge-bin discharge to secondary crushers',
      'Controlled transfer between plant stages',
      'Metering into screens and conveyors',
      'Retrofitting problem transfer points',
    ],
    highlights: [
      { value: '50–350', label: 'Capacity (TPH)*' },
      { value: 'Up to 1.2', label: 'Pan width (m)*' },
      { value: 'VFD', label: 'Speed control option*' },
    ],
    features: [
      {
        title: 'Continuous metered feed',
        body: 'Converts surge discharge into a steady flow that downstream equipment can actually use.',
      },
      {
        title: 'Variable speed option',
        body: 'A VFD allows the feed rate to be tuned to crusher load or screen capacity.',
      },
      {
        title: 'Wear-lined pan',
        body: 'Replaceable liners protect the pan in abrasive service and simplify maintenance.',
      },
      {
        title: 'Compact installation',
        body: 'A low headroom requirement makes it suitable for retrofit and confined plant layouts.',
      },
      {
        title: 'Low maintenance drive',
        body: 'A robust motor-driven arrangement with accessible bearings and springs.',
      },
      {
        title: 'Integration with controls',
        body: 'Can be interlocked with the crusher or screen it feeds, so the plant stops and starts as a system.',
      },
    ],
    specs: [
      { label: 'Feeder type', value: 'Motor-driven vibrating pan feeder' },
      { label: 'Capacity range', value: '50–350 TPH*' },
      { label: 'Pan width', value: 'Up to 1.2 m*' },
      { label: 'Drive', value: 'Electric motor, VFD option*' },
      { label: 'Pan liners', value: 'Replaceable wear plate*' },
      { label: 'Mounting', value: 'Spring-mounted on steel structure' },
      { label: 'Inclination', value: 'Application dependent*' },
      { label: 'Control', value: 'Local panel, interlock-ready' },
      { label: 'Structure', value: 'Fabricated steel, site-assembled' },
      { label: 'Options', value: 'Dust covers, discharge chutes' },
    ],
    maintenance: [
      'Inspect pan liners for wear and replace before the base pan is exposed.',
      'Check springs, mounts and drive alignment for looseness.',
      'Verify that material does not build up at the pan edges or discharge lip.',
      'Confirm the feeder interlock works before returning the plant to service.',
    ],
    spares: [
      'Pan wear liners',
      'Springs and mounts',
      'Drive motor and coupling',
      'Bearing assemblies',
      'Dust cover seals',
    ],
    related: ['grizzly-vibro-feeder', 'vibrating-screen', 'jaw-crusher'],
    brochure: { label: 'Vibro Feeder technical brochure', note: 'PDF · current revision [attach before publishing]' },
    faqs: [
      {
        q: 'Where should a vibro feeder be used?',
        a: 'Anywhere a surge or direct chute would cause unstable feed: under a surge bin, ahead of a secondary crusher, or at a transfer where metering matters.',
      },
      {
        q: 'Can it replace a belt feeder?',
        a: 'For many crushed-material duties it can, with a simpler and more compact installation. For very long distances, high headroom or precise weighing, a belt feeder may still be the better choice.',
      },
      {
        q: 'How do I size the feeder?',
        a: 'Size for the peak plant rate, not the average, and account for material bulk density, pan width and the required bed depth. Undersizing is a common cause of bottlenecked plants.',
      },
      {
        q: 'Does it need a VFD?',
        a: 'A VFD is useful where the downstream load varies or where the feeder is used to control crusher feed. For constant-duty transfer, a fixed-speed drive may be sufficient.',
      },
    ],
    finder: {
      stages: ['feeding'],
      mobility: 'stationary',
      materials: ['hard-rock', 'limestone', 'gravel'],
      outputs: ['aggregate', 'm-sand'],
    },
    seo: {
      title: 'Vibro Feeder — Controlled Plant Feeding | Pralcka',
      description:
        'Vibrating pan feeders for controlled transfer, surge-bin discharge and crusher feeding. 50–350 TPH capacity and VFD options. Made by Pralcka, India.',
    },
  },
]
