const links = [
  { href: '#events', label: 'Events' },
  { href: '#details', label: 'Details' },
  { href: '#rsvp', label: 'RSVP' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-serif text-lg tracking-wide">
          {'A '}
          <span className="text-gold">&amp;</span>
          {' Y'}
        </a>
        <ul className="flex items-center gap-6 text-sm tracking-widest uppercase">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={
                  link.href === '#rsvp'
                    ? 'rounded-full bg-primary px-4 py-2 text-primary-foreground transition-colors hover:bg-primary/90'
                    : 'hidden text-muted-foreground transition-colors hover:text-foreground sm:inline'
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
