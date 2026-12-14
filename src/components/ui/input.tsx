import { cn } from '@/lib/cn'
import type { InputHTMLAttributes, LabelHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'h-12 w-full rounded-xl border border-leaf-200 bg-white px-3 text-base outline-none focus:border-leaf-500 focus:ring-2 focus:ring-leaf-200',
        className,
      )}
      {...props}
    />
  )
}

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'h-12 w-full rounded-xl border border-leaf-200 bg-white px-3 text-base outline-none focus:border-leaf-500 focus:ring-2 focus:ring-leaf-200',
        className,
      )}
      {...props}
    />
  )
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'min-h-24 w-full rounded-xl border border-leaf-200 bg-white px-3 py-2 text-base outline-none focus:border-leaf-500 focus:ring-2 focus:ring-leaf-200',
        className,
      )}
      {...props}
    />
  )
}

export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn('mb-1 block text-sm font-semibold text-ink-700', className)} {...props} />
}
