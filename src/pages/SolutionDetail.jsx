import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, CircleAlert, Layers, Target } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import SectionHead from '../components/ui/SectionHead'
import ProcessFlow from '../components/ui/ProcessFlow'
import CTASection from '../components/ui/CTASection'
import MachineArt from '../components/art/MachineArt'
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
            <Button to={`/contact?type=sales&interest=${solution.slug}`} size="lg" arrow>
              Discuss this solution
            </Button>
            <Button to="/solutions" variant="outline-light" size="lg">
              All solutions
            </Button>
          </>
        }
        aside={
          <div className="corner-frame border border-white/10 bg-white/[0.025] p-2">
            <MachineArt variant={solution.art} annotate className="w-full" />
            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-3 py-3">
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-500">
                Schematic process view
              </span>
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-steel-600">
                Not to scale
              </span>
            </div>
          </div>
        }
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-amber-500" />
              <span className="eyebrow">The problem</span>
            </div>
            <h2 className="display-3 mt-4 text-ink-900">Where this circuit usually goes wrong.</h2>
            <p className="prose-p mt-4">{solution.challenge}</p>
          </div>
          <aside className="lg:col-span-5">
            <div className="border border-ink-900/10 bg-paper p-6">
              <CircleAlert aria-hidden="true" className="h-5 w-5 text-amber-700" strokeWidth={1.7} />
              <p className="mt-4 tech-label">What we need to know</p>
              <ul className="mt-3 space-y-2.5">
                {solution.considerations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.82rem] leading-6 text-ink-800">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-amber-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button to={`/contact?type=sales&interest=${solution.slug}`} className="mt-5" fullWidth arrow>
                Send your details
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="The approach"
              title="Engineered as a circuit, not a shopping list."
              intro="The stages below are selected together. Changing one usually changes the load on the next."
            />
            <div className="mt-6 border border-ink-900/10 bg-white p-5">
              <Layers aria-hidden="true" className="h-5 w-5 text-amber-700" strokeWidth={1.7} />
              <p className="mt-3 text-[0.85rem] font-medium text-ink-900">Interfaces are part of the scope.</p>
              <p className="mt-1 text-[0.8rem] leading-6 text-steel-600">
                Screen area, surge capacity, conveyor rates and chute design are agreed alongside the crusher
                selection, so the plant can actually deliver the design tonnage.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="prose-p">{solution.approach}</p>
            <div className="mt-8">
              <p className="tech-label">Typical process</p>
              <ProcessFlow steps={solution.flow} className="mt-6" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Equipment"
            title="The machines usually involved."
            intro="These are the starting points for this solution. Final selection depends on the feed data, capacity target and site layout."
            action={
              <Button to="/products" variant="outline" arrow>
                Full product range
              </Button>
            }
          />
          <div className="mt-8 divide-y divide-ink-900/10 border-y border-ink-900/10">
            {equipment.map((item) => {
              if (!item.product) return null
              return (
                <div key={item.slug} className="group grid gap-4 py-5 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-3">
                    <div className="relative h-[92px] overflow-hidden bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950">
                      <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-30" />
                      <MachineArt
                        variant={item.product.art}
                        decorative
                        className="absolute inset-0 h-full w-full p-1"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="steel">{item.product.family}</Badge>
                      <Badge tone="outline">{item.product.mobility}</Badge>
                    </div>
                    <h3 className="mt-2 font-display text-[1.08rem] font-semibold text-ink-900">
                      <Link to={`/products/${item.product.slug}`} className="transition-colors hover:text-amber-700">
                        {item.product.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[0.8rem] leading-6 text-steel-600">{item.role}</p>
                  </div>
                  <div className="sm:col-span-4 sm:text-right">
                    <p className="text-[0.76rem] text-steel-500">
                      {item.product.stages.join(' / ')} · {item.product.mobility}
                    </p>
                    <Link
                      to={`/products/${item.product.slug}`}
                      className="mt-1 inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-ink-900 transition-colors hover:text-amber-700"
                    >
                      View machine
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-clay py-14 sm:py-16">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-light bg-grid opacity-30" />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-amber-500" />
              <span className="eyebrow">What good looks like</span>
            </div>
            <h2 className="display-3 mt-4 text-ink-900">Outcomes this solution is designed for.</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {solution.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 border border-ink-900/10 bg-white/70 p-3.5 text-[0.82rem] leading-6 text-ink-800">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-amber-600" strokeWidth={2.2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {project ? (
            <div className="lg:col-span-6">
              <div className="h-full border border-ink-900/10 bg-ink-950 p-6 text-white sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-amber-400">
                    Reference profile
                  </p>
                  <Badge tone="pending" dot>
                    {project.status}
                  </Badge>
                </div>
                <h3 className="mt-3 font-display text-[1.25rem] font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-[0.82rem] leading-6 text-steel-400">{project.scope}</p>
                <dl className="mt-5 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-3">
                  {project.outcomes.map((outcome) => (
                    <div key={outcome.label}>
                      <dt className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-steel-600">
                        {outcome.label}
                      </dt>
                      <dd className="mt-1 text-[0.8rem] font-medium leading-5 text-steel-200">{outcome.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[0.7rem] leading-5 text-steel-500">{project.note}</p>
                <Link
                  to={`/projects#${project.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-amber-400 hover:text-amber-300"
                >
                  See installation profiles
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          ) : (
            <div className="lg:col-span-6">
              <div className="h-full border border-dashed border-ink-900/20 bg-white/60 p-6">
                <Target aria-hidden="true" className="h-5 w-5 text-amber-700" strokeWidth={1.7} />
                <h3 className="mt-3 font-display text-[1.1rem] font-semibold text-ink-900">
                  A reference profile is being prepared.
                </h3>
                <p className="mt-2 text-[0.82rem] leading-6 text-steel-600">
                  We publish installation records only when the machine, site, application and outcome can be
                  verified and the customer has approved the record.
                </p>
                <Link to="/projects" className="link-arrow mt-4 text-[0.82rem]">
                  Browse approved profiles
                  <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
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
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {otherSolutions.map((item) => (
              <Link
                key={item.slug}
                to={`/solutions/${item.slug}`}
                className="group border border-ink-900/10 bg-paper p-5 transition-colors hover:border-ink-900/30 hover:bg-white"
              >
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-amber-700">
                  Solution
                </span>
                <p className="mt-2 font-display text-[1rem] font-semibold leading-snug text-ink-900 group-hover:text-amber-700">
                  {item.name}
                </p>
                <p className="mt-2 text-[0.78rem] leading-6 text-steel-600">{item.summary}</p>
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
