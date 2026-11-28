export const industries = [
  {
    slug: 'quarries-aggregates',
    name: 'Quarries and aggregates',
    art: 'trackJaw',
    short: 'Hard-rock quarries producing graded aggregate for construction markets.',
    intro:
      'Quarry economics are set by haul distance, uptime and the proportion of saleable product you get from each tonne. A plant that is slightly undersized at the primary, or slightly short on screen area, quietly loses margin every shift.',
    materials: ['Granite', 'Basalt', 'Dolerite', 'Limestone', 'Charnockite'],
    challenges: [
      'Haul distance growing as the bench advances',
      'Fines being crushed twice because the primary is not scalping',
      'Product grading drifting as feed changes',
      'Screen bottlenecks limiting the saleable mix',
      'Wear-part cost per tonne creeping up without notice',
    ],
    equipment: ['track-jaw-prime', 'jaw-crusher', 'ht-cone-crusher', 'vibrating-screen', 'track-cone-prime'],
    benefits: [
      'Primary configuration matched to the blast profile',
      'Scalping that removes already-sized material before crushing',
      'Screening sized around the product mix, not nominal plant TPH',
      'Mobility options where the face moves',
      'Spares and service planned around operating hours',
    ],
    caseStudy: 'hard-rock-primary',
    seo: {
      title: 'Crushing Equipment for Quarries and Aggregates | Pralcka',
      description:
        'Jaw, cone and VSI crushing plus screening for hard-rock quarries. Reduce haul distance, protect throughput and hold aggregate grading. By Pralcka, India.',
    },
  },
  {
    slug: 'mining',
    name: 'Mining',
    art: 'cone',
    short: 'Mineral and ore reduction where availability and wear life matter most.',
    intro:
      'Mining circuits run on availability. A crusher that is down stops the entire flow, and a wear part that fails early is a production event, not a procurement inconvenience. Equipment selection has to account for abrasive, variable and sometimes wet feed.',
    materials: ['Iron ore', 'Bauxite', 'Manganese ore', 'Limestone', 'Industrial minerals'],
    challenges: [
      'Abrasive feed shortening liner and jaw-plate life',
      'Feed variability from different ore zones',
      'Availability targets that leave little room for unplanned work',
      'Restricted access for maintenance in remote locations',
      'Spare-parts lead time during a stoppage',
    ],
    equipment: ['jaw-crusher', 'ht-cone-crusher', 'gt-cone-crusher', 'vibrating-screen', 'grizzly-vibro-feeder'],
    benefits: [
      'Duty-matched crusher selection for abrasive feed',
      'Wear-part planning based on tonnage, not calendar',
      'Service access designed into the plant layout',
      'Spares identified by machine and serial number',
      'Support for staged capacity expansion',
    ],
    caseStudy: 'turnkey-plant',
    seo: {
      title: 'Mining Crushers and Mineral Processing Equipment | Pralcka',
      description:
        'Jaw and cone crushers, feeders and screens for mining and mineral processing. Duty-matched equipment with wear-part and service support. By Pralcka.',
    },
  },
  {
    slug: 'construction-demolition',
    name: 'Construction and demolition',
    art: 'wheelJaw',
    short: 'Recycling demolition rubble into reusable aggregate, close to the source.',
    intro:
      'Demolition sites reward plants that can tolerate messy feed and move as the project progresses. Transporting rubble to a distant tip and buying fresh aggregate for the same site is a cost that recycling can remove — if the plant is configured for rebar, dust and variable material.',
    materials: ['Concrete rubble', 'Brick and masonry', 'Asphalt', 'Mixed C&D waste'],
    challenges: [
      'Rebar and tramp metal entering the chamber',
      'Highly variable feed size and composition',
      'Dust and noise constraints on urban sites',
      'Frequent relocation as the project advances',
      'Uncertain output specification for recycled aggregate',
    ],
    equipment: ['track-jaw-prime', 'wheeled-jaw-smart', 'vibrating-screen', 'grizzly-vibro-feeder'],
    benefits: [
      'Metal separation ahead of the chamber',
      'Track or wheeled mobility for project-based work',
      'Dust-suppression points designed into the plant',
      'Screening to produce defined recycled fractions',
      'A configuration that can move to the next site',
    ],
    caseStudy: 'c-and-d',
    seo: {
      title: 'C&D Waste Recycling Equipment | Pralcka',
      description:
        'Mobile and stationary crushing plants for construction and demolition waste. Metal separation, dust control and reusable aggregate production. By Pralcka.',
    },
  },
  {
    slug: 'infrastructure',
    name: 'Infrastructure',
    art: 'jaw',
    short: 'Road, rail and civil projects that need material at pace, on schedule.',
    intro:
      'Infrastructure projects are schedule-driven. Aggregate has to arrive at the rate the paver or batching plant consumes it, and a plant that cannot hold that rate becomes a programme risk. Borrow areas and quarries are often distributed, which makes mobility and setup time part of the commercial case.',
    materials: ['Granite', 'Basalt', 'Limestone', 'Gravel', 'Recycled concrete'],
    challenges: [
      'Aggregate demand concentrated into a short construction window',
      'Distributed borrow areas and long haul distances',
      'Tight specification for road-base and ballast material',
      'Mobilisation and demobilisation between packages',
      'Dust and traffic management near communities',
    ],
    equipment: ['track-jaw-prime', 'track-cone-prime', 'wheeled-jaw-smart', 'vibrating-screen', 'vsi'],
    benefits: [
      'Plant capacity matched to the project demand curve',
      'Track and wheeled options for distributed sites',
      'Product cuts aligned to road and rail specifications',
      'Rapid relocation between packages',
      'Commissioning and operator handover support',
    ],
    caseStudy: 'wheeled-multi-site',
    seo: {
      title: 'Crushing Plants for Infrastructure Projects | Pralcka',
      description:
        'Mobile and stationary crushing plants for road, rail and infrastructure projects. Match aggregate output to your programme with Pralcka equipment.',
    },
  },
  {
    slug: 'm-sand-production',
    name: 'M-Sand production',
    art: 'vsi',
    short: 'Manufactured sand with controlled grading, shape and fines.',
    intro:
      'M-Sand is sold against a specification. The producer who can hold grading and shape consistently wins repeat orders; the one who chases the specification shift by shift loses them. The difference is usually in the circuit design and the fines strategy, not the crusher alone.',
    materials: ['Crushed granite', 'Basalt', 'Limestone', 'Gravel', 'Quarry fines'],
    challenges: [
      'Holding grading as the VSI wears',
      'Excess ultrafines making the sand unacceptable',
      'Water availability and pond capacity',
      'Disposing of filter cake or surplus fines',
      'Buyers comparing against natural sand on shape and workability',
    ],
    equipment: ['vsi', 'sandrop', 'finewash', 'vibrating-screen', 'gt-cone-crusher'],
    benefits: [
      'A complete circuit from feed preparation to dewatered sand',
      'Classification settings that can be tuned to the market',
      'Fines recovery to improve yield and reduce pond load',
      'Screening configured for the required sand cuts',
      'Support with product sampling and commissioning',
    ],
    caseStudy: 'msand-circuit',
    seo: {
      title: 'M-Sand Plant Equipment and Solutions | Pralcka',
      description:
        'Manufactured sand plants with VSI shaping, screening, classification and dewatering. Hold grading and control fines with Pralcka, Madurai.',
    },
  },
]

export const getIndustry = (slug) => industries.find((i) => i.slug === slug)
