import { cn } from '@/lib/cn'
import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'orange' | 'blue' | 'purple' | 'ghost' | 'outline' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-leaf-600 text-white hover:bg-leaf-700 shadow-sm',
  secondary: 'bg-leaf-100 text-leaf-800 hover:bg-leaf-200',
  orange: 'bg-orange-500 text-white hover:bg-orange-600 shadow-sm',
  blue: 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm',
  purple: 'bg-violet-600 text-white hover:bg-violet-700 shadow-sm',
  ghost: 'bg-transparent text-leaf-800 hover:bg-leaf-50',
  outline: 'border border-leaf-200 bg-white text-leaf-800 hover:bg-leaf-50',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:opacity-50 disabled:pointer-events-none min-w-11',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}
