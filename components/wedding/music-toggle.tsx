import { Music } from 'lucide-react'
import { cn } from '@/lib/utils'

export function MusicToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full border border-gold bg-primary text-gold shadow-lg shadow-primary/30 transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
    >
      <Music className={cn('size-6', playing && 'motion-safe:animate-pulse')} aria-hidden="true" />
      {!playing && (
        <span aria-hidden="true" className="absolute h-px w-8 -rotate-45 bg-gold" />
      )}
    </button>
  )
}
