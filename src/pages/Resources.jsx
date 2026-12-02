import { useMemo, useState } from 'react'
import { BookOpen, FileText, Search, X } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import SectionHead from '../components/ui/SectionHead'
import Accordion from '../components/ui/Accordion'
import CTASection from '../components/ui/CTASection'
import ResourceCard from '../components/cards/ResourceCard'
import { homepageFaqs, resourceTypes, resources } from '../data/resources'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { faqSchema, itemListSchema } from '../lib/schema'
import { cn } from '../lib/utils'

export default function Resources() {
  const [type, setType] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    return resources.filter((resource) => {
      if (type !== 'All' && resource.type !== type) return false
      if (!search) return true
      return [resource.title, resource.description, resource.audience, resource.type]
        .join(' ')
        .toLowerCase()
        .includes(search)
    })
  }, [type, query])

  const articles = filtered.filter((resource) => resource.type === 'Article')
  const documents = filtered.filter((resource) => resource.type !== 'Article')

  useSeo({
    title: 'Resources — Brochures, Guides, Field Notes and FAQs | Pralcka',
    description:
      'Pralcka technical resources: range brochures, selection guides, plant handbook, field notes on throughput and mobility, and equipment FAQs. Request current documents.',
    path: '/resources',
    jsonLd: [
      itemListSchema({
        name: 'Pralcka technical resources',
        items: resources.map((resource) => ({
          name: resource.title,
          to: resource.type === 'Article' ? `/resources#${resource.slug}` : `/contact?type=sales&interest=${resource.slug}`,
        })),
      }),
      faqSchema(homepageFaqs),
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Technical material for the people who specify and run the plant."
        intro="Brochures, selection guides, field notes and equipment FAQs. Documents are issued on request while the download library is finalised, so you always receive the current revision."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Resources' }]}
        meta={[
          { label: 'Resources', value: String(resources.length).padStart(2, '0') },
          { label: 'Formats', value: 'PDF / Field note' },
          { label: 'Revisions', value: 'On request' },
        ]}
        actions={
          <>
            <Button to="/contact?type=sales" variant="light" arrow>
              Request a document
            </Button>
            <Button to="/resources#crusher-faqs" variant="outline-light">
              Equipment FAQs
            </Button>
          </>
        }
      />

      <div className="sticky top-[var(--header-height)] z-30 border-b border-dashed border-ink-900/25 bg-cream-50/95 backdrop-blur-md">
        <div className="shell flex flex-col gap-2.5 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto pb-1">
            {resourceTypes.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setType(item)}
                aria-pressed={type === item}
                className={cn(
                  'shrink-0 border px-3 py-1.5 font-mono text-[0.62rem] uppercase transition-colors',
                  type === item
                    ? 'border-ink-950 bg-ink-950 text-cream-50'
                    : 'border-ink-900/20 text-ink-600 hover:border-ink-900/50 hover:text-ink-950',
                )}
              >
                {item}
                <span className="ml-1 text-[0.56rem] opacity-60">
                  {item === 'All' ? resources.length : resources.filter((resource) => resource.type === item).length}
                </span>
              </button>
            ))}
          </div>
          <div className="relative sm:w-64">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
              strokeWidth={1.6}
            />
            <label htmlFor="resource-search" className="sr-only">
              Search resources
            </label>
            <input
              id="resource-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search resources"
              className="field-base py-2.5 pl-9 pr-9 text-[0.82rem]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center text-ink-500 transition-colors hover:text-ink-950"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink-900/25 pt-4">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-500">
              <span className="text-ink-950">{filtered.length}</span>{' '}
              {filtered.length === 1 ? 'resource' : 'resources'}
              {type !== 'All' ? ` in ${type}` : ''}
              {query ? ` matching “${query}”` : ''}
            </p>
            {type !== 'All' || query ? (
              <button
                type="button"
                onClick={() => {
                  setType('All')
                  setQuery('')
                }}
                className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500 transition-colors hover:text-ink-950"
              >
                Clear filters
              </button>
            ) : null}
          </div>

          {documents.length ? (
            <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {documents.map((resource, index) => (
                <ResourceCard key={resource.slug} resource={resource} index={index} />
              ))}
            </div>
          ) : null}

          {articles.length ? (
            <div className="mt-16">
              <SectionHead
                index="01"
                eyebrow="Field notes"
                title="Read before you specify."
                intro="Short, practical notes on the variables that decide plant performance. No brochure language."
              />

              <div className="mt-10">
                {articles.map((article, index) => (
                  <article
                    key={article.slug}
                    id={article.slug}
                    className="scroll-mt-32 border-t border-dashed border-ink-900/25 py-8"
                  >
                    <div className="grid gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-3">
                        <span className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-ink-400">
                          [{String(index + 1).padStart(2, '0')} — Field note]
                        </span>
                        <p className="mt-3 font-mono text-[0.6rem] uppercase leading-5 tracking-[0.02em] text-ink-500">
                          {article.meta}
                        </p>
                      </div>
                      <div className="lg:col-span-6">
                        <h3 className="font-display text-[1.55rem] leading-[1.08] tracking-[-0.03em] text-ink-950">
                          {article.title}
                        </h3>
                        <p className="mt-3 max-w-2xl text-[0.88rem] leading-[1.7] text-ink-600">
                          {article.description}
                        </p>
                        <div className="mt-4 space-y-3">
                          {article.body?.map((paragraph) => (
                            <p key={paragraph.slice(0, 40)} className="text-[0.86rem] leading-[1.75] text-ink-600">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>
                      <aside className="lg:col-span-3">
                        <div className="border-t border-dashed border-ink-900/20 pt-4">
                          <div className="flex items-center gap-1.5 font-mono text-[0.56rem] uppercase tracking-[0.02em] text-ink-400">
                            <BookOpen aria-hidden="true" className="h-3 w-3" strokeWidth={1.8} />
                            Written for
                          </div>
                          <p className="mt-1.5 text-[0.84rem] text-ink-900">{article.audience}</p>
                          <p className="mt-4 text-[0.78rem] leading-6 text-ink-500">
                            Have a plant-specific version of this question? Send the details and we will answer
                            against your circuit.
                          </p>
                          <Button to="/contact?type=sales" size="sm" variant="outline" className="mt-4" fullWidth arrow>
                            Ask an engineer
                          </Button>
                        </div>
                      </aside>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          {!filtered.length ? (
            <div className="mt-8 border-t border-dashed border-ink-900/25 py-12 text-center">
              <FileText aria-hidden="true" className="mx-auto h-6 w-6 text-ink-300" strokeWidth={1.4} />
              <h2 className="mt-3 font-display text-[1.35rem] tracking-[-0.03em] text-ink-950">
                No resources match
              </h2>
              <p className="mx-auto mt-2 max-w-md text-[0.85rem] leading-6 text-ink-600">
                Try a different format, or ask us for the document directly. Current revisions are issued on request.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setType('All')
                    setQuery('')
                  }}
                >
                  Clear filters
                </Button>
                <Button to="/contact?type=sales" arrow>
                  Request a document
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section
        id="crusher-faqs"
        className="section scroll-mt-32 border-t border-dashed border-ink-900/25 bg-cream-100/40"
      >
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHead
              index="02"
              eyebrow="Equipment FAQs"
              title="Questions buyers ask before they commit."
              intro="Straight answers on plant choice, configuration, documentation and what happens after an enquiry."
            />
            <div className="mt-8 border-t border-dashed border-ink-900/25 pt-5">
              <p className="text-[0.9rem] text-ink-950">Question not answered here?</p>
              <p className="mt-1.5 text-[0.8rem] leading-6 text-ink-500">
                Send the machine model, material and site details. We will answer against your application rather than
                in generalities.
              </p>
              <Button to="/contact?type=sales" size="sm" className="mt-4" arrow>
                Ask the team
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Accordion items={homepageFaqs} />
            <p className="mt-5 text-[0.7rem] leading-5 text-ink-400">
              Answers containing [verify] or [confirm] require sign-off before publication. See the content
              verification register in the project documentation.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-dashed border-ink-900/25">
        <div className="shell flex flex-col items-start justify-between gap-6 border-t border-dashed border-ink-900/25 pt-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">
              [Need a document now?]
            </p>
            <h2 className="display-3 mt-4 max-w-[20ch] text-ink-950">
              Request the current revision by email.
            </h2>
            <p className="mt-2 max-w-xl text-[0.86rem] leading-6 text-ink-600">
              Tell us the machine or plant and we will send the applicable data sheet or brochure.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Button to="/contact?type=sales&request=brochure" arrow>
              Request a brochure
            </Button>
            <Button href={`mailto:${site.email.sales}`} variant="outline">
              Email sales
            </Button>
          </div>
        </div>
      </section>

      <CTASection
        title="Use the resource, then test it against your site."
        copy="A guide can narrow the options. A short conversation with the feed data can confirm them."
        primary={{ label: 'Request a consultation', to: '/contact?type=sales' }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />
    </>
  )
}
