import { useEffect, useRef, useState } from 'react'
import TraitCoin from '../components/TraitCoin'
import { about } from '../data/about'
import { traits } from '../data/profile'

export default function About() {
  // Sticky coin on desktop. `faces` holds the trait on each side; a new trait is written to the
  // face that is turned away in the same update that adds the half-turn, so nothing flashes mid-flip.
  const [coin, setCoin] = useState({ active: 0, flips: 0, faces: [0, 0] as [number, number] })
  const chapters = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const els = chapters.current.filter((el): el is HTMLElement => el !== null)
    const inBand = new Set<Element>()
    // The band is the middle 10% of the viewport; the chapter crossing it is the one being read.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target)
          else inBand.delete(e.target)
        }
        const mid = innerHeight / 2
        let next = 0
        let best = Infinity
        if (inBand.size === 0) {
          // Between chapters keep the current trait; above the first chapter (e.g. after a jump up
          // that skipped the band) go back to the first trait, as the coin started.
          if (els[0].getBoundingClientRect().top <= mid) return
        }
        // Several in the band (fast scroll, short chapters): take the one centred closest to the viewport centre.
        els.forEach((el, i) => {
          if (!inBand.has(el)) return
          const r = el.getBoundingClientRect()
          const d = Math.abs(r.top + r.height / 2 - mid)
          if (d < best) {
            best = d
            next = i
          }
        })
        setCoin((c) => {
          if (c.active === next) return c // only flip when the trait changes
          const flips = c.flips + 1
          const faces: [number, number] = flips % 2 ? [c.faces[0], next] : [next, c.faces[1]]
          return { active: next, flips, faces }
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-x-16 px-6 py-20 lg:grid-cols-[16rem_minmax(0,1fr)] lg:py-32">
        {/* Centred in the space below the 4rem nav: (100svh + 4rem) / 2 minus half the 14rem coin.
            Sticky inside the grid, so it stops at the end of the section. */}
        {/* w-fit: exactly the coin's width, so the caption below is centred under the coin, not the column. */}
        <div className="relative hidden w-fit self-start lg:sticky lg:top-[calc(50svh-5rem)] lg:block">
          <TraitCoin faces={coin.faces} flips={coin.flips} />
          {/* Hangs below the coin (absolute) so it doesn't add height: the centring above is for the coin alone. */}
          <p className="coin-caption absolute inset-x-0 top-full mt-5 text-center" aria-hidden>
            Turns as you read
          </p>
        </div>

        <div>
          <h2
            id="about-title"
            className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] font-light tracking-[-0.02em] text-balance"
          >
            {about.heading}
          </h2>
          <hr className="mt-7 w-16 border-t-2 border-accent" />
          <div className="mt-10 max-w-[38rem] space-y-5 font-serif text-xl leading-[1.6] sm:text-2xl">
            {about.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-12 lg:mt-16">
            {traits.map((trait, i) => (
              <article
                key={trait.label}
                ref={(el) => {
                  chapters.current[i] = el
                }}
                aria-labelledby={`about-trait-${i}`}
                className="py-10 lg:py-20"
              >
                <div className="flex items-center gap-4">
                  <span className="lg:hidden">
                    <TraitCoin faces={[i, i]} small />
                  </span>
                  <h3
                    id={`about-trait-${i}`}
                    className="font-serif text-3xl font-light tracking-[-0.01em] sm:text-4xl"
                  >
                    {trait.label}
                  </h3>
                </div>
                <p className="mt-5 max-w-[36rem] text-lg leading-[1.7] text-muted">
                  {about.stories[trait.label]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
