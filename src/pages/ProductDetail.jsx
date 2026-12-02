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
            <Button to={`/contact?type=sales&product=${product.slug}`} variant="light" size="lg" arrow>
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
              className={`inline-flex items-center gap-2 border px-4 py-3 font-mono text-[0.66rem] uppercase tracking-[0.02em] transition-colors ${
                selected
                  ? 'border-gold-400 bg-gold-400 text-ink-950'
                  : 'border-cream-50/30 text-cream-50 hover:border-cream-50/70'
              } ${!selected && compare.isFull ? 'cursor-not-allowed opacity-40' : ''}`}
            >
              {selected ? <Check className="h-4 w-4" strokeWidth={2} /> : <Plus className="h-4 w-4" strokeWidth={2} />}
              {selected ? 'In comparison' : 'Add to compare'}
            </button>
          </>
        }
      />

      <div className="sticky top-[var(--header-height)] z-30 border-b border-dashed border-ink-900/25 bg-cream-50/95 backdrop-blur-md">
        <div className="shell no-scrollbar flex items-center gap-6 overflow-x-auto py-3">
          {sectionLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-500 transition-colors hover:text-ink-950"
            >
              {link.label}
            </a>
          ))}
          <Link
            to={`/contact?type=sales&product=${product.slug}`}
            className="ml-auto hidden shrink-0 items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.02em] text-gold-700 transition-colors hover:text-ink-950 sm:inline-flex"
          >
            Request a quote
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      <section id="overview" className="section scroll-mt-32 border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-500">
              [01 — What it does]
            </p>
            <h2 className="display-3 mt-6 max-w-[20ch] text-ink-950">The role this machine plays in the plant.</h2>
            <p className="prose-p mt-5">{product.description}</p>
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
            <div className="border-t border-dashed border-ink-900/30 pt-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">[Best-fit applications]</p>
              <ul className="mt-4">
                {product.bestFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 border-b border-dashed border-ink-900/20 py-3 text-[0.86rem] leading-6 text-ink-700">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-600" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <p className="text-[0.78rem] leading-6 text-ink-500">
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

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Design detail"
            title="Engineered for the work, not the brochure."
            intro="The details below are the ones that affect uptime, product consistency and maintenance time in daily operation."
          />
          <div className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature, index) => (
              <div key={feature.title} className="border-t border-dashed border-ink-900/25 py-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-gold-700">
                    Feature
                  </span>
                  <span className="font-mono text-[0.58rem] text-ink-300">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-3 font-display text-[1.08rem] leading-snug tracking-[-0.02em] text-ink-950">{feature.title}</h3>
                <p className="mt-2 text-[0.82rem] leading-6 text-ink-600">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="specifications" className="section scroll-mt-32 border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-500">
                  [03 — Technical data]
                </p>
                <h2 className="display-3 mt-6 text-ink-950">Specifications</h2>
              </div>
              <Badge tone="pending" dot>
                Indicative
              </Badge>
            </div>
            <p className="mt-4 max-w-xl text-[0.86rem] leading-6 text-ink-500">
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
            <div className="space-y-8">
              <div className="border-t border-dashed border-ink-900/30 pt-5">
                <FileText aria-hidden="true" className="h-6 w-6 text-gold-600" strokeWidth={1.3} />
                <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">
                  [Documentation]
                </p>
                <h3 className="mt-1.5 font-display text-[1.15rem] tracking-[-0.02em] text-ink-950">{product.brochure.label}</h3>
                <p className="mt-2 text-[0.78rem] leading-6 text-ink-500">{product.brochure.note}</p>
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
                  className="mt-3 block border-b border-ink-900/25 pb-1 font-mono text-[0.6rem] uppercase text-ink-500 transition-colors hover:border-gold-500 hover:text-gold-600"
                >
                  Ask for the current data sheet
                </Link>
              </div>

              <div className="border-t border-dashed border-ink-900/30 pt-5">
                <MessageSquare aria-hidden="true" className="h-5 w-5 text-gold-600" strokeWidth={1.4} />
                <h3 className="mt-3 font-display text-[1.08rem] tracking-[-0.02em] text-ink-950">Configuring a plant?</h3>
                <p className="mt-2 text-[0.8rem] leading-6 text-ink-500">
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

      <section id="support" className="section scroll-mt-32 border-t border-dashed border-ink-900/25 bg-cream-100/40">
        <div className="shell">
          <SectionHead
            index="04"
            eyebrow="Ownership"
            title="Maintenance access and spare-parts support."
            intro="A machine earns its keep over years, not at commissioning. These are the maintenance and parts considerations to plan for."
          />
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            <div className="border-t border-dashed border-ink-900/25 pt-5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center border border-ink-900/20 text-ink-700">
                  <Wrench aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <h3 className="font-display text-[1.1rem] tracking-[-0.02em] text-ink-950">Maintenance notes</h3>
              </div>
              <ul className="mt-5">
                {product.maintenance.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 border-b border-dashed border-ink-900/20 py-2.5 text-[0.84rem] leading-6 text-ink-600">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 bg-gold-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-dashed border-ink-900/25 pt-5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center border border-ink-900/20 text-ink-700">
                  <PackageSearch aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <h3 className="font-display text-[1.1rem] tracking-[-0.02em] text-ink-950">Spare-parts scope</h3>
              </div>
              <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {product.spares.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.82rem] leading-6 text-ink-600">
                    <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-600" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-dashed border-ink-900/20 pt-4">
                <p className="text-[0.74rem] leading-5 text-ink-400">
                  Part availability and lead times must be confirmed against the machine serial number.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Button to={`/contact?type=spares&machine=${product.slug}`} size="sm" arrow>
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

      <section id="faqs" className="section scroll-mt-32 border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHead
              index="05"
              eyebrow="Questions"
              title="Practical answers before you specify."
              intro="The questions we hear most often about this machine. If yours is not here, ask it directly."
            />
            <div className="mt-8 border-t border-dashed border-ink-900/25 pt-5">
              <p className="text-[0.88rem] text-ink-950">Still deciding?</p>
              <p className="mt-1.5 text-[0.8rem] leading-6 text-ink-500">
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
