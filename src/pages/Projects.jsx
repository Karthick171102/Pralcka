import { Check, FileCheck2, ShieldCheck } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import CTASection from '../components/ui/CTASection'
import ProjectCard from '../components/cards/ProjectCard'
import Testimonial from '../components/ui/Testimonial'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'
import { itemListSchema } from '../lib/schema'

const proofStandard = [
  'The machine and configuration',
  'The site and application',
  'The measured outcome, where available',
  'Written customer approval',
]

const testimonialSlots = [
  {
    company: 'Quarry operator, Tamil Nadu',
    role: 'Proprietor',
    machine: 'Track Jaw Prime',
    location: 'Hard-rock quarry',
  },
  {
    company: 'M-Sand producer, South India',
    role: 'Plant manager',
    machine: 'VSI + Sandrop',
    location: 'Manufactured sand',
  },
  {
    company: 'Contract crushing business',
    role: 'Director',
    machine: 'Wheeled Jaw Smart + Cone',
    location: 'Multi-site aggregate',
  },
]

export default function Projects() {
  useSeo({
    title: 'Projects and Installation Profiles | Pralcka',
    description:
      'Pralcka installation profiles: tracked primary crushing, M-Sand circuits, turnkey aggregate plants, C&D recycling and screening upgrades. Published with customer approval.',
    path: '/projects',
    jsonLd: [
      itemListSchema({
        name: 'Pralcka installation profiles',
        items: projects.map((project) => ({ name: project.title, to: `/projects#${project.id}` })),
      }),
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Installation profiles, published on evidence."
        intro="A reference is only useful if it can be checked. These profiles record the machine, the site, the application and — where available — the measured outcome. Customer names and quotations appear only with written approval."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Projects' }]}
        meta={[
          { label: 'Profiles', value: String(projects.length).padStart(2, '0') },
          { label: 'Approval status', value: 'Pending' },
          { label: 'Sectors', value: '05' },
        ]}
        actions={
          <>
            <Button to="/contact?type=sales" arrow>
              Discuss a similar project
            </Button>
            <Button to="/resources" variant="outline-light">
              Technical resources
            </Button>
          </>
        }
      />

      <section className="bg-paper py-12 sm:py-14">
        <div className="shell">
          <div className="grid gap-6 border border-ink-900/10 bg-ink-950 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-brand-400">Our proof standard</p>
              <h2 className="mt-2 font-display text-[1.35rem] font-semibold text-white">
                No borrowed logos. No recycled quotations.
              </h2>
              <p className="mt-2 max-w-2xl text-[0.86rem] leading-6 text-steel-400">
                Every profile below is marked with its approval status. Outcome figures remain placeholders until the
                customer releases the data for publication.
              </p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-5">
              {proofStandard.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.79rem] leading-6 text-steel-300">
                  <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-500" strokeWidth={2.2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-14 sm:pb-16">
        <div className="shell">
          <SectionHead
            eyebrow="Installation profiles"
            title="Plants in the field."
            intro="Reference records across primary crushing, aggregate production, manufactured sand, C&D recycling and screening upgrades."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 50}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 flex items-start gap-2 text-[0.72rem] leading-5 text-steel-500">
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" strokeWidth={1.8} />
            Profiles marked “Customer approval pending” are working records. They must not be presented as public
            references until written approval is on file. [verify before publishing]
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="Customer statements"
            title="Testimonials wait for approval, not for a deadline."
            intro="These slots are reserved for approved customer statements. Until then they show a neutral proof record rather than an invented quotation."
            action={<Badge tone="pending" dot>Awaiting approval</Badge>}
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonialSlots.map((slot) => (
              <Testimonial key={slot.company} {...slot} approved={false} />
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3 border border-ink-900/10 bg-paper p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <FileCheck2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" strokeWidth={1.8} />
              <p className="text-[0.8rem] leading-6 text-steel-600">
                Are you a Pralcka customer? If you are willing to approve a statement and outcome data, we would like
                to hear from you.
              </p>
            </div>
            <Button to="/contact?type=sales" size="sm" variant="outline" className="shrink-0" arrow>
              Contact the team
            </Button>
          </div>
        </div>
      </section>

      <CTASection
        title="Planning a plant similar to one of these?"
        copy="Tell us which profile is closest to your application. We will explain what would change and what data we need to confirm it."
        primary={{ label: 'Request a consultation', to: '/contact?type=sales' }}
        secondary={{ label: 'Call sales', href: site.phone.href }}
      />
    </>
  )
}
