import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Factory,
  HelpCircle,
  RotateCcw,
  Tractor,
  Truck,
} from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { SelectField, TextField } from '../forms/Fields'
import { materialOptions, mobilityOptions, outputOptions, site, stageOptions } from '../../data/site'
import { buildPlantOutline, recommendProducts } from '../../lib/finder'
import { cn } from '../../lib/utils'

const steps = [
  { id: 1, label: 'Material' },
  { id: 2, label: 'Process' },
  { id: 3, label: 'Site' },
]

const mobilityCards = [
  {
    value: 'stationary',
    label: 'Stationary',
    detail: 'Fixed plant, long-life site',
    icon: Factory,
  },
  {
    value: 'wheeled',
    label: 'Wheeled',
    detail: 'Towable, electric drive',
    icon: Truck,
  },
  {
    value: 'track',
    label: 'Track-mounted',
    detail: 'Moves with the face',
    icon: Tractor,
  },
  {
    value: 'any',
    label: 'Not sure',
    detail: 'Show me the options',
    icon: HelpCircle,
  },
]

const startOptions = [
  { value: 'immediate', label: 'Immediate (0–1 month)' },
  { value: '1-3', label: '1–3 months' },
  { value: '3-6', label: '3–6 months' },
  { value: '6-12', label: '6–12 months' },
  { value: 'exploring', label: 'Exploring options' },
]

const initialState = {
  material: '',
  capacity: '',
  output: '',
  stage: '',
  mobility: '',
  location: '',
  start: '',
}

