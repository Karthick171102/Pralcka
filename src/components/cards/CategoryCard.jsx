import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import MachineArt from '../art/MachineArt'
import { cn } from '../../lib/utils'

export default function CategoryCard({ family, count, index = 0, className }) {
  return (
    <Link
      to={`/products?family=${family.key}`}
      className={cn(
        'group flex flex-col border-t border-dashed border-ink-900/25 pt-4 transition-colors',
        className,
      )}
    >
      <div className="media-frame relative aspect-[16/10] w-full bg-clay">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-light bg-grid opacity-40" />
        <MachineArt
          variant={family.art}
          decorative
          className="absolute inset-0 h-full w-full p-5 sm:p-8"
        />
        <span className="absolute left-4 top-3 font-mono text-[0.62rem] uppercase text-ink-500">
          [{String(index + 1).padStart(2, '0')}]
        </span>
        <span className="absolute bottom-3 right-4 font-mono text-[0.58rem] uppercase text-ink-500">
          {String(count).padStart(2, '0')} machines
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <h3 className="font-display text-[1.7rem] leading-none tracking-[-0.035em] text-ink-950">
          {family.name}
        </h3>
        <ArrowUpRight
          aria-hidden="true"
          className="mt-1 h-5 w-5 shrink-0 text-ink-400 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-600"
          strokeWidth={1.4}
        />
      </div>
      <p className="mt-3 text-[0.86rem] leading-6 text-ink-600">{family.description}</p>
      <p className="mt-4 font-mono text-[0.64rem] uppercase text-gold-600">{family.outcome}</p>
    </Link>
  )
}
