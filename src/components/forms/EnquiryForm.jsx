import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Phone } from 'lucide-react'
import Button from '../ui/Button'
import {
  CheckboxField,
  FileField,
  MAX_FILE_MB,
  SelectField,
  TextareaField,
  TextField,
} from './Fields'
import { allProducts } from '../../data/products'
import { materialOptions, mobilityOptions, outputOptions, site, stageOptions } from '../../data/site'
import { submitEnquiry } from '../../lib/enquiry'
import { cn } from '../../lib/utils'

const productOptions = [
  ...allProducts.map((product) => ({ value: product.slug, label: `${product.name} — ${product.family}` })),
  { value: 'turnkey-plant', label: 'Complete plant / turnkey project' },
  { value: 'not-sure', label: 'Not sure — need guidance' },
]

const machineOptions = [
  ...allProducts.map((product) => ({ value: product.slug, label: product.name })),
  { value: 'other', label: 'Other / not sure' },
]

const timelineOptions = [
  { value: 'immediate', label: 'Immediate (0–1 month)' },
  { value: '1-3', label: '1–3 months' },
  { value: '3-6', label: '3–6 months' },
  { value: '6-12', label: '6–12 months' },
  { value: 'exploring', label: 'Exploring options' },
]

const issueOptions = [
  { value: 'breakdown', label: 'Breakdown / machine stopped' },
  { value: 'commissioning', label: 'Installation or commissioning' },
  { value: 'planned', label: 'Planned maintenance' },
  { value: 'performance', label: 'Performance or product quality' },
  { value: 'technical', label: 'Technical guidance' },
]

const urgencyOptions = [
  { value: 'critical', label: 'Critical — plant stopped' },
  { value: 'high', label: 'High — within 48 hours' },
  { value: 'planned', label: 'Planned — next maintenance window' },
]

const experienceOptions = [
  { value: '0-2', label: '0–2 years' },
  { value: '2-5', label: '2–5 years' },
  { value: '5-10', label: '5–10 years' },
  { value: '10+', label: '10+ years' },
]

const roleOptions = [
  { value: 'design', label: 'Design / R&D engineering' },
  { value: 'manufacturing', label: 'Manufacturing / production' },
  { value: 'quality', label: 'Quality assurance' },
  { value: 'service', label: 'Field service' },
  { value: 'sales', label: 'Sales / application engineering' },
  { value: 'other', label: 'Other' },
]

const typeCopy = {
  sales: {
    legend: 'Tell us what you need to produce',
    intro: 'Share the material, target output and site conditions. Our application team will respond with a starting configuration.',
    successTitle: 'Your brief is with our application team',
    successBody:
      'We will review the material, capacity and site details and respond with a starting configuration or a request for more information.',
    referenceLabel: 'Enquiry reference',
  },
  service: {
    legend: 'Log a service request',
    intro: 'Tell us what the machine is doing and what changed. For a stopped plant, call the service line as well.',
    successTitle: 'Service request logged',
    successBody:
      'Our service team will review the details. For an immediate breakdown, call the service line so we can respond without delay.',
    referenceLabel: 'Service reference',
  },
  spares: {
    legend: 'Request a spare part',
    intro: 'Machine model and serial number help us identify the correct part before dispatch.',
    successTitle: 'Spare-parts request received',
    successBody:
      'Our parts team will confirm availability and the correct part number. A photograph or drawing speeds up identification.',
    referenceLabel: 'Parts reference',
  },
  dealer: {
    legend: 'Discuss a dealership or partnership',
    intro: 'Tell us about your territory, current business and the customers you serve.',
    successTitle: 'Partnership enquiry received',
    successBody:
      'Our team will review territory fit and the support model, then contact you to discuss next steps.',
    referenceLabel: 'Partnership reference',
  },
  careers: {
    legend: 'Apply to join Pralcka',
    intro: 'Share your experience and the role you are interested in. We review applications against current openings.',
    successTitle: 'Application received',
    successBody:
      'Our team will review your application. Shortlisted candidates will be contacted using the details provided.',
    referenceLabel: 'Application reference',
  },
}

const initialValues = {
  name: '',
  company: '',
  phone: '',
  email: '',
  country: 'India',
  state: '',
  city: '',
  material: '',
  capacity: '',
  output: '',
  stage: '',
  product: '',
  mobility: '',
  timeline: '',
  message: '',
  machine: '',
  serial: '',
  issue: '',
  part: '',
  quantity: '',
  urgency: '',
  territory: '',
  business: '',
  role: '',
  experience: '',
  consent: false,
  website: '',
}

