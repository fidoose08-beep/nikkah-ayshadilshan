import { Clock, MapPin } from 'lucide-react'

const events = [
  {
    name: 'Nikkah',
    subtitle: 'The marriage ceremony',
    time: '1:00 PM',
    timeIso: '2027-05-15T13:00',
    place: 'The Orangery, Hartwell Gardens',
    note: 'An intimate ceremony followed by Dhuhr prayer. Please arrive by 12:45 PM.',
  },
  {
    name: 'Walima',
    subtitle: 'The wedding reception',
    time: '6:30 PM',
    timeIso: '2027-05-15T18:30',
    place: 'The Great Hall, Hartwell Gardens',
    note: 'An evening of dinner, family and celebration. Maghrib prayer space provided.',
  },
]

export function Events() {
  return (
    <section id="events" aria-labelledby="events-title" className="scroll-mt-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 md:py-28">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-sm tracking-[0.3em] text-gold uppercase">Saturday, 15 May 2027</p>
          <h2 id="events-title" className="font-serif text-4xl md:text-5xl">
            The Celebrations
          </h2>
        </div>
        <ul className="grid gap-6 md:grid-cols-2">
          {events.map((event) => (
            <li
              key={event.name}
              className="arch flex flex-col items-center gap-5 border border-border bg-card px-8 pt-20 pb-10 text-center"
            >
              <h3 className="font-serif text-4xl">{event.name}</h3>
              <p className="text-sm tracking-[0.25em] text-muted-foreground uppercase">{event.subtitle}</p>
              <span className="h-px w-12 bg-gold" aria-hidden="true" />
              <div className="flex flex-col gap-2 text-base">
                <p className="flex items-center justify-center gap-2">
                  <Clock className="size-4 text-gold" aria-hidden="true" />
                  <time dateTime={event.timeIso}>{event.time}</time>
                </p>
                <p className="flex items-center justify-center gap-2">
                  <MapPin className="size-4 text-gold" aria-hidden="true" />
                  {event.place}
                </p>
              </div>
              <p className="max-w-xs leading-relaxed text-muted-foreground text-pretty">{event.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
