import Image from 'next/image'

const PETALS = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 10 + ((i * 7) % 9),
  duration: 13 + ((i * 5) % 9),
  delay: -((i * 2.3) % 18),
  sway: ((i % 2 === 0 ? 1 : -1) * (30 + ((i * 13) % 50))),
  opacity: 0.55 + ((i * 3) % 4) / 10,
}))

export function Backdrop() {
  return (
    <div aria-hidden="true" className="damask pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <Image
        src="/images/floral-corner.png"
        alt=""
        width={1024}
        height={1024}
        priority
        className="absolute -top-4 -left-4 w-[62vw] max-w-[440px] mix-blend-multiply floral-fade"
      />
      <Image
        src="/images/floral-corner.png"
        alt=""
        width={1024}
        height={1024}
        className="absolute -right-4 -bottom-4 w-[62vw] max-w-[440px] rotate-180 mix-blend-multiply floral-fade"
      />
      {PETALS.map((petal, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${petal.left}%`,
              width: petal.size,
              height: petal.size * 1.2,
              opacity: petal.opacity,
              animationDuration: `${petal.duration}s`,
              animationDelay: `${petal.delay}s`,
              '--sway': `${petal.sway}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