const fieldOrder = [
  'name',
  'company',
  'phone',
  'email',
  'city',
  'material',
  'capacity',
  'product',
  'stage',
  'machine',
  'issue',
  'part',
  'urgency',
  'territory',
  'role',
  'experience',
  'message',
  'file',
  'consent',
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(type, values, file) {
  const errors = {}
  const fileError = validateFile(file)
  if (fileError) errors.file = fileError
  if (!values.name.trim() || values.name.trim().length < 2) errors.name = 'Enter your full name.'
  if (values.phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a phone number we can reach you on.'
  if (!emailPattern.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!values.consent) errors.consent = 'Please confirm that we may contact you about this enquiry.'

  if (type === 'sales') {
    if (!values.material) errors.material = 'Select the dominant material.'
    if (!values.capacity.trim()) errors.capacity = 'Enter the target capacity in TPH.'
    else if (Number(values.capacity) <= 0 || Number.isNaN(Number(values.capacity))) {
      errors.capacity = 'Capacity must be a number greater than zero.'
    }
    if (!values.product) errors.product = 'Select a product or choose “need guidance”.'
    if (!values.message.trim() || values.message.trim().length < 12) {
      errors.message = 'Give us a short description of the site and requirement (at least 12 characters).'
    }
  }

  if (type === 'service') {
    if (!values.machine) errors.machine = 'Select the machine model.'
    if (!values.issue) errors.issue = 'Select the type of support you need.'
    if (!values.message.trim() || values.message.trim().length < 12) {
      errors.message = 'Describe the issue, when it started and any recent work.'
    }
  }

  if (type === 'spares') {
    if (!values.machine) errors.machine = 'Select the machine model.'
    if (!values.part.trim()) errors.part = 'Enter the part or component required.'
    if (!values.urgency) errors.urgency = 'Select the urgency.'
  }

  if (type === 'dealer') {
    if (!values.company.trim()) errors.company = 'Enter your company name.'
    if (!values.territory.trim()) errors.territory = 'Enter the territory you can cover.'
    if (!values.message.trim() || values.message.trim().length < 12) {
      errors.message = 'Tell us about your business and the customers you serve.'
    }
  }

  if (type === 'careers') {
    if (!values.role) errors.role = 'Select the function you are interested in.'
    if (!values.experience) errors.experience = 'Select your experience level.'
    if (!file) errors.file = 'Attach your resume (PDF or Word document).'
  }

  return errors
}

function validateFile(file) {
  if (!file) return null
  if (file.size > MAX_FILE_MB * 1024 * 1024) return `File is larger than ${MAX_FILE_MB} MB.`
  const allowed = ['pdf', 'jpg', 'jpeg', 'png', 'dwg', 'dxf', 'xls', 'xlsx', 'csv', 'doc', 'docx']
  const extension = file.name.split('.').pop()?.toLowerCase()
  if (!extension || !allowed.includes(extension)) return 'Use a PDF, image, spreadsheet, drawing or Word document.'
  return null
}

export default function EnquiryForm({ type = 'sales', className }) {
  const [searchParams] = useSearchParams()
  const copy = typeCopy[type] || typeCopy.sales
  const [values, setValues] = useState(() => ({
    ...initialValues,
    product: searchParams.get('product') || searchParams.get('interest') || '',
    material: searchParams.get('material') || '',
    capacity: searchParams.get('capacity') || '',
    stage: searchParams.get('stage') || '',
    mobility: searchParams.get('mobility') || '',
    output: searchParams.get('output') || '',
    city: searchParams.get('location') || '',
    timeline: searchParams.get('start') || '',
    machine: searchParams.get('machine') || '',
  }))
  const [file, setFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState(null)
  const [submitError, setSubmitError] = useState('')
  const summaryRef = useRef(null)
  const containerRef = useRef(null)

  const errorEntries = useMemo(() => Object.entries(errors), [errors])

  useEffect(() => {
    if (status === 'success' && containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [status])

  const update = (event) => {
    const { name, value, type: inputType, checked } = event.target
    setValues((current) => ({ ...current, [name]: inputType === 'checkbox' ? checked : value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  const onFile = (nextFile) => {
    setFile(nextFile)
    const fileError = validateFile(nextFile)
    setErrors((current) => {
      const next = { ...current }
      if (fileError) next.file = fileError
      else delete next.file
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')

    if (values.website) {
      setStatus('success')
      setResult({ reference: 'PRL-RECEIVED' })
      return
    }

    const nextErrors = validate(type, values, file)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      setStatus('invalid')
      window.requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }

    setErrors({})
    setStatus('submitting')
    try {
      const response = await submitEnquiry({ type, values, file })
      setResult(response)
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setSubmitError('We could not send this enquiry. Please try again, or call us directly.')
    }
  }

  const reset = () => {
    setValues({ ...initialValues })
    setFile(null)
    setErrors({})
    setResult(null)
    setStatus('idle')
  }

  if (status === 'success') {
    return (
      <div
        ref={containerRef}
        className={cn('scroll-mt-28 border-t border-dashed border-ink-900/30 pt-6', className)}
      >
        <div className="flex h-12 w-12 items-center justify-center border border-emerald-700/40 text-emerald-700">
          <CheckCircle2 aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <p className="mt-5 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-gold-700">
          [Enquiry received]
        </p>
        <h3 className="mt-2 font-display text-[1.7rem] leading-tight tracking-[-0.035em] text-ink-950">
          {copy.successTitle}
        </h3>
        <p className="mt-3 max-w-xl text-[0.9rem] leading-[1.75] text-ink-600">{copy.successBody}</p>

        <dl className="mt-7 grid gap-6 border-t border-dashed border-ink-900/25 pt-5 sm:grid-cols-2">
          <div>
            <dt className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-ink-400">
              {copy.referenceLabel}
            </dt>
            <dd className="mt-1.5 font-display text-[1.25rem] tracking-[-0.02em] text-ink-950">
              {result?.reference}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-ink-400">[Next step]</dt>
            <dd className="mt-1.5 text-[0.85rem] leading-6 text-ink-600">
              Our team reviews the details and responds by phone or email.
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-[0.72rem] leading-5 text-ink-400">
          {site.responseExpectation}{' '}
          <span className="text-ink-300">[confirm before publishing]</span>
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-dashed border-ink-900/20 pt-5">
          <Button href={site.phone.href} icon={Phone} arrow>
            Call us
          </Button>
          <Button href={site.whatsapp.href} icon={MessageCircle} variant="outline">
            WhatsApp
          </Button>
          <Button type="button" onClick={reset} variant="ghost">
            Send another enquiry
          </Button>
        </div>
      </div>
    )
  }

  const showLocation = type !== 'careers'

  return (
    <form
      ref={containerRef}
      onSubmit={handleSubmit}
      noValidate
      className={cn('scroll-mt-28 border-t border-dashed border-ink-900/30', className)}
    >
      <div className="absolute -left-[9999px] top-auto" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          value={values.website}
          onChange={update}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="border-b border-dashed border-ink-900/20 pb-6 pt-5">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-gold-700">
          {type === 'sales' ? '[Sales enquiry]' : type === 'service' ? '[Service request]' : type === 'spares' ? '[Spare-parts enquiry]' : type === 'dealer' ? '[Dealer / partnership]' : '[Careers]'}
        </p>
        <h2 className="mt-3 font-display text-[1.7rem] leading-tight tracking-[-0.035em] text-ink-950">{copy.legend}</h2>
        <p className="mt-2 max-w-2xl text-[0.88rem] leading-6 text-ink-600">{copy.intro}</p>
      </div>

      <div className="pt-6">
        {errorEntries.length ? (
          <div
            ref={summaryRef}
            role="alert"
            tabIndex={-1}
            className="mb-8 border-l-2 border-signal-600 bg-signal-600/5 py-3 pl-4 pr-4 outline-none"
          >
            <p className="flex items-center gap-2 text-[0.82rem] text-signal-700">
              <AlertCircle aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
              Check the fields below ({errorEntries.length} to fix)
            </p>
            <ul className="mt-2 grid gap-1 pl-6 text-[0.76rem] text-signal-700">
              {errorEntries.map(([name, message]) => (
                <li key={name}>
                  <a href={`#${name}`} className="underline underline-offset-2 hover:text-ink-950">
                    {message}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {status === 'error' ? (
          <div role="alert" className="mb-8 flex items-start gap-2 border-l-2 border-signal-600 bg-signal-600/5 py-3 pl-4 pr-4 text-[0.82rem] text-signal-700">
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.8} />
            {submitError}
          </div>
        ) : null}

        <fieldset className="min-w-0">
          <legend className="mb-5 flex w-full items-center gap-3 border-b border-dashed border-ink-900/20 pb-3">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-gold-700">01</span>
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">Your details</span>
          </legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              label="Full name"
              name="name"
              value={values.name}
              onChange={update}
              error={errors.name}
              required
              autoComplete="name"
              placeholder="e.g. Arun Kumar"
            />
            <TextField
              label="Company"
              name="company"
              value={values.company}
              onChange={update}
              error={errors.company}
              autoComplete="organization"
              placeholder="Company or site name"
              required={type === 'dealer'}
            />
            <TextField
              label="Phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={update}
              error={errors.phone}
              required
              autoComplete="tel"
              placeholder="+91"
              hint="Include the country code for international enquiries."
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={update}
              error={errors.email}
              required
              autoComplete="email"
              placeholder="you@company.com"
            />

            {showLocation ? (
              <>
                <TextField
                  label="Country"
                  name="country"
                  value={values.country}
                  onChange={update}
                  autoComplete="country-name"
                />
                <TextField
                  label="State / region"
                  name="state"
                  value={values.state}
                  onChange={update}
                  autoComplete="address-level1"
                  placeholder="e.g. Tamil Nadu"
                />
                <TextField
                  label="City / site location"
                  name="city"
                  value={values.city}
                  onChange={update}
                  autoComplete="address-level2"
                  placeholder="e.g. Madurai"
                  className="sm:col-span-2"
                />
              </>
            ) : (
              <TextField
                label="City"
                name="city"
                value={values.city}
                onChange={update}
                autoComplete="address-level2"
                placeholder="e.g. Madurai"
                className="sm:col-span-2"
              />
            )}
          </div>
        </fieldset>

        <fieldset className="mt-9 min-w-0">
          <legend className="mb-5 flex w-full items-center gap-3 border-b border-dashed border-ink-900/20 pb-3">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-gold-700">02</span>
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">
              {type === 'sales'
                ? 'Project requirements'
                : type === 'service'
                  ? 'Machine and issue'
                  : type === 'spares'
                    ? 'Part required'
                    : type === 'dealer'
                      ? 'Territory and business'
                      : 'Role and experience'}
            </span>
          </legend>

          {type === 'sales' ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <SelectField
                label="Material type"
                name="material"
                value={values.material}
                onChange={update}
                options={materialOptions}
                error={errors.material}
                required
              />
              <TextField
                label="Required capacity"
                name="capacity"
                type="number"
                min="1"
                inputMode="numeric"
                value={values.capacity}
                onChange={update}
                error={errors.capacity}
                required
                placeholder="e.g. 200"
                hint="Tonnes per hour (TPH)."
              />
              <SelectField
                label="End product"
                name="output"
                value={values.output}
                onChange={update}
                options={outputOptions}
                placeholder="Select the primary output"
              />
              <SelectField
                label="Crushing stage"
                name="stage"
                value={values.stage}
                onChange={update}
                options={stageOptions}
                placeholder="Select the stage"
              />
              <SelectField
                label="Product interest"
                name="product"
                value={values.product}
                onChange={update}
                options={productOptions}
                error={errors.product}
                required
                placeholder="Select a machine or plant"
              />
              <SelectField
                label="Mobility requirement"
                name="mobility"
                value={values.mobility}
                onChange={update}
                options={mobilityOptions}
                placeholder="Stationary, wheeled or track"
              />
              <SelectField
                label="Project timeline"
                name="timeline"
                value={values.timeline}
                onChange={update}
                options={timelineOptions}
                placeholder="When do you need it running?"
                className="sm:col-span-2"
              />
            </div>
          ) : null}

          {type === 'service' ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <SelectField
                label="Machine model"
                name="machine"
                value={values.machine}
                onChange={update}
                options={machineOptions}
                error={errors.machine}
                required
                placeholder="Select the machine"
              />
              <TextField
                label="Machine serial number"
                name="serial"
                value={values.serial}
                onChange={update}
                placeholder="If available"
                hint="Found on the machine nameplate."
              />
              <SelectField
                label="Support required"
                name="issue"
                value={values.issue}
                onChange={update}
                options={issueOptions}
                error={errors.issue}
                required
                placeholder="Select the type of support"
                className="sm:col-span-2"
              />
            </div>
          ) : null}

          {type === 'spares' ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <SelectField
                label="Machine model"
                name="machine"
                value={values.machine}
                onChange={update}
                options={machineOptions}
                error={errors.machine}
                required
                placeholder="Select the machine"
              />
              <TextField
                label="Machine serial number"
                name="serial"
                value={values.serial}
                onChange={update}
                placeholder="If available"
              />
              <TextField
                label="Part or component required"
                name="part"
                value={values.part}
                onChange={update}
                error={errors.part}
                required
                placeholder="e.g. Jaw plate, set of 2"
              />
              <TextField
                label="Quantity"
                name="quantity"
                type="number"
                min="1"
                value={values.quantity}
                onChange={update}
                placeholder="e.g. 2"
              />
              <SelectField
                label="Urgency"
                name="urgency"
                value={values.urgency}
                onChange={update}
                options={urgencyOptions}
                error={errors.urgency}
                required
                placeholder="Select urgency"
                className="sm:col-span-2"
              />
            </div>
          ) : null}

          {type === 'dealer' ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                label="Territory you can cover"
                name="territory"
                value={values.territory}
                onChange={update}
                error={errors.territory}
                required
                placeholder="e.g. Karnataka, India"
              />
              <TextField
                label="Current business"
                name="business"
                value={values.business}
                onChange={update}
                placeholder="e.g. Equipment dealer, 12 years"
              />
            </div>
          ) : null}

          {type === 'careers' ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <SelectField
                label="Function"
                name="role"
                value={values.role}
                onChange={update}
                options={roleOptions}
                error={errors.role}
                required
                placeholder="Select a function"
              />
              <SelectField
                label="Experience"
                name="experience"
                value={values.experience}
                onChange={update}
                options={experienceOptions}
                error={errors.experience}
                required
                placeholder="Select experience"
              />
            </div>
          ) : null}
        </fieldset>

        <fieldset className="mt-9 min-w-0">
          <legend className="mb-5 flex w-full items-center gap-3 border-b border-dashed border-ink-900/20 pb-3">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-gold-700">03</span>
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">Details and attachments</span>
          </legend>
          <div className="grid gap-5">
            <TextareaField
              label={type === 'careers' ? 'Cover note' : type === 'service' ? 'Describe the issue' : 'Message'}
              name="message"
              value={values.message}
              onChange={update}
              error={errors.message}
              required={type !== 'spares' && type !== 'careers'}
              rows={5}
              placeholder={
                type === 'sales'
                  ? 'Material, feed size, target products, site constraints, existing plant — whatever is useful.'
                  : type === 'service'
                    ? 'What happened, when it started, any alarms, and recent maintenance or changes.'
                    : type === 'spares'
                      ? 'Part description, machine serial number and any deadline.'
                      : type === 'dealer'
                        ? 'Territory, current product lines, service capability and the customers you serve.'
                        : 'Why this role, relevant experience and availability.'
              }
            />
            <FileField
              label={
                type === 'careers'
                  ? 'Resume'
                  : type === 'spares'
                    ? 'Part photo or drawing'
                    : type === 'service'
                      ? 'Photo, alarm log or report'
                      : 'Site drawing, material report or requirement document'
              }
              name="file"
              file={file}
              onChange={onFile}
              error={errors.file}
              hint={type === 'careers' ? 'PDF or Word document, up to 10 MB.' : 'Optional. A drawing or sample report helps us respond more precisely.'}
              accept={
                type === 'careers'
                  ? '.pdf,.doc,.docx'
                  : '.pdf,.jpg,.jpeg,.png,.dwg,.dxf,.xls,.xlsx,.csv,.doc,.docx'
              }
              required={type === 'careers'}
            />
            <CheckboxField name="consent" checked={values.consent} onChange={update} error={errors.consent}>
              I agree that Pralcka may contact me about this enquiry. I have read the{' '}
              <Link to="/privacy" className="text-ink-950 underline decoration-gold-500 decoration-1 underline-offset-4 transition-colors hover:text-gold-600">
                privacy notice
              </Link>
              . Consent can be withdrawn at any time.
            </CheckboxField>
          </div>
        </fieldset>

        <div className="mt-10 flex flex-col gap-4 border-t border-dashed border-ink-900/25 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-[0.7rem] leading-5 text-ink-400">
            Fields marked <span className="text-gold-600">*</span> are required. We use your details only to
            respond to this enquiry.
          </p>
          <Button type="submit" size="lg" disabled={status === 'submitting'} className="shrink-0">
            {status === 'submitting' ? (
              <>
                <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                Sending…
              </>
            ) : (
              type === 'service' ? 'Submit service request' : type === 'spares' ? 'Request part' : type === 'dealer' ? 'Send partnership enquiry' : type === 'careers' ? 'Submit application' : 'Send enquiry'
            )}
          </Button>
        </div>
        <p aria-live="polite" className="sr-only">
          {status === 'submitting' ? 'Sending your enquiry' : ''}
        </p>
      </div>
    </form>
  )
}
