import { useState } from 'react'
import { about } from '../data/about'
import { traits } from '../data/profile'

const numerals = ['I', 'II', 'III']

// The other side of the coin: three medals showing only their numerals. Pressing one turns it to its trait
// and opens that trait's story below; pressing another turns the first back; pressing the open one closes it.
export default function About() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center lg:py-32">
        <h2
          id="about-title"
          className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] font-light tracking-[-0.02em] text-balance"
        >
          {about.heading}
        </h2>
        <div className="mx-auto mt-8 max-w-[38rem] space-y-5 font-serif text-xl leading-[1.6] text-balance sm:text-2xl">
          {about.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <ul className="mt-12 flex justify-center gap-4 sm:mt-16 sm:gap-12 lg:gap-16">
          {traits.map((trait, i) => {
            const shown = open === i
            return (
              <li key={trait.label}>
                <button
                  type="button"
                  aria-expanded={shown}
                  aria-controls="about-story"
                  data-revealed={shown || undefined}
                  onClick={() => setOpen(shown ? null : i)}
                  className="medal cursor-pointer rounded-full"
                >
                  {/* Screen readers get the name straight away; only the eye gets the reveal. */}
                  <span className="sr-only">{trait.label}</span>
                  {/* Same metal and flip CSS as the other coins: the numeral on the front, the trait on the back. */}
                  <span aria-hidden className="trait-coin">
                    <span className="coin-inner" style={{ transform: `rotateY(${shown ? 180 : 0}deg)` }}>
                      <span className="coin-face">
                        <span className="medal-numeral">{numerals[i]}</span>
                      </span>
                      <span className="coin-face coin-back">
                        <trait.Icon className="coin-icon" strokeWidth={1.5} />
                        <span className="coin-label">{trait.label}</span>
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        {/* One story at a time, under the medals. Named here too, since phone medals show only the icon. */}
        <div id="about-story" aria-live="polite" className="mx-auto mt-10 max-w-[36rem]">
          {open !== null && (
            <>
              <h3 className="font-serif text-3xl font-light tracking-[-0.01em]">{traits[open].label}</h3>
              <p className="mt-4 text-lg leading-[1.7] text-muted">{about.stories[traits[open].label]}</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
