import { Mail, ShieldCheck } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import { site } from '../data/site'
import { useSeo } from '../lib/useSeo'

const sections = [
  {
    title: 'Who we are',
    body: [
      'This website is operated by Pralcka Machinery Manufacturing Pvt. Ltd., with its works and head office at Melamathur, Madurai, Tamil Nadu, India.',
      'The company is the controller of personal data submitted through the website enquiry forms, unless a separate notice is provided for a specific process.',
    ],
  },
  {
    title: 'What we collect',
    body: [
      'When you submit an enquiry, we collect the details you provide: name, company, phone number, email address, location, machine or plant interest, material and capacity data, and any message or attachment.',
      'For careers applications, we also collect the role, experience and resume you choose to upload.',
      'Basic technical data such as browser type and pages visited may be processed by hosting or analytics providers if those services are enabled at launch.',
    ],
  },
  {
    title: 'Why we use it',
    body: [
      'We use enquiry data to respond to your request, prepare a configuration or quotation, route service and spare-parts requests, assess partnership or employment applications, and maintain records of the commercial relationship.',
      'We do not sell personal data. We do not add you to a marketing list without a separate, affirmative choice.',
    ],
  },
  {
    title: 'Legal basis and consent',
    body: [
      'Where consent is required, we ask for it at the point of collection. You can withdraw consent at any time by contacting us, without affecting work already carried out.',
      'Some processing may be necessary to take steps before entering a contract, to perform a contract, or to meet legal and accounting obligations.',
    ],
  },
  {
    title: 'Sharing and processors',
    body: [
      'Access is limited to the Pralcka teams and authorised service providers who need the information to respond to your enquiry or operate the website. This may include hosting, email and CRM providers.',
      'Where a provider processes data on our behalf, it is expected to apply appropriate confidentiality and security obligations.',
    ],
  },
  {
    title: 'Retention',
    body: [
      'Enquiry records are retained for as long as needed to respond, maintain the commercial relationship and meet legal or accounting requirements. Retention periods should be confirmed in the company’s records policy.',
      'Career applications are retained only for the recruitment process and any period required by applicable law, unless you agree to a longer retention period.',
    ],
  },
  {
    title: 'Security',
    body: [
      'We use reasonable technical and organisational measures to protect the information submitted through this website. No internet transmission is completely secure, so sensitive documents should be shared through an agreed method.',
    ],
  },
  {
    title: 'Cookies and local storage',
    body: [
      'This website may use local browser storage to remember recently viewed machines and comparison selections. These are stored on your device and are not used to identify you across other websites.',
      'If analytics or advertising cookies are enabled at launch, a cookie notice and preference control must be added before those services go live.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can ask for access to the personal data we hold about you, request correction or deletion, object to certain processing, or withdraw consent. Contact us using the details below.',
      'You may also have the right to complain to the relevant data protection authority in your jurisdiction.',
    ],
  },
  {
    title: 'Changes to this notice',
    body: [
      'This notice may be updated as the website, services or legal requirements change. The current version will remain available on this page.',
    ],
  },
]

export default function Privacy() {
  useSeo({
    title: 'Privacy Notice',
    description:
      'How Pralcka Machinery Manufacturing handles personal data submitted through website enquiries, service requests, spare-parts enquiries, dealer applications and careers applications.',
    path: '/privacy',
    robots: 'noindex,follow',
  })

  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy notice."
        intro="How we handle the information you submit through this website. This is a working draft and must be reviewed by legal counsel before publication."
        breadcrumbs={[{ name: 'Home', to: '/' }, { name: 'Privacy' }]}
        size="compact"
        actions={
          <Button href={`mailto:${site.email.general}`} icon={Mail} variant="outline-light">
            Contact on privacy
          </Button>
        }
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="border border-brand-600/30 bg-brand-500/10 p-5">
                <ShieldCheck aria-hidden="true" className="h-5 w-5 text-brand-700" strokeWidth={1.7} />
                <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-brand-700">
                  Legal review required
                </p>
                <p className="mt-2 text-[0.8rem] leading-6 text-ink-800">
                  This notice is a content placeholder. It must be reviewed against Indian data protection law and the
                  company’s actual processing activities before launch. [legal review]
                </p>
              </div>
              <div className="mt-4 border border-ink-900/10 bg-paper p-5">
                <p className="tech-label">Contact</p>
                <p className="mt-2 text-[0.82rem] leading-6 text-steel-600">
                  {site.legalName}
                  <br />
                  {site.address.line1}
                  <br />
                  {site.address.line2}, {site.address.country}
                </p>
                <a
                  href={`mailto:${site.email.general}`}
                  className="mt-2 inline-block text-[0.82rem] font-medium text-ink-900 hover:text-brand-700"
                >
                  {site.email.general}
                </a>
                <p className="mt-3 font-mono text-[0.55rem] uppercase leading-5 tracking-[0.1em] text-steel-500">
                  Address and contact details to be verified. [verify]
                </p>
              </div>
              <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-steel-500">
                Last updated: [date]
              </p>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="space-y-8">
              {sections.map((section, index) => (
                <section key={section.title}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.62rem] text-brand-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="font-display text-[1.25rem] font-semibold text-ink-900">{section.title}</h2>
                  </div>
                  <div className="mt-3 space-y-3 border-l border-ink-900/10 pl-6 sm:pl-8">
                    {section.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 40)} className="text-[0.9rem] leading-7 text-steel-600">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-10 border border-ink-900/10 bg-paper p-6">
              <p className="text-[0.88rem] font-medium text-ink-900">Questions about this notice?</p>
              <p className="mt-1.5 text-[0.82rem] leading-6 text-steel-600">
                Write to us with “Privacy” in the subject line and we will route the request to the responsible team.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button href={`mailto:${site.email.general}?subject=Privacy%20request`} size="sm">
                  Email privacy
                </Button>
                <Button to="/contact?type=sales" size="sm" variant="outline">
                  Contact page
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
