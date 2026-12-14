import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

export function Logo({
  light = false,
  compact = false,
  tagline = 'Smart Markets. Stronger Farmers.',
}: {
  light?: boolean
  compact?: boolean
  tagline?: string
}) {
  return (
    <Link to="/" className="flex items-center gap-2 min-h-11">
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-leaf-600 text-white shadow-sm">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
          <path d="M12 3c4 4 5 8 5 11a5 5 0 1 1-10 0c0-3 1-7 5-11Z" fill="#bbf7d0" />
          <path d="M12 7c0 5-3 8-6 10 2 2 4 3 6 4 2-1 4-2 6-4-3-2-6-5-6-10Z" fill="#4ade80" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={cn('block font-display text-[1.15rem] font-extrabold tracking-tight', light ? 'text-white' : 'text-leaf-700')}>
          MANDIMATES
        </span>
        {!compact && (
          <span className={cn('block max-w-[14rem] text-[11px] font-semibold leading-snug', light ? 'text-leaf-100' : 'text-leaf-700/75')}>
            {tagline}
          </span>
        )}
      </span>
    </Link>
  )
}
