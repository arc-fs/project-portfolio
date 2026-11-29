import { useRef, type PointerEvent } from 'react'
import Coin from '../components/Coin'
import { profile } from '../data/profile'

const MAX_TILT = 8 // degrees

export default function Hero() {
  const tilt = useRef<HTMLDivElement>(null)

  // Leans the coin toward the mouse. Rotates the wrapper (.coin-tilt), never the coin, so the flip is untouched.
  function onPointerMove(e: PointerEvent<HTMLElement>) {
    const el = tilt.current
    if (!el || e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) / innerWidth // about -0.5..0.5
    const y = (e.clientY - (r.top + r.height / 2)) / innerHeight
    el.style.setProperty('--ry', `${(x * 2 * MAX_TILT).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-y * 2 * MAX_TILT).toFixed(2)}deg`)
  }

  function onPointerLeave() {
    tilt.current?.style.removeProperty('--rx')
    tilt.current?.style.removeProperty('--ry')
  }

  // On desktop the hero fills the screen below the nav: 4rem in min-h matches the nav's h-16 in Nav.tsx.
  // The "hero" id is also used by FloatingCoin to know when the hero has left the screen.
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="hero-stage relative isolate flex flex-col items-center overflow-hidden px-6 pt-12 pb-20 text-center lg:min-h-[calc(100svh-4rem)] lg:justify-center lg:py-12"
    >
      {/* The letters are decoration (the h1 carries the name); the coin stays reachable. */}
      <div className="wordmark flex flex-col items-start text-left lg:flex-row lg:items-end sm:landscape:flex-row sm:landscape:items-end">
        <span aria-hidden>Cag</span>
        <div className="flex items-end">
          <span aria-hidden>L</span>
          <div ref={tilt} className="coin-tilt">
            <Coin />
          </div>
        </div>
      </div>
      <div className="hero-text">
        <h1
          id="hero-title"
          className="font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none font-light tracking-[-0.02em]"
        >
          <span className="sr-only">CagLo, </span>
          {profile.name}
        </h1>
        <p className="mt-3 font-serif text-xl italic sm:text-2xl">{profile.role}</p>
        <hr className="mx-auto mt-7 w-16 border-t-2 border-accent" />
        <p className="mx-auto mt-7 max-w-[34rem] text-lg leading-[1.7] text-muted">{profile.intro}</p>
        <p className="mt-5 flex flex-wrap justify-center gap-x-8">
          {profile.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center rounded text-accent underline underline-offset-4 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </p>
      </div>
    </section>
  )
}
