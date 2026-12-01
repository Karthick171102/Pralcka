import { cn } from '../../lib/utils'

export default function SpecTable({ rows = [], caption = 'Technical specifications', note, className }) {
  return (
    <div className={className}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.label}
                className={cn(
                  'border-b border-ink-900/10 last:border-b-0',
                  index % 2 === 0 ? 'bg-white' : 'bg-steel-50/60',
                )}
              >
                <th
                  scope="row"
                  className="w-[42%] px-4 py-3.5 align-top text-[0.82rem] font-medium text-steel-600 sm:px-5"
                >
                  {row.label}
                </th>
                <td className="px-4 py-3.5 align-top text-[0.88rem] font-medium text-ink-900 sm:px-5">
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note ? (
        <p className="mt-4 flex gap-2 text-[0.72rem] leading-5 text-steel-500">
          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
          <span>{note}</span>
        </p>
      ) : null}
    </div>
  )
}
