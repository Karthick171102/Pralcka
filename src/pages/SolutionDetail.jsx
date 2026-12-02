import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, CircleAlert, Layers, Target } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import SectionHead from '../components/ui/SectionHead'
import StepList from '../components/ui/StepList'
import CTASection from '../components/ui/CTASection'
import NotFound from './NotFound'
import { getSolution, solutions } from '../data/solutions'
import { getProduct } from '../data/products'
import { getProject } from '../data/projects'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { breadcrumbSchema, itemListSchema } from '../lib/schema'

export default function SolutionDetail() {
  const { slug } = useParams()
  const solution = getSolution(slug)
  const equipment = solution ? solution.equipment.map((item) => ({ ...item, product: getProduct(item.slug) })) : []
  const project = solution?.caseStudy ? getProject(solution.caseStudy) : null
  const otherSolutions = solutions.filter((item) => item.slug !== slug).slice(0, 3)

  useSeo({
    title: solution?.seo?.title || 'Solution not found',
    description: solution?.seo?.description || 'The requested solution could not be found.',
    path: `/solutions/${slug}`,
    jsonLd: solution
      ? [
          breadcrumbSchema([
            { name: 'Home', to: '/' },
            { name: 'Solutions', to: '/solutions' },
            { name: solution.name, to: `/solutions/${solution.slug}` },
          ]),
          itemListSchema({
            name: `${solution.name} equipment`,
            items: equipment
              .filter((item) => item.product)
              .map((item) => ({ name: item.product.name, to: `/products/${item.product.slug}` })),
          }),
        ]
      : [],
  })

  if (!solution) return <NotFound />

  return (
    <>
      <PageHero
        eyebrow="Solution"
        title={solution.name}
        intro={solution.summary}
        breadcrumbs={[
          { name: 'Home', to: '/' },
          { name: 'Solutions', to: '/solutions' },
          { name: solution.name },
        ]}
        meta={[
          { label: 'Equipment options', value: String(solution.equipment.length).padStart(2, '0') },
          { label: 'Process stages', value: String(solution.flow.length).padStart(2, '0') },
          { label: 'Delivery', value: 'Engineered to order' },
        ]}
        actions={
          <>
            <Button to={`/contact?type=sales&interest=${solution.slug}`} variant="light" size="lg" arrow>
              Discuss this solution
            </Button>
            <Button to="/solutions" variant="outline-light" size="lg">
              All solutions
            </Button>
          </>
        }
      />

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-500">
              [01 — The problem]
            </p>
            <h2 className="display-3 mt-6 max-w-[20ch] text-ink-950">Where this circuit usually goes wrong.</h2>
            <p className="prose-p mt-5 max-w-2xl">{solution.challenge}</p>
          </div>
          <aside className="lg:col-span-5">
            <div className="border-t border-dashed border-ink-900/30 pt-5">
              <CircleAlert aria-hidden="true" className="h-5 w-5 text-gold-600" strokeWidth={1.4} />
              <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">[What we need to know]</p>
              <ul className="mt-4">
                {solution.considerations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 border-b border-dashed border-ink-900/20 py-3 text-[0.84rem] leading-6 text-ink-700">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 bg-gold-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button to={`/contact?type=sales&interest=${solution.slug}`} className="mt-6" fullWidth arrow>
                Send your details
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="The approach"
              title="Engineered as a circuit, not a shopping list."
              intro="The stages below are selected together. Changing one usually changes the load on the next."
            />
            <div className="mt-8 border-t border-dashed border-ink-900/25 pt-5">
              <Layers aria-hidden="true" className="h-5 w-5 text-gold-600" strokeWidth={1.4} />
              <p className="mt-3 text-[0.9rem] text-ink-950">Interfaces are part of the scope.</p>
              <p className="mt-1.5 text-[0.82rem] leading-6 text-ink-600">
                Screen area, surge capacity, conveyor rates and chute design are agreed alongside the crusher
                selection, so the plant can actually deliver the design tonnage.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="prose-p">{solution.approach}</p>
            <div className="mt-8">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">[Typical process]</p>
              <StepList steps={solution.flow} className="mt-5" />
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Equipment"
            title="The machines usually involved."
            intro="These are the starting points for this solution. Final selection depends on the feed data, capacity target and site layout."
            action={
              <Button to="/products" variant="outline" arrow>
                Full product range
              </Button>
            }
          />
          <div className="mt-10">
            {equipment.map((item, index) => {
              if (!item.product) return null
              return (
                <div key={item.slug} className="group grid gap-4 border-t border-dashed border-ink-900/25 py-5 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-3">
                    <span className="font-display text-[1.8rem] leading-none tracking-[-0.04em] text-ink-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-2 font-mono text-[0.56rem] uppercase tracking-[0.02em] text-ink-400">
                      Machine
                    </p>
                  </div>
                  <div className="sm:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="steel">{item.product.family}</Badge>
                      <Badge tone="outline">{item.product.mobility}</Badge>
                    </div>
                    <h3 className="mt-3 font-display text-[1.15rem] tracking-[-0.02em] text-ink-950">
                      <Link to={`/products/${item.product.slug}`} className="transition-colors hover:text-gold-600">
                        {item.product.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[0.8rem] leading-6 text-ink-500">{item.role}</p>
                  </div>
                  <div className="sm:col-span-4 sm:text-right">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">
                      {item.product.stages.join(' / ')} · {item.product.mobility}
                    </p>
                    <Link
                      to={`/products/${item.product.slug}`}
                      className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-950 transition-colors hover:text-gold-600"
                    >
                      View machine
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25 bg-cream-100/40">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-500">
              [03 — What good looks like]
            </p>
            <h2 className="display-3 mt-6 max-w-[18ch] text-ink-950">Outcomes this solution is designed for.</h2>
            <ul className="mt-8 grid gap-x-8 gap-y-0 sm:grid-cols-2">
              {solution.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 border-t border-dashed border-ink-900/20 py-3 text-[0.84rem] leading-6 text-ink-700">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-600" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {project ? (
            <div className="lg:col-span-6">
              <div className="h-full border-t border-dashed border-ink-900/30 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">
                    [Reference profile]
                  </p>
                  <Badge tone="pending" dot>
                    {project.status}
                  </Badge>
                </div>
                <h3 className="mt-3 font-display text-[1.35rem] leading-tight tracking-[-0.03em] text-ink-950">{project.title}</h3>
                <p className="mt-2 text-[0.84rem] leading-6 text-ink-600">{project.scope}</p>
                <dl className="mt-5 grid gap-4 border-t border-dashed border-ink-900/20 pt-4 sm:grid-cols-3">
                  {project.outcomes.map((outcome) => (
                    <div key={outcome.label}>
                      <dt className="font-mono text-[0.54rem] uppercase tracking-[0.02em] text-ink-400">
                        {outcome.label}
                      </dt>
                      <dd className="mt-1 text-[0.8rem] leading-5 text-ink-800">{outcome.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[0.72rem] leading-5 text-ink-400">{project.note}</p>
                <Link
                  to={`/projects#${project.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-ink-900/30 pb-1 font-mono text-[0.62rem] uppercase text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
                >
                  See installation profiles
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          ) : (
            <div className="lg:col-span-6">
              <div className="h-full border-t border-dashed border-ink-900/30 pt-5">
                <Target aria-hidden="true" className="h-5 w-5 text-gold-600" strokeWidth={1.4} />
                <h3 className="mt-3 font-display text-[1.2rem] tracking-[-0.02em] text-ink-950">
                  A reference profile is being prepared.
                </h3>
                <p className="mt-2 text-[0.82rem] leading-6 text-ink-600">
                  We publish installation records only when the machine, site, application and outcome can be
                  verified and the customer has approved the record.
                </p>
                <Link
                  to="/projects"
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-ink-900/30 pb-1 font-mono text-[0.62rem] uppercase text-ink-950 transition-colors hover:border-gold-500 hover:text-gold-600"
                >
                  Browse approved profiles
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <SectionHead
            eyebrow="Related solutions"
            title="Adjacent problems, related circuits."
            action={
              <Button to="/solutions" variant="outline" arrow>
                All solutions
              </Button>
            }
          />
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-3">
            {otherSolutions.map((item) => (
              <Link
                key={item.slug}
                to={`/solutions/${item.slug}`}
                className="group border-t border-dashed border-ink-900/25 pt-4 transition-colors"
              >
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.02em] text-gold-700">
                  Solution
                </span>
                <p className="mt-2 font-display text-[1.1rem] leading-tight tracking-[-0.02em] text-ink-950 transition-colors group-hover:text-gold-600">
                  {item.name}
                </p>
                <p className="mt-2 text-[0.8rem] leading-6 text-ink-600">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Engineer a ${solution.name.toLowerCase()} circuit for your site.`}
        copy="Send the feed data, target product and site plan. We will confirm the configuration and identify what still needs to be tested."
        primary={{ label: 'Request a consultation', to: `/contact?type=sales&interest=${solution.slug}` }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />
    </>
  )
}
