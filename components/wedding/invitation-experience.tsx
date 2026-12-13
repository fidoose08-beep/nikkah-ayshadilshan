'use client'

import { useEffect, useRef, useState } from 'react'
import { useAmbientMusic } from '@/hooks/use-ambient-music'
import { Backdrop } from './backdrop'
import { Cover } from './cover'
import { InvitationCard } from './invitation-card'
import { MusicToggle } from './music-toggle'
import { DiamondDivider } from './ornaments'

type Stage = 'cover' | 'opening' | 'card'

export function InvitationExperience() {
  const [stage, setStage] = useState<Stage>('cover')
  const music = useAmbientMusic()
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (stage !== 'opening') return
    const timer = window.setTimeout(() => {
      window.scrollTo({ top: 0 })
      setStage('card')
    }, 850)
    return () => window.clearTimeout(timer)
  }, [stage])

  useEffect(() => {
    if (stage === 'card') headingRef.current?.focus({ preventScroll: true })
  }, [stage])

  const openInvitation = () => {
    void music.start()
    setStage('opening')
  }

  return (
    <>
      <Backdrop />
      {stage === 'card' ? (
        <main className="relative z-10 flex flex-col items-center gap-10 px-4 py-16 md:py-24">
          <InvitationCard headingRef={headingRef} />
          <section
            id="rsvp"
            aria-labelledby="rsvp-title"
            className="card-enter flex w-full max-w-xl flex-col items-center gap-6 rounded-3xl border border-gold/40 bg-card/70 px-6 py-12 shadow-xl shadow-primary/5 backdrop-blur-md [animation-delay:200ms] md:px-12"
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <h2 id="rsvp-title" className="font-script text-5xl text-primary">
                Kindly Respond
              </h2>
              <DiamondDivider />
              <p className="leading-relaxed text-muted-foreground text-pretty">
                Your presence and duas would be the greatest gift. Please let us know if you can join us.
              </p>
            </div>
            <p className="max-w-md text-center font-script text-3xl leading-snug text-gold text-balance">
              Two hearts, one faith, and a lifetime of barakah. Welcome to the beginning of our forever.
            </p>
            <DiamondDivider />
            <figure className="flex flex-col items-center gap-4 text-center">
              <blockquote className="flex flex-col items-center gap-4">
                <p lang="ar" dir="rtl" className="font-arabic text-2xl leading-loose text-primary md:text-3xl">
                  وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
                </p>
                <p className="text-lg italic leading-relaxed text-foreground/80 text-pretty">
                  {
                    '"And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy."'
                  }
                </p>
              </blockquote>
              <figcaption className="text-xs uppercase tracking-[0.3em] text-gold">Surah Ar-Rum 30:21</figcaption>
            </figure>
          </section>
          <footer className="flex flex-col items-center gap-1 pb-16 text-center">
            <p className="font-script text-4xl text-primary">Aysha Sherin &amp; Dilshan</p>
            <p className="text-sm tracking-[0.3em] text-gold">31 . 12 . 2026</p>
          </footer>
        </main>
      ) : (
        <main className="relative z-10">
          <Cover leaving={stage === 'opening'} onOpen={openInvitation} />
        </main>
      )}
      <MusicToggle playing={music.playing} onToggle={music.toggle} />
    </>
  )
}
