export function cn(...values) {
  return values.filter(Boolean).join(' ')
}

export function isExternalLink(to = '') {
  return /^(https?:|mailto:|tel:)/.test(to)
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-IN').format(value)
}

export function clampText(text, length = 140) {
  if (!text || text.length <= length) return text
  return `${text.slice(0, length).trimEnd()}…`
}

export function readQueryInt(value, fallback) {
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) ? parsed : fallback
}
