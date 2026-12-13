import Image from 'next/image'

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-12 pb-20 md:grid-cols-2 md:pt-20 md:pb-28">
      <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
        <p lang="ar" dir="rtl" className="rise font-serif text-2xl text-gold">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
        <p className="rise text-sm tracking-[0.3em] text-muted-foreground uppercase [animation-delay:120ms]">
          Together with their families
        </p>
        <h1 className="rise flex flex-col font-serif text-6xl leading-none text-balance md:text-7xl lg:text-8xl [animation-delay:220ms]">
          <span>Aisha</span>
          <span className="py-2 text-4xl text-gold md:text-5xl" aria-hidden="true">
            &amp;
          </span>
          <span className="sr-only">and</span>
          <span>Yusuf</span>
        </h1>
        <p className="rise max-w-sm text-lg leading-relaxed text-muted-foreground text-pretty [animation-delay:320ms]">
          request the honour of your presence at their Nikkah and Walima celebration.
        </p>
        <div className="rise flex flex-col items-center gap-4 sm:flex-row md:items-start [animation-delay:420ms]">
          <p className="font-serif text-xl">
            <time dateTime="2027-05-15">Saturday, 15 May 2027</time>
          </p>
          <span className="hidden h-px w-8 bg-gold sm:block" aria-hidden="true" />
          <p className="text-muted-foreground">Hartwell Gardens, Surrey</p>
        </div>
        <a
          href="#rsvp"
          className="rise mt-2 inline-flex items-center rounded-full bg-primary px-8 py-3 text-sm tracking-widest text-primary-foreground uppercase transition-colors hover:bg-primary/90 [animation-delay:520ms]"
        >
          Kindly RSVP
        </a>
      </div>

      <div className="rise relative mx-auto w-full max-w-md [animation-delay:200ms]">
        <div className="arch absolute -inset-3 border border-gold/60" aria-hidden="true" />
        <div className="arch relative aspect-[3/4] overflow-hidden bg-muted">
          <Image
            src="/images/arch-florals.png"
            alt="A white marble arch draped with white roses and eucalyptus in a garden courtyard"
            fill
            priority
            sizes="(min-width: 768px) 28rem, 90vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
