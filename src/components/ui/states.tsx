export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-leaf-100 ${className}`} />
}

import type { ReactNode } from 'react'

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string
  body: string
  action?: ReactNode
}) {
  return (
    <div className="rounded-2xl border border-dashed border-leaf-200 bg-white p-8 text-center">
      <p className="font-display text-lg font-semibold">{title}</p>
      <p className="mt-1 text-leaf-800/70">{body}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
      <p className="font-semibold text-red-800">{message}</p>
      <button type="button" onClick={onRetry} className="mt-3 h-11 rounded-xl bg-white px-4 font-semibold text-red-800">
        Try Again
      </button>
    </div>
  )
}

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-24 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2 rounded-2xl bg-leaf-800 px-4 py-3 text-white shadow-lg md:bottom-8">
      <div className="flex items-start gap-3">
        <p className="flex-1 text-sm font-medium">{message}</p>
        <button type="button" onClick={onClose} className="text-leaf-100" aria-label="Close">
          ×
        </button>
      </div>
    </div>
  )
}
