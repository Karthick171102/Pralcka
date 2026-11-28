import { trackProducts } from './track'
import { wheeledProducts } from './wheeled'
import { crusherProducts } from './crushers'
import { processingProducts } from './processing'

export const allProducts = [...trackProducts, ...wheeledProducts, ...crusherProducts, ...processingProducts]

export const families = [
  {
    key: 'track',
    name: 'Track Series',
    shortName: 'Track-mounted',
    art: 'trackJaw',
    description:
      'Self-propelled jaw, cone and VSI plants that move with the face. For quarries and contract sites where haul distance is a cost you can remove.',
    outcome: 'Relocate the plant, not the material.',
    accent: 'Prime',
  },
  {
    key: 'wheeled',
    name: 'Wheeled Series',
    art: 'wheelJaw',
    shortName: 'Wheeled',
    description:
      'Road-towable plants with electric drive and landing-leg setup. Fixed-plant stability for operators who still need to move between leases.',
    outcome: 'Tow in, set up, run on grid power.',
    accent: 'Smart',
  },
  {
    key: 'crushers',
    name: 'Crushers',
    art: 'jaw',
    shortName: 'Stationary',
    description:
      'Jaw, cone and VSI crushers engineered for the primary, secondary and tertiary stages of a stationary or turnkey plant.',
    outcome: 'The core of a plant designed around your rock.',
    accent: 'Stationary',
  },
  {
    key: 'washing',
    name: 'Washing',
    art: 'finewash',
    shortName: 'Washing',
    description:
      'Sand washing, classification and fines recovery for M-Sand and natural sand producers who need a product that meets specification.',
    outcome: 'Clean sand. Recovered fines. Less pond load.',
    accent: 'M-Sand',
  },
  {
    key: 'screening',
    name: 'Screening',
    art: 'screen',
    shortName: 'Screening',
    description:
      'Two-, three- and four-deck vibrating screens configured around the product cuts your market actually buys.',
    outcome: 'The right split, at the right rate.',
    accent: 'Classification',
  },
  {
    key: 'feeders',
    name: 'Feeders',
    art: 'grizzly',
    shortName: 'Feeding',
    description:
      'Grizzly and pan feeders that control the feed, scalp the fines and stop surge loading from dictating plant performance.',
    outcome: 'A steady feed is a stable plant.',
    accent: 'Feed control',
  },
]

export const getFamily = (key) => families.find((f) => f.key === key)

export const getProduct = (slug) => allProducts.find((p) => p.slug === slug)

export const getProductsByFamily = (key) => allProducts.filter((p) => p.familyKey === key)

export const getRelatedProducts = (product) =>
  (product?.related || []).map((slug) => getProduct(slug)).filter(Boolean)

export const productCapacity = (product) =>
  product.highlights?.find((h) => h.label.toLowerCase().includes('capacity'))

export const filterStages = [
  'Primary',
  'Secondary',
  'Tertiary',
  'Screening',
  'Washing',
  'Feeding',
]

export const filterMobility = ['Track-mounted', 'Wheeled', 'Stationary']

export const specNote =
  'Specifications shown are indicative and must be confirmed against the current Pralcka technical data sheet before publication. Figures marked * require engineering sign-off. [verify before publishing]'

export const finderMaterialLabel = {
  'hard-rock': 'Hard rock',
  limestone: 'Limestone',
  'iron-ore': 'Iron ore',
  gravel: 'River gravel',
  'c-and-d': 'C&D waste',
  other: 'Other material',
}

export { trackProducts, wheeledProducts, crusherProducts, processingProducts }
