/**
 * Enquiry transport.
 *
 * Set ENQUIRY_ENDPOINT to your form API (or CRM webhook) before launch.
 * While it is null, the form runs in demonstration mode: it validates and
 * returns a reference without sending data anywhere.
 */
export const ENQUIRY_ENDPOINT = null

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export function createReference() {
  const stamp = Date.now().toString().slice(-6)
  const random = Math.random().toString(36).slice(2, 5).toUpperCase()
  return `PRL-${stamp}-${random}`
}

export async function submitEnquiry({ type, values, file }) {
  if (!ENQUIRY_ENDPOINT) {
    await wait(900)
    return {
      ok: true,
      reference: createReference(),
      mode: 'demo',
    }
  }

  const body = new FormData()
  body.append('enquiryType', type)
  Object.entries(values).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) body.append(key, String(value))
  })
  if (file) body.append('attachment', file)

  const response = await fetch(ENQUIRY_ENDPOINT, { method: 'POST', body })
  if (!response.ok) throw new Error(`Enquiry failed with status ${response.status}`)
  const data = await response.json().catch(() => ({}))
  return { ok: true, reference: data.reference || createReference(), mode: 'live' }
}
