import { cn } from '@/lib/utils'

export function Diamond({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('inline-block size-2 rotate-45 bg-gold', className)} />
}

export function DiamondDivider({ wide = false, className }: { wide?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={cn('flex items-center justify-center gap-3', className)}>
      <span className={cn('h-px bg-gradient-to-r from-transparent to-gold', wide ? 'w-28 md:w-40' : 'w-12')} />
      <Diamond />
      <span className={cn('h-px bg-gradient-to-l from-transparent to-gold', wide ? 'w-28 md:w-40' : 'w-12')} />
    </div>
  )
}
