import { CalendarDays, Clock, MapPin } from 'lucide-react'
import { DiamondDivider } from './ornaments'

const MAPS_URL = 'https://maps.google.com/?q=M.S.+Aboo+Haji+Hall+Kundungal'

function ArchCard({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-1 flex-col items-center gap-1 rounded-t-full rounded-b-2xl border border-gold/60 bg-card/60 px-3 pt-12 pb-6 text-center"
    >
      {children}
    </div>
  )
}

export function InvitationCard({ headingRef }: { headingRef: React.Ref<HTMLHeadingElement> }) {
  return (
    <article className="card-enter flex w-full max-w-xl flex-col items-center gap-8 rounded-3xl border border-gold/40 bg-card/70 px-6 py-12 text-center shadow-xl shadow-primary/5 backdrop-blur-md md:px-12">
      <header className="flex flex-col items-center gap-2">
        <p lang="ar" dir="rtl" className="font-arabic text-3xl leading-relaxed text-primary md:text-4xl">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <p className="text-sm tracking-[0.4em] text-gold">IN THE NAME OF ALLAH</p>
      </header>

      <div className="flex flex-col items-center gap-4">
        <p className="text-xl italic text-muted-foreground">You are invited to the Nikkah &amp; wedding of</p>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="flex flex-col items-center gap-1 text-4xl font-bold tracking-[0.15em] text-primary focus:outline-none md:text-5xl"
        >
          <span>DILSHAN</span>
          <span className="font-script text-4xl font-normal tracking-normal text-gold">&amp;</span>
          <span>AYSHA SHERIN</span>
        </h1>
      </div>

      <DiamondDivider wide />

      <div className="flex w-full gap-4">
        <ArchCard label="Date">
          <CalendarDays className="size-6 text-gold" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold tracking-[0.25em]">DECEMBER</p>
          <p className="text-6xl leading-none font-semibold">31</p>
          <p className="text-sm tracking-[0.25em]">THURSDAY</p>
          <p className="text-base tracking-widest">2026</p>
          <p className="mt-2 text-sm text-gold">21 Rajab 1448 AH</p>
        </ArchCard>
        <ArchCard label="Time">
          <Clock className="size-6 text-gold" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold tracking-[0.25em]">TIME</p>
          <p className="text-6xl leading-none font-semibold">10:00</p>
          <p className="text-sm tracking-[0.25em]">AM</p>
          <p className="mt-2 text-sm tracking-[0.2em] text-gold text-balance">NIKKAH CEREMONY</p>
        </ArchCard>
      </div>

      <section
        aria-labelledby="venue-title"
        className="flex w-full flex-col items-center gap-3 rounded-t-[8rem] rounded-b-2xl border border-gold/60 bg-card/60 p-2"
      >
        <div className="flex w-full flex-col items-center gap-3 rounded-t-[7.5rem] rounded-b-xl border border-gold/30 px-6 pt-10 pb-8">
          <MapPin className="size-7 text-gold" aria-hidden="true" />
          <h2 id="venue-title" className="text-sm font-semibold tracking-[0.4em] text-gold">
            VENUE
          </h2>
          <p className="text-3xl font-semibold text-balance">M.S. Aboo Haji Hall</p>
          <p className="text-lg tracking-widest text-muted-foreground">Kundungal</p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-gold bg-primary px-6 py-3 text-sm font-semibold tracking-[0.2em] text-gold transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none"
          >
            <MapPin className="size-4" aria-hidden="true" />
            OPEN IN GOOGLE MAPS
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </section>
    </article>
  )
}
