import { cn } from '@/lib/cn'
import type { HTMLAttributes } from 'react'

export function Badge({
  className,
  tone = 'green',
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: 'green' | 'amber' | 'red' | 'blue' | 'gray' }) {
  const tones = {
    green: 'bg-leaf-100 text-leaf-800',
    amber: 'bg-amber-100 text-amber-800',
    red: 'bg-red-100 text-red-700',
    blue: 'bg-blue-100 text-blue-800',
    gray: 'bg-slate-100 text-slate-700',
  }
  return (
    <span
      className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', tones[tone], className)}
      {...props}
    />
  )
}
