import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import MachineArt from '../art/MachineArt'
import { cn } from '../../lib/utils'

export default function CategoryCard({ family, count, className }) {
  return (
    <Link
      to={`/products?family=${family.key}`}
      className={cn(
        'group relative flex flex-col overflow-hidden border border-ink-900/10 bg-white transition-all duration-300 hover:border-ink-900/25 hover:shadow-lift',
        className,
      )}
    >
      <div className="relative h-[172px] overflow-hidden bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-dark bg-grid opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center px-4 pt-4">
          <MachineArt
            variant={family.art}
            decorative
            className="h-[150px] w-full transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
        <span className="absolute left-4 top-4 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-steel-400">
          {String(count).padStart(2, '0')} machines
        </span>
        <span className="absolute right-4 top-4 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-amber-500">
          {family.accent}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[1.28rem] font-semibold text-ink-900">{family.name}</h3>
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-900/15 transition-colors group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-ink-950">
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
          </span>
        </div>
        <p className="mt-3 text-[0.85rem] leading-6 text-steel-600">{family.description}</p>
        <p className="mt-auto pt-4 text-[0.78rem] font-medium text-amber-700">{family.outcome}</p>
      </div>
    </Link>
  )
}
