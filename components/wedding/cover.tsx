import { cn } from '@/lib/utils'
import { DiamondDivider } from './ornaments'

export function Cover({ leaving, onOpen }: { leaving: boolean; onOpen: () => void }) {
  return (
    <section
      aria-labelledby="cover-names"
      className={cn(
        'flex min-h-svh flex-col items-center justify-center gap-6 px-6 py-24 text-center',
        leaving && 'cover-leave',
      )}
    >
      <p className="rise text-sm font-semibold tracking-[0.5em] text-gold">BISMILLAH</p>
      <p className="rise text-base tracking-[0.35em] text-foreground/80 [animation-delay:150ms]">THE NIKKAH CEREMONY OF</p>
      <DiamondDivider className="rise [animation-delay:250ms]" />
      <h1
        id="cover-names"
        className="rise flex flex-col items-center font-script text-6xl leading-tight text-primary text-balance [animation-delay:350ms] md:text-8xl"
      >
            <span>Aysha Sherin</span>
            <span className="text-4xl text-gold md:text-5xl">&amp;</span>
            <span>Dilshan</span>
      </h1>
      <DiamondDivider className="rise [animation-delay:450ms]" />
      <div className="rise flex flex-col items-center gap-1 [animation-delay:550ms]">
        <p className="text-2xl font-medium tracking-[0.3em] text-primary">
          <span className="sr-only">31 December 2026</span>
          <span aria-hidden="true">31 . 12 . 2026</span>
        </p>
        <p className="text-base tracking-wider text-gold">21 Rajab 1448 AH</p>
      </div>
      <div className="rise mt-4 rounded-full bg-gradient-to-r from-gold/40 via-gold to-gold/40 p-px [animation-delay:700ms]">
        <button
          type="button"
          onClick={onOpen}
          disabled={leaving}
          className="rounded-full bg-background/90 px-10 py-4 text-sm font-semibold tracking-[0.35em] text-primary transition-colors hover:bg-card focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        >
          OPEN INVITATION
        </button>
      </div>
    </section>
  )
}