export default function SolutionFinder() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const headingRef = useRef(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [step])

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  const validateStep = () => {
    const next = {}
    if (step === 1) {
      if (!form.material) next.material = 'Select the dominant material.'
      if (!form.capacity) next.capacity = 'Enter your target capacity in TPH.'
      else if (Number(form.capacity) <= 0 || Number.isNaN(Number(form.capacity))) {
        next.capacity = 'Enter a capacity greater than zero.'
      }
    }
    if (step === 2) {
      if (!form.stage) next.stage = 'Select the crushing or processing stage.'
      if (!form.mobility) next.mobility = 'Choose a mobility preference.'
    }
    setErrors(next)
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0]
      window.requestAnimationFrame(() => document.getElementById(first)?.focus())
      return false
    }
    return true
  }

  const next = (event) => {
    event.preventDefault()
    if (!validateStep()) return
    if (step < 3) {
      setStep(step + 1)
      return
    }
    const recommendation = recommendProducts(form)
    setResult(recommendation)
    setStep('results')
  }

  const back = () => {
    setErrors({})
    if (step === 1) return
    if (step === 'results') {
      setStep(3)
      return
    }
    setStep(step - 1)
  }

  const restart = () => {
    setForm(initialState)
    setErrors({})
    setResult(null)
    setStep(1)
  }

  const contactParams = () => {
    const params = new URLSearchParams({ type: 'sales' })
    const map = {
      material: form.material,
      capacity: form.capacity,
      stage: form.stage,
      output: form.output,
      location: form.location,
      start: form.start,
      product: result?.recommendations?.[0]?.product?.slug || '',
    }
    if (form.mobility && form.mobility !== 'any') map.mobility = form.mobility
    Object.entries(map).forEach(([key, value]) => {
      if (value) params.set(key, value)
    })
    return `/contact?${params.toString()}`
  }

  const isResults = step === 'results'

  return (
    <div className="border-t border-dashed border-ink-900/30">
      <div className="flex items-center justify-between gap-4 border-b border-dashed border-ink-900/20 py-4">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center border border-ink-900/25">
            <Compass className="h-3.5 w-3.5 text-ink-600" strokeWidth={1.6} />
          </span>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-600">Solution finder</p>
        </div>
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">
          {isResults ? 'Complete' : `Step ${step} of 3`}
        </p>
      </div>

      <div className="border-b border-dashed border-ink-900/20 py-4">
        <ol className="grid grid-cols-3 gap-3" aria-label="Progress">
          {steps.map((item) => {
            const active = step === item.id
            const complete = step === 'results' || (typeof step === 'number' && step > item.id)
            return (
              <li key={item.id} aria-current={active ? 'step' : undefined}>
                <div
                  className={cn(
                    'h-px w-full transition-colors',
                    complete || active ? 'bg-ink-950' : 'bg-ink-900/15',
                  )}
                />
                <div className="mt-2 flex items-center gap-1.5">
                  {complete ? (
                    <Check aria-hidden="true" className="h-3 w-3 text-gold-600" strokeWidth={2.2} />
                  ) : (
                    <span
                      className={cn(
                        'font-mono text-[0.58rem]',
                        active ? 'text-ink-950' : 'text-ink-400',
                      )}
                    >
                      0{item.id}
                    </span>
                  )}
                  <span
                    className={cn(
                      'font-mono text-[0.58rem] uppercase tracking-[0.02em]',
                      active || complete ? 'text-ink-950' : 'text-ink-400',
                    )}
                  >
                    {item.label}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="py-6 sm:py-7">
        {isResults ? (
          <div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-ink-900/20">
                <Check aria-hidden="true" className="h-4 w-4 text-gold-600" strokeWidth={2} />
              </span>
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="font-display text-[1.35rem] tracking-[-0.03em] text-ink-950 outline-none">
                  A starting configuration for your brief
                </h3>
                <p className="mt-1 text-[0.84rem] leading-6 text-ink-600">
                  Based on {form.capacity} TPH, {form.material.replace('-', ' ')} and the{' '}
                  {form.stage} stage. Refine the inputs or send the brief to our team.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                materialOptions.find((option) => option.value === form.material)?.label,
                `${form.capacity} TPH`,
                stageOptions.find((option) => option.value === form.stage)?.label,
                mobilityOptions.find((option) => option.value === form.mobility)?.label ||
                  (form.mobility === 'any' ? 'Mobility open' : null),
                form.location,
              ]
                .filter(Boolean)
                .map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center border border-ink-900/20 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-600"
                  >
                    {chip}
                  </span>
                ))}
            </div>

            <div className="mt-6 grid gap-4">
              {result?.recommendations.map((entry, index) => (
                <article
                  key={entry.product.slug}
                  className="grid gap-4 border-t border-dashed border-ink-900/20 py-4 sm:grid-cols-[150px_1fr] sm:items-center"
                >
                  <div className="flex h-[96px] flex-col justify-between border border-ink-900/15 bg-cream-100/60 p-3">
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.02em] text-ink-400">
                      Capacity*
                    </span>
                    <div>
                      <p className="font-display text-[1.35rem] leading-none tracking-[-0.03em] text-ink-950">
                        {entry.range.min}–{entry.range.max}
                      </p>
                      <p className="mt-1 font-mono text-[0.56rem] uppercase tracking-[0.02em] text-ink-400">
                        TPH
                      </p>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.02em] text-gold-700">
                        Option {String(index + 1).padStart(2, '0')}
                      </span>
                      <Badge tone="steel">{entry.product.family}</Badge>
                    </div>
                    <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-[1.08rem] tracking-[-0.02em] text-ink-950">
                        {entry.product.name}
                      </h4>
                      <Link
                        to={`/products/${entry.product.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-700 hover:text-gold-600"
                      >
                        View machine
                        <ArrowRight aria-hidden="true" className="h-3 w-3" strokeWidth={1.6} />
                      </Link>
                    </div>
                    <p className="mt-1 text-[0.78rem] leading-5 text-ink-600">
                      {entry.reasons.join(' · ')}
                    </p>
                    <div className="mt-2 flex items-center gap-3 font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">
                      <span>{entry.product.mobility}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {entry.range.min}–{entry.range.max} TPH*
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {result?.note ? (
              <p className="mt-4 border-l border-gold-500 bg-gold-300/15 p-3 text-[0.74rem] leading-5 text-ink-700">
                {result.note}
              </p>
            ) : null}

            <div className="mt-6 border-t border-dashed border-ink-900/20 pt-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-400">Indicative plant outline</p>
              <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2">
                {buildPlantOutline(form.stage).map((node, index, list) => (
                  <li key={node} className="flex items-center gap-2">
                    <span className="border border-ink-900/20 px-2.5 py-1.5 font-mono text-[0.62rem] uppercase text-ink-700">
                      {node}
                    </span>
                    {index < list.length - 1 ? (
                      <ArrowRight aria-hidden="true" className="h-3 w-3 text-ink-400" strokeWidth={1.8} />
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-5 text-[0.68rem] leading-5 text-ink-400">
              Recommendations are a starting point, not a performance guarantee. Final selection depends on feed
              gradation, rock competence, product specification and site conditions. Figures marked * require
              confirmation.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button to={contactParams()} size="lg" arrow className="sm:flex-1">
                Send this brief to Pralcka
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={restart} icon={RotateCcw}>
                Start again
              </Button>
            </div>
            <p className="mt-3 text-center text-[0.68rem] text-ink-400 sm:text-left">
              {site.responseExpectation} <span className="text-ink-300">[confirm]</span>
            </p>
          </div>
        ) : (
          <form onSubmit={next} noValidate>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="font-display text-[1.2rem] tracking-[-0.025em] text-ink-950 outline-none">
                  {step === 1
                    ? 'What are you processing?'
                    : step === 2
                      ? 'What stage and mobility do you need?'
                      : 'Where and when is the project?'}
                </h3>
                <p className="mt-1 text-[0.8rem] leading-6 text-ink-600">
                  {step === 1
                    ? 'Capacity and material set the size class. Give us a realistic operating target, not a brochure number.'
                    : step === 2
                      ? 'The stage determines the crusher type. Mobility determines how the plant moves and what powers it.'
                      : 'Site conditions and timing help us prioritise the right configuration.'}
                </p>
              </div>
            </div>

            {step === 1 ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <SelectField
                  label="Material type"
                  name="material"
                  value={form.material}
                  onChange={update}
                  options={materialOptions}
                  error={errors.material}
                  required
                  placeholder="Select the dominant material"
                  className="sm:col-span-2"
                />
                <TextField
                  label="Required capacity"
                  name="capacity"
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={form.capacity}
                  onChange={update}
                  error={errors.capacity}
                  required
                  placeholder="e.g. 200"
                  hint="Tonnes per hour (TPH) of finished product."
                />
                <SelectField
                  label="End product"
                  name="output"
                  value={form.output}
                  onChange={update}
                  options={outputOptions}
                  placeholder="Select the primary output"
                  hint="Optional — helps refine the circuit."
                />
              </div>
            ) : null}

            {step === 2 ? (
              <div className="mt-6 grid gap-5">
                <SelectField
                  label="Crushing or processing stage"
                  name="stage"
                  value={form.stage}
                  onChange={update}
                  options={stageOptions}
                  error={errors.stage}
                  required
                  placeholder="Select the stage"
                />
                <fieldset>
                  <legend className="font-mono text-[0.6rem] uppercase tracking-[0.02em] text-ink-500">
                    Mobility preference <span aria-hidden="true" className="text-gold-600">*</span>
                  </legend>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {mobilityCards.map((card) => {
                      const Icon = card.icon
                      const checked = form.mobility === card.value
                      return (
                        <label
                          key={card.value}
                          className={cn(
                            'relative flex cursor-pointer flex-col gap-1.5 border p-3 transition-colors',
                            checked
                              ? 'border-ink-950 bg-cream-100'
                              : 'border-ink-900/15 bg-transparent hover:border-ink-900/45',
                          )}
                        >
                          <input
                            type="radio"
                            name="mobility"
                            value={card.value}
                            checked={checked}
                            onChange={update}
                            className="sr-only"
                          />
                          <Icon
                            aria-hidden="true"
                            className={cn('h-5 w-5', checked ? 'text-gold-600' : 'text-ink-500')}
                            strokeWidth={1.5}
                          />
                          <span className="text-[0.82rem] text-ink-950">{card.label}</span>
                          <span className="text-[0.66rem] leading-4 text-ink-500">{card.detail}</span>
                        </label>
                      )
                    })}
                  </div>
                  {errors.mobility ? (
                    <p className="mt-1.5 text-[0.72rem] text-signal-600">{errors.mobility}</p>
                  ) : null}
                </fieldset>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <TextField
                  label="Project location"
                  name="location"
                  value={form.location}
                  onChange={update}
                  placeholder="City / state, or country"
                  hint="Used to account for site and support conditions."
                />
                <SelectField
                  label="Expected start"
                  name="start"
                  value={form.start}
                  onChange={update}
                  options={startOptions}
                  placeholder="When do you need it running?"
                />
                <div className="sm:col-span-2 border border-dashed border-ink-900/25 p-3.5">
                  <p className="text-[0.72rem] leading-5 text-ink-500">
                    You will see an indicative configuration immediately. Sending the brief is optional — no
                    obligation and no automatic follow-up sequence.
                  </p>
                </div>
              </div>
            ) : null}

            <div className="mt-7 flex items-center justify-between gap-3 border-t border-dashed border-ink-900/20 pt-5">
              <button
                type="button"
                onClick={back}
                disabled={step === 1}
                className={cn(
                  'inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.02em] text-ink-500 transition-colors hover:text-ink-950',
                  step === 1 && 'invisible',
                )}
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                Back
              </button>
              <Button type="submit" size="md" className="min-w-[180px]" arrowIcon={ArrowRight}>
                {step === 3 ? 'Get machine recommendation' : 'Continue'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
