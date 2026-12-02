import { cn } from '../../lib/utils'

export default function SpecTable({ rows = [], caption = 'Technical specifications', note, className }) {
  return (
    <div className={className}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-dashed border-ink-900/20">
                <th
                  scope="row"
                  className="w-[42%] py-3.5 pr-4 align-top font-mono text-[0.62rem] uppercase leading-5 tracking-[0.02em] text-ink-500"
                >
                  {row.label}
                </th>
                <td className="py-3.5 align-top text-[0.9rem] leading-6 text-ink-900">{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note ? (
        <p className="mt-4 flex gap-2 text-[0.72rem] leading-5 text-ink-400">
          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-gold-500" />
          <span>{note}</span>
        </p>
      ) : null}
    </div>
  )
}
