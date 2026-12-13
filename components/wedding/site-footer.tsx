export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-14 text-center">
        <p className="font-serif text-3xl">
          Aisha <span className="text-gold">&amp;</span> Yusuf
        </p>
        <p className="text-sm tracking-[0.3em] text-primary-foreground/70 uppercase">15 · 05 · 2027</p>
        <p className="text-sm text-primary-foreground/70">
          Questions? Write to{' '}
          <a href="mailto:hello@aishaandyusuf.com" className="underline decoration-gold underline-offset-4">
            hello@aishaandyusuf.com
          </a>
        </p>
      </div>
    </footer>
  )
}
