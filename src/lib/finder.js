import { allProducts } from '../data/products'
import { materialOptions, outputOptions } from '../data/site'

const materialLabel = (value) => materialOptions.find((option) => option.value === value)?.label || value
const outputLabel = (value) => outputOptions.find((option) => option.value === value)?.label || value

export function capacityRange(product) {
  const highlight = product.highlights?.find((item) => item.label.toLowerCase().includes('capacity'))
  if (!highlight) return { min: 0, max: 0 }
  const numbers = (highlight.value.match(/\d+/g) || []).map(Number)
  if (numbers.length >= 2) return { min: Math.min(...numbers), max: Math.max(...numbers) }
  if (numbers.length === 1) return { min: 0, max: numbers[0] }
  return { min: 0, max: 0 }
}

export function recommendProducts(form) {
  const requested = Number(form.capacity) || 0
  const stage = form.stage

  let pool = allProducts.filter((product) => product.finder?.stages?.includes(stage))
  if (!pool.length) pool = allProducts.filter((product) => product.familyKey !== 'feeders')

  const scored = pool.map((product) => {
    const range = capacityRange(product)
    const reasons = []
    let score = 6

    if (product.finder?.stages?.includes(stage)) {
      score += 4
      reasons.push(`Built for the ${stage} stage`)
    }

    if (form.mobility && form.mobility !== 'any') {
      if (product.finder?.mobility === form.mobility) {
        score += 4
        reasons.push(
          form.mobility === 'track'
            ? 'Track-mounted, as requested'
            : form.mobility === 'wheeled'
              ? 'Wheeled, as requested'
              : 'Stationary, as requested',
        )
      }
    } else {
      reasons.push(`${product.mobility} configuration`)
    }

    if (requested && range.max) {
      if (requested >= range.min && requested <= range.max) {
        score += 4
        reasons.push(`${range.min}–${range.max} TPH range covers your ${requested} TPH target`)
      } else {
        const midpoint = (range.min + range.max) / 2
        const distance = requested < range.min ? range.min - requested : requested - range.max
        score += Math.max(0, 3 - distance / Math.max(requested, 1) * 5)
        reasons.push(`Closest published range: ${range.min}–${range.max} TPH`)
      }
    }

    if (form.material && product.finder?.materials?.includes(form.material)) {
      score += 1.5
      reasons.push(`Suited to ${materialLabel(form.material).toLowerCase()}`)
    }

    if (form.output && product.finder?.outputs?.includes(form.output)) {
      score += 1.5
      reasons.push(`Aligned to ${outputLabel(form.output).toLowerCase()}`)
    }

    return { product, score, range, reasons: reasons.slice(0, 3) }
  })

  scored.sort((a, b) => b.score - a.score)
  const top = scored.slice(0, 3)
  const mobilityMismatch =
    form.mobility &&
    form.mobility !== 'any' &&
    top.length > 0 &&
    top.every((entry) => entry.product.finder?.mobility !== form.mobility)

  return {
    recommendations: top,
    note: mobilityMismatch
      ? 'There is no exact mobility match for this stage in the current range. These are the closest configurations; our team can confirm alternatives.'
      : null,
  }
}

export function buildPlantOutline(stage) {
  switch (stage) {
    case 'primary':
      return ['Feed hopper', 'Grizzly feeder', 'Primary jaw', 'Discharge conveyor', 'Secondary stage']
    case 'secondary':
      return ['Screened feed', 'Surge bin', 'Cone crusher', 'Product screen', 'Oversize return']
    case 'tertiary':
      return ['Screened feed', 'Tertiary crusher', 'Product screen', 'Sand classification', 'Stockpiles']
    case 'screening':
      return ['Controlled feed', 'Multi-deck screen', 'Product chutes', 'Stockpiles', 'Oversize return']
    case 'washing':
      return ['Sand feed', 'Classification', 'Fines recovery', 'Dewatering', 'Water recirculation']
    default:
      return ['Feed', 'Crush', 'Screen', 'Classify', 'Stockpile']
  }
}
