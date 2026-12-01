import { solutions } from './solutions'
import { industries } from './industries'
import { capabilities } from './capabilities'
import { families, allProducts } from './products'

const productGroups = families.map((family) => ({
  title: family.name,
  to: `/products?family=${family.key}`,
  items: allProducts
    .filter((product) => product.familyKey === family.key)
    .map((product) => ({ label: product.name, to: `/products/${product.slug}` })),
}))

export const navigation = [
  { label: 'Home', to: '/' },
  {
    label: 'Solutions',
    to: '/solutions',
    children: [
      ...solutions.map((solution) => ({ label: solution.name, to: `/solutions/${solution.slug}` })),
      { label: 'All solutions', to: '/solutions' },
    ],
  },
  {
    label: 'Products',
    to: '/products',
    groups: [
      ...productGroups,
      {
        title: 'Tools',
        to: '/products',
        items: [
          { label: 'All products', to: '/products' },
          { label: 'Compare machines', to: '/compare' },
        ],
      },
    ],
  },
  {
    label: 'Industries',
    to: '/industries',
    children: industries.map((industry) => ({ label: industry.name, to: `/industries/${industry.slug}` })),
  },
  {
    label: 'Capabilities',
    to: '/capabilities',
    children: capabilities.map((capability) => ({
      label: capability.name,
      to: `/capabilities/${capability.slug}`,
    })),
  },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
]

export const footerColumns = [
  {
    title: 'Products',
    links: [
      { label: 'Track Series', to: '/products?family=track' },
      { label: 'Wheeled Series', to: '/products?family=wheeled' },
      { label: 'Crushers', to: '/products?family=crushers' },
      { label: 'Washing', to: '/products?family=washing' },
      { label: 'Screening', to: '/products?family=screening' },
      { label: 'Feeders', to: '/products?family=feeders' },
      { label: 'Compare machines', to: '/compare' },
    ],
  },
  {
    title: 'Solutions',
    links: solutions.slice(0, 6).map((solution) => ({
      label: solution.name,
      to: `/solutions/${solution.slug}`,
    })),
  },
  {
    title: 'Company',
    links: [
      { label: 'About Pralcka', to: '/about' },
      { label: 'Manufacturing', to: '/capabilities/manufacturing-facilities' },
      { label: 'Quality assurance', to: '/capabilities/quality-assurance' },
      { label: 'Projects', to: '/projects' },
      { label: 'Resources', to: '/resources' },
      { label: 'Machine diagrams', to: '/diagrams' },
      { label: 'Careers', to: '/contact?type=careers' },
      { label: 'Dealer enquiries', to: '/contact?type=dealer' },
    ],
  },
]
