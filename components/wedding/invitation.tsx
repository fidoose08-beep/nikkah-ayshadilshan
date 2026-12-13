export function Invitation() {
  return (
    <section aria-labelledby="verse" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-20 text-center md:py-24">
        <h2 id="verse" className="sr-only">
          A verse on marriage
        </h2>
        <blockquote className="flex flex-col gap-6">
          <p className="font-serif text-2xl leading-relaxed text-balance md:text-3xl">
            &ldquo;And among His signs is that He created for you spouses from among yourselves, that you may find
            tranquillity in them; and He placed between you affection and mercy.&rdquo;
          </p>
          <footer className="text-sm tracking-[0.3em] text-gold uppercase">Surah Ar-Rum, 30:21</footer>
        </blockquote>
      </div>
    </section>
  )
}
