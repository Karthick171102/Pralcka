import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  Download,
  FileText,
  MessageSquare,
  PackageSearch,
  Plus,
  Wrench,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import SectionHead from '../components/ui/SectionHead'
import SpecTable from '../components/ui/SpecTable'
import Accordion from '../components/ui/Accordion'
import CTASection from '../components/ui/CTASection'
import RelatedProducts from '../components/cards/RelatedProducts'
import CompareTray from '../components/sections/CompareTray'
import NotFound from './NotFound'
import { getProduct, getRelatedProducts, specNote } from '../data/products'
import { site } from '../data/site'
import { useCompare, trackRecentlyViewed } from '../lib/stores'
import { useSeo } from '../lib/useSeo'
import { breadcrumbSchema, faqSchema, productSchema } from '../lib/schema'

const sectionLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'specifications', label: 'Specifications' },
  { id: 'support', label: 'Maintenance & spares' },
  { id: 'faqs', label: 'FAQs' },
]

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const compare = useCompare()
  const selected = product ? compare.has(product.slug) : false
  const related = product ? getRelatedProducts(product) : []

  useEffect(() => {
    if (product) trackRecentlyViewed(product.slug)
  }, [product])

  useSeo({
    title: product?.seo?.title || 'Product not found',
    description: product?.seo?.description || 'The requested machine could not be found.',
    path: `/products/${slug}`,
    jsonLd: product
      ? [
          productSchema(product),
          breadcrumbSchema([
            { name: 'Home', to: '/' },
            { name: 'Products', to: '/products' },
            { name: product.name, to: `/products/${product.slug}` },
          ]),
          faqSchema(product.faqs),
        ]
      : [],
  })

  if (!product) return <NotFound />

  return (
    <>
      <PageHero
        eyebrow={`${product.family} · ${product.category}`}
        title={product.name}
        intro={product.tagline}
        breadcrumbs={[
          { name: 'Home', to: '/' },
          { name: 'Products', to: '/products' },
          { name: product.name },
        ]}
        meta={[
          { label: 'Mobility', value: product.mobility },
          { label: 'Stage', value: product.stages.join(' / ') },
          { label: 'Family', value: product.family },
        ]}
        actions={
          <>
            <Button to={`/contact?type=sales&product=${product.slug}`} size="lg" arrow>
              Request a quotation
            </Button>
            <Button
              to={`/contact?type=sales&interest=${product.slug}&request=brochure`}
              variant="outline-light"
              size="lg"
              icon={Download}
            >
              Request brochure
            </Button>
            <button
              type="button"
              onClick={() => compare.toggle(product.slug)}
              disabled={!selected && compare.isFull}
              aria-pressed={selected}
              className={`inline-flex items-center gap-2 rounded-sm border px-4 py-3 text-[0.82rem] font-medium transition-colors ${
                selected
                  ? 'border-brand-500 bg-brand-500 text-ink-950'
                  : 'border-white/25 text-white hover:border-white/60 hover:bg-white/10'
              } ${!selected && compare.isFull ? 'cursor-not-allowed opacity-40' : ''}`}
            >
              {selected ? <Check className="h-4 w-4" strokeWidth={2.2} /> : <Plus className="h-4 w-4" strokeWidth={2.2} />}
              {selected ? 'In comparison' : 'Add to compare'}
            </button>
          </>
        }
        aside={
          <div className="corner-frame border border-white/10 bg-white/[0.025] p-5">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-300">
                Machine record
              </span>
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-600">
                {product.family}
              </span>
            </div>
            <dl className="grid grid-cols-3 border-b border-white/10">
              {product.highlights?.map((item) => (
                <div key={item.label} className="border-r border-white/10 px-3 py-4 first:pl-0 last:border-r-0 last:pr-0">
                  <dt className="font-mono text-[0.5rem] uppercase leading-4 tracking-[0.08em] text-steel-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-[0.85rem] font-medium leading-tight text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[0.72rem] leading-5 text-steel-500">
              Illustrative figures. Confirm the current Pralcka data sheet before specifying.
            </p>
            <Link
              to={`/diagrams#diagram-${product.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-brand-400 transition-colors hover:text-brand-300"
            >
              View technical diagram
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
            </Link>
          </div>
        }
      />

      <div className="sticky top-[72px] z-30 border-b border-ink-900/10 bg-white/95 backdrop-blur-md">
        <div className="shell no-scrollbar flex items-center gap-6 overflow-x-auto py-3">
          {sectionLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="shrink-0 text-[0.76rem] font-medium text-steel-600 transition-colors hover:text-ink-900"
            >
              {link.label}
            </a>
          ))}
          <Link
            to={`/contact?type=sales&product=${product.slug}`}
            className="ml-auto hidden shrink-0 items-center gap-1.5 text-[0.76rem] font-medium text-brand-700 hover:text-brand-600 sm:inline-flex"
          >
            Request a quote
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
          </Link>
        </div>
      </div>

      <section id="overview" className="scroll-mt-32 bg-white py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-brand-500" />
              <span className="eyebrow">What it does</span>
            </div>
            <h2 className="display-3 mt-4 text-ink-900">The role this machine plays in the plant.</h2>
            <p className="prose-p mt-4">{product.description}</p>
            <p className="prose-p mt-4">{product.summary}</p>

            <div className="mt-7 flex flex-wrap gap-2">
              {product.stages.map((stage) => (
                <Badge key={stage} tone="steel">
                  {stage}
                </Badge>
              ))}
              <Badge tone="steel">{product.mobility}</Badge>
              <Badge tone="steel">{product.family}</Badge>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-ink-900/10 bg-paper p-6">
              <p className="tech-label">Best-fit applications</p>
              <ul className="mt-4 space-y-3">
                {product.bestFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.86rem] leading-6 text-ink-800">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand-600" strokeWidth={2.2} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-ink-900/10 pt-5">
                <p className="text-[0.78rem] leading-6 text-steel-600">
                  Send your feed gradation and target product. We will confirm whether this configuration is the right
                  starting point.
                </p>
                <Button to={`/contact?type=sales&product=${product.slug}`} className="mt-4" fullWidth arrow>
                  Discuss your application
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Design detail"
            title="Engineered for the work, not the brochure."
            intro="The details below are the ones that affect uptime, product consistency and maintenance time in daily operation."
          />
          <div className="mt-8 grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature, index) => (
              <div key={feature.title} className="bg-white p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brand-700">
                    Feature
                  </span>
                  <span className="font-mono text-[0.6rem] text-steel-400">0{index + 1}</span>
                </div>
                <h3 className="mt-3 font-display text-[1rem] font-semibold text-ink-900">{feature.title}</h3>
                <p className="mt-2 text-[0.82rem] leading-6 text-steel-600">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="specifications" className="scroll-mt-32 bg-white py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-7 bg-brand-500" />
                  <span className="eyebrow">Technical data</span>
                </div>
                <h2 className="display-3 mt-4 text-ink-900">Specifications</h2>
              </div>
              <Badge tone="pending" dot>
                Indicative
              </Badge>
            </div>
            <p className="mt-3 max-w-xl text-[0.86rem] leading-6 text-steel-600">
              Use these figures for early-stage comparison. The current data sheet is the controlling document for
              selection and quotation.
            </p>
            <SpecTable
              className="mt-6"
              rows={product.specs}
              caption={`${product.name} technical specifications`}
              note={specNote}
            />
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-4">
              <div className="bg-ink-950 p-6 text-white">
                <FileText aria-hidden="true" className="h-6 w-6 text-brand-500" strokeWidth={1.6} />
                <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel-500">
                  Documentation
                </p>
                <h3 className="mt-1.5 font-display text-[1.1rem] font-semibold text-white">{product.brochure.label}</h3>
                <p className="mt-2 text-[0.78rem] leading-6 text-steel-400">{product.brochure.note}</p>
                <Button
                  to={`/contact?type=sales&interest=${product.slug}&request=brochure`}
                  className="mt-5"
                  fullWidth
                  icon={Download}
                >
                  Request brochure
                </Button>
                <Link
                  to={`/contact?type=sales&product=${product.slug}&request=datasheet`}
                  className="mt-3 block text-center text-[0.74rem] text-steel-300 hover:text-white"
                >
                  Ask for the current data sheet
                </Link>
              </div>

              <div className="border border-ink-900/10 bg-paper p-6">
                <MessageSquare aria-hidden="true" className="h-5 w-5 text-brand-700" strokeWidth={1.7} />
                <h3 className="mt-3 font-display text-[1rem] font-semibold text-ink-900">Configuring a plant?</h3>
                <p className="mt-2 text-[0.8rem] leading-6 text-steel-600">
                  This machine is usually selected as part of a circuit. Share the full requirement and we will size
                  the stages together.
                </p>
                <Button to="/contact?type=sales" variant="outline" className="mt-4" fullWidth arrow>
                  Talk to an engineer
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="support" className="scroll-mt-32 bg-paper py-14 sm:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Ownership"
            title="Maintenance access and spare-parts support."
            intro="A machine earns its keep over years, not at commissioning. These are the maintenance and parts considerations to plan for."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="border border-ink-900/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center border border-ink-900/15 text-brand-700">
                  <Wrench aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <h3 className="font-display text-[1.05rem] font-semibold text-ink-900">Maintenance notes</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {product.maintenance.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.84rem] leading-6 text-steel-600">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-ink-900/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center border border-ink-900/15 text-brand-700">
                  <PackageSearch aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <h3 className="font-display text-[1.05rem] font-semibold text-ink-900">Spare-parts scope</h3>
              </div>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {product.spares.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.82rem] leading-6 text-steel-600">
                    <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-600" strokeWidth={2.2} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-ink-900/10 pt-4">
                <p className="text-[0.74rem] leading-5 text-steel-500">
                  Part availability and lead times must be confirmed against the machine serial number.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button to={`/contact?type=spares&machine=${product.slug}`} size="sm" variant="dark">
                    Request a part
                  </Button>
                  <Button href={site.phone.href} size="sm" variant="ghost">
                    Call spares
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faqs" className="scroll-mt-32 bg-white py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Questions"
              title="Practical answers before you specify."
              intro="The questions we hear most often about this machine. If yours is not here, ask it directly."
            />
            <div className="mt-6 border border-ink-900/10 bg-paper p-5">
              <p className="text-[0.82rem] font-medium text-ink-900">Still deciding?</p>
              <p className="mt-1 text-[0.78rem] leading-6 text-steel-600">
                Send the feed size, target product and site plan. We will tell you what fits — and what does not.
              </p>
              <Button to={`/contact?type=sales&product=${product.slug}`} size="sm" className="mt-4" arrow>
                Ask an application engineer
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Accordion items={product.faqs} />
          </div>
        </div>
      </section>

      <RelatedProducts
        slugs={related.map((item) => item.slug)}
        title="Equipment that works with this machine"
        intro="A crusher is only as effective as the circuit around it. These are the usual companions."
      />

      <CTASection
        title={`Configure a ${product.name} for your site.`}
        copy="Share your material, capacity target and site constraints. We will confirm the configuration and the rest of the circuit."
        primary={{ label: 'Request a quotation', to: `/contact?type=sales&product=${product.slug}` }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />

      <CompareTray />
    </>
  )
}
