import { RsvpForm } from './rsvp-form'

export function RsvpSection() {
  return (
    <section id="rsvp" aria-labelledby="rsvp-title" className="scroll-mt-20">
      <div className="mx-auto flex max-w-2xl flex-col gap-10 px-6 py-20 md:py-28">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-sm tracking-[0.3em] text-gold uppercase">Kindly reply by 15 April 2027</p>
          <h2 id="rsvp-title" className="font-serif text-4xl md:text-5xl">
            RSVP
          </h2>
          <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">
            We would be honoured to have you with us. Please let us know which celebrations you will join.
          </p>
        </div>
        <RsvpForm />
      </div>
    </section>
  )
}
