const details = [
  {
    title: 'Venue',
    body: 'Hartwell Gardens, Old Church Lane, Surrey GU5 0AB. Free parking is available on site.',
    link: { href: 'https://maps.google.com/?q=Surrey+GU5+0AB', label: 'Open in Maps' },
  },
  {
    title: 'Dress Code',
    body: 'Elegant and modest attire. Soft greens, ivory and gold tones are warmly welcomed.',
  },
  {
    title: 'Prayer & Seating',
    body: 'Prayer rooms with wudu facilities are available. Seating is arranged by family at the Walima.',
  },
  {
    title: 'Gifts',
    body: 'Your duas and presence are the greatest gift. A gift table will be available for those who wish.',
  },
]

export function Details() {
  return (
    <section id="details" aria-labelledby="details-title" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_2fr] md:py-28">
        <div className="flex flex-col gap-4">
          <p className="text-sm tracking-[0.3em] text-gold uppercase">For our guests</p>
          <h2 id="details-title" className="font-serif text-4xl text-balance md:text-5xl">
            Good to know
          </h2>
        </div>
        <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.title} className="flex flex-col gap-3 border-t border-gold/50 pt-5">
              <dt className="font-serif text-2xl">{item.title}</dt>
              <dd className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
                <span>{item.body}</span>
                {item.link && (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm tracking-widest text-foreground uppercase underline decoration-gold underline-offset-4"
                  >
                    {item.link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
